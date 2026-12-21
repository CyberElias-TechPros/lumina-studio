# AdSense owner action pack — the parts only a person can do

Date: 2026-12-21 · Companion: [`adsense-cea-vs-grandtokyu-2026-12-21.md`](./adsense-cea-vs-grandtokyu-2026-12-21.md)

Everything code-fixable from the December 2026 comparison is done in the repo
(de-indexing, sitemap 538 → 506, 36 lesson openings rewritten, hub copy
reframed, thin utility pages expanded, changelog entry added). What remains
below cannot be automated or back-dated honestly. Work through it in order;
re-apply for AdSense only when all three sections are evidenced complete.

## 1. Real human lesson reviews (highest editorial priority)

Current state: **0 of 287 lessons** have a recorded `reviewedAt`. On
2026-12-21 the openings of 36 lessons were rewritten by an AI agent — that
pass is **not** a human review and must not be recorded as one. A person
still needs to read each page, correct anything wrong, and only then sign it.

How to record a review that actually happened (per `adsense-low-value-remediation.md` §3):

1. Open the lesson, read it end to end, fix errors in the source
   (`src/data/blog.ts` / `companion-posts.ts`).
2. Add `{ "reviewedAt": "YYYY-MM-DD", "reviewer": "<name>" }` for that slug in
   `src/data/editorial/lesson-reviews.json` — the real date, today, not the
   lesson's publication date.
3. Add a dated entry to `src/data/editorial/changelog.ts` the same week.
4. Run `npm run generate:editorial && npm run validate:lessons -- --strict`.

Review in this order first (Search Console impressions from the Nov/Dec
2026 exports in `docs/gsc-search-console-audit-2026-11.md`, plus the
homepage-linked Lesson 1):

| Priority | Lesson | Why first |
|---:|---|---|
| 1 | `/blog/sitting-down-at-a-computer` | Lesson 1; homepage + trail entry point; 147 impressions |
| 2 | `/blog/an-email-signature` | 201 impressions, position ~9 |
| 3 | `/blog/what-a-megabyte-is` | 205 impressions (megabyte cluster) |
| 4 | `/blog/the-soc-room` | 177 impressions; SOC intent cluster (605) |
| 5 | `/blog/naira-and-accents` | 129 impressions, position ~6 |
| 6 | `/blog/undo-and-redo` | 124 impressions |
| 7 | `/blog/drag-and-drop` | 120 impressions |
| 8 | `/blog/searching-for-a-lost-file` | 118 impressions |
| 9 | `/blog/when-there-is-no-sound` | 117 impressions |
| 10 | `/blog/files-and-folders` … `/blog/…` (orders 2–30) | The beginner sequence a reviewer follows from Lesson 1; openings rewritten 2026-12-21, awaiting a human read |

Then continue in `order` sequence (use `npm run review:list`). Realistic
cadence already adopted in remediation doc: ~8 lessons/week in review-due
order. Do not bulk-add dates.

## 2. Generated-image licence record (482 images)

Current state (`docs/image-provenance-record.md`): origin is honestly recorded
as *generated* for `/images/blog/` (439), `/images/courses/` (22),
`/images/classes/` (2), `/images/products/` (3) and `/images/bizz/` (3), but
**no tool, date or licence terms exist for any of them**. Campus (7) and team
(3) photographs are owned/owner-supplied and verified — those are closed.

For each generation batch, the person who ran the generations must supply:

1. Tool name and version.
2. Generation date or date range.
3. Licence terms covering commercial use and ad-supported publication
   (screenshot or URL of the terms at generation time is enough).
4. Prompts, where an image could be mistaken for a photograph of a real
   place or person.

Then record the answers in `src/data/editorial/image-provenance.json`
(status `generated`, with tool/date/terms per prefix or per file) and re-run
`npm run audit:images`. If a batch's terms cannot be evidenced, replace
those images with original diagrams or the verified campus photographs
rather than guessing terms after the fact.

## 3. Off-site presence pack (copy-paste ready, all facts from the live site)

Google's rejection text asks for a "consistent presence on the web" and
"genuine user interest". Code cannot create these; the following makes them
fast to create consistently. Use exactly this NAP everywhere:

- **Name:** Cyber Elias Academy Ltd (RC 8413776 on the About/FAQ pages)
- **Address:** 24 Ebony Road, Off Rumuola Road, Port Harcourt, Rivers State, Nigeria
- **Phone:** +234 905 862 8386
- **Email:** help@cea.ng
- **Hours:** Monday–Saturday, 8:00–20:00 WAT
- **Web:** https://www.cea.ng

Checklist:

- [ ] **Google Business Profile** — claim/create for 24 Ebony Road; category
      "Training centre" / "Computer training school"; add the 7 verified
      campus photos (`public/images/campus/lab-1.jpg` … `lab-7.jpg`) and the
      3 team portraits; correct hours/phone/website as above; first post
      announcing the free beginner lessons + iDICE guide. Ask only genuine
      students for reviews; never pay or incentivise.
- [ ] **Bing Places + Apple Maps** — same NAP, same hours.
- [ ] **Nigerian citations (8–10, identical NAP):** VConnect, BusinessList
      .com.ng, Finelib, ngpages-type directories where listing is free.
- [ ] **Partner links:** ask the 3–5 schools/organisations CEA has trained
      (ICT assessments, school programmes) for a one-line mention linking to
      `https://www.cea.ng` — with their permission, describing the actual
      engagement. No link schemes, no paid links.
- [ ] **Video/social:** the academy already teaches content creation; post
      real classroom clips on one consistent channel and link the channel
      from `/about` or `/team` once it exists. Do not buy followers/views.
- [ ] **Keep the evidence:** screenshot the live GBP, each citation URL, and
      partner mentions, dated, in an approvals folder. That folder is the
      re-application evidence for the presence clause.

Realistic timing from `adsense-low-value-remediation.md` §7: gates in this
pack plus 60–90 days of stable, maintained operation — then re-apply **once**,
with the content model frozen during review. Do not buy traffic or ask
WhatsApp groups to visit/click; that converts a recoverable quality
rejection into an invalid-traffic problem.
