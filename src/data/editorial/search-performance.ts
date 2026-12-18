/**
 * What Search Console reported in a 109-day export through November 2026.
 *
 * A separate user-supplied screenshot, labelled "Last 12 months", showed daily
 * rows from 2026-08-07 through 2026-12-14. Its page totals and device totals do
 * not match the older export's full-property totals; keep the views separate.
 * See `docs/gsc-search-console-audit-2026-11.md` for the dated reconciliation.
 *
 * ## Why this file exists
 *
 * Until this export arrived, every content decision rested on inference: our own
 * impressions in `QUERY_GAPS`, national trends in `demand-signals.ts`, and a
 * review queue that had never been run. Those are all proxies. This is the
 * measurement.
 *
 * The raw CSVs are deliberately **not committed** — they are a per-property export
 * that gets regenerated, and they carry per-query performance data that is better
 * kept in a folder than in git history (`gsc-reports.local/`, gitignored). What is
 * committed is what we concluded from them, in a form a test can check.
 *
 * ## The caveat that governs every number here
 *
 * **76% of impressions have no query attribution.** The chart totals 6,609
 * impressions; `Queries.csv` only accounts for 1,614 of them, because Search
 * Console withholds rare queries. So query-level percentages describe the visible
 * quarter of a much larger picture, and any conclusion of the form "nobody
 * searches for X" is unsupported by this data — only "we have no evidence anyone
 * searches for X".
 *
 * Pages are better attributed (103% of chart total, which is normal because a
 * single impression can carry multiple page rows), so page-level conclusions are
 * the trustworthy ones.
 *
 * ## The period
 *
 * 2026-08-07 to 2026-11-23, web search, 109 days.
 */

export type Period = {
  from: string;
  to: string;
  days: number;
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition: number;
};

export type Cohort = {
  label: string;
  /** Why this cohort matters, in one line. */
  note: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition?: number;
};

export type CountryRow = {
  country: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition: number;
};

/** The whole property in the 109-day 2026-08-07 to 2026-11-23 export. */
export const PERIOD: Period = {
  from: "2026-08-07",
  to: "2026-11-23",
  days: 109,
  clicks: 97,
  impressions: 6609,
  ctrPct: 1.47,
  avgPosition: 9.4,
};

/**
 * Weekly impressions. The shape of this series is the most important thing in the
 * audit: the site did not grow gradually, it was flat and then went up by an order
 * of magnitude in three weeks.
 */
export const WEEKLY_TRAJECTORY: readonly {
  weekStart: string;
  clicks: number;
  impressions: number;
}[] = [
  { weekStart: "2026-08-10", clicks: 0, impressions: 7 },
  { weekStart: "2026-08-17", clicks: 0, impressions: 12 },
  { weekStart: "2026-08-24", clicks: 1, impressions: 26 },
  { weekStart: "2026-08-31", clicks: 3, impressions: 301 },
  { weekStart: "2026-09-07", clicks: 1, impressions: 224 },
  { weekStart: "2026-09-14", clicks: 3, impressions: 39 },
  { weekStart: "2026-09-21", clicks: 4, impressions: 71 },
  { weekStart: "2026-09-28", clicks: 5, impressions: 44 },
  { weekStart: "2026-10-05", clicks: 1, impressions: 47 },
  { weekStart: "2026-10-12", clicks: 7, impressions: 78 },
  { weekStart: "2026-10-19", clicks: 22, impressions: 194 },
  { weekStart: "2026-10-26", clicks: 9, impressions: 196 },
  { weekStart: "2026-11-02", clicks: 4, impressions: 422 },
  { weekStart: "2026-11-09", clicks: 9, impressions: 1369 },
  { weekStart: "2026-11-16", clicks: 18, impressions: 2881 },
  { weekStart: "2026-11-23", clicks: 10, impressions: 694 },
];

/**
 * Page cohorts. These are the load-bearing numbers in the audit.
 */
