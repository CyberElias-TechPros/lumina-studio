import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const DIR_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "dir_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  okrs: {
    table: "dir_okrs",
    columns: "id, objective_label AS objectiveLabel, kr_label AS krLabel, pct",
  },
  branches: {
    table: "dir_branches",
    columns: "id, name, utilization, cost, status",
  },
  modules: {
    table: "dir_modules",
    columns: "id, name, detail",
  },
  saved: {
    table: "dir_saved",
    columns: "id, name, detail",
  },
};

export const directorDashboard = new Hono<{ Bindings: AppEnv }>();
directorDashboard.use("*", requireAuth, requireAnyRole(["director", "admin"]));
registerSortedLists(directorDashboard, DIR_COLS);
