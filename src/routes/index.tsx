import { ArrowRight, MessageCircle } from "lucide-react";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { FirstWinMiniLab } from "@/components/marketing/first-win-mini-lab";
import { LookingFor } from "@/components/marketing/looking-for";
import { PageShell } from "@/components/marketing/shell";
import { CampusImg } from "@/components/marketing/photos";
import { beginnerLessonSlugs } from "@/data/practice/beginner-challenges";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    getPageHead({
      title: "Free Computer Lessons and Practical Courses in Port Harcourt",
      description:
        "Start with a free computer lesson, practise online, or see practical courses and fees at Cyber Elias Academy in Port Harcourt.",
      path: "/",
    }),
  component: Home,
});

function Home() {
  const firstLesson = beginnerLessonSlugs[0];

  return (
    <PageShell hideAssistant>
      <section className="border-b border-border">
        <div className="container-page grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-sm font-semibold">
              Cyber Elias Academy · Port Harcourt
            </p>
            <h1 className="font-display mt-4 max-w-2xl text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              New to computers? Start here.
            </h1>
            <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              Learn the basics one small step at a time. Our first computer lesson is free, and you
              do not need an account or any experience to begin.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/blog/$slug"
                params={{ slug: firstLesson }}
                className="bg-primary text-primary-foreground hover:opacity-90 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-base font-semibold transition-opacity"
              >
                Start Lesson 1 — free <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/classes"
                className="border-border bg-card hover:bg-muted inline-flex min-h-12 items-center justify-center rounded-lg border px-5 text-base font-semibold transition-colors"
              >
                See courses and fees
              </Link>
            </div>

            <p className="text-muted-foreground mt-5 text-sm">
              Need help?{" "}
              <Link
                to="/contact"
                className="text-foreground font-semibold underline underline-offset-4"
              >
                Talk to us.
              </Link>
            </p>
          </div>

          <figure className="min-w-0">
            <div className="bg-muted aspect-[4/3] overflow-hidden rounded-xl">
              <CampusImg id="lab-1" eager className="h-full w-full object-cover" />
            </div>
            <figcaption className="text-muted-foreground mt-2 text-sm">
              Our classroom at 24 Ebony Road, Port Harcourt.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="idice-feature-heading" className="container-page py-5 sm:py-7">
        <div className="border-primary/35 bg-primary/5 grid gap-4 rounded-xl border p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
          <div className="max-w-3xl">
            <p className="text-primary text-xs font-semibold tracking-[0.12em] uppercase">
              Free Skills-to-Jobs programme · South-South
            </p>
            <h2
              id="idice-feature-heading"
              className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              iDICE Skills-to-Jobs
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed sm:text-base">
              For Nigerians aged 15–35 across six South-South states: see eligibility, tracks and
              what the form asks. Check the official portal for current intake status; Cyber Elias
              Academy does not collect applications.
            </p>
          </div>
          <Link
            to="/opportunities/idice-skills-to-jobs"
            className="border-primary/40 bg-card hover:bg-primary/5 focus-visible:ring-ring inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:outline-none sm:self-center"
          >
            Read the iDICE guide <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <LookingFor />

      <section className="border-y border-border bg-muted/40">
        <div className="container-page py-10 sm:py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Learn before you pay
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
            You can read a lesson and try a practice activity for free. If you choose a class, you
            can see its fee and length before you apply. Applying is free.
          </p>

          <ol className="mt-7 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Read", detail: "Start with a free lesson." },
              { title: "Try", detail: "Practise on this site." },
              { title: "Choose", detail: "Pick a class when you are ready." },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="bg-primary text-primary-foreground grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                    {step.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-7 text-sm">
            Looking for website or IT help for your business?{" "}
            <Link to="/services" className="font-semibold underline underline-offset-4">
              See what we can do
            </Link>
            .
          </p>
        </div>
      </section>

      <details className="container-page py-5">
        <summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold">
          Want to try a short activity first?
        </summary>
        <div className="mt-4">
          <FirstWinMiniLab />
        </div>
      </details>

      <section className="border-t border-border">
        <div className="container-page flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Would you rather speak to someone?
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              We can help you find a course or plan a visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+2349058628386"
              className="border-border bg-card hover:bg-muted inline-flex min-h-12 items-center gap-2 rounded-lg border px-4 text-sm font-semibold"
            >
              Call +234 905 862 8386
            </a>
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground inline-flex min-h-12 items-center gap-2 rounded-lg px-4 text-sm font-semibold"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Contact us
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
