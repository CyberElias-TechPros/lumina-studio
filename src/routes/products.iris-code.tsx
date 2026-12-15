import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/iris-code")({
  head: () =>
    getPageHead({
      title: "Iris Code — Code checks for AI-assisted teams",
      description: "Iris Code reviews changes in the editor, terminal and CI.",
      path: "/products/iris-code",
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-iris-code.svg",
  example: {
    title: "Review whether the fix is real",
    body: "A coding agent can report a green suite after changing what the suite checks. Start by reviewing the diff, then check whether a test disappeared or a project threshold fell. Treat the finding as a review prompt: restore the check or record why the rule changed.",
  },
  questions: [
    {
      title: "Can Iris Code replace peer review?",
      body: "No. It can surface specific rule violations, but a reviewer still needs to judge behaviour, intent and whether the tests cover the right cases.",
    },
    {
      title: "Do we need a new dashboard?",
      body: "Not for the workflows described here. Start with the editor or terminal you already use.",
    },
  ],
  name: "Iris Code",
  category: "AI code checks",
  headline: "Check AI-written code against your team’s rules.",
  intro:
    "Iris Code reviews changes in the editor, terminal and CI. It flags hardcoded secrets, risky dependencies and changes that weaken verification, such as a skipped test or a lowered quality threshold.",
  audience:
    "Developers and engineering leads who use coding agents and want the same checks to apply to human-written and agent-written changes.",
  steps: [
    {
      title: "Set the rules once",
      body: "Keep project limits in a repository configuration so the editor, agent and CI can check against the same standard.",
    },
    {
      title: "Review the actual diff",
      body: "When an agent says a fix is done, check what changed. For example, a passing test run is less useful if the test that exercised the bug was disabled.",
    },
    {
      title: "Choose where to run it",
      body: "Use the VS Code or JetBrains integration during review, the terminal for local checks, or the agent integration to surface findings with rule and line details.",
    },
  ],
  boundary:
    "Checks can run locally or on your own CI runner; cloud scanning is a separate opt-in according to Iris Code. Automated checks support code review rather than replacing it. Check the official site for current free and paid limits.",
  links: [
    {
      label: "Visit Iris Code",
      href: "https://www.iriscode.co/",
    },
    {
      label: "Read the Iris Code CLI documentation",
      href: "https://docs.iriscode.co/cli/overview",
    },
  ],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
