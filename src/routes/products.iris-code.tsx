import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/iris-code")({
  head: () =>
    getPageHead({
      title: "Iris Code — Code checks for AI-assisted teams",
      description: "Iris Code reviews changes in the editor, terminal and CI.",
      path: "/products/iris-code",
      noIndex: true,
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-iris-code.svg",
  details: [
    {
      title: "What to put in a team policy",
      body: "Start with decisions that should not depend on who reviews the change: whether secrets are allowed, which package risks block an install, and when changes to verification rules need explanation. Iris Code reads those limits from one repository configuration. That avoids keeping separate expectations in someone’s editor settings, an agent prompt and CI.",
    },
    {
      title: "Where each check fits",
      body: "Use the package guard at installation, a changed-file review when the agent hands back its work, and CI as a shared checkpoint before merging. These catch different problems: a risky package, a test disabled in the diff, or a change that falls below the project’s standard. Check the official plan details before relying on a particular enforcement option.",
    },
    {
      title: "What happens after a finding",
      body: "A finding helps a reviewer locate a rule and a line; it does not settle whether the change is correct. If a test was removed intentionally, ask what now demonstrates the same behaviour. If a threshold changed, review that decision separately from the code it would otherwise allow.",
    },
  ],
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
