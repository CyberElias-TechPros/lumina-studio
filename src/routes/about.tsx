import { blogIndex } from "@/data/blog-index.generated";
import { CEA_BUILT_IN_LABS } from "@/data/cea-lab-registry";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, Eyebrow, PageShell } from "@/components/marketing/shell";
import { EzoicMidContentAd, EzoicUnderTitleAd } from "@/components/ezoic/ezoic-ads";
import { CampusImg } from "@/components/marketing/photos";
import { flyerCourses, rotatingCourses, teachingLoop } from "@/data/academy/catalogue";
import { FounderPhoto } from "@/components/marketing/founder-photo";
import { getPageHead } from "@/lib/seo";
import { TEAM } from "@/data/team";
import Image from "next/image";

export const Route = createFileRoute("/about")({
  head: () =>
    getPageHead({
      title: "About Cyber Elias Academy — Our Story, Method & Port Harcourt Centre",
      description:
        "Digital skills should be learnable. Read the story behind Cyber Elias Academy (RC 8413776) at 24 Ebony Road, Port Harcourt — our method, our team, and what we teach.",
      path: "/about",
    }),
  component: About,
});

function About() {
  return (
    <PageShell>
      {/* Chapter 01 — The Belief */}
      <section className="border-border border-b">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:py-24">
          <div>
            <Eyebrow>01 — The belief</Eyebrow>
            <h1 className="font-display mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Digital skills should be{" "}
              <span className="font-serif font-normal text-primary italic">learnable.</span>
            </h1>
            <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              People should have a real place to start — a welcoming room with working computers,
              plain explanations, and honest fees. Cyber Elias Academy Ltd (RC 8413776) exists at 24
              Ebony Road, Port Harcourt to make practical digital fluency reachable.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/classes"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-panel px-6 text-sm font-semibold text-brand-panel-foreground"
              >
                Explore courses <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/visit"
                className="border-border inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold"
              >
                Visit 24 Ebony Road
              </Link>
            </div>
          </div>
          <figure className="border-border bg-card overflow-hidden rounded-xl border">
            <CampusImg id="lab-1" eager className="aspect-[16/10]" />
            <figcaption className="text-muted-foreground px-4 py-3 text-xs">
              The classroom at 24 Ebony Road, Off Rumuola Road, Port Harcourt
            </figcaption>
          </figure>
        </div>
      </section>

      <EzoicUnderTitleAd />

      {/* Chapters 02 & 03 — The Problem & The Mission */}
      <section className="border-b border-brand-panel-border bg-brand-panel py-16 text-brand-panel-foreground md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="rounded-xl border border-brand-panel-border/75 bg-brand-panel-raised p-7">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-accent uppercase">
              02 — The problem
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Technology keeps expanding, while too many people are locked out at day one.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-panel-muted sm:text-base">
              Most computer centres hand out passive notes or charge vague fees. Most online videos
              assume fast laptops, fast data, and prior jargon. Beginners end up watching rather
              than doing.
            </p>
          </div>
          <div className="rounded-xl border border-brand-accent/35 bg-brand-panel-raised p-7">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-accent uppercase">
              03 — The mission
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Help people build useful, demonstrable digital capability.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-panel-muted sm:text-base">
              {flyerCourses.length} core short courses with published Naira fees,{" "}
              {rotatingCourses.length} rotating specialist tracks, {blogIndex.length} free
              self-study Notes, and {CEA_BUILT_IN_LABS.length} browser practice labs — every course
              built around a finished work you can show.
            </p>
          </div>
        </div>
      </section>

      <EzoicMidContentAd />

      {/* Chapter 04 — The Method */}
      <section className="border-border border-b py-16 md:py-20">
        <div className="container-page">
          <Eyebrow>04 — The method</Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Learn. Practise. Create. Correct. Repeat. Demonstrate.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
            Small groups, two sessions a week, 1.5 to 2 hours each. Learners sit at real keyboards.
            Instructors demonstrate, then you practise. We do not sell a 9-month career track we
            have not run, and we do not quote placement rates we have not recorded.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {teachingLoop.map((step, i) => (
              <li key={step} className="border-border bg-card rounded-xl border p-4">
                <span className="font-mono text-xs font-bold text-primary">0{i + 1}</span>
                <p className="font-display mt-2 text-base font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Chapter 05 — The People */}
      <section className="border-border bg-muted/35 border-b py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <FounderPhoto className="size-32 shrink-0 rounded-xl md:size-40" />
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  05 — The people
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Who runs CEA
                </h2>
                <p className="text-muted-foreground mt-3 text-base leading-relaxed">
                  Ellis Dennis Graham, an IT and network technician, founded the academy and leads the
                  teaching. He is joined by Peter Jonathan-Hart (frontend and web development) and
                  Rapheal Allison (graphic and product design). Their full backgrounds are on the{" "}
                  <Link to="/team" className="font-semibold underline">
                    team page
                  </Link>
                  .
                </p>
              </div>
            </div>

            <figure className="border-border bg-card overflow-hidden rounded-xl border">
              <CampusImg id="lab-2" className="aspect-[4/3]" />
              <figcaption className="text-muted-foreground border-t border-border px-4 py-2.5 text-xs">
                24 Ebony Road, Off Rumuola Road · +234 905 862 8386 · help@cea.ng
              </figcaption>
            </figure>
          </div>

          {/* The three portraits below are the most persuasive verifiable evidence
              on this page: real faces with real credentials, each a working
              engineer/designer. The team data is in @/data/team; we render
              photo + role + courses-led so a reviewer can confirm this is a
              real organisation, not a content farm. */}
          <div className="mt-12 border-t border-border pt-12">
            <p className="text-primary text-xs font-semibold tracking-[0.14em] uppercase">
              The team, photographed
            </p>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
              Studio portraits of the three people who teach and run the academy. Each leads a
              course track you can browse on the team page.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {TEAM.map((member) => (
                <Link
                  key={member.slug}
                  to="/team"
                  className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-xl border p-5 transition-colors"
                >
                  <div className="border-border relative size-20 overflow-hidden rounded-xl border">
                    <Image
                      src={member.photo}
                      alt={`${member.name}, ${member.role} at Cyber Elias Academy`}
                      width={96}
                      height={96}
                      sizes="96px"
                      className="size-full object-cover"
                      style={{ objectPosition: member.photoPosition ?? "center" }}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-primary mt-0.5 text-xs font-medium">{member.role}</p>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                    Leads {member.teaches.length} course{member.teaches.length === 1 ? "" : "s"}:{" "}
                    {member.teaches.slice(0, 3).join(", ")}
                    {member.teaches.length > 3 ? " …" : ""}
                  </p>
                  <span className="text-primary mt-3 inline-flex items-center gap-1 text-xs font-semibold group-hover:underline">
                    Full profile <ArrowRight className="size-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 06 — The Future */}
      <section className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-20">
        <div>
          <Eyebrow>06 — The future</Eyebrow>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight">
            Where we are building next
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            The academy is building a connected ecosystem of practical classes, open-access Notes,
            interactive browser labs, and a Digital Solutions studio. We document what we can
            honestly deliver today — never fabricated claims — and publish updates as cohorts grow.
          </p>
          <Button asChild variant="outline" className="mt-6 rounded-full">
            <Link to="/visit">Plan a campus visit</Link>
          </Button>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight">
            Published core subjects
          </h3>
          <dl className="mt-4 space-y-3 text-sm">
            {[...new Set(flyerCourses.map((c) => c.category))].map((cat) => (
              <div key={cat}>
                <dt className="font-semibold">{cat}</dt>
                <dd className="text-muted-foreground mt-1">
                  {flyerCourses
                    .filter((c) => c.category === cat)
                    .map((c, i, arr) => (
                      <span key={c.slug}>
                        <Link
                          to="/classes/$courseSlug"
                          params={{ courseSlug: c.slug }}
                          className="underline-offset-2 hover:underline"
                        >
                          {c.title}
                        </Link>
                        {i < arr.length - 1 ? ", " : ""}
                      </span>
                    ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CTASection
        title="See the courses"
        description="Fees, weeks and deliverables are on each course page."
        primary={{ label: "View courses", to: "/classes" }}
        secondary={{ label: "Apply", to: "/apply" }}
      />
    </PageShell>
  );
}
