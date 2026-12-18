import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { PageShell, PageHero, CTASection, Eyebrow } from "@/components/marketing/shell";
import { CvssCalculator } from "@/components/tools/cvss-calculator";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/cvss-calculator")({
  head: () =>
    getPageHead({
      title: "CVSS v3.1 Calculator — Base Score, Severity & Vector",
      description:
        "Calculate a CVSS v3.1 Base Score from all eight base metrics, copy the vector string and see the severity band. No scan, database lookup or upload.",
      path: "/tools/cvss-calculator",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "CEA CVSS v3.1 Base Score Calculator",
        applicationCategory: "SecurityApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
        description:
          "A browser-only calculator for CVSS v3.1 base metrics, score, severity and vector string.",
      },
    }),
  component: CvssCalculatorPage,
});

function CvssCalculatorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Free tool · Cybersecurity"
        title={
          <>
            Score the weakness,{" "}
            <span className="font-serif text-primary font-normal italic">then add context.</span>
          </>
        }
        description="Choose the eight CVSS v3.1 Base metrics, see the score and vector string, and learn what that number does not know about your environment."
        meta={["CVSS v3.1 Base", "Eight metrics", "Runs in your browser"]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to="/tools"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft className="size-4" /> All tools
          </Link>
          <Link
            to="/blog/understanding-cvss-scores"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Read the CVSS lesson <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/tools/security-assessment"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Run the security checklist <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="container-page py-10 md:py-14" aria-label="CVSS version 3.1 calculator">
        <CvssCalculator />
        <div className="mx-auto mt-14 max-w-4xl">
          <Eyebrow>
            <ShieldCheck className="size-3.5" aria-hidden="true" /> What a Base Score includes
          </Eyebrow>
          <div className="border-foreground/10 bg-muted/20 mt-5 rounded-xl border p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold">
              Exploitability + impact, using the CVSS v3.1 rules
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              Attack Vector, Attack Complexity, Privileges Required and User Interaction describe
              the path and conditions needed to exploit a weakness. Scope records whether the impact
              crosses a security authority. Confidentiality, Integrity and Availability describe the
              direct impact on the vulnerable system. The calculator applies the published Base
              Score equations and one-decimal rounding rules; it does not calculate Temporal or
              Environmental scores.
            </p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              The same Base Score can deserve different response times in different organisations.
              Add reachability, asset importance, active exploitation evidence, existing controls
              and remediation effort to your priority decision. Keep the CVSS vector unchanged when
              you make that separate business-risk decision.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Learn to assess findings, not just sort numbers"
        description="CEA's cybersecurity learning path covers defensive assessment, severity, evidence and writing findings a team can act on."
        primary={{ label: "Explore cybersecurity", to: "/classes/cybersecurity" }}
        secondary={{
          label: "Read what an assessment is",
          to: "/blog/what-a-vulnerability-assessment-is",
        }}
      />
    </PageShell>
  );
}
