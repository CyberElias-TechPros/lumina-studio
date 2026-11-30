import { Hono } from "hono";
import { cors } from "hono/cors";
import { sendError } from "./lib/errors";
import type { AppEnv } from "./types";
import { rbacGuard } from "./lib/rbac";
import { corsOrigin } from "./lib/origin";
import { flags } from "./routes/flags";
import { contact } from "./routes/contact";
import { auth } from "./routes/auth";
import { programs } from "./routes/programs";
import { applications } from "./routes/applications";
import { enrollments } from "./routes/enrollments";
import { courses } from "./routes/courses";
import { dashboard } from "./routes/dashboard";
import { assignments } from "./routes/assignments";
import { assessments } from "./routes/assessments";
import { calendar } from "./routes/calendar";
import { messages } from "./routes/messages";
import { instructor } from "./routes/instructor";
import { attendance } from "./routes/attendance";
import { hr } from "./routes/hr";
import { finance } from "./routes/finance";
import { admin } from "./routes/admin";
import { notifications } from "./routes/notifications";
import { certificates } from "./routes/certificates";
import { payments } from "./routes/payments";
import { shop } from "./routes/shop";
import { gadgets } from "./routes/gadgets";
import { recruitment } from "./routes/recruitment";
import { marketing } from "./routes/marketing";
import { design } from "./routes/design";
import { localization } from "./routes/localization";
import { realtime } from "./routes/realtime";
import { live } from "./routes/live";
import { uploads } from "./routes/uploads";
import { ai } from "./routes/ai";
import { assistant } from "./routes/assistant";
import { cohorts } from "./routes/cohorts";
import { compliance } from "./routes/compliance";
import { schools } from "./routes/schools";
import { businessIntake } from "./routes/businessIntake";
import { push } from "./routes/push";
import { nativePush } from "./routes/native-push";
import { library } from "./routes/library";
import { parent } from "./routes/parent";
import { invitations } from "./routes/invitations";
import { mentor } from "./routes/mentor";
import { mentorDashboard } from "./routes/mentorDashboard";
import { internDashboard } from "./routes/internDashboard";
import { supplierDashboard, partnerDashboard } from "./routes/supplierPartner";
import { volunteerDashboard, receptionistDashboard } from "./routes/volunteerReceptionist";
import { governmentDashboard } from "./routes/governmentDashboard";
import { behavioralDashboard } from "./routes/behavioralDashboard";
import { productMarketingDashboard } from "./routes/productMarketingDashboard";
import { alumniDashboard } from "./routes/alumniDashboard";
import { devDashboard } from "./routes/devDashboard";
import { growthDashboard } from "./routes/growthDashboard";
import { conversionCopyDashboard } from "./routes/conversionCopyDashboard";
import { departmentDashboard } from "./routes/departmentDashboard";
import { ngoDashboard } from "./routes/ngoDashboard";
import { clientDashboard } from "./routes/clientDashboard";
import { adminSystemsDashboard } from "./routes/adminSystemsDashboard";
import { directorDashboard } from "./routes/directorDashboard";
import { instructorExtrasDashboard } from "./routes/instructorExtrasDashboard";
import { admissionsExtrasDashboard } from "./routes/admissionsExtrasDashboard";
import { parentExtrasDashboard } from "./routes/parentExtrasDashboard";
import { hrTrainingDashboard } from "./routes/hrTrainingDashboard";
import { studentSelfDashboard } from "./routes/studentSelfDashboard";
import { ops } from "./routes/ops";
import { it } from "./routes/it";
import { account } from "./routes/account";
import { system } from "./routes/system";
import { portal } from "./routes/portal";
import { handleScheduled } from "./jobs/scheduled";
import { emitWideEvent, instrumentD1, reportError, type D1Telemetry } from "./lib/monitoring";
import { ApiError } from "./lib/errors";
import { RealtimeRoom } from "./durable/realtime-room";

export { RealtimeRoom };

const app = new Hono<{
  Bindings: AppEnv;
  Variables: { d1Stats?: D1Telemetry; errorCode?: string };
}>();

