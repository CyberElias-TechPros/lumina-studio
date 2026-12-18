import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { PageShell, PageHero, CTASection, Eyebrow } from "@/components/marketing/shell";
import { CvBuilder } from "@/components/tools/cv-builder";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/cv-builder")({
  head: () =>
    getPageHead({
      title: "Free CV Builder — Draft a Clear, Honest CV",
      description:
        "Draft a concise CV from your real skills, work, projects and education. Preview and copy it in your browser; your details are not uploaded or saved.",
      path: "/tools/cv-builder",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "CEA CV and Job Application Builder",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
        description:
          "A local-only CV drafting tool that formats user-supplied details as plain text.",
      },
    }),
  component: CvBuilderPage,
});

function CvBuilderPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Free tool · Job applications"
        title={
          <>
            Make your experience easy to read,{" "}
            <span className="font-serif text-primary font-normal italic">
              and keep the draft yours.
            </span>
          </>
        }
        description="Turn your real skills, experience and training into a concise CV draft. Nothing is uploaded, saved to an account or sent to an AI service."
        meta={["Browser-only draft", "Copy or print to PDF", "No invented credentials"]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to="/tools"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft className="size-4" /> All tools
          </Link>
          <Link
            to="/blog/a-one-page-cv-that-is-honest"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            Read the CV lesson <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="container-page py-10 md:py-14" aria-label="CV builder">
        <CvBuilder />
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-2">
          <article>
            <Eyebrow>
              <FileText className="size-3.5" aria-hidden="true" /> A CV is evidence, not a life
              story
            </Eyebrow>
            <h2 className="font-display mt-4 text-2xl font-semibold">
              Make every line easy to check
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              Start with the role you want, then describe the work you have actually done. A school
              project, a family business, volunteering, caring responsibilities and informal work
              can all show useful skills when you say precisely what you did. Use a concrete action
              and result only when you can explain how you got it.
            </p>
            <ol className="text-muted-foreground mt-4 list-inside list-decimal space-y-2 text-sm leading-relaxed">
              <li>Put the most relevant experience and skills near the top.</li>
              <li>
                Use dates and organisation names consistently; mark study as in progress when it is
                not finished.
              </li>
              <li>
                Tailor the profile and skill order to the actual vacancy. Do not copy requirements
                you cannot support.
              </li>
              <li>Read the exported version on a phone and as a PDF before sending it.</li>
            </ol>
          </article>
          <article className="border-foreground/10 bg-muted/20 rounded-xl border p-5">
            <h2 className="font-display text-xl font-semibold">
              Keep personal information to a minimum
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              A CV normally needs a name and a way to contact you. Do not add your NIN, BVN, bank
              details, password, full home address, date of birth or marital status unless a
              legitimate process specifically requires something and you have verified who is
              asking. Ask a reference before publishing their phone number.
            </p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              This helper does not promise interviews or employment. It formats only the details you
              choose to type. Check every line for accuracy, remove information the employer does
              not need, and keep a copy somewhere you control.
            </p>
          </article>
        </div>
      </section>

      <CTASection
        title="Practise the skills your CV describes"
        description="Build confidence with typing, office documents and work-ready digital skills in CEA's practical courses and browser labs."
        primary={{ label: "Browse free practice tools", to: "/tools" }}
        secondary={{ label: "See courses", to: "/classes" }}
      />
    </PageShell>
  );
}
