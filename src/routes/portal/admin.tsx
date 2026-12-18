import { createFileRoute } from "@/lib/next-compat/route-definition";
import { PortalPage, type PortalConfig } from "@/components/app/portal-page";

const config: PortalConfig = {
  slug: "admin",
  roleKey: "admin",
  title: "Admin home",
  subtitle: "Manage accounts, access, security and system checks.",
};

export const Route = createFileRoute("/portal/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Cyber Elias Academy" },
      { name: "description", content: config.subtitle },
    ],
  }),
  component: AdminPortal,
});

function AdminPortal() {
  return <PortalPage config={config} />;
}
