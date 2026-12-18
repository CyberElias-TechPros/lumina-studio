import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  FileText,
  HardDrive,
  Keyboard,
  LayoutGrid,
  Monitor,
  Palette,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Table,
  FileSignature,
  Calculator,
} from "lucide-react";
import { CTASection, PageShell } from "@/components/marketing/shell";
import { EzoicUnderTitleAd } from "@/components/ezoic/ezoic-ads";
import { CEA_BUILT_IN_LABS, type BuiltInLabEntry } from "@/data/cea-lab-registry";
import { COURSE_TOOLKITS } from "@/data/course-toolkits";
import { courseFamilyTheme, toolTrackTheme } from "@/lib/course-families";
import { cn } from "@/lib/utils";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/")({
  head: () =>
    getPageHead({
      title: "CEA Practice Lab — Coding, Excel, CV, Freelance & Security Tools",
      description:
        "Practise digital skills in your browser: coding, SQL, Excel, typing, privacy-first career and security helpers, plus 22 course-specific workbenches — no sign-up or AI call needed.",
      path: "/tools",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "CEA Practice Lab and free tools from Cyber Elias Academy",
      },
    }),
  component: ToolsPage,
});

const ICON_BY_PATH: Record<string, typeof Code2> = {
  "/tools/code-studio": Code2,
  "/tools/css-layout-lab": LayoutGrid,
  "/tools/sql-datalab": Database,
  "/tools/excel-formula-lab": Table,
  "/tools/assess": CheckCircle2,
  "/tools/open-labs": Boxes,
  "/tools/typing-test": Keyboard,
  "/tools/word-counter": ScrollText,
  "/tools/password-strength": ShieldCheck,
  "/tools/color-contrast": Palette,
  "/tools/data-size-converter": HardDrive,
  "/tools/naira-keyboard": Banknote,
  "/tools/cloud-explainer": Cloud,
  "/tools/cv-builder": FileText,
  "/tools/project-quote-builder": Calculator,
  "/tools/cvss-calculator": ShieldCheck,
  "/tools/security-assessment": ShieldCheck,
  "/tools/digital-signature": FileSignature,
};

const QUICK_JUMP = [
  { label: "Code Studio", to: "/tools/code-studio" },
  { label: "CSS Layout Lab", to: "/tools/css-layout-lab" },
  { label: "SQL & DataLab", to: "/tools/sql-datalab" },
  { label: "Spreadsheet Lab", to: "/tools/excel-formula-lab" },
  { label: "Assess Studio", to: "/tools/assess" },
  { label: "Open-Source Hub", to: "/tools/open-labs" },
  { label: "Typing Test", to: "/tools/typing-test" },
  { label: "Word Counter", to: "/tools/word-counter" },
  { label: "Password Strength", to: "/tools/password-strength" },
  { label: "Colour Contrast", to: "/tools/color-contrast" },
  { label: "KB vs MB vs GB", to: "/tools/data-size-converter" },
  { label: "Naira Sign ₦", to: "/tools/naira-keyboard" },
  { label: "What Is the Cloud?", to: "/tools/cloud-explainer" },
  { label: "CV Builder", to: "/tools/cv-builder" },
  { label: "Project Quote Builder", to: "/tools/project-quote-builder" },
  { label: "CVSS Calculator", to: "/tools/cvss-calculator" },
  { label: "Security Assessment", to: "/tools/security-assessment" },
  { label: "Digital Signatures", to: "/tools/digital-signature" },
] as const;

const TRACK_LABELS: { id: BuiltInLabEntry["track"]; title: string; subtitle: string }[] = [
  {
    id: "code-web",
    title: "Code, Web & Open-Source Sandboxes",
    subtitle: "Write HTML/CSS/JS, master Flexbox & Grid, or launch verified open-source sandboxes.",
  },
  {
    id: "data-office",
    title: "Data, SQL & Spreadsheet Labs",
    subtitle:
      "Query Nigerian business tables, drill real Excel formulas, convert KB/MB/GB and type the naira sign.",
  },
  {
    id: "assessment-ai",
    title: "Diagnostics, Security & Everyday Computing",
    subtitle:
      "Test readiness across academy tracks, audit password strength locally, calculate CVSS v3.1 scores, and learn where the cloud really is.",
  },
  {
    id: "design-writing",
    title: "Writing, Work-Readiness & Design",
    subtitle:
      "Draft a privacy-first CV, price a freelance project clearly, and check readable design contrast.",
  },
];

