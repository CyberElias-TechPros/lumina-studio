import type { AppEnv } from "../types";

/**
 * Dependency-free observability for Cloudflare Workers:
 * 1. Canonical structured wide events (`emitWideEvent`) capturing request_id,
 *    route, status, latency, D1 query count/duration, role, and error codes
 *    (including 4xx authz/validation anomalies, without PII or secrets).
 * 2. Sentry-compatible envelope reporting (`reportError`) when `SENTRY_DSN` is set.
 */

export interface D1Telemetry {
  queries: number;
  durationMs: number;
}

/**
 * Wrap a D1Database binding for a single request to count prepared statement
 * executions and measure cumulative SQL wall-clock latency without altering
 * D1's runtime contract.
 */
export function instrumentD1(db: D1Database): { db: D1Database; stats: D1Telemetry } {
  const stats: D1Telemetry = { queries: 0, durationMs: 0 };
  const rawStatements = new WeakMap<object, D1PreparedStatement>();

  const wrapStatement = (stmt: D1PreparedStatement): D1PreparedStatement => {
    const proxy = new Proxy(stmt, {
      get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (prop === "bind" && typeof value === "function") {
          return (...args: unknown[]) => wrapStatement(value.apply(target, args));
        }
        if (
          (prop === "first" || prop === "all" || prop === "run" || prop === "raw") &&
          typeof value === "function"
        ) {
          return async (...args: unknown[]) => {
            const t0 = performance.now();
            stats.queries += 1;
            try {
              return await value.apply(target, args);
            } finally {
              stats.durationMs += performance.now() - t0;
            }
          };
        }
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
    rawStatements.set(proxy, stmt);
    return proxy;
  };

  const proxyDb = new Proxy(db, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (prop === "prepare" && typeof value === "function") {
        return (query: string) => wrapStatement(value.call(target, query));
      }
      if (prop === "batch" && typeof value === "function") {
        return async (stmts: D1PreparedStatement[]) => {
          const t0 = performance.now();
          stats.queries += stmts.length;
          const nativeStmts = stmts.map((s) => rawStatements.get(s) ?? s);
          try {
            return await value.call(target, nativeStmts);
          } finally {
            stats.durationMs += performance.now() - t0;
          }
        };
      }
      return typeof value === "function" ? value.bind(target) : value;
    },
  });

  return { db: proxyDb, stats };
}

export interface CanonicalWideEvent {
  event: "api.request";
  ts: string;
  env: string;
  requestId: string;
  method: string;
  path: string;
  status: number;
  durationMs: number;
  d1Queries: number;
  d1Ms: number;
  userId?: string;
  roleKey?: string;
  errorCode?: string;
  idempotentReplay?: boolean;
}

export function emitWideEvent(wide: CanonicalWideEvent, appEnv?: string): void {
  // Suppress noisy per-request stdout lines inside automated unit test suites unless needed.
  if (appEnv === "test") return;
  console.info(JSON.stringify(wide));
}

interface ParsedDsn {
  endpoint: string;
  publicKey: string;
}

function parseDsn(dsn: string): ParsedDsn | null {
  try {
    const url = new URL(dsn);
    const projectId = url.pathname.replace(/^\/+/, "").split("/").pop();
    if (!url.username || !projectId) return null;
    const basePath = url.pathname.replace(/\/[^/]*$/, "");
    return {
      endpoint: `${url.protocol}//${url.host}${basePath}/api/${projectId}/envelope/`,
      publicKey: url.username,
    };
  } catch {
    return null;
  }
}

export interface ErrorContext {
  requestId?: string;
  method?: string;
  path?: string;
  userId?: string;
  tags?: Record<string, string>;
  extra?: Record<string, unknown>;
}

export async function reportError(
  env: Pick<AppEnv, "SENTRY_DSN" | "APP_ENV">,
  error: unknown,
  context: ErrorContext = {},
): Promise<boolean> {
  const dsn = env.SENTRY_DSN ? parseDsn(env.SENTRY_DSN) : null;
  if (!dsn) return false;
  const err = error instanceof Error ? error : new Error(String(error));
  const eventId = crypto.randomUUID().replace(/-/g, "");
  const event = {
    event_id: eventId,
    timestamp: Date.now() / 1000,
    platform: "javascript",
    level: "error",
    environment: env.APP_ENV || "production",
    server_name: "cea-api",
    tags: {
      ...(context.tags ?? {}),
      ...(context.requestId ? { request_id: context.requestId } : {}),
    },
    user: context.userId ? { id: context.userId } : undefined,
    request: context.path ? { method: context.method, url: context.path } : undefined,
    extra: context.extra,
    exception: {
      values: [
        {
          type: err.name,
          value: err.message.slice(0, 2000),
          stacktrace: err.stack
            ? {
                frames: err.stack
                  .split("\n")
                  .slice(1, 30)
                  .reverse()
                  .map((line) => ({ function: line.trim().slice(0, 300) })),
              }
            : undefined,
        },
      ],
    },
  };
  const envelope = [
    JSON.stringify({ event_id: eventId, sent_at: new Date().toISOString() }),
    JSON.stringify({ type: "event" }),
    JSON.stringify(event),
  ].join("\n");
  try {
    const res = await fetch(dsn.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-sentry-envelope",
        "X-Sentry-Auth": `Sentry sentry_version=7, sentry_client=cea-api/1.0, sentry_key=${dsn.publicKey}`,
      },
      body: envelope,
    });
    return res.ok;
  } catch {
    return false;
  }
}
