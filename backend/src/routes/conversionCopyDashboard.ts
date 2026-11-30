import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";

const CCP_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "ccp_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  assets: {
    table: "ccp_assets",
    columns: "id, title, category, variants, last_used AS lastUsed, status",
  },
  rules: {
    table: "ccp_rules",
    columns: "id, name, category, detail, status",
  },
  sequences: {
    table: "ccp_sequences",
    columns: "id, title, emails, open_rate AS openRate, click_rate AS clickRate, status",
  },
  briefs: {
    table: "ccp_briefs",
    columns: "id, title, requester, date_label AS dateLabel, status",
  },
  analytics: {
    table: "ccp_analytics",
    columns: "id, stage, visits, conversion, delta",
  },
  ads: {
    table: "ccp_ads",
    columns: "id, name, channel, ctr, variants, status",
  },
  tests: {
    table: "ccp_tests",
    columns: "id, title, result, status",
  },
  sections: {
    table: "ccp_sections",
    columns: "id, title, copy, conversion, status",
  },
};

export const conversionCopyDashboard = new Hono<{ Bindings: AppEnv }>();
conversionCopyDashboard.use("*", requireAuth, requireAnyRole(["conversion-copy", "admin"]));
registerSortedLists(conversionCopyDashboard, CCP_COLS);
