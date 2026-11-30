import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const ADM_EXT_COLS: Record<string, { table: string; columns: string }> = {
  docOverview: {
    table: "adm_doc_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  checks: {
    table: "adm_doc_checks",
    columns: "id, name, detail, status",
  },
  commOverview: {
    table: "adm_comm_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  templates: {
    table: "adm_comm_templates",
    columns: "id, title, usage, status",
  },
};

export const admissionsExtrasDashboard = new Hono<{ Bindings: AppEnv }>();
admissionsExtrasDashboard.use("*", requireAuth, requireAnyRole(["admissions", "admin"]));
registerSortedLists(admissionsExtrasDashboard, ADM_EXT_COLS);
