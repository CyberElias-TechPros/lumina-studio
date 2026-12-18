import { createFileRoute } from "@/lib/next-compat/route-definition";
import { PortalPage, type PortalConfig } from "@/components/app/portal-page";

const config: PortalConfig = {
  slug: "finance",
  roleKey: "finance",
  title: "Finance",
  subtitle: "Invoices, course fees, payments and scholarships.",
};

export const Route = createFileRoute("/portal/finance")({
  head: () => ({
    meta: [
      { title: "Finance — Cyber Elias Academy" },
      { name: "description", content: config.subtitle },
    ],
  }),
  component: FinancePortal,
});

function FinancePortal() {
  return <PortalPage config={config} />;
}
