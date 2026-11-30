import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const HR_TRN_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "hr_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  programs: {
    table: "hr_programs",
    columns: "id, name, detail, status",
  },
};

export const hrTrainingDashboard = new Hono<{ Bindings: AppEnv }>();
hrTrainingDashboard.use("*", requireAuth, requireAnyRole(["hr", "admin"]));
registerSortedLists(hrTrainingDashboard, HR_TRN_COLS);
