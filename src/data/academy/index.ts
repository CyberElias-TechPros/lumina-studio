/**
 * The Academy including its lecture prose — the server-side barrel.
 *
 * This module is the classroom: `sessionLectures` builds a 3.3 MB record from 40
 * lesson files, and `resolvedCourses` attaches those lectures to every session.
 * Only three things genuinely need it:
 *
 *   - `src/routes/classes/$courseSlug/$sessionSlug.tsx`, which renders a lecture
 *   - `src/lib/next-compat/{metadata,server-route}.ts`, which read lecture titles
 *   - `src/lib/next-compat/static-params.ts`, which enumerates published sessions
 *
 * Everything else — the classes index, the flyer, the enrolment wizard, the fee
 * receipt, site search, the mock API — needs courses and fees only, and must
 * import `./catalogue` instead. Importing this module from a client component
 * pulled all 40 lesson files into the browser: 832 kB gzip on `/` and `/classes`.
 *
 * The test is mechanical: if the file has `"use client"` at the top, it belongs
 * on `./catalogue`.
 */
import { allCourses, flyerCourses, rotatingCourses } from "./catalog";

import { resolveCourse as catalogueResolveCourse } from "./catalogue";
import type { ResolvedSession as CatalogueResolvedSession } from "./catalogue";
import type { AcademyCourse, ClassSession, SessionLecture } from "./types";
import { microsoftOfficeLessons } from "./lessons/microsoft-office";
import { microsoftOfficeLessonsB } from "./lessons/microsoft-office-documents";
import { microsoftOfficeExcelLessons } from "./lessons/microsoft-office-excel";
import { computerBasicsTypingLessonsA } from "./lessons/computer-basics-typing-a";
import { computerBasicsTypingLessonsB } from "./lessons/computer-basics-typing";
import { dataEntryLessonsA } from "./lessons/data-entry";
import { dataEntryLessonsB } from "./lessons/data-entry-b";
import { graphicDesignLessonsA } from "./lessons/graphic-design";
import { graphicDesignLessonsB } from "./lessons/graphic-design-b";
import { graphicDesignLessonsC } from "./lessons/graphic-design-c";
import { socialMediaLessonsA } from "./lessons/social-media-management";
import { socialMediaLessonsB } from "./lessons/social-media-management-b";
import { webDesignLessonsA } from "./lessons/web-design";
import { webDesignLessonsB } from "./lessons/web-design-b";
import { webDesignLessonsC } from "./lessons/web-design-c";
import { computerRepairsLessonsA } from "./lessons/computer-repairs";
import { computerRepairsLessonsB } from "./lessons/computer-repairs-b";
import { computerRepairsLessonsC } from "./lessons/computer-repairs-c";
import { cybersecurityLessonsA } from "./lessons/cybersecurity";
import { cybersecurityLessonsB } from "./lessons/cybersecurity-b";
import { cybersecurityLessonsC } from "./lessons/cybersecurity-c";
import { digitalMarketingLessonsA } from "./lessons/digital-marketing";
import { digitalMarketingLessonsB } from "./lessons/digital-marketing-b";
import { digitalMarketingLessonsC } from "./lessons/digital-marketing-c";
import { businessFreelancingLessonsA } from "./lessons/business-freelancing";
import { businessFreelancingLessonsB } from "./lessons/business-freelancing-b";
import { contentCreationLessonsA } from "./lessons/content-creation";
import { contentCreationLessonsB } from "./lessons/content-creation-b";
import { onlineTeachingLessonsA } from "./lessons/online-teaching";
import { onlineTeachingLessonsB } from "./lessons/online-teaching-b";
import { webDevelopmentLessonsA } from "./lessons/web-development";
import { webDevelopmentLessonsB } from "./lessons/web-development-b";
import { webDevelopmentLessonsC } from "./lessons/web-development-c";
import { webDevelopmentLessonsD } from "./lessons/web-development-d";
import { photographyLessons } from "./lessons/photography";
import { dataAnalyticsLessonsA } from "./lessons/data-analytics";
import { dataAnalyticsLessonsB } from "./lessons/data-analytics-b";
import { dataAnalyticsLessonsC } from "./lessons/data-analytics-c";
import { videoEditingLessonsA } from "./lessons/video-editing";
import { videoEditingLessonsB } from "./lessons/video-editing-b";
import { mobileAppLessonsA } from "./lessons/mobile-app-development";
import { mobileAppLessonsB } from "./lessons/mobile-app-development-b";
import { mobileAppLessonsC } from "./lessons/mobile-app-development-c";
import { wordpressLessonsA } from "./lessons/wordpress";
import { wordpressLessonsB } from "./lessons/wordpress-b";
import { networkingLessonsA } from "./lessons/computer-networking";
import { networkingLessonsB } from "./lessons/computer-networking-b";
import { itSupportLessonsA } from "./lessons/it-support";
import { itSupportLessonsB } from "./lessons/it-support-b";
import { digitalProductivityLessons } from "./lessons/digital-productivity";
import { aiProductivityLessons } from "./lessons/ai-productivity";

