import type { AppEnv } from "../types";

interface WsMeta {
  channel: string;
  userId: string;
  userName: string;
  sessionId: string;
  roleKey: string;
  roomId: string;
}

interface BroadcastRequestBody {
  messageId?: unknown;
  roomId?: unknown;
  authorUserId?: unknown;
}

interface EvictRequestBody {
  roomId?: unknown;
  userId?: unknown;
}

const MAX_RECENT_MESSAGES = 512;
const SQL_BATCH_SIZE = 80;

/**
 * RealtimeRoom — one Durable Object per chat room / live class, keyed by
 * `chat:<roomId>` or `live:<classId>`.
 *
 * Architectural guarantees:
 * - O(1) batched SQL session + membership verification across all connected
 *   recipients per broadcast (replacing the former O(N) sequential per-peer D1
 *   round-trip loop).
 * - Server-driven fan-out via internal `POST /broadcast` from the Hono REST
 *   mutation handler, with bounded message-ID deduplication so client WebSocket
 *   echoes never double-deliver.
 * - Proactive idle-socket eviction via internal `POST /evict-member` when an
 *   administrator revokes room membership.
 */
export class RealtimeRoom {
  private recentBroadcastIds = new Set<string>();

  constructor(
    private state: DurableObjectState,
    private env: AppEnv,
  ) {}

  private rememberBroadcast(messageId: string): boolean {
    if (this.recentBroadcastIds.has(messageId)) return false;
    this.recentBroadcastIds.add(messageId);
    if (this.recentBroadcastIds.size > MAX_RECENT_MESSAGES) {
      const oldest = this.recentBroadcastIds.values().next().value;
      if (oldest !== undefined) this.recentBroadcastIds.delete(oldest);
    }
    return true;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/broadcast") {
      const payload = (await request.json().catch(() => null)) as BroadcastRequestBody | null;
      if (
        !payload ||
        typeof payload.messageId !== "string" ||
        !payload.messageId ||
        payload.messageId.length > 100 ||
        typeof payload.roomId !== "string" ||
        !payload.roomId ||
        typeof payload.authorUserId !== "string" ||
        !payload.authorUserId
      ) {
        return Response.json({ error: "Invalid broadcast payload" }, { status: 400 });
      }
      const delivered = await this.fanOutPersistedChatMessage(
        payload.messageId,
        payload.roomId,
        payload.authorUserId,
        undefined,
      );
      return Response.json({ ok: true, delivered });
    }

    if (request.method === "POST" && url.pathname === "/evict-member") {
      const payload = (await request.json().catch(() => null)) as EvictRequestBody | null;
      if (!payload || typeof payload.roomId !== "string" || typeof payload.userId !== "string") {
        return Response.json({ error: "Invalid eviction payload" }, { status: 400 });
      }
      let closed = 0;
      for (const peer of this.state.getWebSockets()) {
        const meta = (peer.deserializeAttachment() ?? {}) as Partial<WsMeta>;
        if (meta.roomId === payload.roomId && meta.userId === payload.userId) {
          this.closeSocket(peer);
          closed += 1;
        }
      }
      return Response.json({ ok: true, closed });
    }

    const upgrade = request.headers.get("upgrade")?.toLowerCase() === "websocket";
    if (!upgrade) {
      return Response.json({ connected: this.state.getWebSockets().length });
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    const meta: WsMeta = {
      channel: url.searchParams.get("channel") ?? "chat",
      userId: request.headers.get("x-cea-user-id") ?? "unknown",
      userName: request.headers.get("x-cea-user-name") ?? "Guest",
      sessionId: request.headers.get("x-cea-session-id") ?? "",
      roleKey: request.headers.get("x-cea-role-key") ?? "",
      roomId: request.headers.get("x-cea-room-id") ?? "",
    };
    if (!(await this.sessionValid(meta)))
      return Response.json({ error: "Session unavailable" }, { status: 401 });
    this.state.acceptWebSocket(server);
    server.serializeAttachment(meta);
    server.send(
      JSON.stringify({
        type: "connected",
        channel: meta.channel,
        users: this.state.getWebSockets().length,
      }),
    );
    return new Response(null, { status: 101, webSocket: client });
  }

  private hasCompleteChatMeta(meta: Partial<WsMeta>): meta is WsMeta {
    return Boolean(
      meta.sessionId && meta.userId && meta.roleKey && meta.channel === "chat" && meta.roomId,
    );
  }

  private async sessionValid(meta: Partial<WsMeta>): Promise<boolean> {
    if (!this.hasCompleteChatMeta(meta)) return false;
    const validIds = await this.batchValidateChatSessions(meta.roomId, [meta]);
    return validIds.has(meta.sessionId);
  }