// Baseline browser hardening + canonical wide-event observability at the API boundary.
app.use("*", async (c, next) => {
  const startedAt = performance.now();
  const requestId = c.req.header("x-request-id")?.slice(0, 128) || crypto.randomUUID();
  c.header("x-request-id", requestId);
  c.header("X-Content-Type-Options", "nosniff");
  c.header("Referrer-Policy", "no-referrer");
  c.header("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  let d1Stats: D1Telemetry = { queries: 0, durationMs: 0 };
  if (c.env?.DB) {
    const instrumented = instrumentD1(c.env.DB);
    d1Stats = instrumented.stats;
    c.env = { ...c.env, DB: instrumented.db };
    c.set("d1Stats", d1Stats);
  }

  try {
    await next();
  } finally {
    const durationMs = Math.round((performance.now() - startedAt) * 100) / 100;
    const authUser = c.get("authUser" as never) as { id?: string; roleKey?: string } | undefined;
    c.header(
      "Server-Timing",
      `total;dur=${durationMs}, d1;dur=${Math.round(d1Stats.durationMs * 100) / 100};desc="${d1Stats.queries}q"`,
    );
    emitWideEvent(
      {
        event: "api.request",
        ts: new Date().toISOString(),
        env: c.env?.APP_ENV || "production",
        requestId,
        method: c.req.method,
        path: new URL(c.req.url).pathname,
        status: c.res?.status ?? 500,
        durationMs,
        d1Queries: d1Stats.queries,
        d1Ms: Math.round(d1Stats.durationMs * 100) / 100,
        ...(authUser?.id ? { userId: authUser.id } : {}),
        ...(authUser?.roleKey ? { roleKey: authUser.roleKey } : {}),
        ...(c.get("errorCode") ? { errorCode: c.get("errorCode") } : {}),
        ...(c.res?.headers.get("X-Idempotent-Replay") === "true" ? { idempotentReplay: true } : {}),
      },
      c.env?.APP_ENV,
    );
  }
});

app.use(
  "*",
  cors({
    origin: (origin, c) => corsOrigin(origin, c.env),
    allowHeaders: ["Content-Type", "Authorization", "Idempotency-Key", "X-Request-Id"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
    exposeHeaders: ["Retry-After", "X-Request-Id", "X-Idempotent-Replay", "Server-Timing"],
    maxAge: 86_400,
  }),
);

const v1 = new Hono<{ Bindings: AppEnv }>();
v1.use("*", rbacGuard);
v1.route("/auth", auth);
v1.route("/programs", programs);
v1.route("/applications", applications);
v1.route("/enrollments", enrollments);
v1.route("/courses", courses);
v1.route("/dashboard", dashboard);
v1.route("/assignments", assignments);
v1.route("/assessments", assessments);
v1.route("/calendar", calendar);
v1.route("/messages", messages);
v1.route("/instructor", instructor);
v1.route("/attendance", attendance);
v1.route("/hr", hr);
v1.route("/", finance);
v1.route("/admin", admin);
v1.route("/notifications", notifications);
v1.route("/certificates", certificates);
v1.route("/payments", payments);
v1.route("/shop", shop);
v1.route("/gadgets", gadgets);
v1.route("/recruitment", recruitment);
v1.route("/marketing", marketing);
v1.route("/design", design);
v1.route("/localization", localization);
v1.route("/realtime", realtime);
v1.route("/live", live);
v1.route("/uploads", uploads);
v1.route("/ai", ai);
/* Public site assistant — no session, own rate limits (see routes/assistant.ts). */
v1.route("/assistant", assistant);
v1.route("/cohorts", cohorts);
v1.route("/compliance", compliance);
v1.route("/schools", schools);
v1.route("/business-intake", businessIntake);
v1.route("/push/devices", nativePush);
v1.route("/push", push);
v1.route("/flags", flags);
v1.route("/contact", contact);
v1.route("/library", library);
v1.route("/parent", parent);
v1.route("/invitations", invitations);
v1.route("/mentor", mentor);
v1.route("/mentor-dashboard", mentorDashboard);
v1.route("/intern-dashboard", internDashboard);
v1.route("/supplier-dashboard", supplierDashboard);
v1.route("/partner-dashboard", partnerDashboard);
v1.route("/volunteer-dashboard", volunteerDashboard);
v1.route("/receptionist-dashboard", receptionistDashboard);
v1.route("/government-dashboard", governmentDashboard);
v1.route("/behavioral-dashboard", behavioralDashboard);
v1.route("/product-marketing-dashboard", productMarketingDashboard);
v1.route("/alumni-dashboard", alumniDashboard);
v1.route("/dev-dashboard", devDashboard);
v1.route("/growth-dashboard", growthDashboard);
v1.route("/conversion-copy-dashboard", conversionCopyDashboard);
v1.route("/department-dashboard", departmentDashboard);
v1.route("/ngo-dashboard", ngoDashboard);
v1.route("/client-dashboard", clientDashboard);
v1.route("/admin-systems-dashboard", adminSystemsDashboard);
v1.route("/director-dashboard", directorDashboard);
v1.route("/instructor-extras-dashboard", instructorExtrasDashboard);
v1.route("/admissions-extras-dashboard", admissionsExtrasDashboard);
v1.route("/parent-extras-dashboard", parentExtrasDashboard);
v1.route("/hr-training-dashboard", hrTrainingDashboard);
v1.route("/student-self-dashboard", studentSelfDashboard);
v1.route("/ops", ops);
v1.route("/it", it);
v1.route("/account", account);
v1.route("/system", system);
v1.route("/portal", portal);

/** Uptime + DB reachability check for deployment probes. */
v1.get("/health", async (c) => {
  await c.env.DB.prepare("SELECT 1").first();
  return c.json({
    ok: true,
    time: new Date().toISOString(),
    db: "ok",
    revision: c.env.DEPLOY_COMMIT ?? "unknown",
  });
});

app.route("/v1", v1);

app.notFound((c) => c.json({ error: { code: "NOT_FOUND", message: "Not found." } }, 404));
app.onError((err, c) => {
  c.set("errorCode", err instanceof ApiError ? err.code : err.name || "INTERNAL_ERROR");
  // Report unexpected failures (not client errors) when SENTRY_DSN is set.
  const expected = err instanceof ApiError && err.status < 500;
  if (!expected && err.name !== "RateLimitExceeded" && err.name !== "ZodError") {
    const task = reportError(c.env, err, {
      requestId: c.res.headers.get("x-request-id") ?? undefined,
      method: c.req.method,
      path: new URL(c.req.url).pathname,
    });
    try {
      c.executionCtx.waitUntil(task);
    } catch {
      /* no execution context (tests) */
    }
  }
  return sendError(c, err);
});

export default {
  fetch: app.fetch,
  scheduled(controller: ScheduledController, env: AppEnv, ctx: ExecutionContext) {
    ctx.waitUntil(handleScheduled(controller, env));
  },
} satisfies ExportedHandler<AppEnv>;

export { app };
