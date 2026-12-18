"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Database } from "lucide-react";
import type { CourseToolSpecialty } from "@/data/course-toolkits";
import {
  buildTeachingRunSheet,
  calculateCampaignFunnel,
  calculateEngagementRate,
  calculateExposureValue,
  calculateIpv4Subnet,
  calculateSupportPriority,
  estimateVideoExportSize,
  parseShutterSpeed,
} from "@/lib/course-tools/calculators";
import { auditCsv, MAX_CSV_CHARACTERS, type CsvAuditResult } from "@/lib/course-tools/csv-quality";

function SpecialistPanel({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="border-foreground/10 bg-card rounded-xl border p-5 shadow-sm sm:p-8"
      aria-labelledby={`special-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold tracking-[0.15em] text-primary uppercase">
          {eyebrow}
        </p>
        <h2
          id={`special-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
          {description}
        </p>
      </div>
      <div className="mt-7">{children}</div>
    </section>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: number;
  step?: number;
  suffix?: string;
}) {
  const id = `metric-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          inputMode="decimal"
          className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        />
        {suffix && (
          <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function ResultTile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-foreground/10 bg-muted/20 p-4">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <p className="font-display mt-1 text-xl font-semibold tabular-nums">{value}</p>
      {note && <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{note}</p>}
    </div>
  );
}

function formatPercent(value: number | null) {
  return value === null ? "—" : `${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}%`;
}

function formatNaira(value: number | null) {
  return value === null ? "—" : `₦${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
}

function CampaignFunnelTool() {
  const [values, setValues] = useState({
    reach: "1000",
    clicks: "100",
    leads: "20",
    conversions: "5",
    spendNgn: "10000",
    revenueNgn: "25000",
  });
  const result = calculateCampaignFunnel({
    reach: Number(values.reach),
    clicks: Number(values.clicks),
    leads: Number(values.leads),
    conversions: Number(values.conversions),
    spendNgn: Number(values.spendNgn),
    revenueNgn: Number(values.revenueNgn),
  });
  const update = (key: keyof typeof values) => (value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  return (
    <SpecialistPanel
      eyebrow="Measurement practice · not a forecast"
      title="Campaign funnel calculator"
      description="Enter observed or clearly labelled sample counts from one consistent reporting period. A blank denominator is shown as unavailable—not as zero performance."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Reach" value={values.reach} onChange={update("reach")} />
        <NumberField label="Link clicks" value={values.clicks} onChange={update("clicks")} />
        <NumberField label="Qualified leads" value={values.leads} onChange={update("leads")} />
        <NumberField
          label="Confirmed conversions"
          value={values.conversions}
          onChange={update("conversions")}
        />
        <NumberField
          label="Campaign spend"
          value={values.spendNgn}
          onChange={update("spendNgn")}
          suffix="NGN"
          step={0.01}
        />
        <NumberField
          label="Attributed revenue"
          value={values.revenueNgn}
          onChange={update("revenueNgn")}
          suffix="NGN"
          step={0.01}
        />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <ResultTile
          label="Click-through rate"
          value={formatPercent(result.clickThroughRatePercent)}
          note="Clicks ÷ reach. Use the platform's matching definitions."
        />
        <ResultTile
          label="Click-to-lead rate"
          value={formatPercent(result.leadRatePercent)}
          note="Leads ÷ clicks."
        />
        <ResultTile
          label="Lead-to-conversion rate"
          value={formatPercent(result.leadToConversionPercent)}
          note="Conversions ÷ leads."
        />
        <ResultTile
          label="Cost per lead"
          value={formatNaira(result.costPerLeadNgn)}
          note="Spend ÷ leads; not a promised acquisition cost."
        />
        <ResultTile
          label="Cost per conversion"
          value={formatNaira(result.costPerConversionNgn)}
          note="Spend ÷ conversions."
        />
        <ResultTile
          label="Return on ad spend"
          value={
            result.returnOnAdSpend === null
              ? "—"
              : `${result.returnOnAdSpend.toLocaleString("en-NG", { maximumFractionDigits: 2 })}×`
          }
          note="Attributed revenue ÷ spend; attribution is not proof of causation."
        />
      </div>
      {result.warnings.length > 0 && (
        <ul
          className="mt-5 space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/[0.04] p-4 text-sm leading-relaxed text-amber-900 dark:text-amber-100"
          aria-label="Check these campaign values"
        >
          {result.warnings.map((warning) => (
            <li key={warning} className="flex gap-2">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {warning}
            </li>
          ))}
        </ul>
      )}
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        Use the same platform, time window and attribution definition for every input. These
        arithmetic outputs do not predict campaign performance or replace a real financial review.
      </p>
    </SpecialistPanel>
  );
}

function SocialEngagementTool() {
  const [values, setValues] = useState({
    reach: "1000",
    followers: "2500",
    likes: "30",
    comments: "5",
    shares: "3",
    saves: "2",
    basis: "reach" as "reach" | "followers",
  });
  const denominator = Number(values.basis === "reach" ? values.reach : values.followers);
  const result = calculateEngagementRate({
    likes: Number(values.likes),
    comments: Number(values.comments),
    shares: Number(values.shares),
    saves: Number(values.saves),
    denominator,
  });
  const numberUpdate =
    (key: "reach" | "followers" | "likes" | "comments" | "shares" | "saves") => (value: string) =>
      setValues((current) => ({ ...current, [key]: value }));

  return (
    <SpecialistPanel
      eyebrow="Account reporting · denominator matters"
      title="Social engagement rate calculator"
      description="Compare interactions with either reach or follower count. Always label the basis, content type and reporting period; rates are not directly comparable if definitions differ."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Reach" value={values.reach} onChange={numberUpdate("reach")} />
        <NumberField
          label="Followers"
          value={values.followers}
          onChange={numberUpdate("followers")}
        />
        <NumberField label="Likes" value={values.likes} onChange={numberUpdate("likes")} />
        <NumberField label="Comments" value={values.comments} onChange={numberUpdate("comments")} />
        <NumberField label="Shares" value={values.shares} onChange={numberUpdate("shares")} />
        <NumberField label="Saves" value={values.saves} onChange={numberUpdate("saves")} />
        <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
          <label htmlFor="engagement-basis" className="block text-sm font-medium">
            Rate denominator
          </label>
          <select
            id="engagement-basis"
            value={values.basis}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                basis: event.currentTarget.value as "reach" | "followers",
              }))
            }
            className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <option value="reach">Reach</option>
            <option value="followers">Followers</option>
          </select>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultTile
          label="Counted interactions"
          value={result.engagements.toLocaleString("en-NG")}
          note="Likes + comments + shares + saves."
        />
        <ResultTile
          label={`Engagement rate by ${values.basis}`}
          value={formatPercent(result.ratePercent)}
          note={`${result.engagements} ÷ ${result.denominator || "no denominator"} × 100.`}
        />
      </div>
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        This simple teaching formula omits platform-specific interactions and views. Use the
        platform's documented definition for real client reporting and do not treat the rate as
        proof of business results.
      </p>
    </SpecialistPanel>
  );
}

