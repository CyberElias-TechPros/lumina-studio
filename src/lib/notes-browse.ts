import { blogIndex } from "@/data/blog-index.generated";
import type { BlogIndexEntry } from "@/data/blog-meta";
import {
  CEA_CATEGORIES,
  resolveLessonStandard,
  type CeaCategoryId,
} from "@/data/editorial/publication-standard";
import { lessonEditorial } from "@/data/editorial";
import { chapterForOrder, noteChapters } from "@/data/note-chapters";

export type NotesSort = "lesson" | "quick" | "deep";

export const NOTES_SORT_OPTIONS: { value: NotesSort; label: string }[] = [
  { value: "lesson", label: "Learning order" },
  { value: "quick", label: "Quickest reads" },
  { value: "deep", label: "Longest reads" },
];

export const NOTES_PAGE_SIZE = 12;

/** Lessons in learning order. Computed once; the list is static content. */
export const notesInLearningOrder: BlogIndexEntry[] = [...blogIndex].sort(
  (a, b) => a.order - b.order,
);

type Indexed = {
  post: BlogIndexEntry;
  categoryId: CeaCategoryId;
};

const indexed: Indexed[] = notesInLearningOrder.map((post) => {
  const standard = resolveLessonStandard(post, lessonEditorial(post.slug));
  return { post, categoryId: standard.category.id };
});

export function isNoteChapter(slug: string): boolean {
  return noteChapters.some((c) => c.slug === slug);
}

export function isCeaCategory(id: string): id is CeaCategoryId {
  return CEA_CATEGORIES.some((c) => c.id === id);
}

export function countNotesInCategory(categoryId: CeaCategoryId): number {
  return indexed.filter((entry) => entry.categoryId === categoryId).length;
}

/**
 * Filter by chapter, CEA-LPS category, and search text, then sort.
 *
 * `haystackFor` supplies the full-text part of the match. The prose is no longer
 * in the bundle, so the caller passes the corpus it fetched (see
 * `lib/blog-search.ts`) or `null` when it wants title/excerpt matching only.
 */
export function browseNotes({
  query,
  chapter,
  category = "all",
  sort,
  haystackFor,
}: {
  query: string;
  chapter: string;
  category?: string;
  sort: NotesSort;
  haystackFor?: (slug: string) => string | undefined;
}): BlogIndexEntry[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const chapterRange =
    chapter === "all" ? null : (noteChapters.find((c) => c.slug === chapter) ?? null);
  const activeCategory = category !== "all" && isCeaCategory(category) ? category : null;

  const matched = indexed.filter((entry) => {
    if (
      chapterRange &&
      (entry.post.order < chapterRange.from || entry.post.order > chapterRange.to)
    )
      return false;
    if (activeCategory && entry.categoryId !== activeCategory) return false;
    if (terms.length === 0) return true;
    const hay =
      haystackFor?.(entry.post.slug) ??
      `${entry.post.title} ${entry.post.seoTitle ?? ""} ${entry.post.excerpt} ${
        entry.post.seoDescription ?? ""
      } ${entry.post.series}`.toLowerCase();
    return terms.every((term) => hay.includes(term));
  });

  if (sort === "quick")
    matched.sort((a, b) => a.post.minutes - b.post.minutes || a.post.order - b.post.order);
  if (sort === "deep")
    matched.sort((a, b) => b.post.minutes - a.post.minutes || a.post.order - b.post.order);

  return matched.map((entry) => entry.post);
}

/** Page numbers with ellipses, e.g. [1, "…", 4, 5, 6, "…", 18]. */
export function pageWindow(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}
