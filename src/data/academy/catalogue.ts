/**
 * The Academy catalogue — every course, its sessions and its price — without
 * the lecture prose.
 *
 * Courses come in three groups (`allCourses` = flyer + rotating + longform), and
 * every consumer outside the classroom pages only needs the catalogue: the
 * classes index, the flyer, the enrolment wizard, the fee receipt, the site
 * search and the mock API. Those are client components, and before this split
 * each one imported `./index`, which also builds `sessionLectures` — 3.3 MB of
 * lecture source across 40 files, 832 kB gzip once compiled.
 *
 * The split mirrors `src/data/blog.ts` / `src/data/blog-meta.ts`:
 *
 *   - `catalogue.ts`  courses, sessions, fees, schedules — safe in the browser
 *   - `index.ts`      the same plus `sessionLectures` — server and node scripts
 *
 * Import from `./catalogue` anywhere. Import from `./index` only in a server
 * component or a node script that actually renders lecture bodies.
 */
import { allCourses, flyerCourses, rotatingCourses } from "./catalog";
import { publishedLectureKeys } from "./catalogue.generated";
import type { AcademyCourse, ClassSession, CourseCategory } from "./types";
import {
  longformPrograms,
  findLongformProgram,
  longScheduleOptions,
  shortScheduleOptions,
  timeSlotOptions,
  modeOptions,
  shortPaymentPlans,
  longPaymentPlans,
  NEXT_COHORTS,
  WHAT_TO_BRING,
  FEE_NOTES,
} from "./longform";

export * from "./types";
export * from "./media";
export { allCourses, flyerCourses, rotatingCourses, longformPrograms, findLongformProgram };
export {
  longScheduleOptions,
  shortScheduleOptions,
  timeSlotOptions,
  modeOptions,
  shortPaymentPlans,
  longPaymentPlans,
  NEXT_COHORTS,
  WHAT_TO_BRING,
  FEE_NOTES,
};
export type { LongformProgram, ScheduleOption, PaymentPlanOption } from "./longform";

/**
 * A session with its course context attached.
 *
 * `lecture` is deliberately absent here: the catalogue knows every session and
 * whether one has been published, but not the prose. `./index` re-exports this
 * pair with the `lecture` field added.
 */
export interface ResolvedSession extends ClassSession {
  courseSlug: string;
  courseTitle: string;
}

/** A course with its sessions flattened and counted. No lecture prose. */
export interface ResolvedCourse extends Omit<AcademyCourse, "sessions"> {
  sessions: ResolvedSession[];
  sessionCount: number;
  publishedCount: number;
  totalMinutes: number;
}

/**
 * Session slugs that have a published lecture.
 *
 * A hand-maintained list would rot the moment a lecture is added, so the set is
 * generated from `sessionLectures`' own keys by
 * `scripts/generate-academy-index.mjs` and shipped as data. That file is the
 * only thing on this side of the split that knows which sessions are written.
 */
export const resolvedSessionLectures = new Set(publishedLectureKeys);

export function resolveCourse(course: AcademyCourse): ResolvedCourse {
  const sessions = course.sessions.map((session) => ({
    ...session,
    courseSlug: course.slug,
    courseTitle: course.title,
  }));
  return {
    ...course,
    sessions,
    sessionCount: sessions.length,
    publishedCount: sessions.filter((s) => resolvedSessionLectures.has(`${course.slug}/${s.slug}`))
      .length,
    totalMinutes: sessions.reduce((sum, s) => sum + s.minutes, 0),
  };
}

export const resolvedCourses: ResolvedCourse[] = allCourses.map(resolveCourse);
export const resolvedFlyerCourses: ResolvedCourse[] = flyerCourses.map(resolveCourse);
export const resolvedRotatingCourses: ResolvedCourse[] = rotatingCourses.map(resolveCourse);

export function findCourse(slug: string): ResolvedCourse | undefined {
  return resolvedCourses.find((c) => c.slug === slug);
}

/** Course slugs that have at least one published lecture. */
export function coursesWithLectures(): ResolvedCourse[] {
  return resolvedCourses.filter((c) => c.publishedCount > 0);
}

export function formatFee(fee: number): string {
  return `₦${fee.toLocaleString("en-NG")}`;
}

export function formatDuration(course: ResolvedCourse | AcademyCourse): string {
  return `${course.weeks} week${course.weeks === 1 ? "" : "s"} · ${course.sessions.length} sessions`;
}

export const courseCategories: CourseCategory[] = [
  "Office & Data",
  "Creative & Media",
  "Web & Code",
  "Hardware & Security",
  "Business & Teaching",
];
