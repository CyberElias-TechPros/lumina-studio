import { Hono } from "hono";
import type { AppEnv } from "../types";
import { registerSortedLists } from "../lib/pagination";
import { requireAuth, requireAnyRole } from "../lib/auth";
import { ApiError } from "../lib/errors";

const PAR_EXT_COLS: Record<string, { table: string; columns: string }> = {
  contacts: {
    table: "par_contacts",
    columns: "id, name, role, kind",
  },
  meetings: {
    table: "par_meetings",
    columns: "id, title, date_label AS dateLabel, status",
  },
};

export const parentExtrasDashboard = new Hono<{ Bindings: AppEnv }>();
parentExtrasDashboard.use("*", requireAuth, requireAnyRole(["parent", "admin"]));
registerSortedLists(parentExtrasDashboard, PAR_EXT_COLS, {
  beforeQuery(c) {
    // These legacy tables have no ownership model. Do not expose them to
    // individual users until a verified relationship is available.
    if (c.get("authUser").roleKey !== "admin") {
      throw new ApiError(
        503,
        "PARENT_DATA_UNAVAILABLE",
        "Parent communication details are unavailable until family-specific records are connected.",
      );
    }
  },
});
