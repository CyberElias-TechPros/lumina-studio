import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/sporteefied")({
  head: () =>
    getPageHead({
      title: "Sporteefied — Sports news, fixtures and scores",
      description:
        "Sporteefied brings together sports headlines, fixtures, results and a live-score view.",
      path: "/products/sporteefied",
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  name: "Sporteefied",
  category: "Sports news and matchday",
  headline: "One starting point for the sports you follow.",
  intro:
    "Sporteefied brings together sports headlines, fixtures, results and a live-score view. Its newsroom combines Sporteefied editorial posts with attributed stories from external publishers.",
  audience:
    "Fans who switch between schedules and headlines on matchday and want to find the original reporting without hunting for the publisher.",
  steps: [
    {
      title: "Check what is scheduled",
      body: "Start with Fixtures to see what’s coming up when data is available, then open the event for timing and status.",
    },
    {
      title: "Follow the action",
      body: "Use Live for in-progress or recently updated events and Results to catch up after a game.",
    },
    {
      title: "Read beyond the score",
      body: "Browse by sport or open the Newsroom. For a third-party headline, follow the source link to read the original report.",
    },
  ],
  boundary:
    "Fixture and score coverage depends on synced provider data. The homepage showed no synced fixtures when reviewed; an empty feed does not mean there are no games.",
  links: [
    {
      label: "Visit Sporteefied",
      href: "https://sporteefied.name.ng/",
    },
    {
      label: "Read the Sporteefied matchday guide",
      href: "https://sporteefied.name.ng/news/how-to-use-sporteefied-on-matchday",
    },
  ],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