export const COHORTS: readonly Cohort[] = [
  {
    label: "The Notes library (/blog/)",
    note: "Historical 109-day export: 9 clicks from 4,016 impressions (0.22%) across 210 notes at that time. The follow-up screenshot does not include a blog-only cohort, so do not treat this as a current rate.",
    clicks: 9,
    impressions: 4016,
    ctrPct: 0.22,
    avgPosition: 9.1,
  },
  {
    label: "Glossary terms (/glossary/)",
    note: "Historical 109-day export: 506 impressions and 0 clicks. Since that snapshot, selected glossary terms have been mapped to relevant blog guides instead of /classes; see the current destination table.",
    clicks: 0,
    impressions: 506,
    ctrPct: 0,
    avgPosition: 4.2,
  },
  {
    label: "Legacy trees that 301 to /classes",
    note: "Historical 109-day export: these legacy trees together represented 8.8% of impressions and 1 click. Several glossary destinations have since been repaired; do not read this cohort as a current routing report.",
    clicks: 1,
    impressions: 601,
    ctrPct: 0.17,
    avgPosition: 19.1,
  },
  {
    label: "AI Engineering lessons (/ai-engineering/)",
    note: "797 impressions and 3 clicks while the lesson routes are noIndex. The visibility is coming from pages deliberately withheld from indexing.",
    clicks: 3,
    impressions: 797,
    ctrPct: 0.38,
  },
  {
    label: "iDICE opportunity guide (/opportunities/idice-skills-to-jobs)",
    note: "Historical 109-day export: 56 of 97 clicks (57.7%). A separate user-supplied view through 2026-12-14 reports 95 page clicks and 185 device clicks overall (~51.4%); do not combine these views. See docs/gsc-search-console-audit-2026-11.md.",
    clicks: 56,
    impressions: 701,
    ctrPct: 7.99,
    avgPosition: 5.47,
  },
  {
    label: "Homepage",
    note: "Historical 109-day export: 14 clicks from 92 impressions (15.22%). The separate screenshot through 2026-12-14 reports 18 clicks from 1,351 impressions (1.33%); do not infer the homepage queries without the query-to-page view.",
    clicks: 14,
    impressions: 92,
    ctrPct: 15.22,
    avgPosition: 4,
  },
];

/** Where the impressions come from. Local was the assumption; this is the fact. */
export const COUNTRIES: readonly CountryRow[] = [
  { country: "Nigeria", clicks: 84, impressions: 2399, ctrPct: 3.5, avgPosition: 7.02 },
  { country: "United States", clicks: 1, impressions: 1051, ctrPct: 0.1, avgPosition: 12.89 },
  { country: "India", clicks: 4, impressions: 502, ctrPct: 0.8, avgPosition: 9.15 },
  { country: "United Kingdom", clicks: 0, impressions: 257, ctrPct: 0, avgPosition: 10.3 },
  { country: "Ethiopia", clicks: 0, impressions: 212, ctrPct: 0, avgPosition: 9.33 },
  { country: "Philippines", clicks: 1, impressions: 190, ctrPct: 0.53, avgPosition: 9.63 },
  { country: "Canada", clicks: 0, impressions: 111, ctrPct: 0, avgPosition: 10.34 },
  { country: "Australia", clicks: 0, impressions: 91, ctrPct: 0, avgPosition: 9 },
  { country: "South Africa", clicks: 0, impressions: 84, ctrPct: 0, avgPosition: 10.54 },
  { country: "Brazil", clicks: 0, impressions: 80, ctrPct: 0, avgPosition: 14.65 },
  { country: "Ghana", clicks: 0, impressions: 78, ctrPct: 0, avgPosition: 6.99 },
];

export const DEVICES: readonly {
  device: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  avgPosition: number;
}[] = [
  { device: "Mobile", clicks: 69, impressions: 3413, ctrPct: 2.02, avgPosition: 7.75 },
  { device: "Desktop", clicks: 28, impressions: 3081, ctrPct: 0.91, avgPosition: 11.19 },
  { device: "Tablet", clicks: 0, impressions: 115, ctrPct: 0, avgPosition: 8.12 },
];

/**
 * Historical SOC-related query rows from the 109-day export. The newer supplied
 * screenshot reports 605 impressions and 0 clicks for “soc room”, but does not
 * include the landing-page split. Current content has a direct explainer and a
 * separate shift-work lesson; see the December addendum before proposing more URLs.
 */
export const SOC_ROOM = {
  query: "soc room",
  clicks: 0,
  impressions: 140,
  avgPosition: 15.26,
  landingPage: "/glossary/soc",
  landingPagePosition: 71.75,
  /** A variant that reached position 1 in the earlier export. */
  bestPositionQuery: "socroom",
  bestPosition: 1,
} as const;

/**
 * Query clusters that lacked an appropriate indexable destination in the earlier
 * export. Several now route to canonical blog explainers; the figures below remain
 * historical, not a current list of missing pages.
 *
 * Each entry records the older gap that motivated a redirect or editorial decision.
 */
