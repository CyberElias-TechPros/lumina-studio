"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { getPageHead } from "@/lib/seo";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, PageShell } from "@/components/marketing/shell";
import { NoteCard } from "@/components/marketing/note-card";
import { BlogIndexAd } from "@/components/marketing/ad-slots";
import { EzoicMidContentAd, EzoicUnderTitleAd } from "@/components/ezoic/ezoic-ads";
import { blogIndex } from "@/data/blog-index.generated";
import { CEA_CATEGORIES } from "@/data/editorial/publication-standard";
import { chapterContains, noteChapters, type NoteChapter } from "@/data/note-chapters";
import { notesInChapter } from "@/lib/note-navigation";
import { loadSearchCorpus } from "@/lib/blog-search";
import {
  browseNotes,
  countNotesInCategory,
  isCeaCategory,
  isNoteChapter,
  NOTES_PAGE_SIZE,
  NOTES_SORT_OPTIONS,
  notesInLearningOrder,
  pageWindow,
  type NotesSort,
} from "@/lib/notes-browse";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  head: () =>
    getPageHead({
      title: "Notes — computer skills from scratch",
      description:
        "A free self-study library of practical computer lessons: files, email, office work, phones and safer browsing. Browse by chapter, search by task and practise at your own pace.",
      path: "/blog",
    }),
  component: Blog,
});

const ALL = "all";

