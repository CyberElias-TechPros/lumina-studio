import Image from "next/image";
import { Fragment } from "react";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link, notFound, redirect } from "@/lib/next-compat/router";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, PageShell } from "@/components/marketing/shell";
import { NoteCard } from "@/components/marketing/note-card";
import { ReadingSpine } from "@/components/marketing/reading-spine";
import { blogPosts, type BlogBlock } from "@/data/blog";
import { NOTES_AUTHOR } from "@/data/notes-author";
import { readingTimeLabel } from "@/lib/blog-reading-time";
import { FounderPhoto } from "@/components/marketing/founder-photo";
import { LessonEndAd, LessonInArticleAd } from "@/components/marketing/ad-slots";
import {
  EzoicMidContentAd,
  EzoicUnderFirstParagraphAd,
  EzoicUnderTitleAd,
} from "@/components/ezoic/ezoic-ads";
import { LessonChallengeCard } from "@/components/practice/lesson-challenge";
import { beginnerChallenges } from "@/data/practice/beginner-challenges";
import { chapterForOrder } from "@/data/note-chapters";
import { adjacentNotes, relatedNotes } from "@/lib/note-navigation";
import { getPageHead } from "@/lib/seo";
import { lessonEditorial, lessonEditorialIso, SERIES_RELEASE } from "@/data/editorial";
import { resolveLessonStandard, slugifyHeading } from "@/data/editorial/publication-standard";
import { resolveBlogSlugRedirect } from "@/lib/legacy-redirects";
import { SITE_URL } from "@/lib/site-url";

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    const legacyTarget = resolveBlogSlugRedirect(params.slug);
    if (legacyTarget) {
      throw redirect({ to: legacyTarget, replace: true, code: 301 });
    }
    const exists = blogPosts.some((p) => p.slug === params.slug);
    if (!exists) throw notFound();
  },
  head: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug) ?? blogPosts[0];
    const editorial = lessonEditorial(post.slug);
    const standard = resolveLessonStandard(post, editorial);
    const dates = lessonEditorialIso(post.slug);
    const title = post.seoTitle ?? post.title;
    // Prefer the hand-written meta description; otherwise the quick answer is a
    // better snippet than the excerpt because it states the answer instead of
    // teasing the lesson. Google truncates around 155 characters.
    const description = post.seoDescription ?? post.quickAnswer ?? post.excerpt;
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      image: `${SITE_URL}${post.cover}`,
      articleSection: standard.category.label,
      educationalLevel: standard.difficulty,
      learningResourceType: standard.articleType.label,
      ...dates,
      ...(dates.reviewedBy ? { reviewedBy: { "@type": "Person", name: dates.reviewedBy } } : {}),
      author: {
        "@type": "Person",
        name: post.author,
        jobTitle: NOTES_AUTHOR.role,
        image: `${SITE_URL}${NOTES_AUTHOR.photo}`,
      },
      publisher: {
        "@type": "Organization",
        name: "Cyber Elias Academy",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
      },
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      isPartOf: {
        "@type": "CreativeWorkSeries",
        name: post.series,
        url: `${SITE_URL}/blog`,
      },
    };
    return getPageHead({
      title,
      description,
      path: `/blog/${post.slug}`,
      type: "article",
      image: `${SITE_URL}${post.cover}`,
      structuredData: [
        articleSchema,
        ...(post.quickAnswer
          ? [
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: post.title,
                    acceptedAnswer: { "@type": "Answer", text: post.quickAnswer },
                  },
                ],
              },
            ]
          : []),
      ],
    });
  },
  component: Article,
});

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "h2") {
    return (
      <h2
        id={slugifyHeading(block.text)}
        className="font-display mt-10 text-2xl font-semibold tracking-tight"
      >
        {block.text}
      </h2>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="text-foreground/80 my-4 list-disc space-y-2 pl-5 leading-relaxed">
        {block.items.map((item) => (
          <li key={item.slice(0, 48)}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "table") {
    return (
      <div className="border-border my-6 overflow-x-auto rounded-xl border">
        <table className="w-full border-collapse text-left text-sm">
          {block.caption && (
            <caption className="text-muted-foreground bg-muted/30 border-border border-b px-4 py-2.5 text-left text-xs font-medium">
              {block.caption}
            </caption>
          )}
          <thead className="bg-muted/50 border-border border-b">
            <tr>
              {block.headers.map((header) => (
                <th key={header} scope="col" className="text-foreground px-4 py-3 font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="bg-card">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={
                      cellIndex === 0
                        ? "text-foreground px-4 py-3 font-medium"
                        : "text-muted-foreground px-4 py-3 leading-relaxed"
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "figure") {
    return (
      <figure className="border-border my-8 overflow-hidden rounded-lg border">
        <Image
          src={block.src}
          alt={block.alt}
          width={1200}
          height={750}
          sizes="(max-width: 768px) 100vw, 768px"
          className="h-auto w-full object-cover"
          loading="lazy"
        />
        <figcaption className="text-muted-foreground px-4 py-3 text-sm leading-relaxed">
          {block.caption}
        </figcaption>
      </figure>
    );
  }
  return <p className="text-foreground/80 text-[17px] leading-[1.75]">{block.text}</p>;
}

/**
 * The lesson itself.
 *
 * This is a server component: `params` arrives from the generated page in
 * `src/app/(generated)/blog/[slug]/page.tsx`, so the 1.2 MB of lesson prose is
 * rendered on the server and never shipped. It used to read the slug from the
 * client route context, which forced the whole `blog.ts` module into the bundle.
 *
 * Interactive pieces inside it (`ReadingSpine`, the ad slots, the challenge card)
 * are separate client components.
 */
function Article({ params }: { params: { slug: string } }) {
  // The generated page passes `params` (see `route-content-server.tsx`), not a
  // flat `slug` prop. Destructuring `slug` here left it undefined, which made
  // `blogPosts.find(...)` miss and the fallback render the first lesson for
  // every URL — correct <title>, wrong article body.
  const { slug } = params;
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];
  const { prev, next } = adjacentNotes(post);
  const chapter = chapterForOrder(post.order);
  const related = relatedNotes(post, 3);
  const editorial = lessonEditorial(post.slug);
  const standard = resolveLessonStandard(post, editorial);
  const challenge = beginnerChallenges[post.slug];
  const tocHeadings = post.body
    .filter((b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ text: b.text, id: slugifyHeading(b.text) }));

  return (
    <PageShell>
      <ReadingSpine
        lessonOrder={post.order}
        totalLessons={blogPosts.length}
        chapterTitle={chapter?.title}
      />
      <header className="border-border bg-muted/30 border-b pt-10 pb-10 md:pt-14 md:pb-14">
        <div className="container-page max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/blog" className="hover:text-foreground">
                  Notes
                </Link>
              </li>
              {chapter && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to={`/blog?chapter=${chapter.slug}`} className="hover:text-foreground">
                      {chapter.title}
                    </Link>
                  </li>
                </>
              )}
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-semibold">
              Lesson {post.order} of {blogPosts.length}
            </span>
            <span className="border-border bg-background text-foreground rounded-full border px-3 py-1 text-xs font-medium">
              {standard.category.label}
            </span>
            <span className="border-border bg-background text-muted-foreground rounded-full border px-3 py-1 text-xs">
              {standard.difficulty} · {standard.articleType.label}
            </span>
            {chapter && (
              <span className="border-border bg-background text-muted-foreground rounded-full border px-3 py-1 text-xs">
                {chapter.courseLabel} in class
              </span>
            )}
          </div>

          <h1 className="font-display mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-tight">
            {post.title}
          </h1>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed text-pretty">
            {post.excerpt}
          </p>

          <div className="border-border text-muted-foreground mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-6 text-sm">
            <span className="text-foreground flex items-center gap-3">
              <FounderPhoto className="size-11 shrink-0 rounded-full" alt={NOTES_AUTHOR.name} />
              <span>
                <span className="block font-semibold">{post.author}</span>
                <span className="text-muted-foreground block text-xs">{NOTES_AUTHOR.role}</span>
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" /> {readingTimeLabel(post.body)} read
            </span>
            {editorial.publishedAt ? (
              <span>
                Published{" "}
                <time dateTime={editorial.publishedAtIso ?? undefined}>
                  {editorial.publishedAt}
                </time>
              </span>
            ) : (
              <span>Released in the {SERIES_RELEASE.window} notes series</span>
            )}
            {editorial.reviewedAt ? (
              <span>
                Reviewed by{" "}
                <span className="text-foreground font-medium">{editorial.reviewer}</span> on{" "}
                <time dateTime={editorial.reviewedAtIso ?? undefined}>{editorial.reviewedAt}</time>
              </span>
            ) : (
              <span>Status: {standard.publicStatusLabel}</span>
            )}
            {chapter && (
              <span className="hidden sm:inline">
                Chapter: <span className="text-foreground font-medium">{chapter.title}</span>
              </span>
            )}
          </div>
        </div>
      </header>

      <EzoicUnderTitleAd />

      <article className="container-page max-w-3xl py-12 md:py-16">
        <figure className="border-border overflow-hidden rounded-xl border shadow-sm">
          <Image
            src={post.cover}
            alt={post.coverAlt}
            width={1200}
            height={675}
            sizes="(max-width: 768px) 100vw, 768px"
            className="aspect-[16/9] w-full object-cover"
            priority
          />
        </figure>

        {post.quickAnswer && (
          <div className="border-primary/25 bg-primary/5 mt-8 rounded-xl border p-5 sm:p-6">
            <p className="text-primary text-xs font-semibold tracking-wider uppercase">
              The short answer
            </p>
            <p className="text-foreground mt-2.5 text-base leading-relaxed font-medium">
              {post.quickAnswer}
            </p>
          </div>
        )}

        {(post.learningObjectives?.length || tocHeadings.length >= 3) && (
          <div className="border-border bg-muted/30 mt-8 grid gap-6 rounded-xl border p-6 sm:grid-cols-2">
            {post.learningObjectives && post.learningObjectives.length > 0 && (
              <div>
                <p className="text-primary text-xs font-semibold tracking-wider uppercase">
                  What you will learn
                </p>
                <ul className="text-foreground/85 mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed">
                  {post.learningObjectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}
            {tocHeadings.length >= 3 && (
              <nav aria-label="In this lesson">
                <p className="text-primary text-xs font-semibold tracking-wider uppercase">
                  In this lesson
                </p>
                <ol className="text-muted-foreground mt-3 space-y-1.5 text-sm">
                  {tocHeadings.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-foreground hover:underline">
                        {idx + 1}. {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        )}

        <div className="mt-10 space-y-6">
          {post.body.map((block, i) => (
            <Fragment key={i}>
              <Block block={block} />
              {i === 0 && <EzoicUnderFirstParagraphAd />}
              {/* After the second section: a natural pause, with the rest of the
                  lesson still below. Renders nothing unless the path registry
                  allows it and the reader has accepted optional cookies. */}
              {i === 1 && !challenge && <LessonInArticleAd />}
              {post.body.length >= 3 && i === Math.max(2, Math.floor(post.body.length / 2)) && (
                <EzoicMidContentAd />
              )}
            </Fragment>
          ))}
        </div>

        {post.body.length < 3 && <EzoicMidContentAd />}

        {challenge ? (
          <LessonChallengeCard key={post.slug} slug={post.slug} challenge={challenge} />
        ) : (
          <LessonEndAd />
        )}

        {standard.practiceTool && (
          <div className="border-border bg-card mt-8 flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-primary text-xs font-semibold tracking-wider uppercase">
                Free browser practice lab
              </p>
              <p className="font-display mt-1 text-lg font-semibold">
                {standard.practiceTool.label}
              </p>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                {standard.practiceTool.description}
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link to={standard.practiceTool.to}>Open lab</Link>
            </Button>
          </div>
        )}

        <aside className="border-primary/30 bg-primary/5 mt-12 rounded-xl border p-6">
          <p className="font-semibold">A note about examples</p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Learner stories in these lessons illustrate a teaching point; they are not offered as
            testimonials, placement records or evidence of measured employment or income outcomes.
            Software screens and online processes can change; check official instructions before
            acting on sensitive matters.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            <Link to="/editorial" className="text-primary hover:underline">
              How we maintain these notes
            </Link>
            <Link to="/editorial/corrections" className="text-primary hover:underline">
              Corrections log
            </Link>
            <a
              href={`mailto:help@cea.ng?subject=${encodeURIComponent(`Correction: ${post.title}`)}`}
              className="text-primary hover:underline"
            >
              Report a correction
            </a>
          </div>
        </aside>

        <nav
          aria-label="Lesson navigation"
          className="border-border mt-14 grid gap-4 border-t pt-10 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to="/blog/$slug"
              params={{ slug: prev.slug }}
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-xl border p-5 transition-colors"
            >
              <span className="text-muted-foreground flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                <ArrowLeft className="size-3.5" /> Previous lesson
              </span>
              <span className="font-display group-hover:text-primary mt-2 text-base leading-snug font-semibold">
                Lesson {prev.order}: {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/blog/$slug"
              params={{ slug: next.slug }}
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-xl border p-5 text-left transition-colors sm:text-right"
            >
              <span className="text-primary flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase sm:justify-end">
                Next lesson <ArrowRight className="size-3.5" />
              </span>
              <span className="font-display group-hover:text-primary mt-2 text-base leading-snug font-semibold">
                Lesson {next.order}: {next.title}
              </span>
            </Link>
          ) : (
            <Link
              to="/blog"
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-xl border p-5 text-left transition-colors sm:text-right"
            >
              <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                End of the series
              </span>
              <span className="font-display group-hover:text-primary mt-2 text-base font-semibold">
                Back to all notes
              </span>
            </Link>
          )}
        </nav>
      </article>

      {(related.length > 0 || chapter) && (
        <section className="border-border bg-muted/40 border-t">
          <div className="container-page py-14 md:py-16">
            {related.length > 0 && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-primary text-xs font-semibold tracking-[0.12em] uppercase">
                      Keep going
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {chapter ? `More from ${chapter.title}` : "Related notes"}
                    </h2>
                  </div>
                  {chapter && (
                    <Link
                      to={`/blog?chapter=${chapter.slug}`}
                      className="text-primary text-sm font-semibold hover:underline"
                    >
                      Browse the whole chapter →
                    </Link>
                  )}
                </div>
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                  {related.map((p) => (
                    <li key={p.slug} className="flex">
                      <NoteCard post={p} />
                    </li>
                  ))}
                </ul>
              </>
            )}
            {chapter?.courseSlug && (
              <div className="border-border bg-card mt-12 flex flex-col gap-5 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <div>
                  <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                    Taught in the room
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold">{chapter.courseLabel}</p>
                  <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
                    Prefer to learn this with a tutor and a machine in front of you? The course
                    covers these lessons, two sessions a week.
                  </p>
                </div>
                {/* A hand-rolled CTA rather than <Button>: the shared button is
                    `whitespace-nowrap`, and "View Computer Hardware & Repairs"
                    is wider than a 320px screen leaves. This one centres, wraps
                    to two lines and goes full width on a phone. */}
                <Link
                  to="/classes/$courseSlug"
                  params={{ courseSlug: chapter.courseSlug }}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold transition-colors sm:w-auto sm:whitespace-nowrap"
                >
                  View {chapter.courseLabel}
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      <CTASection
        primary={{ label: "View courses", to: "/classes" }}
        secondary={{ label: "Contact us", to: "/contact" }}
      />
    </PageShell>
  );
}
