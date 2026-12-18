import { ArrowLeft, ArrowUpRight, BookOpenText, ShieldCheck, Wrench } from "lucide-react";
import type { CourseToolkitDefinition } from "@/data/course-toolkits";
import { PageShell } from "@/components/marketing/shell";
import { CourseToolkitWorkspace } from "./course-toolkit-workspace";

export function CourseToolkitPage({ toolkit }: { toolkit: CourseToolkitDefinition }) {
  return (
    <PageShell hideAssistant>
      <article>
        <header className="border-b border-brand-panel-border bg-brand-panel text-brand-panel-foreground">
          <div className="container-page py-12 md:py-16">
            <nav
              aria-label="Breadcrumb"
              className="cea-no-print flex flex-wrap items-center gap-2 text-sm"
            >
              <a
                href="/tools"
                className="inline-flex items-center gap-1.5 text-brand-panel-muted transition-colors hover:text-brand-panel-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> All tools
              </a>
              <span className="text-brand-panel-muted/50">/</span>
              <a
                href={`/classes/${toolkit.courseSlug}`}
                className="text-brand-panel-muted transition-colors hover:text-brand-panel-foreground"
              >
                {toolkit.courseTitle}
              </a>
            </nav>
            <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.15em] text-brand-accent uppercase">
              <Wrench className="size-4" aria-hidden="true" /> CEA course workbench ·{" "}
              {toolkit.category}
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {toolkit.courseTitle} Practice Workbench
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-panel-muted sm:text-lg">
              {toolkit.headline} {toolkit.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-panel-border px-3 py-1.5">
                <ShieldCheck className="size-3.5 text-brand-accent" aria-hidden="true" />
                Your worksheet stays on this page
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-panel-border px-3 py-1.5">
                No AI calls or account required
              </span>
            </div>
            <div className="cea-no-print mt-7 flex flex-wrap gap-3">
              <a
                href={`/manuals/${toolkit.courseSlug}`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-semibold text-brand-accent-foreground transition-opacity hover:opacity-90"
              >
                <BookOpenText className="size-4" aria-hidden="true" /> Read the course manual
              </a>
              <a
                href={`/classes/${toolkit.courseSlug}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-panel-border px-5 text-sm font-semibold text-brand-panel-foreground transition-colors hover:border-brand-accent"
              >
                Course details <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <section
          className="container-page py-10 md:py-14"
          aria-label={`${toolkit.courseTitle} practice tools`}
        >
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="rounded-xl border border-foreground/10 bg-muted/20 p-4 sm:flex sm:items-start sm:gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold">Practice safely and honestly</h2>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {toolkit.privacyNote} These browser activities support instruction; they do not
                  replace a qualified instructor, professional policy or the real software used in
                  class.
                </p>
              </div>
            </div>
            <CourseToolkitWorkspace key={toolkit.courseSlug} toolkit={toolkit} />

            <section
              className="rounded-xl border border-foreground/10 p-5 sm:p-7"
              aria-labelledby="related-course-tools"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                    Continue practising
                  </p>
                  <h2
                    id="related-course-tools"
                    className="font-display mt-2 text-2xl font-semibold"
                  >
                    Related CEA browser labs
                  </h2>
                </div>
                <a
                  href="/tools"
                  className="text-sm font-semibold text-primary underline underline-offset-2"
                >
                  Browse all tools
                </a>
              </div>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {toolkit.relatedTools.map((tool) => (
                  <li key={tool.href}>
                    <a
                      href={tool.href}
                      className="group flex h-full items-start justify-between gap-3 rounded-xl border border-foreground/10 p-4 transition-colors hover:border-primary/35 hover:bg-muted/20"
                    >
                      <span>
                        <span className="font-semibold text-sm group-hover:text-primary">
                          {tool.label}
                        </span>
                        <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                          {tool.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <p className="text-muted-foreground border-t border-foreground/10 pt-5 text-xs leading-relaxed">
              The workbench is based on CEA's current short-course outline. It does not change fees,
              schedules or course requirements. Confirm current availability with admissions;
              rotating courses do not necessarily run every week. No employment, income or external
              accreditation is promised.
            </p>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
