import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const GRW_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "grw_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  simulations: {
    table: "grw_simulations",
    columns: "id, name, spend, conversion_pct AS conversionPct, learners, cac, revenue",
  },
  funnel: {
    table: "grw_funnel",
    columns: "id, name, visitors, percentage, delta",
  },
  experiments: {
    table: "grw_experiments",
    columns: "id, title, hypothesis, variant, result, status",
  },
  cohorts: {
    table: "grw_cohorts",
    columns: "id, name, w1, w2, w3, w4, w5, w6",
  },
  channels: {
    table: "grw_channels",
    columns: "id, name, cac, ltv, roas, spend",
  },
  referrals: {
    table: "grw_referrals",
    columns: "id, name, reward, invites, conversions, paid_out AS paidOut, status",
  },
  seo: {
    table: "grw_seo",
    columns: "id, keyword, volume, rank, trend, priority",
  },
};

export const growthDashboard = new Hono<{ Bindings: AppEnv }>();
growthDashboard.use("*", requireAuth, requireAnyRole(["growth", "admin"]));
registerSortedLists(growthDashboard, GRW_COLS);
