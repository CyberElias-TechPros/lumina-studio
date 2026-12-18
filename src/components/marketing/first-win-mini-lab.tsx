"use client";

import { useState } from "react";
import { Link } from "@/lib/next-compat/router";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Keyboard,
  RotateCcw,
  Sparkles,
  Table,
} from "lucide-react";
import { cn } from "@/lib/utils";

type MiniTaskKey = "excel" | "web" | "typing";

const RECEIPT_ITEMS = [
  { row: 2, item: "2-Week Typing & Computer Basics", amount: 20_000 },
  { row: 3, item: "USB Mouse & Flash Drive Kit", amount: 8_500 },
  { row: 4, item: "Microsoft Office Short Course", amount: 20_000 },
] as const;

const EXPECTED_TOTAL = RECEIPT_ITEMS.reduce((sum, r) => sum + r.amount, 0);

const TYPING_TARGET = "Good morning, please find your official receipt attached.";

function evaluateMiniFormula(raw: string): { ok: boolean; display: string; hint: string } {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (!cleaned) {
    return {
      ok: false,
      display: "—",
      hint: "Click “Insert =SUM(B2:B4)” or type =SUM(B2:B4) into cell B5.",
    };
  }
  if (cleaned === "=SUM(B2:B4)" || cleaned === "=B2+B3+B4" || cleaned === "=SUM(B2,B3,B4)") {
    return {
      ok: true,
      display: `₦${EXPECTED_TOTAL.toLocaleString("en-NG")}`,
      hint: "First win unlocked — Excel summed all 3 Naira rows automatically!",
    };
  }
  if (cleaned.startsWith("SUM(")) {
    return {
      ok: false,
      display: "TEXT",
      hint: "Almost there! Every spreadsheet formula starts with an equals sign (=). Try =SUM(B2:B4).",
    };
  }
  return {
    ok: false,
    display: "#CHECK",
    hint: "Try =SUM(B2:B4) or =B2+B3+B4 to add cells B2 through B4.",
  };
}

/**
 * Interactive 30-second beginner sandbox on the public homepage.
 * Gives first-time visitors a calm, zero-signup "first win" before asking them to enroll.
 */
