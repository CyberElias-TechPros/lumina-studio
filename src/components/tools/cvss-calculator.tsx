"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CVSS31_OPTIONS,
  scoreCvss31,
  type Cvss31Metrics,
  type CvssMetric,
} from "@/lib/tools/cvss-v3";

const EXAMPLE: Cvss31Metrics = {
  AV: "N",
  AC: "L",
  PR: "N",
  UI: "N",
  S: "U",
  C: "H",
  I: "H",
  A: "H",
};

const METRIC_LABELS: Record<CvssMetric, string> = {
  AV: "Attack Vector (AV)",
  AC: "Attack Complexity (AC)",
  PR: "Privileges Required (PR)",
  UI: "User Interaction (UI)",
  S: "Scope (S)",
  C: "Confidentiality Impact (C)",
  I: "Integrity Impact (I)",
  A: "Availability Impact (A)",
};

const SEVERITY_STYLE = {
  None: "border-foreground/15 bg-muted text-foreground",
  Low: "border-sky-500/30 bg-sky-500/10 text-sky-800 dark:text-sky-200",
  Medium: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200",
  High: "border-orange-500/30 bg-orange-500/10 text-orange-800 dark:text-orange-200",
  Critical: "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-200",
} as const;

export function CvssCalculator() {
  const [metrics, setMetrics] = useState<Cvss31Metrics>(EXAMPLE);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => scoreCvss31(metrics), [metrics]);

  const copyVector = async () => {
    try {
      await navigator.clipboard.writeText(result.vector);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setMetrics(EXAMPLE);
    setCopied(false);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(19rem,0.72fr)]">
      <section
        className="border-foreground/10 bg-card rounded-xl border p-4 sm:p-6"
        aria-labelledby="cvss-metrics-title"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="cvss-metrics-title" className="font-display text-xl font-semibold">
              CVSS v3.1 Base metrics
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Choose what is true of the vulnerability, not what you hope is true.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            <RotateCcw className="mr-2 size-4" /> Reset example
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {(Object.keys(METRIC_LABELS) as CvssMetric[]).map((metric) => {
            const options = CVSS31_OPTIONS[metric] as readonly { value: string; label: string }[];
            return (
              <label key={metric} className="space-y-1.5">
                <span className="text-sm font-medium">{METRIC_LABELS[metric]}</span>
                <select
                  value={metrics[metric]}
                  onChange={(event) => {
                    setMetrics(
                      (current) => ({ ...current, [metric]: event.target.value }) as Cvss31Metrics,
                    );
                    setCopied(false);
                  }}
                  className="border-input bg-background focus-visible:ring-ring min-h-11 w-full rounded-lg border px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2"
                >
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            );
          })}
        </div>
        <p className="text-muted-foreground mt-5 border-t pt-4 text-xs leading-relaxed">
          The default is a worked example: network-reachable, low complexity, no privileges or user
          action, unchanged scope, and high impact across all three impact metrics. Change every
          field to represent the case you are actually scoring.
        </p>
      </section>

      <aside className="space-y-4" aria-label="CVSS score result">
        <div className="border-foreground/10 bg-card rounded-xl border p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                CVSS v3.1 Base Score
              </p>
              <p className="font-display mt-2 text-5xl leading-none font-semibold tabular-nums">
                {result.score.toFixed(1)}
              </p>
            </div>
            <span
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${SEVERITY_STYLE[result.severity]}`}
            >
              {result.severity}
            </span>
          </div>
          <div className="mt-5 rounded-lg border bg-muted/20 p-3">
            <p className="text-muted-foreground text-xs font-medium">Vector string</p>
            <code className="mt-1 block break-all text-xs leading-relaxed">{result.vector}</code>
          </div>
          <Button
            type="button"
            variant="outline"
            className="mt-3 w-full"
            onClick={() => void copyVector()}
          >
            {copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
            {copied ? "Vector copied" : "Copy vector"}
          </Button>
          <p aria-live="polite" className="text-muted-foreground mt-2 min-h-4 text-xs">
            {copied
              ? "CVSS vector copied to your clipboard."
              : `Exploitability ${result.exploitability.toFixed(2)} · Impact ${result.impact.toFixed(2)}`}
          </p>
        </div>

        <div className="border-foreground/10 bg-primary/5 rounded-xl border p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="text-primary size-4" /> Read the score honestly
          </h3>
          <ul className="text-muted-foreground mt-3 space-y-2 text-sm leading-relaxed">
            <li>
              <strong className="text-foreground">Base score is not business risk.</strong> It does
              not know whether the system is exposed, what data it holds, or which mitigations are
              in place.
            </li>
            <li>
              <strong className="text-foreground">Do not guess.</strong> Use evidence for each
              metric and keep the source finding beside the vector.
            </li>
            <li>
              <strong className="text-foreground">This is a calculator, not a scanner.</strong>{" "}
              Nothing is sent to a server or checked against a vulnerability database.
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
