import { createFileRoute } from "@/lib/next-compat/route-definition";
import { PortalPage, type PortalConfig } from "@/components/app/portal-page";

const config: PortalConfig = {
  slug: "student",
  roleKey: "student",
  title: "My learning",
  subtitle: "Open your lessons, assignments, grades and class dates.",
};

export const Route = createFileRoute("/portal/student")({
  head: () => ({
    meta: [
      { title: "My learning — Cyber Elias Academy" },
      { name: "description", content: config.subtitle },
    ],
  }),
  component: StudentPortal,
});

function StudentPortal() {
  return <PortalPage config={config} />;
}
