import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const GOVT_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "govt_overview",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  calendar: {
    table: "govt_calendar",
    columns: "id, title, date_label AS dateLabel, status",
  },
  changes: {
    table: "govt_changes",
    columns: "id, title, detail, status",
  },
  documents: {
    table: "govt_docs",
    columns: "id, title, version_label AS versionLabel, status",
  },
  facts: {
    table: "govt_facts",
    columns: "id, label, value",
  },
  reports: {
    table: "govt_reports",
    columns: "id, title, detail, status",
  },
  threads: {
    table: "govt_threads",
    columns: "id, title, from_label AS fromLabel, time_label AS timeLabel, status",
  },
  checks: {
    table: "govt_checks",
    columns: "id, title, detail, status",
  },
  audits: {
    table: "govt_audits",
    columns: "id, title, detail, status",
  },
  filings: {
    table: "govt_filings",
    columns: "id, title, detail, status",
  },
  courses: {
    table: "govt_courses",
    columns: "id, title, detail, status",
  },
};

export const governmentDashboard = new Hono<{ Bindings: AppEnv }>();
governmentDashboard.use("*", requireAuth, requireAnyRole(["government", "admin"]));
registerSortedLists(governmentDashboard, GOVT_COLS);
