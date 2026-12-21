"use client";

import { createFileRoute } from "@/lib/next-compat/route-definition";
import { Link } from "@/lib/next-compat/router";
import { useState } from "react";
import { BadgeCheck, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageShell, PageHero, CTASection } from "@/components/marketing/shell";
import { verifyCertificate, type CertificateVerifyResult } from "@/lib/api/certificates";
import { ApiError } from "@/lib/errors";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/certificates/verify")({
  validateSearch: (search: Record<string, unknown>): { code?: string } => ({
    code: typeof search.code === "string" ? search.code : undefined,
  }),
  head: () =>
    getPageHead({
      title: "Verify a Certificate",
      description: "Check whether a certificate code matches a registry record.",
      path: "/certificates/verify",
    }),
  component: VerifyPage,
});

function VerifyPage() {
  const { code: initialCode } = Route.useSearch();
  const [code, setCode] = useState(initialCode ?? "");
  const [result, setResult] = useState<CertificateVerifyResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verify = async () => {
    const trimmed = code.trim();
    if (trimmed.length < 8) {
      setError("Enter a valid certificate code.");
      return;
    }
    setError(null);
    setChecking(true);
    try {
      setResult(await verifyCertificate(trimmed));
    } catch (err) {
      setResult(null);
      setError(err instanceof ApiError ? err.message : "We couldn't check that code. Try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Certificates"
        title="Verify a certificate"
        description="Enter a certificate code to check for a matching registry record."
      />

      <section className="container-page pb-16">
        <div className="mx-auto max-w-xl">
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            This page checks whether a code exists in the registry. A match alone does not confirm
            eligibility, completion or the holder’s identity. Contact the academy for further
            verification.
          </p>

          <div className="border-border rounded-lg border p-6">
            <Label htmlFor="cert-code">Certificate code</Label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Input
                id="cert-code"
                placeholder="e.g. CEA-CERT-2026-8F3K2Q"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 font-mono"
                onKeyDown={(e) => {
                  if (e.key === "Enter") void verify();
                }}
              />
              <Button onClick={verify} disabled={checking}>
                {checking ? "Checking…" : "Verify"}
              </Button>
            </div>
            {error && <p className="text-error mt-3 text-sm">{error}</p>}
            <p className="text-muted-foreground mt-2 text-xs">
              The code is printed on the certificate.
            </p>
          </div>

          {result?.valid && result.certificate && (
            <div className="border-border mt-6 rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <span className="bg-success/10 text-success grid size-10 place-items-center rounded-full">
                  <BadgeCheck className="size-5" />
                </span>
                <div>
                  <p className="font-display font-semibold text-success">
                    {result.status === "legacy"
                      ? "Legacy registry record found"
                      : "Registry record found"}
                  </p>
                  {result.status === "legacy" && (
                    <p className="text-muted-foreground text-xs">
                      This older record has no recorded review in this system.
                    </p>
                  )}
                  <p className="text-muted-foreground text-xs">
                    Checked <span suppressHydrationWarning>{new Date().toLocaleDateString()}</span>
                  </p>
                </div>
              </div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground text-xs">Certificate</dt>
                  <dd className="mt-0.5 text-sm font-medium">{result.certificate.title}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Code</dt>
                  <dd className="mt-0.5 font-mono text-sm">{result.certificate.code}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Issued</dt>
                  <dd className="mt-0.5 text-sm">
                    <span suppressHydrationWarning>
                      {new Date(result.certificate.issuedAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "long",
                      })}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {result && !result.valid && (
            <div className="border-border mt-6 rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <span className="bg-muted text-muted-foreground grid size-10 place-items-center rounded-full">
                  <FileSearch className="size-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">
                    {result.status === "revoked" ? "Record revoked" : "No match"}
                  </p>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {result.message ??
                      "We have no record of that code. Check the spelling, or contact us."}
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm" className="mt-5">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold">What a match means</h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              A match shows the certificate title and the month it was issued, as recorded in the
              academy registry. It tells you a record with that code exists. On its own it does not
              confirm the holder&rsquo;s identity, eligibility, or the work behind the certificate —
              if you are an employer relying on it, contact the academy and we will help you confirm
              further.
            </p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              Certificates are issued by Cyber Elias Academy Ltd (RC 8413776) for a named piece of
              course work — a document, spreadsheet, design, website or serviced machine. They are
              not a university degree or a government licence, and they record the course and the
              work produced, not attendance alone.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold">If no record is found</h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              First, re-read the code from the printed certificate. Codes such as
              CEA-CERT-2026-8F3K2Q mix letters and numbers, and the usual culprits are the letter O
              read as zero, the digit 1 read as the letter I, and a hyphen dropped or added. Type
              the code exactly as printed, hyphens included, and try again.
            </p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              Still no match? Contact the academy with the code and the certificate title, and we
              will check the registry by hand.{" "}
              <a className="text-primary underline" href="tel:+2349058628386">
                +234 905 862 8386
              </a>{" "}
              or{" "}
              <a className="text-primary underline" href="mailto:help@cea.ng">
                help@cea.ng
              </a>
              , Monday to Saturday, 8:00–20:00 WAT. Please do not send anything beyond the code and
              title — this page only ever needs the code.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