/*
 * Everything the catalogue exports is re-exported here so existing server-side
 * imports of `@/data/academy` keep working. The value exports below are the
 * lecture-aware ones this module adds.
 */
export * from "./catalogue";

/** Every published class lecture, keyed by "course/session". */
export const sessionLectures: Record<string, SessionLecture> = {
  ...withCoursePrefix("microsoft-office", {
    ...microsoftOfficeLessons,
    ...microsoftOfficeLessonsB,
    ...microsoftOfficeExcelLessons,
  }),
  ...withCoursePrefix("computer-basics-typing", {
    ...computerBasicsTypingLessonsA,
    ...computerBasicsTypingLessonsB,
  }),
  ...withCoursePrefix("data-entry", {
    ...dataEntryLessonsA,
    ...dataEntryLessonsB,
  }),
  ...withCoursePrefix("graphic-design", {
    ...graphicDesignLessonsA,
    ...graphicDesignLessonsB,
    ...graphicDesignLessonsC,
  }),
  ...withCoursePrefix("social-media-management", {
    ...socialMediaLessonsA,
    ...socialMediaLessonsB,
  }),
  ...withCoursePrefix("web-design", {
    ...webDesignLessonsA,
    ...webDesignLessonsB,
    ...webDesignLessonsC,
  }),
  ...withCoursePrefix("computer-repairs", {
    ...computerRepairsLessonsA,
    ...computerRepairsLessonsB,
    ...computerRepairsLessonsC,
  }),
  ...withCoursePrefix("cybersecurity", {
    ...cybersecurityLessonsA,
    ...cybersecurityLessonsB,
    ...cybersecurityLessonsC,
  }),
  ...withCoursePrefix("digital-marketing", {
    ...digitalMarketingLessonsA,
    ...digitalMarketingLessonsB,
    ...digitalMarketingLessonsC,
  }),
  ...withCoursePrefix("business-freelancing", {
    ...businessFreelancingLessonsA,
    ...businessFreelancingLessonsB,
  }),
  ...withCoursePrefix("content-creation", {
    ...contentCreationLessonsA,
    ...contentCreationLessonsB,
  }),
  ...withCoursePrefix("online-teaching", {
    ...onlineTeachingLessonsA,
    ...onlineTeachingLessonsB,
  }),
  ...withCoursePrefix("web-development", {
    ...webDevelopmentLessonsA,
    ...webDevelopmentLessonsB,
    ...webDevelopmentLessonsC,
    ...webDevelopmentLessonsD,
  }),
  ...withCoursePrefix("photography", {
    ...photographyLessons,
  }),
  ...withCoursePrefix("data-analytics", {
    ...dataAnalyticsLessonsA,
    ...dataAnalyticsLessonsB,
    ...dataAnalyticsLessonsC,
  }),
  ...withCoursePrefix("video-editing", {
    ...videoEditingLessonsA,
    ...videoEditingLessonsB,
  }),
  ...withCoursePrefix("mobile-app-development", {
    ...mobileAppLessonsA,
    ...mobileAppLessonsB,
    ...mobileAppLessonsC,
  }),
  ...withCoursePrefix("wordpress", {
    ...wordpressLessonsA,
    ...wordpressLessonsB,
  }),
  ...withCoursePrefix("computer-networking", {
    ...networkingLessonsA,
    ...networkingLessonsB,
  }),
  ...withCoursePrefix("it-support", {
    ...itSupportLessonsA,
    ...itSupportLessonsB,
  }),
  ...withCoursePrefix("digital-productivity", {
    ...digitalProductivityLessons,
  }),
  ...withCoursePrefix("ai-productivity", {
    ...aiProductivityLessons,
  }),
};

function withCoursePrefix(
  courseSlug: string,
  lessons: Record<string, SessionLecture>,
): Record<string, SessionLecture> {
  return Object.fromEntries(
    Object.entries(lessons).map(([sessionSlug, lecture]) => [
      `${courseSlug}/${sessionSlug}`,
      lecture,
    ]),
  );
}

/** A session with its lecture resolved, ready to render. */
export interface ResolvedSession extends CatalogueResolvedSession {
  lecture?: SessionLecture;
}

