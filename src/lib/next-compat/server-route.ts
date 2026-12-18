import { notFound, permanentRedirect } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { getDigitalProduct } from "@/data/digital-products";
import { findCourse, findSession } from "@/data/academy";
import { getCourseToolkit } from "@/data/course-toolkits";
import { resolveBlogSlugRedirect } from "@/lib/legacy-redirects";
import { AI_LESSON_INDEX } from "@/data/ai-lessons-index.generated";

const aiLessonKeys = new Set(AI_LESSON_INDEX.map((entry) => entry.key));

/** Handle route guards that must run before rendering the page on the server. */
export function checkServerRoute(pathname: string, params: Record<string, string>): void {
  if (pathname.startsWith("/blog/") && params.slug) {
    const legacyTarget = resolveBlogSlugRedirect(params.slug);
    if (legacyTarget) permanentRedirect(legacyTarget);
    // Unknown slugs are a real 404. Redirecting them to /blog is a "soft 404"
    // to Google and shows up as "Page with redirect" in Search Console.
    if (!blogPosts.some((post) => post.slug === params.slug)) notFound();
  }

  if (pathname.startsWith("/classes/") && params.courseSlug && params.sessionSlug) {
    if (!findSession(params.courseSlug, params.sessionSlug)) notFound();
  }

  if (pathname.startsWith("/manuals/") && params.courseSlug && !findCourse(params.courseSlug)) {
    notFound();
  }

  if (
    pathname.startsWith("/tools/courses/") &&
    params.courseSlug &&
    !getCourseToolkit(params.courseSlug)
  ) {
    notFound();
  }

  if (pathname.startsWith("/shop/") && params.slug && !getDigitalProduct(params.slug)) {
    notFound();
  }

  if (pathname.startsWith("/ai-engineering/") && params.phase && params.lesson) {
    if (!aiLessonKeys.has(`${params.phase}/${params.lesson}`)) notFound();
  }
}
