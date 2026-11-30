import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";
import { z } from "zod";
import { parseBody } from "../lib/validate";
import { ApiError } from "../lib/errors";

const CLI_COLS: Record<string, { table: string; columns: string }> = {
  tickets: {
    table: "cli_tickets",
    columns: "id, title, description, reference, date_label AS dateLabel, sla, status",
  },
  proposals: {
    table: "cli_proposals",
    columns: "id, title, amount, scope, status",
  },
  documents: {
    table: "cli_documents",
    columns: "id, title, type, size, updated, status",
  },
  contracts: {
    table: "cli_contracts",
    columns: "id, name, reference, amount, date_label AS dateLabel, status",
  },
  invoices: {
    table: "cli_invoices",
    columns: "id, title, reference, amount, status",
  },
  threads: {
    table: "cli_threads",
    columns: "id, title, from_label AS fromLabel, time_label AS timeLabel, status",
  },
  milestones: {
    table: "cli_milestones",
    columns: "id, title, date_label AS dateLabel, status",
  },
  tasks: {
    table: "cli_tasks",
    columns: "id, title, kind, detail, status",
  },
};

export const clientDashboard = new Hono<{ Bindings: AppEnv }>();
clientDashboard.use("*", requireAuth, requireAnyRole(["client", "admin"]));
registerSortedLists(clientDashboard, CLI_COLS, {
  beforeQuery(c, key) {
    // The legacy collections have no client/project ownership columns. Until
    // those are modelled, returning them to clients would expose other clients.
    if (key !== "tickets" && c.get("authUser").roleKey !== "admin") {
      throw new ApiError(
        503,
        "CLIENT_DATA_UNAVAILABLE",
        "This workspace is unavailable until client-specific records are connected.",
      );
    }
  },
  where(c, key) {
    const user = c.get("authUser");
    if (key === "tickets" && user.roleKey !== "admin") {
      return { sql: "client_id = ?", params: [user.id] };
    }
    return undefined;
  },
});

const ticketSchema = z.object({
  title: z.string().trim().min(1, "Ticket title is required.").max(200),
  description: z.string().trim().max(1_000).optional(),
});

/** Client/admin: create a support ticket owned by the current portal account. */
clientDashboard.post("/tickets", async (c) => {
  const input = await parseBody(c, ticketSchema);
  const id = `cli-ticket-${crypto.randomUUID()}`;
  const reference = `TK-${String(Date.now()).slice(-6)}`;
  const dateLabel = new Date().toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
  });
  await c.env.DB.prepare(
    `INSERT INTO cli_tickets (id, title, description, reference, date_label, sla, status, sort_order, client_id)
     VALUES (?, ?, ?, ?, ?, 'SLA: 24h', 'Open', ?, ?)`,
  )
    .bind(
      id,
      input.title,
      input.description ?? "",
      reference,
      dateLabel,
      Date.now(),
      c.get("authUser").id,
    )
    .run();
  return c.json(
    {
      ticket: {
        id,
        title: input.title,
        description: input.description ?? "",
        reference,
        dateLabel,
        sla: "SLA: 24h",
        status: "Open",
      },
    },
    201,
  );
});