function CsvQualityTool() {
  const sample = "record_id,name,amount_ngn\nR-001,Sample Buyer,4500\nR-002,,=2+2\nR-002,,=2+2\n,,";
  const [input, setInput] = useState(sample);
  const [trimCells, setTrimCells] = useState(true);
  const [removeBlankRows, setRemoveBlankRows] = useState(true);
  const [removeExactDuplicates, setRemoveExactDuplicates] = useState(false);
  const [neutralizeFormulas, setNeutralizeFormulas] = useState(true);
  const [requiredHeaders, setRequiredHeaders] = useState<string[]>(["record_id"]);
  const [fileStatus, setFileStatus] = useState("");
  const audit = useMemo(
    () =>
      auditCsv(input, {
        trimCells,
        removeBlankRows,
        removeExactDuplicates,
        neutralizeFormulas,
        requiredHeaders,
      }),
    [input, trimCells, removeBlankRows, removeExactDuplicates, neutralizeFormulas, requiredHeaders],
  );
  const result = "cleanedCsv" in audit ? (audit as CsvAuditResult) : null;
  const error = "error" in audit ? audit.error : null;

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_CSV_CHARACTERS * 4) {
      setFileStatus("Choose a file smaller than 500 KB for this classroom tool.");
      return;
    }
    try {
      const text = await file.text();
      if (text.length > MAX_CSV_CHARACTERS) {
        setFileStatus("This file contains more than 500,000 characters. Use a smaller sample.");
        return;
      }
      setInput(text);
      setFileStatus(`Loaded ${file.name} locally. The file was not uploaded.`);
      setRequiredHeaders([]);
    } catch {
      setFileStatus("Could not read this file in the browser. Try pasting UTF-8 CSV text instead.");
    }
  };

  const downloadCleaned = () => {
    if (!result) return;
    const blob = new Blob([result.cleanedCsv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cea-practice-cleaned.csv";
    link.rel = "noopener";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
    setFileStatus("A cleaned CSV copy was downloaded. The original has not been changed.");
  };

  return (
    <SpecialistPanel
      eyebrow="Data entry lab · runs locally"
      title="CSV cleaning and validation workbench"
      description="Trim whitespace, remove blank rows or exact duplicates only when you choose, flag missing required values and review formula-like cells before export. The original input stays unchanged."
    >
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.04] p-4 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
        <strong>Practice with synthetic data only.</strong> Never load customer, payroll, health,
        identity, student or confidential business records. This page does not upload files, infer
        dates, fix values or decide which records are true.
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.82fr]">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="csv-input" className="text-sm font-semibold">
              Paste CSV text
            </label>
            <label className="inline-flex cursor-pointer items-center rounded-full border border-foreground/15 px-3 py-2 text-xs font-semibold transition-colors hover:bg-muted">
              Open a local CSV file
              <input
                type="file"
                accept=".csv,text/csv,text/plain"
                className="sr-only"
                onChange={(event) => void readFile(event.currentTarget.files?.[0])}
              />
            </label>
          </div>
          <textarea
            id="csv-input"
            value={input}
            onChange={(event) => {
              setInput(event.currentTarget.value);
              setFileStatus("");
            }}
            rows={12}
            spellCheck={false}
            className="border-input bg-background focus-visible:ring-ring w-full rounded-xl border px-3.5 py-3 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          />
          <p className="text-muted-foreground text-xs">
            Maximum 500,000 characters · UTF-8 text · up to 20 rows shown in preview.
          </p>
        </div>
        <div className="space-y-5">
          <fieldset className="space-y-3">
            <legend className="font-display text-lg font-semibold">Choose transformations</legend>
            {[
              [
                trimCells,
                setTrimCells,
                "Trim leading/trailing whitespace",
                "Whitespace is removed at the start and end of each cell.",
              ],
              [
                removeBlankRows,
                setRemoveBlankRows,
                "Remove completely blank rows",
                "Rows containing only whitespace are omitted from the cleaned copy.",
              ],
              [
                removeExactDuplicates,
                setRemoveExactDuplicates,
                "Remove exact duplicate rows",
                "Only rows identical across every column are removed; matching IDs are not assumed to be duplicates.",
              ],
              [
                neutralizeFormulas,
                setNeutralizeFormulas,
                "Neutralize spreadsheet formula-like cells",
                "Prefix risky cells with an apostrophe in the export; this intentionally changes those exported values.",
              ],
            ].map(([checked, setter, label, detail], index) => {
              const id = `csv-option-${index}`;
              return (
                <div
                  key={id}
                  className="flex items-start gap-3 rounded-lg border border-foreground/10 p-3"
                >
                  <input
                    id={id}
                    type="checkbox"
                    checked={checked as boolean}
                    onChange={(event) =>
                      (setter as (value: boolean) => void)(event.currentTarget.checked)
                    }
                    className="mt-0.5 size-4 accent-primary"
                  />
                  <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed">
                    <span className="font-medium">{label as string}</span>
                    <span className="text-muted-foreground mt-1 block text-xs">
                      {detail as string}
                    </span>
                  </label>
                </div>
              );
            })}
          </fieldset>
          {result && result.headers.length > 0 && (
            <fieldset>
              <legend className="font-display text-base font-semibold">
                Required columns for this practice
              </legend>
              <p className="text-muted-foreground mt-1 text-xs">
                Missing-value counts apply to cleaned rows. Select only columns the task requires.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.headers.map((header) => {
                  const id = `csv-required-${header.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                  return (
                    <label
                      key={header}
                      htmlFor={id}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-foreground/10 px-3 py-1.5 text-xs"
                    >
                      <input
                        id={id}
                        type="checkbox"
                        checked={requiredHeaders.includes(header)}
                        onChange={() =>
                          setRequiredHeaders((current) =>
                            current.includes(header)
                              ? current.filter((item) => item !== header)
                              : [...current, header],
                          )
                        }
                        className="size-3.5 accent-primary"
                      />
                      {header}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          {fileStatus && (
            <p className="text-sm text-primary" role="status" aria-live="polite">
              {fileStatus}
            </p>
          )}
        </div>
      </div>
      {error ? (
        <p
          className="mt-5 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm"
          role="alert"
        >
          {error}
        </p>
      ) : result ? (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            <ResultTile label="Input rows" value={result.rowCount.toLocaleString("en-NG")} />
            <ResultTile
              label="Rows in cleaned copy"
              value={result.cleanedRowCount.toLocaleString("en-NG")}
            />
            <ResultTile label="Columns" value={result.headers.length.toLocaleString("en-NG")} />
            <ResultTile
              label="Blank rows detected"
              value={result.blankRowCount.toLocaleString("en-NG")}
            />
            <ResultTile
              label="Exact duplicates detected"
              value={result.duplicateExactRows.toLocaleString("en-NG")}
              note="Duplicates are removed only when you check that option."
            />
            <ResultTile
              label="Required values missing"
              value={result.missingRequiredValues.toLocaleString("en-NG")}
            />
            <ResultTile
              label="Rows with inconsistent width"
              value={result.raggedRows.toLocaleString("en-NG")}
              note="Short rows are padded to the widest row in the preview."
            />
            <ResultTile
              label="Formula-like cells"
              value={result.formulaRiskCells.toLocaleString("en-NG")}
              note={
                neutralizeFormulas
                  ? "Prefixed with an apostrophe in the exported copy."
                  : "Not neutralized—do not open untrusted output in a spreadsheet."
              }
            />
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border border-foreground/10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/10 bg-muted/25 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold">Cleaned preview</h3>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  First 20 rows; inspect before downloading.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadCleaned}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Database className="size-4" aria-hidden="true" /> Download cleaned CSV
              </button>
            </div>
            <div className="max-h-96 overflow-auto">
              <table className="w-full min-w-max border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-muted">
                  <tr>
                    {result.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="border-b border-r border-foreground/10 px-3 py-2 font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.cleanedRows.slice(0, 20).map((row, rowIndex) => (
                    <tr key={`row-${rowIndex}`} className="even:bg-muted/20">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`cell-${rowIndex}-${cellIndex}`}
                          className="max-w-64 truncate border-b border-r border-foreground/10 px-3 py-2 align-top"
                        >
                          {cell || <span className="text-muted-foreground italic">blank</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {result.cleanedRows.length === 0 && (
                    <tr>
                      <td
                        colSpan={result.headers.length}
                        className="text-muted-foreground px-3 py-5 text-center"
                      >
                        No data rows remain after the selected transformations.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </SpecialistPanel>
  );
}

function TeachingRunSheetTool() {
  const [duration, setDuration] = useState("105");
  const minutes = Number(duration);
  const plan = buildTeachingRunSheet(minutes);
  return (
    <SpecialistPanel
      eyebrow="Teaching craft · adapt to actual timetable"
      title="Lesson timing planner"
      description="Split one class meeting into retrieval, explanation, demonstration, practice and feedback. This is a planning aid, not additional contact time; confirm the cohort's real schedule and breaks with the academic lead."
    >
      <div className="max-w-sm">
        <NumberField
          label="Available lesson minutes"
          value={duration}
          onChange={setDuration}
          min={15}
        />
      </div>
      {plan ? (
        <ol className="mt-5 space-y-3" aria-live="polite">
          {plan.map((block, index) => (
            <li
              key={block.id}
              className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-xl border border-foreground/10 p-3"
            >
              <span className="font-mono text-xs text-primary">0{index + 1}</span>
              <div>
                <p className="text-sm font-medium">{block.label}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-primary"
                    style={{ width: `${block.weight}%` }}
                  />
                </div>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums">
                {block.minutes} min
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-5 text-sm text-destructive">
          Enter a whole number from 15 to 360 minutes.
        </p>
      )}
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        Adapt the plan for accessibility, class size, device setup and breaks. Do not advertise
        extra contact hours unless the academy has confirmed them.
      </p>
    </SpecialistPanel>
  );
}

function PhotoExposureTool() {
  const [aperture, setAperture] = useState("4");
  const [shutter, setShutter] = useState("1/125");
  const [iso, setIso] = useState("100");
  const shutterSeconds = parseShutterSpeed(shutter);
  const ev100 =
    shutterSeconds === null
      ? null
      : calculateExposureValue({ aperture: Number(aperture), shutterSeconds, iso: Number(iso) });
  return (
    <SpecialistPanel
      eyebrow="Photography · exposure concepts"
      title="Exposure value practice calculator"
      description="Compare aperture, shutter time and ISO with the EV100 relationship. This cannot meter your scene; subject motion, light direction and camera metering still determine whether the photograph is usable."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField
          label="Aperture f-number"
          value={aperture}
          onChange={setAperture}
          min={0.1}
          step={0.1}
        />
        <div className="space-y-1.5">
          <label htmlFor="photo-shutter" className="block text-sm font-medium">
            Shutter time
          </label>
          <input
            id="photo-shutter"
            value={shutter}
            onChange={(event) => setShutter(event.currentTarget.value)}
            placeholder="1/125"
            className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          />
          <p className="text-muted-foreground text-xs">
            Use a fraction such as 1/125 or seconds such as 0.008.
          </p>
        </div>
        <NumberField label="ISO" value={iso} onChange={setIso} min={1} step={1} />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultTile
          label="Shutter time in seconds"
          value={
            shutterSeconds === null
              ? "Check the value"
              : shutterSeconds.toLocaleString("en-NG", { maximumSignificantDigits: 5 })
          }
        />
        <ResultTile
          label="Approximate EV100"
          value={
            ev100 === null
              ? "Check all settings"
              : ev100.toLocaleString("en-NG", { maximumFractionDigits: 2 })
          }
          note="A comparison value derived from the entered settings; not a recommended exposure."
        />
      </div>
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        Use a practice scene and compare a test image. Camera metering modes, lens calibration,
        lighting and creative intent affect the result.
      </p>
    </SpecialistPanel>
  );
}

function VideoExportTool() {
  const [values, setValues] = useState({ duration: "3", video: "8", audio: "192", overhead: "5" });
  const result = estimateVideoExportSize({
    durationMinutes: Number(values.duration),
    videoBitrateMbps: Number(values.video),
    audioBitrateKbps: Number(values.audio),
    overheadPercent: Number(values.overhead),
  });
  const update = (key: keyof typeof values) => (value: string) =>
    setValues((current) => ({ ...current, [key]: value }));
  return (
    <SpecialistPanel
      eyebrow="Video editing · storage estimate"
      title="Export file-size estimator"
      description="Estimate file size from duration and average video/audio bitrates. Actual export size varies with codec, variable bitrate, scene complexity, metadata and application settings."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NumberField
          label="Duration"
          value={values.duration}
          onChange={update("duration")}
          min={0.01}
          step={0.1}
          suffix="min"
        />
        <NumberField
          label="Video bitrate"
          value={values.video}
          onChange={update("video")}
          min={0}
          step={0.1}
          suffix="Mbps"
        />
        <NumberField
          label="Audio bitrate"
          value={values.audio}
          onChange={update("audio")}
          min={0}
          step={1}
          suffix="kbps"
        />
        <NumberField
          label="Overhead allowance"
          value={values.overhead}
          onChange={update("overhead")}
          min={0}
          step={1}
          suffix="%"
        />
      </div>
      {result ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
          <ResultTile
            label="Estimated decimal MB"
            value={`${result.megabytes.toLocaleString("en-NG", { maximumFractionDigits: 2 })} MB`}
          />
          <ResultTile
            label="Estimated decimal GB"
            value={`${result.gigabytes.toLocaleString("en-NG", { maximumFractionDigits: 3 })} GB`}
          />
          <ResultTile
            label="Before overhead"
            value={`${result.baseMegabytes.toLocaleString("en-NG", { maximumFractionDigits: 2 })} MB`}
          />
        </div>
      ) : (
        <p className="mt-5 text-sm text-destructive">
          Enter a duration greater than zero and non-negative bitrates.
        </p>
      )}
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        A 5–10% allowance is only a starting estimate, not a guaranteed upload size. Export a short
        test clip when storage or mobile data is limited.
      </p>
    </SpecialistPanel>
  );
}

function Ipv4SubnetTool() {
  const [address, setAddress] = useState("192.168.40.0");
  const [prefix, setPrefix] = useState("27");
  const result = calculateIpv4Subnet(address, Number(prefix));
  return (
    <SpecialistPanel
      eyebrow="Networking · offline calculator"
      title="IPv4 subnet practice"
      description="Calculate a network range without probing a device. Use private lab addresses and check your result against the instructor's subnetting method."
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_0.6fr]">
        <div className="space-y-1.5">
          <label htmlFor="subnet-address" className="block text-sm font-medium">
            IPv4 address
          </label>
          <input
            id="subnet-address"
            value={address}
            onChange={(event) => setAddress(event.currentTarget.value)}
            placeholder="192.168.40.0"
            spellCheck={false}
            className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          />
        </div>
        <NumberField
          label="Prefix length"
          value={prefix}
          onChange={setPrefix}
          min={0}
          step={1}
          suffix="/0–/32"
        />
      </div>
      {result ? (
        <>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            <ResultTile label="CIDR" value={`${result.address}/${result.prefix}`} />
            <ResultTile label="Subnet mask" value={result.subnetMask} />
            <ResultTile label="Network address" value={result.networkAddress} />
            <ResultTile label="Broadcast address" value={result.broadcastAddress} />
            <ResultTile
              label="Total addresses"
              value={result.totalAddresses.toLocaleString("en-NG")}
            />
            <ResultTile
              label="Usable host addresses"
              value={result.usableHosts.toLocaleString("en-NG")}
            />
            <ResultTile label="First usable" value={result.firstUsable} />
            <ResultTile label="Last usable" value={result.lastUsable} />
          </dl>
          <p className="mt-4 rounded-lg border border-primary/20 bg-primary/[0.04] p-3 text-sm leading-relaxed">
            {result.note}
          </p>
        </>
      ) : (
        <p
          className="mt-5 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm"
          role="alert"
        >
          Enter a valid dotted-decimal IPv4 address and an integer prefix from 0 to 32. Leading-zero
          octets are rejected to avoid ambiguous notation.
        </p>
      )}
      <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
        This tool has no network access and does not check whether an address is assigned, reachable
        or authorized. Follow the lab plan and your network owner's policy.
      </p>
    </SpecialistPanel>
  );
}

function SupportTriageTool() {
  const [impact, setImpact] = useState("2");
  const [urgency, setUrgency] = useState("2");
  const priority = calculateSupportPriority(Number(impact), Number(urgency));
  return (
    <SpecialistPanel
      eyebrow="Helpdesk · training matrix"
      title="Impact and urgency triage practice"
      description="Separate how many people or services are affected from how quickly work must resume. This simple classroom matrix is not an SLA; your employer's incident policy always takes precedence."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="support-impact" className="block text-sm font-medium">
            Impact
          </label>
          <select
            id="support-impact"
            value={impact}
            onChange={(event) => setImpact(event.currentTarget.value)}
            className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <option value="3">High — site or many users affected</option>
            <option value="2">Medium — team or important service affected</option>
            <option value="1">Low — one user or limited impact</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="support-urgency" className="block text-sm font-medium">
            Urgency
          </label>
          <select
            id="support-urgency"
            value={urgency}
            onChange={(event) => setUrgency(event.currentTarget.value)}
            className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <option value="3">High — work is blocked or a safety deadline is immediate</option>
            <option value="2">Medium — work is degraded; a workaround exists</option>
            <option value="1">Low — work can continue with a reasonable workaround</option>
          </select>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultTile
          label="Training priority"
          value={priority ?? "—"}
          note="Higher impact plus higher urgency maps to a higher priority in this example."
        />
        <ResultTile
          label="Next action"
          value={
            priority === "P1"
              ? "Follow the organization's major-incident process"
              : "Record evidence, owner and next update"
          }
          note="Use local escalation and response procedures."
        />
      </div>
      <div className="mt-5 rounded-xl border border-amber-500/35 bg-amber-500/[0.04] p-4 text-sm leading-relaxed">
        <p className="font-semibold">Never request a password or one-time code.</p>
        <p className="text-muted-foreground mt-1">
          Use a fictional ticket here. In a real support role, follow approved identity-verification
          and remote-access procedures.
        </p>
      </div>
    </SpecialistPanel>
  );
}

export function CourseSpecialistTool({ kind }: { kind: CourseToolSpecialty }) {
  switch (kind) {
    case "campaign-funnel":
      return <CampaignFunnelTool />;
    case "social-engagement":
      return <SocialEngagementTool />;
    case "csv-quality":
      return <CsvQualityTool />;
    case "teaching-run-sheet":
      return <TeachingRunSheetTool />;
    case "photo-exposure":
      return <PhotoExposureTool />;
    case "video-export":
      return <VideoExportTool />;
    case "ipv4-subnet":
      return <Ipv4SubnetTool />;
    case "support-triage":
      return <SupportTriageTool />;
    default: {
      const neverKind: never = kind;
      return <p className="sr-only">{String(neverKind)}</p>;
    }
  }
}
