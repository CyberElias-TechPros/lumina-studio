import { createFileRoute } from "@/lib/next-compat/route-definition";
import { PortalPage, type PortalConfig } from "@/components/app/portal-page";

const config: PortalConfig = {
  slug: "instructor",
  roleKey: "instructor",
  title: "Teaching home",
  subtitle: "Open your courses, assignments, grades and class dates.",
};

export const Route = createFileRoute("/portal/instructor")({
  head: () => ({
    meta: [
      { title: "Teaching — Cyber Elias Academy" },
      { name: "description", content: config.subtitle },
    ],
  }),
  component: InstructorPortal,
});

function InstructorPortal() {
  return <PortalPage config={config} />;
}
