import type { Context, MiddlewareHandler } from "hono";
import type { AppEnv } from "../types";
import { ApiError } from "./errors";
import { sha256Hex } from "./crypto";
import { hashIdentifier } from "./rate-limit";

const KEY_PATTERN = /^[A-Za-z0-9._:-]{1,128}$/;
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;
const STALE_IN_FLIGHT_MS = 30 * 1000;

interface IdempotencyRow {
  request_hash: string;
  state: "in_flight" | "completed";
  response_status: number | null;
  response_json: string | null;
  created_at_ms: number;
  expires_at_ms: number;
}

async function resolveActorScope(c: Context<{ Bindings: AppEnv }>): Promise<string> {
  const authUser = c.get("authUser" as never) as { id?: string } | undefined;
  if (authUser?.id) return `u:${authUser.id}`;
  const ip = c.req.header("CF-Connecting-IP") ?? c.req.header("x-forwarded-for") ?? "anon";
  return `ip:${await hashIdentifier(ip)}`;
}

/**
 * Hono middleware enforcing atomic `Idempotency-Key` deduplication on write
 * endpoints (applications, contact leads, payment checkouts).
 *
 * - Requests without `Idempotency-Key` execute normally.
 * - Duplicate submissions with the same key and identical body replay the
 *   original 2xx JSON response with `X-Idempotent-Replay: true`.
 * - Reusing a key with a mutated body returns `409 IDEMPOTENCY_PAYLOAD_MISMATCH`.
 * - Concurrent duplicate double-taps while the first request is still executing
 *   return `409 IDEMPOTENCY_IN_PROGRESS`.
 */
export function idempotentWrite(
  scopeName: string,
  ttlMs = DEFAULT_TTL_MS,
): MiddlewareHandler<{
  Bindings: AppEnv;
}> {
  return async (c, next) => {
    const rawKey = c.req.header("Idempotency-Key")?.trim();
    if (!rawKey) {
      await next();
      return;
    }
    if (!KEY_PATTERN.test(rawKey)) {
      throw ApiError.validation({
        idempotencyKey: [
          "Idempotency-Key must be 1–128 characters using letters, digits, '.', '_', ':', or '-'.",
        ],
      });
    }

    const clonedText = await c.req.raw.clone().text();
    const requestHash = await sha256Hex(
      `${c.req.method}:${new URL(c.req.url).pathname}:${clonedText}`,
    );
    const actorScope = await resolveActorScope(c);
    const path = new URL(c.req.url).pathname;
    const scopeKey = await sha256Hex(
      `${scopeName}:${actorScope}:${c.req.method}:${path}:${rawKey}`,
    );
    const nowMs = Date.now();
    const expiresAtMs = nowMs + ttlMs;

    // Reclaim expired rows or abandoned in-flight locks (>30s), otherwise claim atomically.
    const claim = await c.env.DB.prepare(
      `INSERT INTO api_idempotency_keys
         (scope_key, actor_scope, method, path, request_hash, state, response_status, response_json, created_at_ms, expires_at_ms)
       VALUES (?, ?, ?, ?, ?, 'in_flight', NULL, NULL, ?, ?)
       ON CONFLICT(scope_key) DO UPDATE SET
         request_hash = excluded.request_hash,
         state = 'in_flight',
         response_status = NULL,
         response_json = NULL,
         created_at_ms = excluded.created_at_ms,
         expires_at_ms = excluded.expires_at_ms
       WHERE api_idempotency_keys.expires_at_ms <= ?
          OR (api_idempotency_keys.state = 'in_flight' AND api_idempotency_keys.created_at_ms <= ?)`,
    )
      .bind(
        scopeKey,
        actorScope,
        c.req.method,
        path,
        requestHash,
        nowMs,
        expiresAtMs,
        nowMs,
        nowMs - STALE_IN_FLIGHT_MS,
      )
      .run();

    if (!claim.meta.changes) {
      const existing = await c.env.DB.prepare(
        `SELECT request_hash, state, response_status, response_json, created_at_ms, expires_at_ms
         FROM api_idempotency_keys WHERE scope_key = ?`,
      )
        .bind(scopeKey)
        .first<IdempotencyRow>();

      if (existing) {
        if (existing.request_hash !== requestHash) {
          throw new ApiError(
            409,
            "IDEMPOTENCY_PAYLOAD_MISMATCH",
            "This Idempotency-Key was already used with different request parameters.",
          );
        }
        if (existing.state === "in_flight") {
          throw new ApiError(
            409,
            "IDEMPOTENCY_IN_PROGRESS",
            "An identical request is already being processed.",
          );
        }
        if (existing.state === "completed" && existing.response_json !== null) {
          c.header("X-Idempotent-Replay", "true");
          return c.newResponse(existing.response_json, (existing.response_status ?? 200) as 200, {
            "Content-Type": "application/json; charset=utf-8",
          });
        }
      }
    }

    try {
      await next();
    } catch (err) {
      await c.env.DB.prepare(
        `DELETE FROM api_idempotency_keys WHERE scope_key = ? AND state = 'in_flight'`,
      )
        .bind(scopeKey)
        .run()
        .catch(() => undefined);
      throw err;
    }

    const status = c.res.status;
    const contentType = c.res.headers.get("content-type") ?? "";
    if (status >= 200 && status < 300 && contentType.includes("application/json")) {
      const responseJson = await c.res.clone().text();
      await c.env.DB.prepare(
        `UPDATE api_idempotency_keys
         SET state = 'completed', response_status = ?, response_json = ?
         WHERE scope_key = ?`,
      )
        .bind(status, responseJson, scopeKey)
        .run();
      c.header("X-Idempotent-Replay", "false");
    } else {
      await c.env.DB.prepare(
        `DELETE FROM api_idempotency_keys WHERE scope_key = ? AND state = 'in_flight'`,
      )
        .bind(scopeKey)
        .run()
        .catch(() => undefined);
    }
  };
}
