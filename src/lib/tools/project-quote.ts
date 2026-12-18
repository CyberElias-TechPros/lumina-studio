export type QuoteLineInput = {
  description: string;
  quantity: number;
  unit: string;
  unitPriceNgn: number;
};

export type ProjectQuoteTotals = {
  lineTotalsKobo: number[];
  subtotalKobo: number;
  reserveKobo: number;
  totalKobo: number;
  depositKobo: number;
};

export const MAX_QUOTE_QUANTITY = 100_000;
export const MAX_QUOTE_UNIT_PRICE_NGN = 10_000_000;

function boundedNumber(value: number, max: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, max);
}

function toKobo(ngn: number): number {
  return Math.round(boundedNumber(ngn, MAX_QUOTE_UNIT_PRICE_NGN) * 100);
}

export function normalizeQuoteLine(line: QuoteLineInput): QuoteLineInput {
  return {
    description: line.description.trim().slice(0, 120),
    quantity: boundedNumber(line.quantity, MAX_QUOTE_QUANTITY),
    unit: line.unit.trim().slice(0, 24) || "unit(s)",
    unitPriceNgn: boundedNumber(line.unitPriceNgn, MAX_QUOTE_UNIT_PRICE_NGN),
  };
}

export function quoteLineTotalKobo(line: QuoteLineInput): number {
  const safe = normalizeQuoteLine(line);
  return Math.round(safe.quantity * toKobo(safe.unitPriceNgn));
}

function percent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

/** All arithmetic is in kobo after each line is rounded to avoid float drift. */
export function calculateProjectQuote(
  lines: QuoteLineInput[],
  reservePercent: number,
  depositPercent: number,
): ProjectQuoteTotals {
  const lineTotalsKobo = lines.map(quoteLineTotalKobo);
  const subtotalKobo = lineTotalsKobo.reduce((sum, amount) => sum + amount, 0);
  const reserveKobo = Math.round((subtotalKobo * percent(reservePercent)) / 100);
  const totalKobo = subtotalKobo + reserveKobo;
  const depositKobo = Math.round((totalKobo * percent(depositPercent)) / 100);

  return { lineTotalsKobo, subtotalKobo, reserveKobo, totalKobo, depositKobo };
}

export function formatNairaKobo(kobo: number): string {
  const safeKobo = Number.isFinite(kobo) ? Math.max(0, Math.round(kobo)) : 0;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeKobo / 100);
}

export function buildProjectQuoteText(input: {
  project: string;
  client: string;
  scope: string;
  lines: QuoteLineInput[];
  totals: ProjectQuoteTotals;
  reservePercent: number;
  depositPercent: number;
}): string {
  const lines = input.lines
    .map((line, index) => ({
      line: normalizeQuoteLine(line),
      amount: input.totals.lineTotalsKobo[index] ?? 0,
    }))
    .filter(({ line }) => line.description)
    .map(
      ({ line, amount }) =>
        `${line.description} — ${line.quantity} ${line.unit} × ${formatNairaKobo(toKobo(line.unitPriceNgn))} = ${formatNairaKobo(amount)}`,
    );

  return [
    input.project.trim().slice(0, 100) || "Project estimate",
    input.client.trim() ? `Prepared for: ${input.client.trim().slice(0, 100)}` : "",
    "",
    "Scope / assumptions",
    input.scope.trim().slice(0, 1200) ||
      "Not supplied. Confirm the work and exclusions in writing before accepting this estimate.",
    "",
    "Estimate (NGN)",
    ...(lines.length ? lines : ["No priced line items have been added."]),
    `Subtotal: ${formatNairaKobo(input.totals.subtotalKobo)}`,
    `Optional reserve (${percent(input.reservePercent)}%): ${formatNairaKobo(input.totals.reserveKobo)}`,
    `Estimated total: ${formatNairaKobo(input.totals.totalKobo)}`,
    input.depositPercent > 0
      ? `Suggested deposit (${percent(input.depositPercent)}%): ${formatNairaKobo(input.totals.depositKobo)}`
      : "",
    "",
    "This is an estimate, not an invoice, tax calculation or contract. Confirm scope, dates, payment terms and any applicable taxes with the client before work begins.",
  ]
    .filter((line) => line !== "")
    .join("\n");
}