const LAB_LOOP = [
  ["01", "Learn", "Understand the concept before practising."],
  ["02", "Try", "Explore the live sandbox freely with zero setup."],
  ["03", "Practice", "Complete structured real-world exercises."],
  ["04", "Challenge", "Test your speed or accuracy against a task."],
  ["05", "Progress", "Carry your capability into class projects."],
] as const;

function ToolsPage() {
  return (
    <PageShell>
      {/* Academy navy practice-lab header */}
      <section className="cea-academy-grid border-b border-brand-panel-border bg-brand-panel text-brand-panel-foreground">
        <div className="container-page py-14 md:py-20">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
            <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
            CEA LAB / EXPERIMENT 001 · 100% CLIENT-SIDE
          </p>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
            Learn by <span className="font-serif font-normal text-brand-accent italic">doing.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-panel-muted sm:text-lg">
            Practice digital skills with browser-based coding, data and spreadsheet labs, plus 22
            course-specific workbenches for planning, checking and improving real class projects.
            Worksheet entries stay in the page; no sign-up or AI call is needed.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {QUICK_JUMP.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full border border-brand-panel-border bg-brand-panel-raised px-3.5 py-1.5 text-xs font-medium text-brand-panel-foreground transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* 5-stage Practice Lab method */}
          <ol className="mt-10 grid gap-3 border-t border-brand-panel-border/75 pt-8 sm:grid-cols-5">
            {LAB_LOOP.map(([num, label, desc]) => (
              <li
                key={label}
                className="rounded-xl border border-brand-panel-border/75 bg-brand-panel-raised p-4"
              >
                <span className="font-mono text-xs font-bold text-brand-accent">{num}</span>
                <p className="font-display mt-1.5 text-base font-semibold text-brand-panel-foreground">
                  {label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-panel-muted">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <EzoicUnderTitleAd />

      {/* Graphite Workbench Tool Grid */}
      <section className="bg-brand-panel-raised py-14 text-brand-panel-foreground md:py-20">
        <div className="container-page space-y-14">
          {TRACK_LABELS.map((group) => {
            const items = CEA_BUILT_IN_LABS.filter((t) => t.track === group.id);
            return (
              <div key={group.id}>
                <div className="mb-6 flex flex-col gap-1 border-b border-brand-panel-border pb-4">
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-accent uppercase">
                    {group.title}
                  </p>
                  <p className="text-sm text-brand-panel-muted">{group.subtitle}</p>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((tool) => {
                    const Icon = ICON_BY_PATH[tool.to] ?? Code2;
                    const trackTheme = toolTrackTheme(tool.track);
                    return (
                      <li key={tool.to}>
                        <Link
                          to={tool.to}
                          className={cn(
                            "group flex h-full flex-col rounded-xl border border-brand-panel-border bg-brand-panel p-6 transition-all hover:border-brand-accent/70",
                            trackTheme.accentBar,
                          )}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <span className="grid size-12 place-items-center rounded-xl bg-brand-panel-soft text-brand-accent">
                              <Icon className="size-6" aria-hidden="true" />
                            </span>
                            <div className="flex items-center gap-2">
                              {tool.isNew && (
                                <span className="rounded-full bg-brand-accent px-2.5 py-0.5 font-mono text-xs font-bold text-brand-accent-foreground">
                                  New Lab
                                </span>
                              )}
                              <ArrowUpRight
                                className="size-5 shrink-0 text-brand-panel-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-accent"
                                aria-hidden="true"
                              />
                            </div>
                          </div>
                          <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase">
                            {tool.badge}
                          </p>
                          <h2 className="font-display mt-2 text-2xl leading-snug font-semibold tracking-tight text-brand-panel-foreground group-hover:text-brand-accent">
                            {tool.headline}
                          </h2>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-panel-muted">
                            {tool.blurb}
                          </p>
                          <p className="mt-5 border-t border-brand-panel-border/75 pt-4 font-mono text-xs text-brand-panel-muted">
                            {tool.meta}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          <section
            id="course-workbenches"
            className="border-t border-brand-panel-border pt-12"
            aria-labelledby="course-workbench-heading"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-accent uppercase">
                  Mapped to the current CEA short-course catalogue
                </p>
                <h2
                  id="course-workbench-heading"
                  className="font-display mt-2 text-3xl font-semibold tracking-tight text-brand-panel-foreground"
                >
                  A practice workbench for every course
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-panel-muted">
                  Each workbench has a course-specific activity and a quality checklist, plus a
                  specialist calculator or related CEA lab where useful. These are study aids—not
                  new course offers, professional diagnoses or employment promises.
                </p>
              </div>
              <a
                href="/manuals"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-panel-border px-4 text-sm font-semibold text-brand-panel-foreground transition-colors hover:border-brand-accent"
              >
                Course manuals <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COURSE_TOOLKITS.map((toolkit) => {
                const Icon =
                  toolkit.category === "Office & Data"
                    ? Table
                    : toolkit.category === "Creative & Media"
                      ? Palette
                      : toolkit.category === "Web & Code"
                        ? Code2
                        : toolkit.category === "Hardware & Security"
                          ? ShieldCheck
                          : FileText;
                const theme = courseFamilyTheme(toolkit.category, toolkit.courseSlug);
                return (
                  <li key={toolkit.courseSlug}>
                    <a
                      href={`/tools/courses/${toolkit.courseSlug}`}
                      className={cn(
                        "group flex h-full flex-col rounded-xl border border-brand-panel-border bg-brand-panel p-5 transition-all hover:border-brand-accent/70",
                        theme.accentBar,
                      )}
                    >
                      <span className="grid size-10 place-items-center rounded-lg bg-brand-panel-soft text-brand-accent">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="mt-4 font-mono text-[10px] font-semibold tracking-wider text-brand-accent uppercase">
                        {toolkit.category}
                      </span>
                      <span className="font-display mt-1.5 text-lg font-semibold tracking-tight text-brand-panel-foreground group-hover:text-brand-accent">
                        {toolkit.courseTitle}
                      </span>
                      <span className="text-sm leading-relaxed text-brand-panel-muted">
                        {toolkit.headline}
                      </span>
                      <span className="mt-4 border-t border-brand-panel-border pt-3 font-mono text-[10px] text-brand-panel-muted">
                        {toolkit.activityTitle}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Beginner lab + AI Engineering cross-links */}
          <div className="grid gap-5 lg:grid-cols-2">
            <Link
              to="/practice/computer-basics"
              className="flex items-center justify-between gap-4 rounded-xl border border-brand-panel-border bg-brand-panel p-6 transition-colors hover:border-brand-accent"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-panel-soft text-brand-accent">
                  <Monitor className="size-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase">
                    Absolute Beginners
                  </span>
                  <span className="font-display mt-1 block text-xl font-semibold tracking-tight text-brand-panel-foreground">
                    Computer Basics Practice Lab
                  </span>
                  <span className="mt-1 block text-sm text-brand-panel-muted">
                    Inspect the Four Things blueprint and practise pointing, typing and naming files
                    safely in your browser.
                  </span>
                </span>
              </div>
              <ArrowRight className="size-5 shrink-0 text-brand-accent" aria-hidden="true" />
            </Link>

            <Link
              to="/ai-engineering"
              className="flex items-center justify-between gap-4 rounded-xl border border-brand-accent/45 bg-brand-panel p-6 transition-colors hover:border-brand-accent"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-accent/20 text-brand-accent">
                  <Sparkles className="size-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase">
                    Graduate from tools to AI
                  </span>
                  <span className="font-display mt-1 block text-xl font-semibold tracking-tight text-brand-panel-foreground">
                    AI Engineering from Scratch — 542 lessons
                  </span>
                  <span className="mt-1 block text-sm text-brand-panel-muted">
                    MIT-licensed open curriculum curated for CEA learners — with an interactive
                    Prompt Lab and structured quizzes.
                  </span>
                </span>
              </div>
              <ArrowRight className="size-5 shrink-0 text-brand-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Free labs are the warm-up. Mentorship finishes the skill."
        description="Two sessions a week at 24 Ebony Road. Small groups, real projects, a teacher in the room — from your first keyboard to your first portfolio."
        primary={{ label: "Explore CEA courses", to: "/classes" }}
        secondary={{ label: "Apply for admission", to: "/apply" }}
      />
    </PageShell>
  );
}
