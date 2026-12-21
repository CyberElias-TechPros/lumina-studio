import { createFileRoute } from "@/lib/next-compat/route-definition";
import { CourseToolkitPage } from "@/components/course-tools/course-toolkit-page";
import { getCourseToolkit } from "@/data/course-toolkits";
import { getPageHead } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";

export const Route = createFileRoute("/tools/courses/$courseSlug")({
  head: ({ params }) => {
    const toolkit = getCourseToolkit(params.courseSlug);
    if (!toolkit) {
      return getPageHead({
        title: "Course practice workbench not found",
        description: "Browse the current Cyber Elias Academy course practice workbenches.",
        path: `/tools/courses/${params.courseSlug}`,
        noIndex: true,
      });
    }

    return getPageHead({
      title: `${toolkit.courseTitle} Course Practice Workbench`,
      description: `${toolkit.headline} ${toolkit.description}`,
      path: `/tools/courses/${toolkit.courseSlug}`,
      noIndex: true,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: `CEA ${toolkit.courseTitle} Practice Workbench`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        educationalUse: "Guided practice and formative self-checks",
        featureList: [
          "Course-specific practice worksheet",
          "Quality and responsible-use checklist",
          "Optional local copy or text download",
        ],
        description: toolkit.description,
        url: `${SITE_URL}/tools/courses/${toolkit.courseSlug}`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
      },
    });
  },
  component: CourseToolkitRoute,
});

function CourseToolkitRoute({ params }: { params?: Record<string, string> }) {
  const toolkit = getCourseToolkit(params?.courseSlug ?? "");
  if (!toolkit) {
    return (
      <main className="container-page py-24">
        <h1 className="font-display text-3xl font-semibold">Course workbench not found</h1>
        <p className="text-muted-foreground mt-3">
          Choose a workbench from the current short-course catalogue.
        </p>
        <a href="/tools" className="mt-6 inline-flex text-primary underline underline-offset-2">
          Browse all practice tools
        </a>
      </main>
    );
  }

  return <CourseToolkitPage toolkit={toolkit} />;
}
