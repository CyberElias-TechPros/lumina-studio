/**
 * Blog types and the metadata-derivation helpers.
 *
 * This module is deliberately tiny and dependency-free so it is safe to import
 * from client components: types cost nothing at runtime, and the helpers below
 * read `lessonEditorial`/`noteChapters` rather than the 1.2 MB of lesson prose.
 * See the header of `blog.ts` for why the split exists.
 */
import type {
  CeaArticleTypeId,
  CeaCategoryId,
  CeaDifficulty,
} from "./editorial/publication-standard";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "figure"; src: string; alt: string; caption: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Optional search-intent optimised title/description used in <title> and meta tags without altering the editorial H1. */
  seoTitle?: string;
  seoDescription?: string;
  /** Optional explicit CEA-LPS overrides; defaults are derived via resolveLessonStandard(). */
  category?: CeaCategoryId;
  articleType?: CeaArticleTypeId;
  difficulty?: CeaDifficulty;
  learningObjectives?: string[];
  /**
   * The answer, in one or two sentences, rendered in a lead box ABOVE the body.
   *
   * Why this exists: the 2026-11 Search Console export showed ~150 queries at
   * 0 clicks with the top entry "soc room" at 50 impressions. The lessons were
   * already ranking on page 1-2, but 98% of them opened with a catalogue line
   * ("This lesson teaches you…") instead of answering the question the reader
   * typed. Someone arriving from a phone snippet gets their answer in the first
   * sentence or they bounce back to the results.
   *
   * Keep it to what a person would say out loud if asked the question directly.
   * No "in this lesson", no promise of what comes later.
   */
  quickAnswer?: string;
  series: string;
  order: number;
  author: string;
  cover: string;
  coverAlt: string;
  body: BlogBlock[];
};

/** A post without its body — what a card, a search row or a sitemap needs. */
export type BlogPostSummary = Omit<BlogPost, "body">;

/**
 * A post as the browser receives it: everything a card, a search row or a
 * sitemap needs, plus reading time derived from the body at build time.
 *
 * `minutes` exists so a card can say "4 min read" without the prose being in
 * the bundle. Produced by `scripts/generate-blog-index.mjs`.
 *
 * Full-text search is not here: the plain text of every lesson is written to
 * `public/search-index.json` and fetched only by the pages that search inside
 * it. See `src/lib/blog-search.ts`.
 */
export type BlogIndexEntry = BlogPostSummary & {
  /** Honest reading time in minutes, ~200 words per minute. */
  minutes: number;
};

/** Derive the summary shape from a full post. Used by the index generator. */
export function toSummary({ body: _body, ...rest }: BlogPost): BlogPostSummary {
  return rest;
}
