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
  artwork: "/images/products/profile-sporteefied.svg",
  example: {
    title: "Use a different view at each point in the game",
    body: "Before kickoff, look for the start time on Fixtures. If you arrive late, check Live or Results rather than trying to infer the score from a headline. For context on a lineup change or a post-match quote, open the original article from the attributed headline.",
  },
  questions: [
    {
      title: "What if the fixtures page is empty?",
      body: "Check the competition’s official schedule. A missing provider update is not evidence that a fixture was cancelled.",
    },
    {
      title: "Where can I read a syndicated story in full?",
      body: "Use the external publisher link attached to the story. Sporteefied also publishes its own editorial posts.",
    },
  ],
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