/** A course with lectures attached to its sessions. */
export interface ResolvedCourse extends Omit<AcademyCourse, "sessions"> {
  sessions: ResolvedSession[];
  sessionCount: number;
  publishedCount: number;
  totalMinutes: number;
}

/**
 * Attach lectures to a course's sessions.
 *
 * `resolveCourse` from `./catalogue` already flattened the sessions and counted
 * them; this only adds the prose. `publishedCount` is recomputed because a
 * catalogue count and a lecture-map lookup can only agree when the generated
 * key list is current — and this file can see the real answer.
 */
export function resolveCourse(course: AcademyCourse): ResolvedCourse {
  const resolved = catalogueResolveCourse(course);
  const sessions = resolved.sessions.map((session) => ({
    ...session,
    lecture: sessionLectures[`${course.slug}/${session.slug}`],
  }));
  return {
    ...resolved,
    sessions,
    publishedCount: sessions.filter((s) => s.lecture).length,
  };
}

export const resolvedCourses: ResolvedCourse[] = allCourses.map(resolveCourse);
export const resolvedFlyerCourses: ResolvedCourse[] = flyerCourses.map(resolveCourse);
export const resolvedRotatingCourses: ResolvedCourse[] = rotatingCourses.map(resolveCourse);

export function findCourse(slug: string): ResolvedCourse | undefined {
  return resolvedCourses.find((c) => c.slug === slug);
}

export function findSession(
  courseSlug: string,
  sessionSlug: string,
):
  | {
      course: ResolvedCourse;
      session: ResolvedSession;
      prev?: ResolvedSession;
      next?: ResolvedSession;
    }
  | undefined {
  const course = findCourse(courseSlug);
  if (!course) return undefined;
  const index = course.sessions.findIndex((s) => s.slug === sessionSlug);
  if (index === -1) return undefined;
  return {
    course,
    session: course.sessions[index],
    prev: course.sessions[index - 1],
    next: course.sessions[index + 1],
  };
}

/** Course slugs that have at least one published lecture. */
export function coursesWithLectures(): ResolvedCourse[] {
  return resolvedCourses.filter((c) => c.publishedCount > 0);
}

export function allPublishedSessions(): { course: ResolvedCourse; session: ResolvedSession }[] {
  return resolvedCourses.flatMap((course) =>
    course.sessions.filter((s) => s.lecture).map((session) => ({ course, session })),
  );
}

function lectureProse(lecture: SessionLecture): string {
  return [
    lecture.summary,
    ...lecture.objectives,
    lecture.learningPath?.fits ?? "",
    ...(lecture.learningPath?.prerequisites ?? []),
    lecture.learningPath?.unlocks ?? "",
    lecture.learningPath?.practiceTime ?? "",
    ...(lecture.learningPath?.definitionOfDone ?? []),
    ...(lecture.learningPath?.assumptions ?? []),
    ...lecture.blocks.flatMap((b) => [
      b.heading,
      ...b.body,
      b.remember ?? "",
      ...(b.code?.flatMap((sample) => [
        sample.filename ?? "",
        sample.caption ?? "",
        sample.source,
      ]) ?? []),
    ]),
    ...(lecture.figures?.flatMap((f) => [f.alt, f.caption]) ?? []),
    lecture.demonstration.intro,
    ...lecture.demonstration.steps.flatMap((s) => [s.step, s.detail]),
    lecture.practice.title,
    lecture.practice.brief,
    ...lecture.practice.steps,
    lecture.practice.standard,
    ...lecture.pitfalls.flatMap((p) => [p.problem, p.fix]),
    ...(lecture.troubleshooting?.flatMap((t) => [
      t.symptom,
      t.likelyCause,
      t.check,
      t.fix,
      t.prevention,
      t.whenToStop ?? "",
    ]) ?? []),
    ...(lecture.safetyNotes ?? []),
    ...lecture.expertNotes,
    ...lecture.vocabulary.flatMap((v) => [v.term, v.meaning]),
    ...lecture.homework.flatMap((h) => [h.task, h.detail]),
    ...(lecture.exercises?.flatMap((e) => [
      e.title,
      e.prompt,
      e.hint ?? "",
      e.expected,
      e.solution,
    ]) ?? []),
    ...(lecture.mastery ?? []),
    ...lecture.rubric.flatMap((r) => [r.criterion, r.passing, r.excellent]),
    ...lecture.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
}

/** Honest reading time for a lecture, computed from its actual content. */
export function lectureReadingMinutes(lecture: SessionLecture): number {
  const words = lectureProse(lecture).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function lectureWordCount(lecture: SessionLecture): number {
  return lectureProse(lecture).split(/\s+/).filter(Boolean).length;
}
