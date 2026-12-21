import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { PageShell } from "@/components/marketing/shell";
import { EzoicUnderTitleAd } from "@/components/ezoic/ezoic-ads";
import { LearningTrail } from "@/components/practice/learning-trail";
import { beginnerLessonSlugs } from "@/data/practice/beginner-challenges";
import { blogIndex } from "@/data/blog-index.generated";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/learning-trail")({
  head: () =>
    getPageHead({
      title: "Your beginner learning trail — Cyber Elias Academy",
      description:
        "Explore five free beginner computer lessons and a practice lab, with optional bookmarks and progress on your device.",
      path: "/learning-trail",
    }),
  component: LearningTrailPage,
});

function LearningTrailPage() {
  const lessons = beginnerLessonSlugs
    .map((slug) => blogIndex.find((post) => post.slug === slug))
    .filter((post): post is (typeof blogIndex)[number] => Boolean(post))
    .map(({ slug, title }) => ({ slug, title }));
  return (
    <PageShell>
      <header className="border-border bg-muted/30 border-b">
        <div className="container-page max-w-6xl py-12 md:py-16">
          <p className="text-primary text-xs font-semibold tracking-widest uppercase">
            Free learning / Your trail
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Learn a little. Come back anytime.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
            Follow five beginner lessons and try the Computer Basics Lab. Choose whether to bookmark
            or mark lessons complete; no account is required.
          </p>
          <p className="text-muted-foreground mt-4 text-sm">
            Saving and displaying your trail needs JavaScript. You can always{" "}
            <Link to="/blog" className="text-primary underline">
              browse the free lessons
            </Link>{" "}
            instead.
          </p>
        </div>
      </header>
      <EzoicUnderTitleAd />
      <div className="container-page max-w-6xl py-12 md:py-16">
        <LearningTrail lessons={lessons} />
      </div>
      <section className="border-border bg-muted/30 border-t">
        <div className="container-page max-w-6xl py-12 md:py-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            How to use this trail
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-display font-semibold">One lesson at a time</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                The five lessons run in order: switch a computer on, keep your work in files, type
                without hunting, use the internet on purpose, and send a first email. Each one takes
                about ten minutes and builds on the one before it, so starting at the top is the
                shortest route.
              </p>
            </div>
            <div>
              <h3 className="font-display font-semibold">Your marks stay on this device</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Bookmarking and marking a lesson complete happen only in this browser, with no
                account and nothing sent to the academy. On a shared or business-centre computer,
                clear your trail when you finish so the next person starts from their own place.
              </p>
            </div>
            <div>
              <h3 className="font-display font-semibold">After the five</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Practise the same skills in the{" "}
                <Link to="/practice/computer-basics" className="text-primary underline">
                  Computer Basics Lab
                </Link>
                , keep going through the{" "}
                <Link to="/blog" className="text-primary underline">
                  free Notes
                </Link>
                , or learn with a teacher in the{" "}
                <Link to="/classes/computer-basics-typing" className="text-primary underline">
                  Typing &amp; Computer Basics course
                </Link>{" "}
                at 24 Ebony Road.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
