"use client";

import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link, useNavigate } from "@/lib/next-compat/router";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, FileText, MessageSquare } from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { QueryState } from "@/components/ui/query-state";
import { useSession } from "@/lib/auth/session";
import { getRoleHomePath, resolveRoleKey } from "@/data/rbac";
import { useStudentDashboard } from "@/lib/query/dashboard";
import type { StudentDashboard } from "@/lib/api/dashboard";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "My learning — Cyber Elias Academy" },
      {
        name: "description",
        content: "Open your lessons, assignments, messages and class dates.",
      },
    ],
  }),
  component: Dashboard,
});

/** Read the visitor's time in the browser, after the server has rendered. */
function useGreeting(): string {
  const [greeting, setGreeting] = useState("Hello");
  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening");
  }, []);
  return greeting;
}

function Dashboard() {
  const { data, isPending } = useSession();
  const navigate = useNavigate();
  const greeting = useGreeting();
  const role = resolveRoleKey(data?.user.roleKey);
  const homePath = getRoleHomePath(role);
  const shouldOpenRoleHome = !isPending && homePath !== "/app";
  const name = data?.user.name?.split(" ")[0] ?? "there";
  const studentDashboardQuery = useStudentDashboard(
    !isPending && role === "student" && Boolean(data?.user),
  );

  useEffect(() => {
    if (shouldOpenRoleHome) void navigate({ to: homePath });
  }, [homePath, navigate, shouldOpenRoleHome]);

  if (isPending || shouldOpenRoleHome) {
    return (
      <AppShell title="Opening your home" subtitle="Taking you to the right pages.">
        <p
          className="text-muted-foreground flex min-h-64 items-center justify-center"
          role="status"
        >
          {isPending ? "Loading your account…" : "Opening your pages…"}
        </p>
      </AppShell>
    );
  }

  return (
    <AppShell title={`${greeting}, ${name}`} subtitle="Choose one thing to do next.">
      <div className="mx-auto max-w-4xl">
        <QueryState<StudentDashboard>
          query={studentDashboardQuery}
          loading={
            <p className="text-muted-foreground flex min-h-48 items-center" role="status">
              Loading your next step…
            </p>
          }
          error={{ title: "Your learning details are not available right now" }}
          empty={{
            title: "No learning details yet",
            description: "Open My lessons to see what you can learn next.",
          }}
        >
          {(dashboard) => {
            const nextCourse = dashboard.courses.find((course) => course.nextUp);
            const nextStep = dashboard.nextDeadline
              ? {
                  title: dashboard.nextDeadline.title,
                  detail: `Due ${dashboard.nextDeadline.due}`,
                  action: "Open my assignment",
                  to: "/app/assignments",
                }
              : nextCourse
                ? {
                    title: nextCourse.title,
                    detail: nextCourse.nextUp ?? "Continue your next lesson.",
                    action: "Continue my lesson",
                    to: "/app/learn",
                  }
                : {
                    title: "Start your first lesson",
                    detail: "Open your lessons to see what to do first.",
                    action: "Open my lessons",
                    to: "/app/learn",
                  };

            return (
              <>
                <section
                  aria-labelledby="next-step-heading"
                  className="border-border bg-card rounded-xl border p-5 sm:p-8"
                >
                  <p className="text-primary text-sm font-semibold">Your next step</p>
                  <h2
                    id="next-step-heading"
                    className="font-display mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl"
                  >
                    {nextStep.title}
                  </h2>
                  <p className="text-muted-foreground mt-3 text-base leading-relaxed">
                    {nextStep.detail}
                  </p>
                  <Link
                    to={nextStep.to}
                    className="bg-primary text-primary-foreground hover:opacity-90 mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg px-5 text-base font-semibold transition-opacity"
                  >
                    {nextStep.action} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>

                  {dashboard.summary.totalLessons > 0 ? (
                    <p className="text-muted-foreground mt-6 border-t border-border pt-4 text-sm">
                      You have finished {dashboard.summary.doneLessons} of{" "}
                      {dashboard.summary.totalLessons} lessons.
                    </p>
                  ) : (
                    <p className="text-muted-foreground mt-6 border-t border-border pt-4 text-sm">
                      Your lesson progress will show here as you learn.
                    </p>
                  )}

                  <details className="border-border mt-4 border-t pt-3">
                    <summary className="flex min-h-11 cursor-pointer items-center font-semibold">
                      See my weekly progress
                    </summary>
                    <div className="text-muted-foreground grid gap-2 py-3 text-sm sm:grid-cols-3">
                      <p>
                        This week: {dashboard.weeklyGoal.done} of {dashboard.weeklyGoal.goal}{" "}
                        lessons
                      </p>
                      <p>{dashboard.kpis.overallProgress}% of your courses finished</p>
                      <p>{dashboard.kpis.streakDays} days in a row learning</p>
                    </div>
                  </details>
                </section>

                <nav aria-label="Other useful pages" className="mt-8">
                  <h2 className="font-display text-xl font-semibold">Other useful pages</h2>
                  <ul className="mt-3 grid gap-x-6 sm:grid-cols-3">
                    {[
                      { label: "My assignments", to: "/app/assignments", icon: FileText },
                      { label: "Messages", to: "/app/messages", icon: MessageSquare },
                      { label: "Class dates", to: "/app/calendar", icon: CalendarDays },
                    ].map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="border-border hover:bg-muted flex min-h-12 items-center gap-3 border-b px-2 text-sm font-semibold"
                        >
                          <item.icon className="text-primary size-4" aria-hidden="true" />
                          {item.label}
                          <ArrowRight className="ml-auto size-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </>
            );
          }}
        </QueryState>
      </div>
    </AppShell>
  );
}