  /**
   * Validate an entire room's peer sessions + active memberships in O(1) batched
   * D1 SQL queries instead of O(N) sequential queries per WebSocket frame.
   */
  private async batchValidateChatSessions(roomId: string, metas: WsMeta[]): Promise<Set<string>> {
    const valid = new Set<string>();
    if (metas.length === 0) return valid;

    const uniqueSessionIds = [...new Set(metas.map((m) => m.sessionId))];
    const now = new Date().toISOString();
    const rowsById = new Map<string, { user_id: string; role_key: string }>();

    try {
      for (let i = 0; i < uniqueSessionIds.length; i += SQL_BATCH_SIZE) {
        const chunk = uniqueSessionIds.slice(i, i + SQL_BATCH_SIZE);
        const placeholders = chunk.map(() => "?").join(", ");
        const res = await this.env.DB.prepare(
          `SELECT s.id AS session_id, s.user_id, u.role_key
           FROM sessions s
           JOIN users u ON u.id = s.user_id
           JOIN chat_room_members m ON m.user_id = s.user_id AND m.room_id = ?
           WHERE s.id IN (${placeholders})
             AND u.status = 'active'
             AND s.revoked_at IS NULL
             AND s.mfa_pending = 0
             AND s.expires_at > ?
             AND m.active = 1
             AND m.expires_at > ?`,
        )
          .bind(roomId, ...chunk, now, now)
          .all<{ session_id: string; user_id: string; role_key: string }>();

        for (const row of res.results) {
          rowsById.set(row.session_id, { user_id: row.user_id, role_key: row.role_key });
        }
      }
    } catch {
      return new Set<string>();
    }

    for (const meta of metas) {
      const dbMatch = rowsById.get(meta.sessionId);
      if (dbMatch && dbMatch.user_id === meta.userId && dbMatch.role_key === meta.roleKey) {
        valid.add(meta.sessionId);
      }
    }
    return valid;
  }

  private closeSocket(ws: WebSocket): void {
    try {
      ws.close(1008, "Session unavailable");
    } catch {
      /* already closed */
    }
  }

  private async fanOutPersistedChatMessage(
    messageId: string,
    roomId: string,
    authorUserId: string,
    senderSocket: WebSocket | undefined,
  ): Promise<number> {
    let saved: { id: string; body: string; user_name: string; created_at: string } | null;
    try {
      saved = await this.env.DB.prepare(
        "SELECT id, body, user_name, created_at FROM realtime_messages WHERE id = ? AND room_id = ? AND channel = 'chat' AND user_id = ?",
      )
        .bind(messageId, roomId, authorUserId)
        .first();
    } catch {
      return 0;
    }
    if (!saved) return 0;

    // Deduplicate if both server-side POST broadcast and client WS echo fire for the same ID.
    if (!this.rememberBroadcast(saved.id)) return 0;

    const peers = this.state.getWebSockets().filter((peer) => peer !== senderSocket);
    if (peers.length === 0) return 0;

    const candidatePeers: Array<{ peer: WebSocket; meta: WsMeta }> = [];
    for (const peer of peers) {
      const recipient = (peer.deserializeAttachment() ?? {}) as Partial<WsMeta>;
      if (!this.hasCompleteChatMeta(recipient) || recipient.roomId !== roomId) {
        this.closeSocket(peer);
        continue;
      }
      // Skip echoing back to the sender's own socket when triggered by server-side REST broadcast
      if (!senderSocket && recipient.userId === authorUserId) continue;
      candidatePeers.push({ peer, meta: recipient });
    }

    if (candidatePeers.length === 0) return 0;

    const validSessions = await this.batchValidateChatSessions(
      roomId,
      candidatePeers.map((c) => c.meta),
    );

    const envelope = JSON.stringify({
      type: "message",
      id: saved.id,
      body: saved.body,
      channel: "chat",
      user: { id: authorUserId, name: saved.user_name },
      at: saved.created_at,
    });

    let delivered = 0;
    for (const { peer, meta } of candidatePeers) {
      if (!validSessions.has(meta.sessionId)) {
        this.closeSocket(peer);
        continue;
      }
      try {
        peer.send(envelope);
        delivered += 1;
      } catch {
        /* peer dropped mid-send */
      }
    }
    return delivered;
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const meta = (ws.deserializeAttachment() ?? {}) as Partial<WsMeta>;
    if (!(await this.sessionValid(meta)) || !this.hasCompleteChatMeta(meta)) {
      this.closeSocket(ws);
      return;
    }
    if (typeof message !== "string" || message.length > 20_000) return;
    let payload: unknown;
    try {
      payload = JSON.parse(message);
    } catch {
      return;
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return;
    const frame = payload as Record<string, unknown>;
    if (
      frame.type !== "message" ||
      typeof frame.messageId !== "string" ||
      frame.messageId.length > 100
    )
      return;

    await this.fanOutPersistedChatMessage(frame.messageId, meta.roomId, meta.userId, ws);
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    try {
      ws.close();
    } catch {
      /* already closed */
    }
  }
}
