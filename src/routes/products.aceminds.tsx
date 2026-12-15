import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/aceminds")({
  head: () =>
    getPageHead({
      title: "AceMinds — CBT practice for JAMB, WAEC and NECO",
      description:
        "AceMinds is a browser-based CBT practice platform for Nigerian students preparing for JAMB UTME, WAEC SSCE, NECO SSCE, Post-UTME and selected university papers.",
      path: "/products/aceminds",
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  name: "AceMinds",
  category: "Nigerian exam preparation",
  headline: "Practise the question. Then practise the exam.",
  intro:
    "AceMinds is a browser-based CBT practice platform for Nigerian students preparing for JAMB UTME, WAEC SSCE, NECO SSCE, Post-UTME and selected university papers.",
  audience:
    "Students who want more than a past-question list: feedback while learning, timed sessions for pace, and a full mock to practise finishing under exam conditions.",
  steps: [
    {
      title: "Pick an exam and subject",
      body: "Check the public topics catalogue before signing up. Post-UTME formats vary by school, so compare the available topics with your own screening requirements.",
    },
    {
      title: "Start with feedback",
      body: "Answer questions in practice mode and revisit misses. Worked explanations are available on some questions, not all.",
    },
    {
      title: "Try a timed mock",
      body: "Use the countdown, question navigator and flag-for-review controls. After submission, use the breakdown to choose what to revise next.",
    },
  ],
  boundary:
    "AceMinds offers a free starting tier. It is an independent practice tool, not an official exam provider, and a mock score is not a guarantee of an exam result.",
  links: [
    {
      label: "Visit AceMinds",
      href: "https://aceminds.name.ng/",
    },
    {
      label: "Browse AceMinds subjects and topics",
      href: "https://aceminds.name.ng/topics",
    },
  ],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
