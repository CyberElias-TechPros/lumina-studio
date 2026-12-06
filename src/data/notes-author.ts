/**
 * The byline for the Notes series.
 *
 * Lives on its own because it is the only part of `blog.ts` that client
 * components need: `FounderPhoto` renders the author's portrait on `/about`,
 * `/team` and every lesson. Importing `blog.ts` for one object pulled every
 * lesson body into the browser bundle. `blog.ts` re-exports this, so server code
 * can keep importing it from either place.
 */
export const NOTES_AUTHOR = {
  name: "Ellis Dennis Graham",
  role: "Founder & Lead Educator, Cyber Elias Academy",
  photo: "/images/team/ellis-dennis-graham.jpg",
} as const;
