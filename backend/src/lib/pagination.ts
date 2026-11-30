import type { Context, Hono } from "hono";
import type { AppEnv } from "../types";
import { base64UrlDecode, base64UrlEncode } from "./crypto";

export interface Paginated<T> {
  items: T[];
  nextCursor?: string;
  total: number;
}

export interface PaginationInput {
  cursor?: string;
  limit: number;
}

export interface SortCursor {
  s: number;
  id: string;
}

export interface SortedCollectionSpec {
  table: string;
  columns: string;
}

export interface RegisterSortedListsOptions {
  /** Optional authorization / availability guard evaluated before querying. */
  beforeQuery?: (c: Context<{ Bindings: AppEnv }>, key: string) => void | Promise<void>;
  /** Optional row-ownership predicate (`sql` without leading `WHERE`, plus bound values). */
  where?: (
    c: Context<{ Bindings: AppEnv }>,
    key: string,
  ) => { sql: string; params: unknown[] } | undefined;
}

export function parsePagination(c: Context, maxLimit = 50): PaginationInput {
  const rawLimit = Number(c.req.query("limit") ?? 20);
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(Math.floor(rawLimit), 1), maxLimit)
    : 20;
  return { cursor: c.req.query("cursor"), limit };
}

export function paginate<T>(
  items: T[],
  total: number,
  cursorFor: (last: T) => string,
): Paginated<T> {
  return {
    items,
    total,
    ...(items.length > 0 ? { nextCursor: cursorFor(items[items.length - 1]!) } : {}),
  };
}

/** Encode composite `(sort_order, id)` cursor for stable keyset pagination. */
export function encodeSortCursor(sortOrder: number, id: string): string {
  return base64UrlEncode(JSON.stringify({ s: Number(sortOrder) || 0, id: String(id) }));
}

/**
 * Decode a composite `(sort_order, id)` cursor.
 * Returns `{ kind: "composite", s, id }`, `{ kind: "legacy_id", id }` for older
 * plain-id cursors, or `null` when malformed.
 */
export function decodeSortCursor(
  raw: string | undefined,
): { kind: "composite"; s: number; id: string } | { kind: "legacy_id"; id: string } | null {
  if (!raw) return null;
  const decoded = base64UrlDecode(raw);
  if (!decoded) return null;
  if (decoded.startsWith("{")) {
    try {
      const parsed = JSON.parse(decoded) as { s?: unknown; id?: unknown };
      if (
        typeof parsed.s === "number" &&
        Number.isFinite(parsed.s) &&
        typeof parsed.id === "string"
      ) {
        return { kind: "composite", s: parsed.s, id: parsed.id };
      }
    } catch {
      /* fall through to legacy plain id */
    }
  }
  return { kind: "legacy_id", id: decoded };
}

/**
 * Execute a composite keyset-paginated query ordered by `(sort_order ASC, id ASC)`.
 * Fixes the classic `WHERE id > ? ORDER BY sort_order ASC, id ASC` bug that silently
 * drops rows whose UUID/string `id` sorts lexicographically earlier than the previous
 * page's last `id` despite having a larger `sort_order`. Also fetches `limit + 1`
 * rows so `nextCursor` is emitted if and only if another page actually exists.
 */
export async function querySortedTable<T extends Record<string, unknown>>(
  db: D1Database,
  spec: SortedCollectionSpec,
  input: PaginationInput,
  filter?: { sql: string; params: unknown[] },
): Promise<Paginated<T>> {
  const baseWhere = filter?.sql ? ` WHERE (${filter.sql})` : "";
  const baseParams = filter?.params ?? [];

  const totalRow = await db
    .prepare(`SELECT COUNT(*) AS n FROM ${spec.table}${baseWhere}`)
    .bind(...baseParams)
    .first<{ n: number }>();

  let cursorTuple: { s: number; id: string } | null = null;
  const parsedCursor = decodeSortCursor(input.cursor);
  if (parsedCursor?.kind === "composite") {
    cursorTuple = { s: parsedCursor.s, id: parsedCursor.id };
  } else if (parsedCursor?.kind === "legacy_id") {
    const anchor = await db
      .prepare(`SELECT sort_order AS s FROM ${spec.table} WHERE id = ?`)
      .bind(parsedCursor.id)
      .first<{ s: number }>();
    cursorTuple = { s: Number(anchor?.s ?? 0), id: parsedCursor.id };
  }

  const cursorPredicate = cursorTuple
    ? `${baseWhere ? " AND" : " WHERE"} (sort_order > ? OR (sort_order = ? AND id > ?))`
    : "";
  const cursorParams = cursorTuple ? [cursorTuple.s, cursorTuple.s, cursorTuple.id] : [];

  const rows = await db
    .prepare(
      `SELECT sort_order AS __sort_order, ${spec.columns}
       FROM ${spec.table}${baseWhere}${cursorPredicate}
       ORDER BY sort_order ASC, id ASC
       LIMIT ?`,
    )
    .bind(...baseParams, ...cursorParams, input.limit + 1)
    .all<T & { id: unknown; __sort_order: number }>();

  const hasMore = rows.results.length > input.limit;
  const slice = hasMore ? rows.results.slice(0, input.limit) : rows.results;
  const lastRow = slice[slice.length - 1];
  const nextCursor =
    hasMore && lastRow
      ? encodeSortCursor(Number(lastRow.__sort_order ?? 0), String(lastRow.id))
      : undefined;

  const items = slice.map((row) => {
    const { __sort_order: _omit, ...clean } = row;
    return clean as unknown as T;
  });

  return {
    items,
    total: totalRow?.n ?? 0,
    ...(nextCursor ? { nextCursor } : {}),
  };
}

/** Register standard GET `/:collection` keyset-paginated endpoints on a Hono router. */
export function registerSortedLists(
  router: Hono<{ Bindings: AppEnv }>,
  collections: Record<string, SortedCollectionSpec>,
  options: RegisterSortedListsOptions = {},
): void {
  for (const [key, spec] of Object.entries(collections)) {
    router.get(`/${key}`, async (c) => {
      if (options.beforeQuery) await options.beforeQuery(c, key);
      const pagination = parsePagination(c);
      const filter = options.where?.(c, key);
      const page = await querySortedTable(c.env.DB, spec, pagination, filter);
      return c.json(page);
    });
  }
}
