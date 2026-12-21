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
      noIndex: true,
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-aceminds.svg",
  details: [
    {
      title: "Choose practice by what you need to improve",
      body: "Use untimed practice when you are still learning the material and want immediate feedback. Switch to timed practice when you can answer correctly but need to work faster. Use a full mock when the question is whether you can manage an entire paper, including deciding what to skip and return to.",
    },
    {
      title: "Read the score alongside the topic breakdown",
      body: "Two attempts can have the same score and call for different study plans. Repeated misses in one topic suggest starting there; correct answers that take too long suggest a pacing drill. Pick one adjustment before the next mock so you can tell whether it helped.",
    },
    {
      title: "Check coverage before paying",
      body: "Start with the public subject and topic catalogue. For Post-UTME, compare it with the requirements of the school you are applying to. For theory practice, check whether a marking guide is available and expect to self-mark rather than treating a written response as part of an automatically graded mock score.",
    },
  ],
  example: {
    title: "Build a revision session from a mock",
    body: "After a timed UTME mock, separate questions you missed because you ran out of time from questions you did not know. Use the subject and topic breakdown to pick one revision topic, practise it without the clock, then try another timed set.",
  },
  questions: [
    {
      title: "Do all answers have worked explanations?",
      body: "No. Practice shows the correct option; an explanation is shown where available.",
    },
    {
      title: "Is a paid plan required to begin?",
      body: "No. You can start free without a card. Check AceMinds itself for current allowances and paid options.",
    },
  ],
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