export function FirstWinMiniLab() {
  const [tab, setTab] = useState<MiniTaskKey>("excel");

  // Task 1: Spreadsheet receipt
  const [formula, setFormula] = useState("=SUM(B2:");
  const formulaResult = evaluateMiniFormula(formula);

  // Task 2: Live Port Harcourt business card preview
  const [shopName, setShopName] = useState("Rivers Fresh Bakery · Rumuola");
  const [offerLine, setOfferLine] = useState(
    "Fresh meat pies & celebration cakes delivered in 45 mins.",
  );
  const [accentChoice, setAccentChoice] = useState<"navy" | "sky" | "white">("navy");

  // Task 3: Calm 1-sentence keyboard warmup
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const correctChars = Array.from(typed).filter((ch, idx) => ch === TYPING_TARGET[idx]).length;
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const typingComplete = typed === TYPING_TARGET;
  const elapsedMinutes =
    startedAt && typed.length > 3 ? Math.max((Date.now() - startedAt) / 60_000, 0.05) : null;
  const wpm = elapsedMinutes ? Math.max(8, Math.round(typed.length / 5 / elapsedMinutes)) : 0;

  return (
    <section
      aria-labelledby="first-win-heading"
      className="border-border bg-muted/35 border-b py-12 md:py-16"
    >
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase">
              30-Second First Win · No Sign-Up Needed
            </p>
            <h2
              id="first-win-heading"
              className="font-display mt-3 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-4xl"
            >
              Try a real digital skill right here.
            </h2>
            <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed sm:text-base">
              Never used Excel, built a web card, or practised touch-typing? Pick a 30-second
              exercise below and see what you can already do before paying a kobo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a 30-second beginner exercise"
            className="border-border bg-card inline-flex flex-wrap gap-1 rounded-xl border p-1"
          >
            {[
              { key: "excel" as const, label: "1. Sum a Receipt", icon: Table },
              { key: "web" as const, label: "2. Design a Web Card", icon: Code2 },
              { key: "typing" as const, label: "3. Calm Typing Check", icon: Keyboard },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.key)}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-border bg-card mt-6 rounded-xl border p-5 shadow-sm sm:p-7">
          {tab === "excel" && (
            <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase">
                    Mini Spreadsheet · Port Harcourt Invoice
                  </span>
                  <button
                    type="button"
                    onClick={() => setFormula("=SUM(B2:B4)")}
                    className="bg-primary text-primary-foreground inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-semibold transition-opacity hover:opacity-90"
                  >
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    Insert =SUM(B2:B4)
                  </button>
                </div>

                <div className="border-border mt-3 overflow-hidden rounded-lg border">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-muted/70 font-mono text-xs">
                      <tr>
                        <th className="border-border w-10 border-r px-2.5 py-2 text-center">#</th>
                        <th className="border-border border-r px-3 py-2">A · Item description</th>
                        <th className="px-3 py-2 text-right">B · Amount (₦)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-border divide-y">
                      {RECEIPT_ITEMS.map((r) => (
                        <tr key={r.row}>
                          <td className="border-border bg-muted/30 border-r px-2.5 py-2 text-center font-mono text-xs">
                            {r.row}
                          </td>
                          <td className="border-border border-r px-3 py-2">{r.item}</td>
                          <td className="px-3 py-2 text-right font-mono tabular-nums">
                            ₦{r.amount.toLocaleString("en-NG")}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-muted/35 font-semibold">
                        <td className="border-border border-r px-2.5 py-2.5 text-center font-mono text-xs">
                          5
                        </td>
                        <td className="border-border border-r px-3 py-2.5">Total due (Cell B5)</td>
                        <td
                          className={cn(
                            "px-3 py-2.5 text-right font-mono text-base font-bold tabular-nums",
                            formulaResult.ok
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-muted-foreground",
                          )}
                        >
                          {formulaResult.display}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="border-border bg-muted/30 rounded-xl border p-5">
                <label
                  htmlFor="mini-excel-formula"
                  className="block font-mono text-xs font-semibold tracking-wide uppercase"
                >
                  Formula Bar (Cell B5)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="mini-excel-formula"
                    type="text"
                    value={formula}
                    onChange={(e) => setFormula(e.target.value)}
                    placeholder="=SUM(B2:B4)"
                    className="border-border bg-background focus-visible:ring-ring h-11 flex-1 rounded-lg border px-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2"
                  />
                  <button
                    type="button"
                    onClick={() => setFormula("=SUM(B2:")}
                    aria-label="Reset formula"
                    className="border-border bg-background hover:bg-muted inline-flex size-11 items-center justify-center rounded-lg border transition-colors"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-3 flex items-start gap-2 text-sm leading-relaxed",
                    formulaResult.ok
                      ? "font-medium text-emerald-700 dark:text-emerald-400"
                      : "text-muted-foreground",
                  )}
                >
                  {formulaResult.ok && (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{formulaResult.hint}</span>
                </p>

                <div className="border-border mt-5 flex flex-wrap items-center gap-3 border-t pt-4">
                  <Link
                    to="/tools/excel-formula-lab"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline"
                  >
                    Open full Spreadsheet Lab <ArrowRight className="size-3.5" />
                  </Link>
                  <span className="text-muted-foreground text-xs">·</span>
                  <Link
                    to="/classes/$courseSlug"
                    params={{ courseSlug: "microsoft-office" }}
                    className="text-muted-foreground hover:text-foreground text-xs font-semibold"
                  >
                    Microsoft Office course (3 weeks · ₦30,000)
                  </Link>
                </div>
              </div>
            </div>
          )}

          {tab === "web" && (
            <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="mini-web-title"
                    className="block font-mono text-xs font-semibold uppercase"
                  >
                    Business Headline (&lt;h3&gt;)
                  </label>
                  <input
                    id="mini-web-title"
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="border-border bg-background focus-visible:ring-ring mt-1.5 h-10 w-full rounded-lg border px-3 text-sm focus-visible:outline-none focus-visible:ring-2"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mini-web-offer"
                    className="block font-mono text-xs font-semibold uppercase"
                  >
                    Customer Promise (&lt;p&gt;)
                  </label>
                  <input
                    id="mini-web-offer"
                    type="text"
                    value={offerLine}
                    onChange={(e) => setOfferLine(e.target.value)}
                    className="border-border bg-background focus-visible:ring-ring mt-1.5 h-10 w-full rounded-lg border px-3 text-sm focus-visible:outline-none focus-visible:ring-2"
                  />
                </div>
                <div>
                  <span className="block font-mono text-xs font-semibold uppercase">
                    Button Accent Token
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {(
                      [
                        ["navy", "Academy Navy"],
                        ["sky", "Academy Blue"],
                        ["white", "White"],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAccentChoice(key)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-colors",
                          accentChoice === key
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-muted/40 text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-brand-panel-border bg-brand-panel p-6 text-brand-panel-foreground">
                <p className="font-mono text-xs tracking-widest text-brand-panel-muted uppercase">
                  Live Browser Preview
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold tracking-tight">
                  {shopName || "Your Business Name"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-panel-muted">
                  {offerLine || "Describe what your customers get clearly in one sentence."}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex min-h-[38px] items-center rounded-full px-4 text-xs font-bold",
                      accentChoice === "navy" && "bg-brand-panel text-brand-panel-foreground",
                      accentChoice === "sky" && "bg-brand-accent text-brand-accent-foreground",
                      accentChoice === "white" && "bg-brand-panel-foreground text-brand-panel",
                    )}
                  >
                    Order on WhatsApp →
                  </span>
                  <Link
                    to="/tools/code-studio"
                    className="font-mono text-xs font-semibold text-brand-accent hover:underline"
                  >
                    Continue in Code Studio →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {tab === "typing" && (
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase">
                  Type this calm office sentence at your own pace:
                </p>
                <p className="border-border bg-muted/45 mt-2 rounded-lg border p-3.5 font-mono text-sm leading-relaxed">
                  {Array.from(TYPING_TARGET).map((ch, idx) => {
                    const userChar = typed[idx];
                    const state =
                      userChar === undefined
                        ? "text-muted-foreground"
                        : userChar === ch
                          ? "text-foreground font-semibold"
                          : "bg-destructive/20 text-destructive";
                    return (
                      <span key={idx} className={state}>
                        {ch}
                      </span>
                    );
                  })}
                </p>
                <label htmlFor="mini-typing-input" className="sr-only">
                  Type the sample office sentence
                </label>
                <input
                  id="mini-typing-input"
                  type="text"
                  value={typed}
                  onChange={(e) => {
                    if (!startedAt && e.target.value.length > 0) setStartedAt(Date.now());
                    setTyped(e.target.value);
                  }}
                  placeholder="Start typing here — accuracy matters more than speed…"
                  className="border-border bg-background focus-visible:ring-ring mt-3 h-11 w-full rounded-lg border px-3.5 text-sm focus-visible:outline-none focus-visible:ring-2"
                />
              </div>

              <div className="border-border bg-muted/30 rounded-xl border p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground font-mono text-xs uppercase">Accuracy</p>
                    <p className="font-display mt-1 text-2xl font-bold tabular-nums">{accuracy}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono text-xs uppercase">Calm Pace</p>
                    <p className="font-display mt-1 text-2xl font-bold tabular-nums">
                      {wpm > 0 ? `${wpm} WPM` : "Ready"}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
                  {typingComplete
                    ? "Clean finish! Two weeks of guided classroom practice takes beginners from two-finger hunting to confident office speed."
                    : "Don’t rush — steady accuracy builds muscle memory faster than rushing."}
                </p>
                <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      setTyped("");
                      setStartedAt(null);
                    }}
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-semibold"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" /> Reset
                  </button>
                  <Link
                    to="/tools/typing-test"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline"
                  >
                    Open full Typing Lab <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
