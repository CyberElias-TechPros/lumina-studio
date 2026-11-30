import { env } from "cloudflare:workers";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { RealtimeRoom } from "../src/durable/realtime-room";
import { sha256Hex } from "../src/lib/crypto";
import { RateLimitExceeded, rateLimit } from "../src/lib/rate-limit";
import type { AppEnv } from "../src/types";
import { api, cookieHeaders, createTestSession, setupDb } from "./helpers";

type TestSession = Awaited<ReturnType<typeof createTestSession>>;

let receptionist: TestSession;

beforeAll(async () => {
  await setupDb();
  receptionist = await createTestSession("receptionist@cea.ng");
});

describe("architecture hardening: composite keyset pagination", () => {
  it("never drops rows whose UUID id sorts before the previous page's last id despite higher sort_order", async () => {
    await env.DB.prepare("DELETE FROM rec_inside WHERE id LIKE 'pagination-test-%'").run();
    // Row 1 has high lexicographical id ('pagination-test-zzz') and lower sort_order (900_001).
    // Row 2 has low lexicographical id ('pagination-test-000') and higher sort_order (900_002).
    // Under the old `WHERE id > ? ORDER BY sort_order ASC, id ASC`, Page 2 skipped Row 2!
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO rec_inside (id, name, since_label, badge_label, sort_order, host_label, phone, purpose)
         VALUES ('pagination-test-zzz', 'First Visitor', '09:00', 'Visitor', 900001, 'Admin', '', 'Enquiry')`,
      ),
      env.DB.prepare(
        `INSERT INTO rec_inside (id, name, since_label, badge_label, sort_order, host_label, phone, purpose)
         VALUES ('pagination-test-000', 'Second Visitor', '09:05', 'Visitor', 900002, 'Admin', '', 'Tuition')`,
      ),
    ]);

    const seenIds: string[] = [];
    let cursor: string | undefined;
    for (let guard = 0; guard < 20; guard++) {
      const qs = cursor ? `?limit=2&cursor=${encodeURIComponent(cursor)}` : "?limit=2";
      const res = await api(`/v1/receptionist-dashboard/inside${qs}`, {
        headers: cookieHeaders(receptionist.cookie),
      });
      expect(res.status).toBe(200);
      expect(res.headers.get("Server-Timing")).toContain("d1;dur=");
      const page = (await res.json()) as { items: { id: string }[]; nextCursor?: string };
      for (const item of page.items) seenIds.push(item.id);
      if (!page.nextCursor) break;
      cursor = page.nextCursor;
    }

    expect(seenIds).toContain("pagination-test-zzz");
    expect(seenIds).toContain("pagination-test-000");
    expect(seenIds.indexOf("pagination-test-zzz")).toBeLessThan(
      seenIds.indexOf("pagination-test-000"),
    );
  });
});

describe("architecture hardening: atomic write idempotency", () => {
  it("replays identical POST /v1/applications with Idempotency-Key without creating duplicate rows, and 409s on payload mismatch", async () => {
    const idemKey = `apply-${crypto.randomUUID()}`;
    const payload = {
      fullName: "Chiamaka Okafor",
      email: `chiamaka.${Date.now()}@example.test`,
      phone: "08031234567",
      city: "Port Harcourt",
      programSlug: "microsoft-office",
    };

    const first = await api("/v1/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idemKey,
        "CF-Connecting-IP": "198.51.100.41",
      },
      body: JSON.stringify(payload),
    });
    expect(first.status).toBe(201);
    expect(first.headers.get("X-Idempotent-Replay")).toBe("false");
    const firstBody = (await first.json()) as { application: { id: string; ref: string } };

    const replay = await api("/v1/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idemKey,
        "CF-Connecting-IP": "198.51.100.41",
      },
      body: JSON.stringify(payload),
    });
    expect(replay.status).toBe(201);
    expect(replay.headers.get("X-Idempotent-Replay")).toBe("true");
    const replayBody = (await replay.json()) as { application: { id: string; ref: string } };
    expect(replayBody.application.id).toBe(firstBody.application.id);
    expect(replayBody.application.ref).toBe(firstBody.application.ref);

    const countRow = await env.DB.prepare("SELECT COUNT(*) AS n FROM applications WHERE email = ?")
      .bind(payload.email)
      .first<{ n: number }>();
    expect(countRow?.n).toBe(1);

    const conflict = await api("/v1/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idemKey,
        "CF-Connecting-IP": "198.51.100.41",
      },
      body: JSON.stringify({ ...payload, programSlug: "web-design" }),
    });
    expect(conflict.status).toBe(409);
    const conflictBody = (await conflict.json()) as { error: { code: string } };
    expect(conflictBody.error.code).toBe("IDEMPOTENCY_PAYLOAD_MISMATCH");
  });
});

describe("architecture hardening: serialized per-key rate limiting", () => {
  it("prevents concurrent intra-isolate bursts from bypassing the window limit", async () => {
    const id = `burst-${crypto.randomUUID()}`;
    const outcomes = await Promise.allSettled(
      Array.from({ length: 8 }, () =>
        rateLimit(env.RATE_LIMIT, "burst-test", id, { limit: 3, windowSeconds: 60 }),
      ),
    );
    const allowed = outcomes.filter((o) => o.status === "fulfilled").length;
    const rejected = outcomes.filter(
      (o) => o.status === "rejected" && o.reason instanceof RateLimitExceeded,
    ).length;
    expect(allowed).toBe(3);
    expect(rejected).toBe(5);
  });
});

describe("architecture hardening: O(1) batched RealtimeRoom fan-out and proactive eviction", () => {
  it("validates 12 recipients in a single batched SQL query and proactively closes evicted idle sockets", async () => {
    const roomId = crypto.randomUUID();
    const now = new Date().toISOString();
    const expires = new Date(Date.now() + 86_400_000).toISOString();

    const baseUser = await env.DB.prepare(
      "SELECT id, name, role_key FROM users WHERE email = 'student@cea.ng'",
    ).first<{ id: string; name: string; role_key: string }>();
    expect(baseUser).toBeTruthy();

    await env.DB.prepare(
      "INSERT INTO realtime_rooms (id, name, kind, created_at, created_by) VALUES (?, 'Batch Room', 'chat', ?, ?)",
    )
      .bind(roomId, now, baseUser!.id)
      .run();
    await env.DB.prepare(
      "INSERT INTO chat_room_members (room_id, user_id, active, expires_at, changed_at, changed_by, operation_id) VALUES (?, ?, 1, ?, ?, ?, ?)",
    )
      .bind(roomId, baseUser!.id, expires, now, baseUser!.id, crypto.randomUUID())
      .run();

    const makePeerSocket = async () => {
      const sessionId = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, ?)",
      )
        .bind(sessionId, baseUser!.id, await sha256Hex(sessionId), expires)
        .run();
      const meta = {
        channel: "chat",
        roomId,
        sessionId,
        userId: baseUser!.id,
        userName: baseUser!.name,
        roleKey: baseUser!.role_key,
      };
      return {
        deserializeAttachment: () => meta,
        send: vi.fn(),
        close: vi.fn(),
      } as unknown as WebSocket;
    };

    const senderSocket = await makePeerSocket();
    const recipientSockets = await Promise.all(Array.from({ length: 12 }, () => makePeerSocket()));
    const allSockets = [senderSocket, ...recipientSockets];

    let prepareCount = 0;
    const spiedDb = new Proxy(env.DB, {
      get(target, prop, receiver) {
        const val = Reflect.get(target, prop, receiver);
        if (prop === "prepare" && typeof val === "function") {
          return (sql: string) => {
            prepareCount += 1;
            return val.call(target, sql);
          };
        }
        return typeof val === "function" ? val.bind(target) : val;
      },
    });

    const messageId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO realtime_messages (id, room_id, channel, user_id, user_name, body, created_at, sort_order) VALUES (?, ?, 'chat', ?, ?, 'Hello cohort!', ?, 0)",
    )
      .bind(messageId, roomId, baseUser!.id, baseUser!.name, now)
      .run();

    const doInstance = new RealtimeRoom(
      { getWebSockets: () => allSockets } as unknown as DurableObjectState,
      { ...(env as AppEnv), DB: spiedDb },
    );

    await doInstance.webSocketMessage(senderSocket, JSON.stringify({ type: "message", messageId }));

    // Sender validation (1) + message lookup (1) + batched 12-recipient validation (1) = 3 queries total (was 14!).
    expect(prepareCount).toBe(3);
    for (const sock of recipientSockets) {
      expect(sock.send).toHaveBeenCalledTimes(1);
    }

    // Proactive idle socket eviction via internal POST /evict-member
    const evictRes = await doInstance.fetch(
      new Request("https://realtime.internal/evict-member", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId, userId: baseUser!.id }),
      }),
    );
    expect(evictRes.status).toBe(200);
    for (const sock of allSockets) {
      expect(sock.close).toHaveBeenCalled();
    }
  });
});
