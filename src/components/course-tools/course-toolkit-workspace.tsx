"use client";

import { useMemo, useState } from "react";
import { Check, ClipboardCopy, Download, RotateCcw, ShieldCheck } from "lucide-react";
import type { CourseToolkitDefinition, CourseToolkitField } from "@/data/course-toolkits";
import {
  areToolkitSafetyGatesComplete,
  buildCoursePracticeArtifact,
  missingRequiredToolkitFields,
} from "@/lib/course-tools/workbook";
import { CourseSpecialistTool } from "./specialist-tools";

function fieldId(courseSlug: string, id: string) {
  return `course-tool-${courseSlug}-${id}`;
}

function WorksheetField({
  courseSlug,
  field,
  value,
  onChange,
}: {
  courseSlug: string;
  field: CourseToolkitField;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = fieldId(courseSlug, field.id);
  const maxLength = field.maxLength ?? (field.type === "textarea" ? 2_000 : 240);
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-foreground">
        {field.label}
        {field.required !== false && (
          <span className="text-primary ml-1" aria-hidden="true">
            *
          </span>
        )}
        {field.required !== false && <span className="sr-only"> (required)</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          placeholder={field.placeholder}
          maxLength={maxLength}
          rows={4}
          required={field.required !== false}
          aria-describedby={`${id}-hint ${id}-count`}
          className="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-28 w-full resize-y rounded-lg border px-3.5 py-3 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          placeholder={field.placeholder}
          maxLength={maxLength}
          required={field.required !== false}
          aria-describedby={`${id}-hint ${id}-count`}
          className="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring h-11 w-full rounded-lg border px-3.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        />
      )}
      <div className="flex items-start justify-between gap-4">
        <p id={`${id}-hint`} className="text-muted-foreground text-xs leading-relaxed">
          {field.hint}
        </p>
        <span
          id={`${id}-count`}
          className="text-muted-foreground shrink-0 font-mono text-[10px] tabular-nums"
        >
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

export function CourseToolkitWorkspace({ toolkit }: { toolkit: CourseToolkitDefinition }) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(toolkit.fields.map((field) => [field.id, ""])),
  );
  const [completedChecks, setCompletedChecks] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const missingFields = useMemo(
    () => missingRequiredToolkitFields(toolkit, values),
    [toolkit, values],
  );
  const gatesComplete = areToolkitSafetyGatesComplete(toolkit, completedChecks);
  const canExport = missingFields.length === 0 && gatesComplete;
  const artifact = useMemo(
    () => buildCoursePracticeArtifact({ toolkit, values, completedChecks }),
    [toolkit, values, completedChecks],
  );

  const toggleCheck = (check: string) => {
    setCompletedChecks((current) =>
      current.includes(check) ? current.filter((item) => item !== check) : [...current, check],
    );
    setStatus("");
  };

  const copyArtifact = async () => {
    if (!canExport) return;
    try {
      await navigator.clipboard.writeText(artifact);
      setStatus("Worksheet copied. Paste it into your notes or class portfolio.");
    } catch {
      setStatus(
        "Clipboard access was blocked. Select the preview text below and copy it manually.",
      );
    }
  };

  const saveArtifact = () => {
    if (!canExport) return;
    const name = `${toolkit.courseSlug}-${toolkit.activityTitle}`
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    downloadText(`${name || "cea-course-practice"}.txt`, artifact);
    setStatus("A text copy was downloaded to this device.");
  };

  const reset = () => {
    setValues(Object.fromEntries(toolkit.fields.map((field) => [field.id, ""])));
    setCompletedChecks([]);
    setStatus("Worksheet cleared from this page.");
  };

  return (
    <div className="space-y-8">
      <section
        className="border-foreground/10 bg-card rounded-xl border p-5 shadow-sm sm:p-8"
        aria-labelledby="worksheet-title"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.15em] text-primary uppercase">
              Course practice activity
            </p>
            <h2
              id="worksheet-title"
              className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {toolkit.activityTitle}
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
              {toolkit.activityBrief}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-muted/35 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            Local worksheet
          </span>
        </div>

        <ol className="mt-7 grid gap-3 md:grid-cols-3">
          {toolkit.learnerSteps.map((step, index) => (
            <li key={step} className="rounded-xl border border-foreground/10 bg-muted/20 p-4">
              <span className="font-mono text-xs font-bold text-primary">0{index + 1}</span>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {toolkit.fields.map((field) => (
            <WorksheetField
              key={field.id}
              courseSlug={toolkit.courseSlug}
              field={field}
              value={values[field.id] ?? ""}
              onChange={(value) => {
                setValues((current) => ({ ...current, [field.id]: value }));
                setStatus("");
              }}
            />
          ))}
        </div>

        {toolkit.safetyGates && toolkit.safetyGates.length > 0 && (
          <fieldset className="mt-8 rounded-xl border border-amber-500/35 bg-amber-500/[0.04] p-4 sm:p-5">
            <legend className="px-2 font-display text-lg font-semibold">Before you proceed</legend>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              Read and confirm each item. These gates exist for your safety; they do not replace
              instructor supervision or written authorization.
            </p>
            <div className="space-y-3">
              {toolkit.safetyGates.map((gate, index) => {
                const id = fieldId(toolkit.courseSlug, `gate-${index}`);
                const key = `gate:${index}`;
                return (
                  <div key={key} className="flex items-start gap-3">
                    <input
                      id={id}
                      type="checkbox"
                      checked={completedChecks.includes(key)}
                      onChange={() => toggleCheck(key)}
                      className="mt-0.5 size-4 accent-primary"
                    />
                    <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed">
                      <span className="font-medium">{gate.label}</span>
                      <span className="text-muted-foreground mt-1 block text-xs">
                        {gate.detail}
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>
        )}

        <fieldset className="mt-8">
          <legend className="font-display text-lg font-semibold">
            Review your work before sharing
          </legend>
          <p className="text-muted-foreground mt-1 text-sm">
            These checks support reflection. They are not an automatic pass mark.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {toolkit.qualityChecks.map((check, index) => {
              const id = fieldId(toolkit.courseSlug, `quality-${index}`);
              return (
                <div
                  key={check}
                  className="flex items-start gap-3 rounded-lg border border-foreground/10 p-3"
                >
                  <input
                    id={id}
                    type="checkbox"
                    checked={completedChecks.includes(check)}
                    onChange={() => toggleCheck(check)}
                    className="mt-0.5 size-4 accent-primary"
                  />
                  <label
                    htmlFor={id}
                    className="cursor-pointer text-sm leading-relaxed text-foreground/80"
                  >
                    {check}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-foreground/10 pt-6">
          <button
            type="button"
            onClick={copyArtifact}
            disabled={!canExport}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ClipboardCopy className="size-4" aria-hidden="true" /> Copy worksheet
          </button>
          <button
            type="button"
            onClick={saveArtifact}
            disabled={!canExport}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-5 text-sm font-semibold transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Download className="size-4" aria-hidden="true" /> Download .txt
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Clear this worksheet
          </button>
          <p className="text-muted-foreground text-xs leading-relaxed" aria-live="polite">
            {status ||
              (canExport
                ? "Required fields and safety gates are complete."
                : "Complete the required fields and any safety gates to copy or download.")}
          </p>
        </div>

        {missingFields.length > 0 && (
          <p className="mt-3 text-xs text-amber-700 dark:text-amber-300" role="status">
            Still needed: {missingFields.join(" · ")}
          </p>
        )}
        {!gatesComplete && (
          <p className="mt-2 text-xs text-amber-700 dark:text-amber-300" role="status">
            Safety gate incomplete. Do not proceed with practical work until an instructor confirms
            it is safe and authorized.
          </p>
        )}

        <details className="mt-7 rounded-xl border border-foreground/10 bg-muted/15">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            <Check className="size-4 text-primary" aria-hidden="true" /> Preview the worksheet text
          </summary>
          <label htmlFor={`${toolkit.courseSlug}-artifact-preview`} className="sr-only">
            Worksheet preview
          </label>
          <textarea
            id={`${toolkit.courseSlug}-artifact-preview`}
            readOnly
            value={artifact}
            rows={12}
            className="border-foreground/10 bg-background/70 w-full resize-y border-t px-4 py-3 font-mono text-xs leading-relaxed outline-none"
          />
        </details>
        <p className="text-muted-foreground mt-5 border-t border-foreground/10 pt-4 text-xs leading-relaxed">
          {toolkit.privacyNote} Your entries stay in this page's browser memory; they are not sent
          to CEA or an AI service, and they are cleared when you leave or reload.
        </p>
      </section>

      {toolkit.specialty && <CourseSpecialistTool kind={toolkit.specialty} />}
    </div>
  );
}