function Blog() {
  const [query, setQuery] = useState("");
  // Chapters whose posts are not part of the numbered course. Counted from the
  // index so the number on the card is the number the filter will show.
  const strandChapters = useMemo(
    () =>
      ["build-with-ai", "design-that-works", "teaching-that-lands", "shipping-and-money"]
        .map((slug) => noteChapters.find((c) => c.slug === slug))
        .filter((c): c is NoteChapter => Boolean(c))
        .map((c) => ({ ...c, count: blogIndex.filter((p) => chapterContains(c, p.order)).length })),
    [],
  );

  const [chapter, setChapter] = useState<string>(ALL);
  const [category, setCategory] = useState<string>(ALL);
  const [sort, setSort] = useState<NotesSort>("lesson");
  const [page, setPage] = useState(1);
  const [restored, setRestored] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  /**
   * The lesson prose is not in the bundle any more; the filter box fetches the
   * plain-text corpus when someone actually types, and matches titles and
   * excerpts until then.
   */
  const [haystacks, setHaystacks] = useState<Record<string, string> | null>(null);

  // Read a shared view (?chapter=&category=&q=&sort=&page=) once on the client, then keep
  // the URL in step so readers can bookmark or share the view they are on.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ch = params.get("chapter");
    if (ch && (ch === ALL || isNoteChapter(ch))) setChapter(ch);
    const cat = params.get("category");
    if (cat && (cat === ALL || isCeaCategory(cat))) setCategory(cat);
    const q = params.get("q");
    if (q) setQuery(q);
    const s = params.get("sort");
    if (s === "quick" || s === "deep") setSort(s);
    const pg = Number(params.get("page"));
    if (Number.isInteger(pg) && pg > 1) setPage(pg);
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    const params = new URLSearchParams();
    if (chapter !== ALL) params.set("chapter", chapter);
    if (category !== ALL) params.set("category", category);
    if (query.trim()) params.set("q", query.trim());
    if (sort !== "lesson") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
  }, [restored, chapter, category, query, sort, page]);

  const searching = query.trim().length > 0;

  useEffect(() => {
    if (!searching || haystacks) return;
    let active = true;
    loadSearchCorpus().then((corpus) => {
      if (active && corpus) setHaystacks(corpus.haystacks);
    });
    return () => {
      active = false;
    };
  }, [searching, haystacks]);

  const results = useMemo(
    () =>
      browseNotes({
        query,
        chapter,
        category,
        sort,
        haystackFor: haystacks ? (slug) => haystacks[slug] : undefined,
      }),
    [query, chapter, category, sort, haystacks],
  );
  const totalPages = Math.max(1, Math.ceil(results.length / NOTES_PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageStart = (current - 1) * NOTES_PAGE_SIZE;
  const visible = results.slice(pageStart, pageStart + NOTES_PAGE_SIZE);

  const activeChapter =
    chapter === ALL ? null : (noteChapters.find((c) => c.slug === chapter) ?? null);
  const activeCategory =
    category === ALL ? null : (CEA_CATEGORIES.find((c) => c.id === category) ?? null);
  const filtered = Boolean(activeChapter) || Boolean(activeCategory) || searching;

  const chooseChapter = (slug: string) => {
    setChapter(slug);
    setPage(1);
  };
  const chooseCategory = (id: string) => {
    setCategory(id);
    setPage(1);
  };
  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const clearAll = () => {
    setQuery("");
    setChapter(ALL);
    setCategory(ALL);
    setPage(1);
  };
  const goToPage = (next: number) => {
    setPage(next);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultsRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <PageShell>
      {/* Hero */}
      <section className="border-border border-b">
        <div className="container-page py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">Notes</li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                CEA Knowledge Library · {blogIndex.length} Free Lessons
              </p>
              <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                A better place to begin.
              </h1>
              <p className="text-muted-foreground mt-5 text-base leading-relaxed text-pretty sm:text-[17px]">
                {blogIndex.length} practical explanations, guides and step-by-step lessons in{" "}
                {noteChapters.length} chapters, written by Ellis Dennis Graham at Cyber Elias
                Academy. Search a task, skill or question, or start at Lesson 1.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg">
                <Link to="/blog/$slug" params={{ slug: notesInLearningOrder[0].slug }}>
                  Start at lesson 1 <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/practice/computer-basics">
                  Try the Computer Basics Lab <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Link
                to="/learning-trail"
                className="text-primary inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
              >
                Your learning trail <ArrowRight className="size-4" />
              </Link>
              <Link to="/editorial" className="text-muted-foreground text-sm hover:underline">
                How we maintain the notes
              </Link>
            </div>
          </div>

          {/* The four strands that sit outside the 1-210 learning path. Without
              this row they exist only behind a chapter chip, which is how sixty
              published articles became hard to find. */}
          <div className="mt-10">
            <p className="text-muted-foreground font-mono text-xs font-semibold tracking-[0.14em] uppercase">
              Series, outside the learning path
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {strandChapters.map((ch) => (
                <li key={ch.slug}>
                  <Link
                    to="/blog"
                    search={{ chapter: ch.slug }}
                    className="border-border bg-card hover:border-foreground/25 flex h-full flex-col rounded-xl border p-4 transition-colors"
                  >
                    <span className="text-foreground text-sm font-semibold">{ch.title}</span>
                    <span className="text-muted-foreground mt-1 text-xs leading-relaxed">
                      {ch.blurb}
                    </span>
                    <span className="text-primary mt-2 inline-flex items-center gap-1 text-xs font-semibold">
                      {ch.count} articles <ArrowRight className="size-3" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-10 max-w-2xl">
            <label htmlFor="notes-search" className="sr-only">
              Search notes
            </label>
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
            <input
              id="notes-search"
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="Search by task, e.g. “backup”"
              className="border-input bg-background focus-visible:ring-ring placeholder:text-muted-foreground h-14 w-full rounded-xl border pr-12 pl-12 text-base shadow-sm focus-visible:ring-2 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => changeQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-lg"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <EzoicUnderTitleAd />

      {/* Server-rendered opening block. The index is auto-flipped to the client
          runtime (the filter/search use hooks), so a no-JS crawler previously
          saw only the hero and an empty shell. This block names exactly what is
          in the library and lists the first ten lessons with real titles and
          links, rendered into the initial HTML. The interactive app on top of it
          adds the full 227-lesson filter when JavaScript is available. */}
      <noscript>
        <section
          className="border-border bg-card/50 border-b"
          aria-label="What is in the notes library"
        >
          <div className="container-page py-12 md:py-16">
            <p className="text-primary text-xs font-semibold tracking-[0.16em] uppercase">
              What is here
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {blogIndex.length} free lessons in {noteChapters.length} chapters
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
              Every lesson is a short, practical guide to one everyday computer task — written
              by Ellis Dennis Graham at Cyber Elias Academy and published for free. They are
              organised as a learning path: start at lesson 1, each chapter builds on the one
              before it. Search the library by task, or open a lesson directly.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  The first ten lessons
                </h3>
                <ol className="mt-4 space-y-2">
                  {notesInLearningOrder.slice(0, 10).map((post, i) => (
                    <li key={post.slug} className="text-sm">
                      <Link
                        to="/blog/$slug"
                        params={{ slug: post.slug }}
                        className="text-foreground font-medium hover:text-primary hover:underline"
                      >
                        {i + 1}. {post.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  Browse by chapter
                </h3>
                <ul className="mt-4 space-y-2">
                  {noteChapters.slice(0, 8).map((ch) => (
                    <li key={ch.slug} className="text-sm">
                      <Link
                        to="/blog"
                        search={{ chapter: ch.slug }}
                        className="text-foreground hover:text-primary hover:underline"
                      >
                        {ch.title}
                      </Link>
                      <span className="text-muted-foreground">
                        {" "}
                        · {notesInChapter(ch).length} lessons
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </noscript>

      {/* Mobile and tablet: horizontal chapter chips */}
      <div className="border-border bg-background sticky top-16 z-20 border-b lg:hidden">
        <nav aria-label="Chapters" className="container-page">
          <ul className="-mx-1 flex snap-x gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { slug: ALL, title: "All lessons" },
              ...noteChapters.map((c) => ({ slug: c.slug, title: c.title })),
            ].map((c) => (
              <li key={c.slug} className="snap-start">
                <button
                  type="button"
                  onClick={() => chooseChapter(c.slug)}
                  aria-pressed={chapter === c.slug}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm whitespace-nowrap transition-colors",
                    chapter === c.slug
                      ? "border-primary bg-primary text-primary-foreground font-medium"
                      : "border-border bg-card hover:border-primary/40",
                  )}
                >
                  {c.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-page grid gap-10 py-10 md:py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        {/* Desktop: chapter sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">
              Chapters
            </p>
            <nav aria-label="Chapters" className="mt-3">
              <ul className="space-y-1">
                <li>
                  <ChapterButton
                    active={chapter === ALL}
                    onClick={() => chooseChapter(ALL)}
                    label="All lessons"
                    count={blogIndex.length}
                  />
                </li>
                {noteChapters.map((ch) => (
                  <li key={ch.slug}>
                    <ChapterButton
                      active={chapter === ch.slug}
                      onClick={() => chooseChapter(ch.slug)}
                      label={ch.title}
                      count={notesInChapter(ch).length}
                      detail={`Lessons ${ch.from}–${ch.to} · ${ch.courseLabel}`}
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Results */}
        <div ref={resultsRef} className="min-w-0">
          <div className="border-border flex flex-wrap items-center justify-between gap-4 border-b pb-5">
            <div>
              <p className="font-display text-xl font-semibold tracking-tight" aria-live="polite">
                {activeChapter
                  ? activeChapter.title
                  : activeCategory
                    ? activeCategory.label
                    : "All lessons"}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                {results.length === 0
                  ? "No lessons match"
                  : `Showing ${pageStart + 1}–${pageStart + visible.length} of ${results.length} ${results.length === 1 ? "lesson" : "lessons"}`}
                {searching && (
                  <>
                    {" "}
                    for <span className="text-foreground font-medium">“{query.trim()}”</span>
                  </>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="notes-sort" className="text-muted-foreground text-sm">
                Sort by
              </label>
              <select
                id="notes-sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as NotesSort);
                  setPage(1);
                }}
                className="border-input bg-background focus-visible:ring-ring h-9 rounded-lg border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
              >
                {NOTES_SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Subject categories"
          >
            <button
              type="button"
              onClick={() => chooseCategory(ALL)}
              aria-pressed={category === ALL}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors",
                category === ALL
                  ? "border-primary bg-primary/10 text-primary font-semibold"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              All subjects
            </button>
            {CEA_CATEGORIES.filter((cat) => countNotesInCategory(cat.id) > 0).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => chooseCategory(category === cat.id ? ALL : cat.id)}
                aria-pressed={category === cat.id}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition-colors",
                  category === cat.id
                    ? "border-primary bg-primary/10 text-primary font-semibold"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {cat.label} ({countNotesInCategory(cat.id)})
              </button>
            ))}
          </div>

          {filtered && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground mr-1 text-sm">Filters:</span>
              {activeChapter && (
                <FilterChip label={activeChapter.title} onRemove={() => chooseChapter(ALL)} />
              )}
              {activeCategory && (
                <FilterChip label={activeCategory.label} onRemove={() => chooseCategory(ALL)} />
              )}
              {searching && (
                <FilterChip label={`“${query.trim()}”`} onRemove={() => changeQuery("")} />
              )}
              <button
                type="button"
                onClick={clearAll}
                className="text-primary ml-1 text-sm font-medium hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="border-border bg-muted/30 mt-8 rounded-xl border border-dashed p-10 text-center">
              <BookOpen className="text-muted-foreground mx-auto size-8" />
              <p className="font-display mt-4 text-lg font-semibold">
                No lessons match that search
              </p>
              <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm leading-relaxed">
                Try a shorter word, such as “file”, “email” or “backup”, or browse the chapters
                instead.
              </p>
              <Button className="mt-6" variant="outline" onClick={clearAll}>
                Show all lessons
              </Button>
            </div>
          ) : (
            <>
              <h2 className="sr-only">
                {chapter === ALL
                  ? "All lessons"
                  : noteChapters.find((c) => c.slug === chapter)?.title}
              </h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((post) => (
                  <li key={post.slug} className="flex">
                    <NoteCard post={post} />
                  </li>
                ))}
              </ul>
            </>
          )}

          {totalPages > 1 && (
            <Pagination current={current} total={totalPages} onChange={goToPage} />
          )}

          <EzoicMidContentAd />
          <BlogIndexAd />
        </div>
      </div>

      <section className="border-border bg-muted/40 border-y">
        <div className="container-page grid gap-6 py-12 md:grid-cols-[1fr_auto] md:items-center md:py-14">
          <div className="max-w-2xl">
            <p className="font-display text-xl font-semibold">
              New to computers? Start at the beginning.
            </p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Lesson 1 assumes nothing. Every chapter after it builds on the one before, so the
              order matters.
            </p>
          </div>
          <Button asChild>
            <Link to="/blog/$slug" params={{ slug: notesInLearningOrder[0].slug }}>
              Read lesson 1 <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <CTASection
        title="Prefer a class?"
        description="The same basics are taught at the centre, two sessions a week, with a machine in front of you."
        primary={{ label: "View courses", to: "/classes" }}
        secondary={{ label: "Contact us", to: "/contact" }}
      />
    </PageShell>
  );
}

function ChapterButton({
  active,
  onClick,
  label,
  count,
  detail,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  detail?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "group flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
        active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
      )}
    >
      <span className="min-w-0">
        <span
          className={cn("block text-sm leading-snug", active ? "font-semibold" : "font-medium")}
        >
          {label}
        </span>
        {detail && (
          <span
            className={cn(
              "mt-0.5 block text-xs leading-snug",
              active ? "text-primary-foreground/80" : "text-muted-foreground",
            )}
          >
            {detail}
          </span>
        )}
      </span>
      <span
        className={cn(
          "mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
          active ? "bg-white/20 text-primary-foreground" : "bg-muted text-muted-foreground",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="bg-muted inline-flex items-center gap-1.5 rounded-full py-1 pr-1 pl-3 text-sm">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="hover:bg-background grid size-5 place-items-center rounded-full"
      >
        <X className="size-3.5" />
      </button>
    </span>
  );
}

function Pagination({
  current,
  total,
  onChange,
}: {
  current: number;
  total: number;
  onChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-4" /> Previous
      </Button>
      <ul className="flex items-center gap-1">
        {pageWindow(current, total).map((item, i) =>
          item === "…" ? (
            <li key={`gap-${i}`} className="text-muted-foreground px-2 text-sm" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                onClick={() => onChange(item)}
                aria-current={item === current ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={cn(
                  "grid size-9 place-items-center rounded-lg text-sm tabular-nums transition-colors",
                  item === current
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "hover:bg-muted text-foreground",
                )}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ul>
      <Button
        variant="outline"
        size="sm"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
        aria-label="Next page"
      >
        Next <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}
