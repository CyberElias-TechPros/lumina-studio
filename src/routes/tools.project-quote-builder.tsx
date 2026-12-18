import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { ArrowLeft, ArrowRight, Calculator } from "lucide-react";
import { PageShell, PageHero, CTASection, Eyebrow } from "@/components/marketing/shell";
import { ProjectQuoteBuilder } from "@/components/tools/project-quote-builder";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/project-quote-builder")({
  head: () =>
    getPageHead({
      title: "Freelance Quote Calculator — Build a Clear NGN Project Estimate",
      description:
        "Create a local project estimate in naira with itemised scope, your own rates, an optional reserve and deposit figure. No preset tax rate, account or upload.",
      path: "/tools/project-quote-builder",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "CEA Freelance Project Quote Builder",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
        description:
          "An in-browser worksheet for itemised freelance project estimates in Nigerian naira.",
      },
    }),
  component: ProjectQuotePage,
});

function ProjectQuotePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Free tool · Freelancing"
        title={
          <>
            Put the work in the quote,{" "}
            <span className="font-serif text-primary font-normal italic">not just the number.</span>
          </>
        }
        description="Add deliverables, quantities and the rates you choose to produce a transparent project estimate in naira. Your figures stay in this browser."
        meta={["Itemised NGN estimate", "Optional reserve & deposit", "No tax assumptions"]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to="/tools"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft className="size-4" /> All tools
          </Link>
          <Link
            to="/blog/quoting-for-your-first-piece-of-work"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Read the quoting guide <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="container-page py-10 md:py-14" aria-label="Project quote builder">
        <ProjectQuoteBuilder />
        <div className="mx-auto mt-14 max-w-4xl">
          <Eyebrow>
            <Calculator className="size-3.5" aria-hidden="true" /> How this estimate works
          </Eyebrow>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <article className="border-foreground/10 rounded-xl border p-5">
              <h2 className="font-display text-lg font-semibold">1. Describe the scope</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                List what you will deliver, what the client must supply, the number of revisions and
                what is excluded. A clear boundary prevents a small request from silently becoming
                more work.
              </p>
            </article>
            <article className="border-foreground/10 rounded-xl border p-5">
              <h2 className="font-display text-lg font-semibold">2. Price each piece</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Each line is quantity × the unit rate you enter. For example, 2 hours at ₦10,000 per
                hour and ₦5,000 of expenses gives a ₦25,000 subtotal before any optional reserve.
              </p>
            </article>
            <article className="border-foreground/10 rounded-xl border p-5">
              <h2 className="font-display text-lg font-semibold">3. Confirm terms</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                The optional reserve is your own estimate buffer, not a statutory charge. The
                deposit is a planning figure, not an agreed contract term. Confirm due dates,
                deliverables and applicable taxes with the client before work starts.
              </p>
            </article>
          </div>
          <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
            This is a calculator and drafting aid, not an invoice, tax tool, accounting record or
            legal contract. It does not set VAT, withholding tax, market rates or payment terms.
            Check current requirements with an appropriately qualified adviser where needed.
          </p>
        </div>
      </section>

      <CTASection
        title="Turn a skill into a service people can understand"
        description="CEA's Business & Freelancing course covers scope, client communication, pricing and the habits that help a project run smoothly."
        primary={{ label: "Business & Freelancing", to: "/classes/business-freelancing" }}
        secondary={{ label: "See all courses", to: "/classes" }}
      />
    </PageShell>
  );
}
