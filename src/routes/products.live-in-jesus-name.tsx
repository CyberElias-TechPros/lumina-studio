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
      noIndex: true,
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-live-in-jesus-name.svg",
  details: [
    {
      title: "Choose a reading path",
      body: "The year-long slate is useful if you want each study to build on a monthly theme. The teaching index is better when you have a particular passage or topic in mind. You can use either without starting over when you miss a day.",
    },
    {
      title: "Keep the passages open beside the commentary",
      body: "Start with the main text and read the surrounding verses. Then follow a cross-reference and ask how it supports the point being made. This lets you distinguish the passage itself from the author’s interpretation before turning the reading into an application or confession.",
    },
    {
      title: "Use listening as a different way in",
      body: "Browser narration can make a long study easier to return to when reading is inconvenient. Try a pace that leaves room to follow the argument, and return to the written references when you want to compare passages. Voices depend on the device, so availability may differ between readers.",
    },
  ],
  example: {
    title: "Use one study for a small-group discussion",
    body: "Pick a teaching on a theme your group is already exploring. Read the cited passage together before the commentary, follow one cross-reference, and end by discussing one practical implication for the week. The topic index is useful when a group is not following the reading slate in order.",
  },
  questions: [
    {
      title: "Do I have to begin at Day 001?",
      body: "No. Day 001 is an entry point for sequential reading; the teaching index lets you start by topic.",
    },
    {
      title: "Is the listening feature recorded audio?",
      body: "The site describes browser narration using voices on your device. Voice availability can vary.",
    },
  ],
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
