import { createFileRoute } from "@/lib/next-compat/route-definition";
import { PageHero, PageShell } from "@/components/marketing/shell";
import { allCourses } from "@/data/academy/catalogue";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/manuals/")({
  head: () =>
    getPageHead({
      title: "Course Manuals and Class Practice Guides",
      description:
        "Read or print Cyber Elias Academy's current short-course manuals: complete session notes, guided practice, instructor demonstrations, assessment rubrics and browser workbenches.",
      path: "/manuals",
      noIndex: true,
    }),
  component: CourseManualLibrary,
});

function CourseManualLibrary() {
  return (
    <PageShell hideAssistant>
      <PageHero
        eyebrow="CEA academic library · student and facilitator manuals"
        title={
          <>
            A course manual for every current{" "}
            <span className="font-serif font-normal italic text-primary">short course.</span>
          </>
        }
        description="Study the class notes before or after a session, practise with the linked browser workbench, and print a complete course manual for offline study. The manuals follow the published short-course catalogue; long-form programmes are kept separate until their teaching schedules are confirmed."
        meta={[
          `${allCourses.length} short-course manuals`,
          "Full session notes",
          "Print / Save as PDF",
          "Browser-only practice tools",
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#manual-library"
            className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Browse manuals
          </a>
          <a
            href="/classes"
            className="inline-flex h-11 items-center rounded-full border border-foreground/15 px-5 text-sm font-semibold"
          >
            See current courses
          </a>
        </div>
      </PageHero>

      <section
        id="manual-library"
        className="container-page py-12 md:py-16"
        aria-labelledby="manual-library-heading"
      >
        <div className="mb-8 max-w-3xl">
          <h2
            id="manual-library-heading"
            className="font-display text-3xl font-semibold tracking-tight"
          >
            {allCourses.length} course manuals
          </h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
            Each manual includes the official course outline, prerequisites, learning outcomes, an
            instructor run-sheet, complete session chapters, practice, recovery guidance, assessment
            rubrics and responsible-use notes. Confirm an upcoming cohort with admissions; the
            rotating courses may not be running every week.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allCourses.map((course) => (
            <li
              key={course.slug}
              className="group flex flex-col rounded-xl border border-foreground/10 bg-card p-5 transition-colors hover:border-primary/35"
            >
              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-primary uppercase">
                {course.category} · {course.level}
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold tracking-tight">
                {course.title}
              </h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                {course.hook}
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                {course.weeks} weeks · {course.sessions.length} sessions · {course.sessionsPerWeek}{" "}
                sessions/week
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-foreground/10 pt-4">
                <a
                  href={`/manuals/${course.slug}`}
                  className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground"
                >
                  Open manual
                </a>
                <a
                  href={`/tools/courses/${course.slug}`}
                  className="inline-flex h-9 items-center rounded-full border border-foreground/15 px-4 text-xs font-semibold"
                >
                  Practice workbench
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-foreground/10 bg-muted/20 py-10">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            [
              "For learners",
              "Read one session, try the task before viewing a solution, and ask your instructor to observe the skill without prompts.",
            ],
            [
              "For instructors",
              "Test the demonstration on the actual classroom devices, use synthetic data, adapt timings to the confirmed schedule and give each learner a retry.",
            ],
            [
              "Honest scope",
              "The manuals do not create a new course offer, change tuition or schedule, promise jobs/income, or claim external accreditation. Long-form contact-hour discrepancies remain for academic review.",
            ],
          ].map(([title, text]) => (
            <article
              key={title}
              className="rounded-xl border border-foreground/10 bg-background p-5"
            >
              <h2 className="font-display text-lg font-semibold">{title}</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
