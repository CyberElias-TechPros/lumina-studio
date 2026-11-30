import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const DEP_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "dep_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  reports: {
    table: "dep_reports",
    columns: "id, title, detail, status",
  },
  observations: {
    table: "dep_observations",
    columns: "id, title, detail, status",
  },
  faculty: {
    table: "dep_faculty",
    columns: "id, name, courses, students, workload, rating",
  },
  cohorts: {
    table: "dep_cohorts",
    columns: "id, name, enrolled, capacity, pct, status",
  },
  programs: {
    table: "dep_programs",
    columns: "id, name, version, year, status",
  },
  events: {
    table: "dep_events",
    columns: "id, title, date_label AS dateLabel, status",
  },
  approvals: {
    table: "dep_approvals",
    columns: "id, title, requester, date_label AS dateLabel, status",
  },
};

export const departmentDashboard = new Hono<{ Bindings: AppEnv }>();
departmentDashboard.use("*", requireAuth, requireAnyRole(["department", "admin"]));
registerSortedLists(departmentDashboard, DEP_COLS);