export const UNANSWERABLE_CLUSTERS: readonly {
  cluster: string;
  queries: string[];
  impressions: number;
  why: string;
}[] = [
  {
    cluster: "Zero trust",
    queries: ["what is zero trust security"],
    impressions: 189,
    why: "In the earlier export, /glossary/zero-trust redirected to /classes at position 4.13. It now routes to /blog/zero-trust-in-plain-words; the query count remains historical.",
  },
  {
    cluster: "Vulnerability assessment",
    queries: ["vulnerability assessment"],
    impressions: 172,
    why: "The earlier export showed position 2.04 while the glossary URL redirected to /classes. It now routes to /blog/what-a-vulnerability-assessment-is; the ranking and query totals are historical.",
  },
  {
    cluster: "SOC room",
    queries: ["soc room", "soc", "socroom", "what is soc in chat"],
    impressions: 149,
    why: "The earlier export mixed several meanings. A direct explainer now answers what a SOC room is, while /blog/the-soc-room covers shift work; the latest screenshot has 605 impressions and no clicks but supplies no landing-page split.",
  },
  {
    cluster: "Digital signature",
    queries: ["what is a digital signature"],
    impressions: 35,
    why: "Earlier export: the term ranked at position 3.91. It now redirects to the related signature explainer; this remains a historical query row.",
  },
  {
    cluster: "Agile methodology",
    queries: ["agile methodology"],
    impressions: 30,
    why: "Earlier export: the glossary term appeared at position 10.6. A related explain-once article already exists, so check the current destination and query page before adding anything.",
  },
  {
    cluster: "Masked language modelling",
    queries: [
      "masked language model",
      "what is masked language modeling",
      "masked language modeling",
      "bert masked language model",
    ],
    impressions: 14,
    why: "One AI lesson, /ai-engineering/07-transformers-deep-dive/06-bert-masked-language-modeling, ranks at 16.35 and is noIndex.",
  },
];

/**
 * The megabyte cluster: the largest single content theme in the export.
 *
 * 82 distinct queries, 276 impressions, zero clicks — served by two notes whose
 * titles and meta descriptions are already shaped as the question. This is the
 * one place where the "add a short answer" thesis does not explain the failure,
 * because `kilobytes-and-megabytes` already opens with its answer. It lost the
 * position, not the pitch.
 */
export const MB_CLUSTER = {
  queries: 82,
  impressions: 276,
  clicks: 0,
  topLandingPage: "/blog/kilobytes-and-megabytes",
  topLandingImpressions: 650,
  topLandingPosition: 10.48,
  /** Where a click is plausibly decided before the reader ever arrives. */
  competingFeature: "unit-conversion sitelinks and instant answers",
} as const;

/**
 * Non-English demand that the site has no page in any language for.
 * Small in absolute terms, but it is the only visible evidence of intent outside
 * English, and the queries are all variations of a page that already exists.
 */
export const NON_ENGLISH = [
  { language: "Hindi (romanised + Devanagari)", queries: 8, impressions: 45 },
  { language: "Spanish", queries: 1, impressions: 1 },
  { language: "French", queries: 1, impressions: 5 },
] as const;

/* ------------------------------------------------------------------ *
 * Derived facts used by the report and by tests
 * ------------------------------------------------------------------ */

/**
 * Nigeria's impressions, as reported in `Countries.csv`.
 *
 * Note the trap: `COUNTRIES` above is only the top eleven rows. Summing it to get
 * the international total undercounts badly, because the export has 154 country
 * rows and the long tail is over half of it. The total comes from `PERIOD`, which
 * is the property-wide figure, and Nigeria is subtracted from that.
 */
const NIGERIA_IMPRESSIONS = 2399;

export const nonNigeriaImpressions = PERIOD.impressions - NIGERIA_IMPRESSIONS;

export const nonNigeriaSharePct = (nonNigeriaImpressions / PERIOD.impressions) * 100;

/** Cohort lookup by label, so a caller does not depend on array order. */
export function cohort(label: string): Cohort {
  const found = COHORTS.find((c) => c.label === label);
  if (!found) throw new Error(`No cohort named "${label}"`);
  return found;
}

/**
 * A sentence describing the earlier export only. It is retained as historical
 * context, not as a claim about the current site or current traffic.
 */
export const HEADLINE =
  "The November 2026 export showed 8.8% of impressions on legacy redirects and a 0.22% CTR " +
  "for the then-210-note blog cohort; several high-ranking glossary routes have since been " +
  "mapped to relevant lessons, and the later Search Console view is reported separately.";
