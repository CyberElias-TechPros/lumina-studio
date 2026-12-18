import { ArrowRight, CalendarClock, MapPin } from "lucide-react";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { Button } from "@/components/ui/button";
import { CTASection, PageHero, PageShell } from "@/components/marketing/shell";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/opportunities")({
  head: () =>
    getPageHead({
      title: "Opportunities for young people in the South-South — Cyber Elias Academy",
      description:
        "Free programmes and opportunities we share with young people in the South-South, with the official link and what to do before you apply.",
      path: "/opportunities",
    }),
  component: OpportunitiesPage,
});

const opportunities = [
  {
    slug: "idice-skills-to-jobs",
    title: "iDICE Skills-to-Jobs Programme (South-South)",
    summary:
      "A guide to the free creative and digital skills programme, based on form information shared in October 2026. Check the official portal for current intake status and requirements.",
    status: "Check current intake",
    where: "Akwa Ibom · Bayelsa · Cross River · Delta · Edo · Rivers",
    deadline:
      "Confirm dates on the official portal; none were stated in the October 2026 information.",
    cost: "Free to apply",
  },
];

function OpportunitiesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Opportunities"
        title="Free opportunities we are sharing with young people"
        description="We share programmes that can help young people build skills and find work. Each guide points to the official source and explains what to check before taking action."
      />

      <section className="container-page py-14 md:py-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Featured programme guide
        </h2>
        <ul className="mt-8 grid gap-6">
          {opportunities.map((o) => (
            <li
              key={o.slug}
              className="border-border bg-card hover:border-primary/40 flex flex-col gap-5 rounded-lg border p-6 transition-colors md:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-semibold">
                  {o.status}
                </span>
                <span className="text-muted-foreground text-xs">{o.cost}</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                  {o.title}
                </h3>
                <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-relaxed sm:text-base">
                  {o.summary}
                </p>
              </div>
              <div className="text-muted-foreground flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0" /> {o.where}
                </p>
                <p className="flex items-start gap-2">
                  <CalendarClock className="mt-0.5 size-4 shrink-0" /> {o.deadline}
                </p>
              </div>
              <div>
                <Button asChild>
                  <Link to={`/opportunities/${o.slug}`}>
                    Read the programme guide <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground mt-8 max-w-3xl text-sm leading-relaxed">
          Cyber Elias Academy shares these opportunities so more young people hear about them. We do
          not collect applications on anyone’s behalf, and we do not charge to apply. Applying is
          free: never pay anyone to apply or to be selected.
        </p>

        <div className="border-border bg-muted/20 mt-10 grid gap-6 rounded-xl border p-6 md:grid-cols-3">
          <div>
            <h3 className="font-display text-base font-semibold">1. How we verify calls</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Every listing here links directly to the official government, development-partner or
              sponsor portal. We do not list WhatsApp-only forwards or unverified third-party
              collectors.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">2. Documents to prepare</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Most South-South digital-skills grants require your NIN, an active personal email
              address (not a friend&apos;s), a working phone number and a brief statement of the
              skill you want to learn.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">3. Practise before applying</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Use our free{" "}
              <Link to="/tools/assess" className="text-primary font-medium underline">
                Skill Diagnostic
              </Link>{" "}
              or{" "}
              <Link to="/blog" className="text-primary font-medium underline">
                Computer Skills Notes
              </Link>{" "}
              to build baseline fluency before screening tests open.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Want to build skills in the meantime?"
        description="Our short, practical courses in Port Harcourt cover Microsoft Office, computer basics, graphic design, web design, data entry and more."
        primary={{ label: "View courses", to: "/classes" }}
        secondary={{ label: "Apply to the academy", to: "/apply" }}
      />
    </PageShell>
  );
}
