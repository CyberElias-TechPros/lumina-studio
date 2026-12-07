/**
 * On-demand full-text search over the Notes library.
 *
 * The 227 lesson bodies are ~1 MB of prose. Two client components searched
 * inside them — the `/search` page and the `/blog` filter box — so the whole
 * library used to be in the JavaScript bundle of every page that showed a note
 * card. It is not needed to render anything: only to answer a query.
 *
 * So the corpus is a static file instead. `scripts/generate-blog-index.mjs`
 * writes `public/search-index.json` (slug → lowercased plain text), and this
 * module fetches it the first time someone types. Until then the request costs
 * nothing; after it, the browser caches the response.
 *
 * Everything here is optional-tolerant: if the fetch fails, callers fall back to
 * matching titles and excerpts, which are already in the bundle.
 */

export type SearchCorpus = {
  generated: string;
  lessons: number;
  haystacks: Record<string, string>;
};

export const SEARCH_INDEX_URL = "/search-index.json";

let corpusPromise: Promise<SearchCorpus | null> | null = null;

/**
 * Load the corpus once per session.
 *
 * Returns `null` rather than throwing when the file is unreachable — a search
 * box that degrades to title matching is better than one that errors.
 */
export function loadSearchCorpus(): Promise<SearchCorpus | null> {
  if (!corpusPromise) {
    corpusPromise = fetch(SEARCH_INDEX_URL, { credentials: "same-origin" })
      .then((response) => (response.ok ? (response.json() as Promise<SearchCorpus>) : null))
      .catch(() => null);
  }
  return corpusPromise;
}

/** Drop the cached corpus. Tests call this between cases. */
export function resetSearchCorpus(): void {
  corpusPromise = null;
}
