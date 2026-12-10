/**
 * Chapter grouping and "read next" for the Notes library, over the browser-safe
 * index.
 *
 * These helpers used to live in `data/note-chapters.ts` and operate on full
 * `BlogPost` objects, which meant every page that needed `adjacentNotes` or a
 * chapter count also imported 1.2 MB of lesson prose. They only ever read
 * `slug`, `title` and `order`, so they now take `BlogIndexEntry`.
 *
 * `data/note-chapters.ts` keeps the chapter definitions themselves.
 */
import { blogIndex } from "@/data/blog-index.generated";
import type { BlogIndexEntry } from "@/data/blog-meta";
import { chapterContains, chapterForOrder, type NoteChapter } from "@/data/note-chapters";

/** Every lesson in reading order. Computed once; the list is static. */
const byOrder: BlogIndexEntry[] = [...blogIndex].sort((a, b) => a.order - b.order);

export function notesInOrder(): BlogIndexEntry[] {
  return byOrder;
}

export function notesInChapter(chapter: NoteChapter): BlogIndexEntry[] {
  return byOrder.filter((p) => chapterContains(chapter, p.order));
}

export function adjacentNotes(post: { slug: string }): {
  prev?: BlogIndexEntry;
  next?: BlogIndexEntry;
} {
  const i = byOrder.findIndex((p) => p.slug === post.slug);
  if (i < 0) return {};
  return { prev: byOrder[i - 1], next: byOrder[i + 1] };
}

/**
 * Three nearby lessons: the next ones in the chapter first, then the previous
 * ones, so a reader finishing a lesson always has somewhere forward to go.
 */
export function relatedNotes(post: { slug: string; order: number }, count = 3): BlogIndexEntry[] {
  const chapter = chapterForOrder(post.order);
  const pool = chapter
    ? notesInChapter(chapter).filter((p) => p.slug !== post.slug)
    : byOrder.filter((p) => p.slug !== post.slug);
  const later = pool.filter((p) => p.order > post.order);
  const earlier = pool.filter((p) => p.order < post.order).reverse();
  return [...later, ...earlier].slice(0, count);
}
