import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";
import { ApiError } from "../lib/errors";

const INS_EXT_COLS: Record<string, { table: string; columns: string }> = {
  overview: {
    table: "ins_hub",
    columns: "id, metric, value_label AS valueLabel, delta",
  },
  classes: {
    table: "ins_classes",
    columns: "id, time_label AS timeLabel, title, place",
  },
  announcements: {
    table: "ins_announcements",
    columns: "id, title, audience, date_label AS dateLabel, pinned, status",
  },
  queue: {
    table: "ins_queue",
    columns: "id, student, item, course, submitted, due",
  },
  revisions: {
    table: "ins_revisions",
    columns: "id, version, title, author, date_label AS dateLabel",
  },
};

export const instructorExtrasDashboard = new Hono<{ Bindings: AppEnv }>();
instructorExtrasDashboard.use("*", requireAuth, requireAnyRole(["admin", "instructor"]));
registerSortedLists(instructorExtrasDashboard, INS_EXT_COLS, {
  beforeQuery(c) {
    // These legacy tables have no ownership model. Do not expose them to
    // individual users until a verified relationship is available.
    if (c.get("authUser").roleKey !== "admin") {
      throw new ApiError(
        503,
        "INSTRUCTOR_DATA_UNAVAILABLE",
        "Instructor workspace details are unavailable until instructor-specific records are connected.",
      );
    }
  },
});
