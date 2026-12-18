import { allPublishedSessions, coursesWithLectures } from "@/data/academy";
import { blogPosts } from "@/data/blog";
import { digitalProducts } from "@/data/digital-products";
import { COURSE_TOOLKITS } from "@/data/course-toolkits";

/** Static slugs for public catalog routes; other dynamic routes remain on-demand. */
export function getStaticParamsForRoute(file: string): Record<string, string>[] {
  if (file === "blog.$slug.tsx") {
    return blogPosts.map((post) => ({ slug: post.slug }));
  }

  if (file === "classes.$courseSlug.index.tsx") {
    return coursesWithLectures().map((course) => ({ courseSlug: course.slug }));
  }

  if (file === "manuals.$courseSlug.tsx" || file === "tools.courses.$courseSlug.tsx") {
    return COURSE_TOOLKITS.map(({ courseSlug }) => ({ courseSlug }));
  }

  if (file === "classes.$courseSlug.$sessionSlug.tsx") {
    return allPublishedSessions().map(({ course, session }) => ({
      courseSlug: course.slug,
      sessionSlug: session.slug,
    }));
  }

  if (
    file === "shop.$slug.index.tsx" ||
    file === "shop.$slug.checkout.tsx" ||
    file === "shop.$slug.return.tsx"
  ) {
    return digitalProducts.map((product) => ({ slug: product.slug }));
  }

  return [];
}
