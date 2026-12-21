import { ArrowUpRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/marketing/shell";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/")({
  head: () =>
    getPageHead({
      title: "Product profiles | Cyber Elias Academy",
      description:
        "Explore practical digital products for selling, exam preparation, code review, sports, personal dates and Scripture study.",
      path: "/products",
      noIndex: true,
    }),
  component: ProductsPage,
});

const profiles = [
  ["Bizz", "A Nigerian marketplace with permanent storefronts and a WhatsApp handoff.", "/bizz"],
  ["Iris Code", "Check AI-written code against your team’s rules.", "/products/iris-code"],
  ["AceMinds", "Practise the question. Then practise the exam.", "/products/aceminds"],
  ["Sporteefied", "One starting point for the sports you follow.", "/products/sporteefied"],
  ["Mark The Date", "Keep your important dates beside the world’s.", "/products/mark-the-date"],
  [
    "Live In Jesus Name",
    "Follow a passage from its context into everyday life.",
    "/products/live-in-jesus-name",
  ],
  ["Terapia", "A planned cognitive behaviour testing project.", "/products/terapia"],
];

function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Digital products"
        title="Find the right tool for the job."
        description="A guide to what each product does, who it serves, and where to start on its official site."
      />
      <section className="container-page py-12 sm:py-16" aria-label="Product directory">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map(([name, summary, to]) => (
            <li key={to}>
              <Link
                to={to}
                className="border-border hover:border-primary focus-visible:ring-ring group block h-full rounded-xl border p-6 focus-visible:ring-2"
              >
                <h2 className="font-display flex items-start justify-between gap-4 text-2xl font-semibold">
                  {name}
                  <ArrowUpRight className="text-primary mt-1 size-5 shrink-0" aria-hidden="true" />
                </h2>
                <p className="text-muted-foreground mt-3 leading-relaxed">{summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
