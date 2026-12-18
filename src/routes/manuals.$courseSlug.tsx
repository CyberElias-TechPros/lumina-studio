import { createFileRoute } from "@/lib/next-compat/route-definition";
import { findCourse } from "@/data/academy/index";
import { CourseManualDocument } from "@/components/academy/course-manual-document";
import { getPageHead } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";

export const Route = createFileRoute("/manuals/$courseSlug")({
  head: ({ params }) => {
    const course = findCourse(params.courseSlug);
    if (!course) {
      return getPageHead({
        title: "Course manual not found",
        description: "Browse the current Cyber Elias Academy course manuals.",
        path: `/manuals/${params.courseSlug}`,
        noIndex: true,
      });
    }
    return getPageHead({
      title: `${course.title} Course Manual and Practice Guide`,
      description: `${course.hook} Read the complete ${course.weeks}-week study guide with ${course.sessions.length} class chapters, teaching demonstrations, practical exercises and rubrics.`,
      path: `/manuals/${course.slug}`,
      noIndex: true,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: `${course.title} Course Manual`,
        description: course.goal[0],
        learningResourceType: "Course manual and facilitator guide",
        educationalLevel: course.level,
        inLanguage: "en-NG",
        isPartOf: {
          "@type": "Course",
          name: course.title,
          url: `${SITE_URL}/classes/${course.slug}`,
        },
        provider: {
          "@type": "EducationalOrganization",
          name: "Cyber Elias Academy",
          sameAs: SITE_URL,
        },
      },
    });
  },
  component: ManualRoute,
});

function ManualRoute({ params }: { params?: Record<string, string> }) {
  const slug = params?.courseSlug ?? "";
  const course = findCourse(slug);
  if (!course) {
    return (
      <main className="container-page py-24">
        <h1 className="font-display text-3xl font-semibold">Manual not found</h1>
        <p className="text-muted-foreground mt-3">
          Choose a course from the current manual library.
        </p>
        <a href="/manuals" className="mt-6 inline-flex text-primary underline underline-offset-2">
          Browse all manuals
        </a>
      </main>
    );
  }
  return <CourseManualDocument course={course} />;
}
