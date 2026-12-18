"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildProjectQuoteText,
  calculateProjectQuote,
  formatNairaKobo,
  MAX_QUOTE_QUANTITY,
  MAX_QUOTE_UNIT_PRICE_NGN,
  normalizeQuoteLine,
  quoteLineTotalKobo,
  type QuoteLineInput,
} from "@/lib/tools/project-quote";

type QuoteLineDraft = {
  id: number;
  description: string;
  quantity: string;
  unit: string;
  unitPrice: string;
};

const initialLine = (id: number): QuoteLineDraft => ({
  id,
  description: "",
  quantity: "1",
  unit: "item",
  unitPrice: "",
});

const numberOrZero = (value: string) => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
};

export function ProjectQuoteBuilder() {
  const nextId = useRef(2);
  const [project, setProject] = useState("");
  const [client, setClient] = useState("");
  const [scope, setScope] = useState("");
  const [reservePercent, setReservePercent] = useState("0");
  const [depositPercent, setDepositPercent] = useState("0");
  const [lines, setLines] = useState<QuoteLineDraft[]>([initialLine(1)]);
  const [copied, setCopied] = useState(false);

  const pricedLines: QuoteLineInput[] = useMemo(
    () =>
      lines
        .filter((line) => line.description.trim())
        .map((line) => ({
          description: line.description,
          quantity: numberOrZero(line.quantity),
          unit: line.unit.trim() || "unit(s)",
          unitPriceNgn: numberOrZero(line.unitPrice),
        })),
    [lines],
  );
  const reserve = numberOrZero(reservePercent);
  const deposit = numberOrZero(depositPercent);
  const totals = useMemo(
    () => calculateProjectQuote(pricedLines, reserve, deposit),
    [pricedLines, reserve, deposit],
  );
  const quoteText = useMemo(
    () =>
      buildProjectQuoteText({
        project,
        client,
        scope,
        lines: pricedLines,
        totals,
        reservePercent: reserve,
        depositPercent: deposit,
      }),
    [project, client, scope, pricedLines, totals, reserve, deposit],
  );

  const updateLine = (id: number, key: keyof Omit<QuoteLineDraft, "id">, value: string) => {
    setLines((current) =>
      current.map((line) => (line.id === id ? { ...line, [key]: value } : line)),
    );
    setCopied(false);
  };

  const addLine = () => {
    if (lines.length >= 8) return;
    setLines((current) => [...current, initialLine(nextId.current++)]);
  };

  const clear = () => {
    setProject("");
    setClient("");
    setScope("");
    setReservePercent("0");
    setDepositPercent("0");
    setLines([initialLine(nextId.current++)]);
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(quoteText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
      <section
        className="border-foreground/10 bg-card rounded-xl border p-4 sm:p-6"
        aria-labelledby="quote-input-title"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="quote-input-title" className="font-display text-xl font-semibold">
              Describe the work
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Your prices and notes stay in this browser tab.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={clear}>
            <Trash2 className="mr-2 size-4" /> Clear
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-sm font-medium">Project or service name</span>
            <input
              value={project}
              onChange={(event) => setProject(event.target.value)}
              maxLength={100}
              placeholder="For example, small business website"
              className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2"
            />
          </label>
          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-sm font-medium">Client (optional)</span>
            <input
              value={client}
              onChange={(event) => setClient(event.target.value)}
              maxLength={100}
              placeholder="Name or organisation"
              className="border-input bg-background focus-visible:ring-ring h-11 w-full rounded-lg border px-3 text-sm outline-none focus-visible:ring-2"
            />
          </label>
          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-sm font-medium">Scope and assumptions</span>
            <textarea
              value={scope}
              onChange={(event) => setScope(event.target.value)}
              maxLength={1200}
              rows={4}
              placeholder="What you will deliver, what the client will supply, what's excluded, and how many revisions are included."
              className="border-input bg-background focus-visible:ring-ring w-full resize-y rounded-lg border px-3 py-2.5 text-sm leading-relaxed outline-none focus-visible:ring-2"
            />
          </label>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold">Line items</h3>
            <p className="text-muted-foreground mt-1 text-xs">
              Enter your own units and rates in NGN. Blank lines are not counted; each rate is
              capped at ₦10,000,000 for safe arithmetic.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addLine}
            disabled={lines.length >= 8}
          >
            <Plus className="mr-2 size-4" /> Add item
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          {lines.map((line, index) => (
            <fieldset
              key={line.id}
              className="border-foreground/10 bg-muted/15 grid gap-3 rounded-xl border p-3 sm:grid-cols-12"
            >
              <legend className="sr-only">Line item {index + 1}</legend>
              <label className="space-y-1 sm:col-span-5">
                <span className="text-muted-foreground text-xs font-medium">Work / item</span>
                <input
                  value={line.description}
                  onChange={(event) => updateLine(line.id, "description", event.target.value)}
                  maxLength={120}
                  placeholder="Design, transport, hosting…"
                  className="border-input bg-background h-10 w-full rounded-lg border px-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="text-muted-foreground text-xs font-medium">Quantity</span>
                <input
                  type="number"
                  min="0"
                  max={MAX_QUOTE_QUANTITY}
                  step="0.25"
                  value={line.quantity}
                  onChange={(event) => updateLine(line.id, "quantity", event.target.value)}
                  aria-label={`Quantity for line ${index + 1}`}
                  className="border-input bg-background h-10 w-full rounded-lg border px-2.5 text-sm tabular-nums"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="text-muted-foreground text-xs font-medium">Unit</span>
                <input
                  value={line.unit}
                  onChange={(event) => updateLine(line.id, "unit", event.target.value)}
                  maxLength={24}
                  aria-label={`Unit for line ${index + 1}`}
                  placeholder="hour"
                  className="border-input bg-background h-10 w-full rounded-lg border px-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="text-muted-foreground text-xs font-medium">Rate (₦)</span>
                <input
                  type="number"
                  min="0"
                  max={MAX_QUOTE_UNIT_PRICE_NGN}
                  step="0.01"
                  value={line.unitPrice}
                  onChange={(event) => updateLine(line.id, "unitPrice", event.target.value)}
                  aria-label={`Rate in naira for line ${index + 1}`}
                  placeholder="0.00"
                  className="border-input bg-background h-10 w-full rounded-lg border px-2.5 text-sm tabular-nums"
                />
              </label>
              <div className="flex items-end justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() =>
                    setLines((current) =>
                      current.length > 1
                        ? current.filter((item) => item.id !== line.id)
                        : [initialLine(nextId.current++)],
                    )
                  }
                  aria-label={`Remove line ${index + 1}`}
                  className="text-muted-foreground hover:text-destructive grid size-10 place-items-center rounded-lg"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <p className="text-muted-foreground text-right text-xs tabular-nums sm:col-span-12">
                Line estimate:{" "}
                {formatNairaKobo(
                  quoteLineTotalKobo({
                    description: line.description,
                    quantity: numberOrZero(line.quantity),
                    unit: line.unit,
                    unitPriceNgn: numberOrZero(line.unitPrice),
                  }),
                )}
              </p>
            </fieldset>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-xl border p-4 sm:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Optional reserve (%)</span>
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={reservePercent}
              onChange={(event) => setReservePercent(event.target.value)}
              className="border-input bg-background h-11 w-full rounded-lg border px-3 text-sm"
            />
            <span className="text-muted-foreground block text-xs">
              A buffer you choose; it is not a tax rate.
            </span>
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Optional deposit (%)</span>
            <input
              type="number"
              min="0"
              max="100"
              step="5"
              value={depositPercent}
              onChange={(event) => setDepositPercent(event.target.value)}
              className="border-input bg-background h-11 w-full rounded-lg border px-3 text-sm"
            />
            <span className="text-muted-foreground block text-xs">
              A planning figure only. Agree payment terms in writing.
            </span>
          </label>
        </div>
      </section>

      <section className="min-w-0" aria-labelledby="quote-preview-title">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="quote-preview-title" className="font-display text-xl font-semibold">
              Estimate preview
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Check the scope and every amount before sharing.
            </p>
          </div>
          <Button type="button" onClick={() => void copy()}>
            {copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
            {copied ? "Copied" : "Copy estimate"}
          </Button>
        </div>

        <div className="border-foreground/10 bg-card rounded-xl border p-5 sm:p-6">
          <p className="font-display text-lg font-semibold">
            {project.trim() || "Project estimate"}
          </p>
          {client.trim() && (
            <p className="text-muted-foreground mt-1 text-sm">Prepared for {client.trim()}</p>
          )}
          <div className="mt-5 border-t pt-4">
            <h3 className="text-xs font-semibold tracking-wide uppercase">Scope / assumptions</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-wrap">
              {scope.trim() ||
                "Add deliverables, exclusions and assumptions before sending this estimate."}
            </p>
          </div>
          <div className="mt-5 border-t pt-4">
            <h3 className="text-xs font-semibold tracking-wide uppercase">Line items</h3>
            <ul className="mt-2 divide-y">
              {lines.filter((line) => line.description.trim()).length ? (
                lines
                  .filter((line) => line.description.trim())
                  .map((line) => {
                    const normalized = normalizeQuoteLine({
                      description: line.description,
                      quantity: numberOrZero(line.quantity),
                      unit: line.unit,
                      unitPriceNgn: numberOrZero(line.unitPrice),
                    });
                    return (
                      <li
                        key={line.id}
                        className="flex items-start justify-between gap-4 py-2 text-sm"
                      >
                        <span className="min-w-0">
                          <span className="block font-medium">{normalized.description}</span>
                          <span className="text-muted-foreground mt-0.5 block text-xs">
                            {normalized.quantity} {normalized.unit} ×{" "}
                            {formatNairaKobo(Math.round(normalized.unitPriceNgn * 100))}
                          </span>
                        </span>
                        <strong className="shrink-0 tabular-nums">
                          {formatNairaKobo(quoteLineTotalKobo(normalized))}
                        </strong>
                      </li>
                    );
                  })
              ) : (
                <li className="text-muted-foreground py-3 text-sm">
                  Add a priced line item to see a total.
                </li>
              )}
            </ul>
          </div>
          <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-medium tabular-nums">{formatNairaKobo(totals.subtotalKobo)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                Optional reserve ({Math.min(100, reserve)}%)
              </dt>
              <dd className="tabular-nums">{formatNairaKobo(totals.reserveKobo)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t pt-3 text-base">
              <dt className="font-semibold">Estimate total</dt>
              <dd className="font-display font-semibold tabular-nums">
                {formatNairaKobo(totals.totalKobo)}
              </dd>
            </div>
            {deposit > 0 && (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">
                  Deposit planning figure ({Math.min(100, deposit)}%)
                </dt>
                <dd className="tabular-nums">{formatNairaKobo(totals.depositKobo)}</dd>
              </div>
            )}
          </dl>
        </div>
        <p aria-live="polite" className="text-muted-foreground mt-2 min-h-5 text-xs">
          {copied
            ? "Estimate copied to your clipboard."
            : "Nothing is uploaded. Copying shares the text only when you choose to paste it elsewhere."}
        </p>
      </section>
    </div>
  );
}
