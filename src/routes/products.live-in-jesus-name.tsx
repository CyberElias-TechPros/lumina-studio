import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/live-in-jesus-name")({
  head: () =>
    getPageHead({
      title: "Live In Jesus Name — Christian Scripture teaching library",
      description:
        "Live In Jesus Name is a Christian teaching library on identity in Christ, the Holy Spirit, grace, prayer and related themes.",
      path: "/products/live-in-jesus-name",
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  name: "Live In Jesus Name",
  category: "Christian Scripture study",
  headline: "Follow a passage from its context into everyday life.",
  intro:
    "Live In Jesus Name is a Christian teaching library on identity in Christ, the Holy Spirit, grace, prayer and related themes. It offers a year-long reading slate as well as a topical library for readers who want to start with a question.",
  audience:
    "Individuals or small groups looking for a structured Bible study to read or listen to, rather than an isolated quotation or a quick devotional headline.",
  steps: [
    {
      title: "Start at the beginning or pick a theme",
      body: "Follow Day 001 for a sequential study, or open the teaching index and choose a topic such as righteousness or new creation.",
    },
    {
      title: "Read the passage in context",
      body: "The studies open a biblical text, bring in cross-references and close with a Scripture-based confession. Open the passages alongside the commentary.",
    },
    {
      title: "Listen at your own pace",
      body: "The Listening Room provides browser narration with reading styles and speed controls. Available voices depend on your device.",
    },
  ],
  boundary:
    "The 365-topic slate describes the planned reading structure, not a fixed count of everything published. Treat the teachings as Christian commentary and use the cited passages for your own study.",
  links: [
    {
      label: "Visit Live In Jesus Name",
      href: "https://lij.name.ng/",
    },
    {
      label: "Browse the teaching library",
      href: "https://lij.name.ng/teachings/",
    },
    {
      label: "Open the Listening Room",
      href: "https://lij.name.ng/listen/",
    },
  ],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
