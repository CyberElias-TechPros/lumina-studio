"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Eraser, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCvPlainText, type CvDraftInput } from "@/lib/tools/cv-draft";

const EMPTY_CV: CvDraftInput = {
  name: "",
  targetRole: "",
  city: "",
  phone: "",
  email: "",
  profile: "",
  skills: "",
  experience: "",
  education: "",
  projects: "",
};

const FIELDS: { key: keyof CvDraftInput; label: string; placeholder: string; rows?: number }[] = [
  { key: "name", label: "Name", placeholder: "Your name" },
  {
    key: "targetRole",
    label: "Role you are applying for",
    placeholder: "For example, Junior Office Assistant",
  },
  { key: "city", label: "City or area (optional)", placeholder: "Port Harcourt" },
  { key: "phone", label: "Phone (optional)", placeholder: "A number you are comfortable sharing" },
  { key: "email", label: "Email (optional)", placeholder: "you@example.com" },
  {
    key: "profile",
    label: "Short profile",
    placeholder: "Two or three factual sentences about the work you can do and the role you want.",
    rows: 3,
  },
  {
    key: "skills",
    label: "Skills (one per line)",
    placeholder: "Accurate data entry\nExcel: SUM and IF\nCustomer service",
    rows: 4,
  },
  {
    key: "experience",
    label: "Experience (newest first)",
    placeholder:
      "Role — organisation — dates\nOne specific task or result you can explain\n\nVolunteer role — group — dates\nWhat you actually did",
    rows: 6,
  },
  {
    key: "projects",
    label: "Projects or practical work (optional)",
    placeholder: "Project — what you made — tools used\nWhat you personally completed",
    rows: 4,
  },
  {
    key: "education",
    label: "Education and training (newest first)",
    placeholder:
      "Qualification or course — school/provider — year\nInclude only completed or clearly labelled in-progress study.",
    rows: 4,
  },
];

export function CvBuilder() {
  const [form, setForm] = useState(EMPTY_CV);
  const [copied, setCopied] = useState(false);
  const preview = useMemo(() => formatCvPlainText(form), [form]);

  const update = (key: keyof CvDraftInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setCopied(false);
  };

  const copy = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const clear = () => {
    setForm(EMPTY_CV);
    setCopied(false);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.85fr)]">
      <form
        className="border-foreground/10 bg-card rounded-xl border p-4 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Your details</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Keep it truthful and specific. Nothing is saved when you leave this page.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={clear}>
            <Eraser className="mr-2 size-4" /> Clear
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <label
              key={field.key}
              className={`block space-y-1.5 ${field.rows ? "sm:col-span-2" : ""}`}
            >
              <span className="text-sm font-medium">{field.label}</span>
              {field.rows ? (
                <textarea
                  value={form[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  rows={field.rows}
                  className="border-input bg-background placeholder:text-muted-foreground/70 focus-visible:ring-ring w-full resize-y rounded-lg border px-3 py-2.5 text-sm leading-relaxed outline-none focus-visible:ring-2"
                />
              ) : (
                <input
                  type={field.key === "email" ? "email" : "text"}
                  value={form[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  autoComplete={
                    field.key === "email" ? "email" : field.key === "phone" ? "tel" : "off"
                  }
                  className="border-input bg-background placeholder:text-muted-foreground/70 focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2"
                />
              )}
            </label>
          ))}
        </div>
        <p className="text-muted-foreground mt-5 border-t pt-4 text-xs leading-relaxed">
          Do not add your NIN, BVN, date of birth, marital status, passwords or another person’s
          contact details. Ask references before listing them; this draft intentionally has no
          reference field.
        </p>
      </form>

      <section className="min-w-0" aria-label="CV preview">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Preview</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Copy into Word or Google Docs, review it, then save as PDF.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.print()}
              disabled={!preview}
            >
              <Printer className="mr-2 size-4" /> Print / PDF
            </Button>
            <Button type="button" onClick={() => void copy()} disabled={!preview}>
              {copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
              {copied ? "Copied" : "Copy text"}
            </Button>
          </div>
        </div>

        <div className="cv-builder-print-area border-foreground/10 bg-card min-h-80 rounded-xl border p-5 shadow-sm sm:p-7">
          {preview ? (
            <pre className="text-foreground font-sans text-sm leading-relaxed whitespace-pre-wrap break-words">
              {preview}
            </pre>
          ) : (
            <p className="text-muted-foreground py-16 text-center text-sm">
              Your CV draft will appear here as you fill in the form.
            </p>
          )}
        </div>
        <p aria-live="polite" className="text-muted-foreground mt-2 min-h-5 text-xs">
          {copied
            ? "CV text copied to your clipboard."
            : "Only the preview prints. Your form fields are hidden from the printout."}
        </p>
      </section>

      <style>{`@page { margin: 18mm; } @media print { body * { visibility: hidden !important; } .cv-builder-print-area, .cv-builder-print-area * { visibility: visible !important; } .cv-builder-print-area { position: absolute !important; inset: 0 auto auto 0 !important; width: 100% !important; min-height: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: #fff !important; color: #111 !important; } .cv-builder-print-area pre { color: #111 !important; font-size: 10.5pt !important; line-height: 1.45 !important; } }`}</style>
    </div>
  );
}
