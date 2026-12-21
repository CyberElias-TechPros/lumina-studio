# Why Grand Tokyu was approved and CEA was rejected — live comparison

Date: 21 December 2026 · Method: live visits to `https://www.cea.ng` and
`https://www.grandtokyuhotels.com/` on this date, plus re-running this repo's own
audits (`npm run audit:content`, `npm run audit:images`, `npm run validate:lessons`)
against the code that serves CEA. Companion docs:
[`adsense-low-value-remediation.md`](./adsense-low-value-remediation.md),
[`adsense-human-reviewer-audit.md`](./adsense-human-reviewer-audit.md).

## Short answer

It is **not** that the hotel has more writing than CEA. It doesn't — by a lot.
CEA's lessons run 594–1,064 words (median 742, 287 lessons, 0 near-duplicate
pairs, 0 boilerplate phrases, per `audit:content` re-run today). No hotel page
comes close to that.

Google approves/rejects **site by site, on what a reviewer concludes the site
is**. Both sites even carry the *same* publisher ID
(`pub-9117572925263537` in both `ads.txt` files), so account identity/payment
eligibility is not the difference.

- **Grand Tokyu** reads, in 10 minutes, as *one real hotel with a complete,
  verifiable website*: 18 sitemap URLs, every page about the hotel, its own
  photographs, published rates with hedges ("not live availability — confirm
  with reservations"), a facts table, a sources/provenance table, privacy
  page dated 2026-12-18. There is nothing on it that is not Grand Tokyu.
- **CEA** reads as *six businesses sharing one domain*: an academy, a
  90-item gadget shop fed from a supplier, a full third-party AI-course
  mirror (542 lessons), six unrelated SaaS product profiles, ~40 browser
  tools, and 287 templated-feeling notes. The good core (lessons, courses)
  is real, but a reviewer sampling at random keeps landing on thin,
  duplicated, or someone else's content — and Google labels the *site*
  low-value/thin.

"Thin content" on CEA is therefore shorthand for **dilution**, not word count.

## Side-by-side (live, 2026-12-21)

| Signal | grandtokyuhotels.com | cea.ng |
|---|---|---|
| `ads.txt` | `pub-9117572925263537` | same pub ID — **not the difference** |
| Sitemap size | **18 URLs** | **538 URLs** (287 blog, 165 classes, 41 tools, shop, products…) |
| Site purpose | One hotel, every nav item is the hotel | Academy + shop + AI mirror + SaaS products + tools + services |
| Deepest pages | Room pages ~200w prose + structured facts/photos/prices; journal ~300–400w | Lessons 594–1,064w; courses 867–1,435w — CEA *wins* on prose |
| Originality evidence | "every photograph was supplied by the hotel"; sources table on About | 482 generated images classified, but tool/date/licence terms **not recorded** (`docs/image-provenance-record.md`) |
| Third-party content | None. Photos/facts are the hotel's own | `/ai-engineering/lessons` (in sitemap) advertises *"The full mirror… Nothing rewritten"* — 542 lessons by Rohit Ghumare, MIT. Individual lessons are now `noindex`, but the hub still promotes the mirror |
| Commerce listings | 5 room categories, each photographed, described, priced | `/shop` shows **90 gadget listings** from supplier feed `images.afkit.ng` — raw supplier titles + price + WhatsApp link, no original description |
| Duplicated pages | None | 22 `/tools/courses/*` workbench pages (in sitemap) duplicate `/classes/*` courses as ~300w worksheet forms |
| Thin pages in sitemap | None obvious; contact/privacy are substantive | `/products` is ~50 visible words; `/contact` ~230w; several tool/utility pages 200–350w |
| Templating signal | 3 journal posts, visibly hand-written | Openings repeat: 34× "This lesson teaches you…", 25× "In this lesson you…", 25× "Here you will learn…"; headings repeat 62–74× ("Your turn", "If it goes wrong"…) |
| Maintenance evidence | Every sitemap entry `2026-12-18`; privacy "Last updated: 2026-12-18" | `validate:lessons`: **0 lessons with a recorded human review** (`reviewedAt` empty on all 77 tracked), 632+ warnings, review-due dates passing with no review recorded |
| Trust/claims handling | Rates, check-in times, drive times all hedged ("confirmed with your reservation") | Course pages are actually well hedged too (fictional data, no job guarantee) — not a problem area |
| External presence | Instagram `@grandtokyu` linked, Google Maps link, both phone lines everywhere | GSC shows real impressions/clicks (iDICE guide), but off-site presence (GBP/citations/partner links) is not evidenced on-site |

## Ranked reasons CEA gets "thin / low value" and the hotel doesn't

1. **The mirrored AI course (highest risk).** Even with lesson-level
   `noindex`, the indexed hub literally sells itself as an unrewritten copy
   of someone else's course ("hosted in full by CEA… the same hands-on
   curriculum"). AdSense judges the *site*, and "Scaled/scraped content" is
   a site-wide classification. The hotel has zero third-party content.
2. **The gadget shop.** 90 supplier-feed listings (title = raw spec string,
   price, WhatsApp button) is textbook thin/scraped e-commerce. A reviewer
   landing on `/shop` sees a dropship catalogue, not an academy.
3. **Programmatic duplication.** 22 `/tools/courses/*` pages restate the
   `/classes/*` pages as forms. Indexed duplicates make the corpus look
   machine-expanded, whatever the underlying courses' quality.
4. **Off-mission sprawl.** `/products` (six other people's-software-style
   profiles, one "planned"), `/bizz`, services, shop — the reviewer cannot
   answer "what is this site?" in one sentence. The hotel answers in its
   headline: a hotel on Aba Road.
5. **Templated lesson patterns + no recorded reviews.** ~110+ lessons open
   with the same meta-formulas and all use the same headings; 0 recorded
   human reviews. To a classifier/reviewer that reads as scaled AI content
   with no maintenance — even though the text is not duplicated.
6. **Thin indexed utilities** (`/products`, `/contact`, tool guides) are
   minor alone, but with 538 URLs the probability that a random sample
   hits a thin page is high. The hotel's 18-URL sitemap makes a bad sample
   almost impossible.
7. **Presence/interest clauses** (from the earlier rejection text decoded
   in `adsense-low-value-remediation.md` §0): off-site footprint and
   sustained interest are still not evidenced the way a GBP listing,
   citations, and partner links would evidence them.

### What is *not* the reason

- Word count per core page — CEA's lessons/courses are deeper than
  anything on the hotel site.
- `ads.txt`, ownership meta, privacy disclosure — both sites pass; same
  pub ID on both.
- Ad placement — CEA's `check:ads` passes (ads confined to reading
  surfaces); the hotel simply uses Auto ads. Placement was not the cited
  problem.

### Caveat on timing

The August 2026 audit (`adsense-content-audit.md`) found CEA genuinely
thin then: 52 of 66 pages under 300 words, blog bodies of 56–194 words
claiming "11 min read", no `ads.txt`, broken sitemap. If the application
reviewed was filed (or crawled) before those fixes deployed, Google judged
that older CEA. The current live problems above (mirror hub, shop feed,
workbench duplicates) are still present today, so a re-application today
would still be risky — but check the Policy Centre date/screenshot to
know which version was judged.

## What to fix before re-applying (in order)

1. **De-index the mirror hubs** `/ai-engineering` and
   `/ai-engineering/lessons` (remove from sitemap + `noindex`), or replace
   them with an outbound-only link page. Keep `/open-curriculum` as the
   honest curation page. Do not advertise "full mirror, nothing rewritten"
   on an AdSense-reviewed domain.
2. **De-index `/shop` and `/shop/gadgets`** (sitemap + `noindex`) until
   listings carry CEA-original descriptions, condition/provenance, and
   photos. Keep the 3 original digital products if desired.
3. **De-index or merge the 22 `/tools/courses/*` pages** — canonicalise to
   `/classes/*` or `noindex, follow`. One URL per course.
4. **Remove `/products/*` from the sitemap/nav** (or make each profile
   rewrite-grade original and on-mission). The ~50-word hub must not be
   indexed as-is.
5. **Record real human reviews** for the highest-traffic lessons first
   (GSC drivers: iDICE guide, homepage-linked lessons), and rewrite the
   formulaic openings on those pages. Never bulk-backdate.
6. **Finish image terms** for the 482 generated images (tool + date +
   licence), per `docs/image-provenance-record.md`.
7. **Build the off-site footprint**: verified Google Business Profile for
   24 Ebony Road, consistent citations, partner-school links — the
   "consistent presence" clause no code can fix.

Then freeze, wait for stable GSC data, and re-apply **once** with evidence.
Re-applying unchanged is the one move that hardens a refusal.

## Addendum — grading a second AI's analysis (2026-12-21)

A second AI's hotel-vs-CEA analysis was checked claim-by-claim against the
live site and this repo's audits re-run the same day:

- **Correct thesis:** AdSense judges spot-checked, specific, verifiable
  value, not page count; CEA's breadth/menu sprawl and templated lesson
  patterns are risks; hotel's transparency/facts/prices/photos are
  strengths. Agreed — this matches the ranking above.
- **Wrong: "no photographs / images missing or alt-only."** CEA serves real
  campus photographs (`/images/campus/lab-1.jpg` … `lab-7.jpg`, visually
  verified owner photos, `image-provenance.json`) and team portraits, via
  `/_next/image` with descriptive alt text on homepage, About, Team and
  lessons. The other AI disclosed it could not see embedded images in its
  fetched HTML — a limitation of its fetcher, not the site. The real image
  risk is different: 482 *generated* lesson/course images lack recorded
  tool/date/licence terms.
- **Wrong: "287 short lesson snippets."** `audit:content` (re-run today):
  min 594 · median 742 · max 1,064 words, 0 under 300, every lesson has
  figures. Reading time is computed honestly from body length at ~200 wpm
  (`src/lib/blog-reading-time.ts`). Judging by titles/listings is not
  judging the lessons. **Do not merge/lengthen them as a fix** — depth is
  not the failing clause, and merging would destroy working indexation.
- **Wrong/outdated: "JS quiz makes /classes look empty; links may 404."**
  `/classes` server-renders the full catalogue (quiz is additive); lesson
  checks state they are readable without JS. `audit:structure --strict`:
  0 errors, 393 internal targets resolving. `/bizz`, `/status` and
  `/open-curriculum` are substantive pages, not placeholders; `/products`
  (~50w) is the genuinely thin one.
- **Already done: "add FAQ/About/Team with bios and photos of Ellis,
  Peter, Rapheal."** All three exist live and are rich (Team: photo, bio,
  experience, education and taught-courses per person; FAQ answers are
  server-rendered). This advice duplicates shipped work.
- **Overstated: schema.org / `llms.txt` as approval reasons.** Nice
  transparency signals, but there is no evidence AdSense approval hinges
  on them; the hotel's verifiable single-business completeness does.
- **Missed entirely:** the indexed AI-mirror hub wording, the 90-item
  supplier-feed gadget shop (`images.afkit.ng`), the 22 duplicate
  `/tools/courses/*` pages, 0 recorded human lesson reviews, and the
  presence/interest clauses from the actual rejection text — the items
  ranked highest above.

Verdict: keep its one-sentence thesis and its "cut thin sections"
instinct; discard its photo/lesson-length/404/JS claims and its
merge-the-lessons prescription. Some of its claims describe the
pre-remediation August site, not the current one.

## Implementation log — 2026-12-21 (same day)

Steps 1–4 of "What to fix" above are implemented. Pages stay live for
learners; they are no longer presented to Google as authored CEA content.

| Change | Files | Verification |
|---|---|---|
| `/ai-engineering` + `/ai-engineering/lessons` hubs: `noIndex: true` in route heads, `seo.noIndex` in `metadata.ts`, removed from sitemap (individual lessons were already noindex) | `src/routes/ai-engineering.tsx`, `ai-engineering.lessons.tsx`, `src/lib/next-compat/metadata.ts`, `scripts/generate-sitemap.mjs` | Manifest `noIndex: true`; served `noindex, nofollow` |
| `/shop` + `/shop/gadgets`: as above. The 3 digital-product pages (`/shop/<slug>`) stay indexed — original copy, price, delivery and licence terms, comparable to the hotel's room pages | `src/routes/shop.index.tsx`, `shop.gadgets.tsx`, `metadata.ts`, sitemap script | Served `noindex, nofollow` on hubs, `index, follow` on `/shop/website-starter` |
| `/tools/courses/*`: `noIndex: true` on both head branches + unconditional `seo.noIndex` in `metadata.ts` (mirrors the `/manuals/*` precedent); removed the `courseSlugs.map(...)` sitemap entry; updated `course-tools.test.mjs` to assert exclusion and that `/classes/<slug>` stays indexed | `src/routes/tools.courses.$courseSlug.tsx`, `metadata.ts`, sitemap script, test | Manifest `noIndex: true`; test asserts course page in sitemap, workbench out |
| `/products` + all 6 profiles (terapia already noindex): `noIndex: true` + sitemap removal | `src/routes/products.*.tsx` (7 files), `metadata.ts`, sitemap script | Served `noindex, nofollow`; `/bizz` deliberately kept indexed |
| Regenerated `src/lib/next-compat/routes.gen.ts` + `public/sitemap.xml` | `node scripts/generate-next-routes.mjs`, `node scripts/generate-sitemap.mjs` | Sitemap **538 → 506 URLs** (0 AI lessons, 52 static, 287 notes, 22 courses, 142 lectures, 3 digital products) |

Checks run after the change (all green): `audit:structure -- --strict`
(**0 errors, 0 warnings** — the 5 previous orphan-product warnings are
gone because noindex routes are exempt), `node --test` on
course-tools/content-coverage/labs/demand-signals (**56/56**),
`eslint` on all touched files, `npm run check:ads`, and a full
`next build` + production-server crawl confirming the robots meta on
16 sampled routes: de-indexed families serve `noindex, nofollow`;
`/`, `/classes`, a blog lesson, `/open-curriculum`, `/bizz`, `/faq` and
`/shop/website-starter` still serve `index, follow`.

Not done here (owner/content work, unchanged from the list above):
real human lesson reviews, diversifying formulaic openings on
high-traffic lessons, completing generated-image licence terms, and
building the off-site presence (Google Business Profile, citations,
partner links). Re-apply only after those land and the site has run
stably — de-indexing alone does not manufacture the presence/interest
signals the rejection text names.

### Implementation, second batch — 2026-12-21 (later same day)

At the owner's instruction to complete everything code-fixable:

- **Lesson openings diversified (36 lessons):** the first paragraph of
  beginner orders 1–30 plus six high-impression lessons
  (`searching-for-a-lost-file`, `when-there-is-no-sound`, `undo-and-redo`,
  `an-email-signature`, `drag-and-drop`, `what-a-megabyte-is`) now opens
  with the reader's concrete situation instead of "This lesson
  teaches you…". `audit:content` after: teaches 34→22×, "In this
  lesson you" 25→14×, "Here you will learn" 25→18×; still 0 duplicate
  pairs, 0 boilerplate phrases, min/median depth unchanged
  (594 / 743 words). Remaining formulaic openings (deeper orders) are
  queued in the owner pack's review sequence; they were not mass-
  rewritten because the sampled beginner path and search-landing
  lessons were the risk. No lesson is marked human-reviewed for this
  AI-assisted pass.
- **AI-mirror hub copy reframed** (`ai-engineering.tsx`,
  `ai-engineering.lessons.tsx`): "full mirror / nothing rewritten /
  hosted right here" replaced with attribution-led wording (author,
  MIT License, canonical source repository linked). Attribution and
  licence notices retained in full.
- **Thin indexed utilities expanded with existing site facts:**
  `/certificates/verify` (what a match does/doesn't prove, how to fix
  code-reading errors, honest contact route — from the FAQ's own
  wording), `/learning-trail` (how the trail works, shared-device
  note, next steps), `/contact` (FAQ/visit pointers in the existing
  "Before you message" column).
- **Changelog entry added** (`src/data/editorial/changelog.ts`,
  2026-12-21) covering all of the above, per the site's own
  dated-evidence rule.
- **Owner action pack** (`docs/adsense-owner-action-pack-2026-12-21.md`):
  prioritised human review queue (GSC impressions), per-batch
  generated-image licence questions, and a copy-paste presence pack
  (GBP/citations NAP). These remain owner-only by design — recording
  fake reviews or licence terms would be a worse violation than the
  gap itself.

Verification: `audit:structure --strict` 0/0, `validate:lessons` 0
contract errors, tests 57/57 (course-tools, content-coverage, labs,
demand-signals, practice-content), ESLint clean after Prettier,
`check:ads` pass, full `next build`, and production-server checks:
new Lesson 1 opening renders in place of the old formula, hub copy
shows "Curated library · MIT licensed" / "Licensed copy here",
certificates and learning-trail sections render, changelog entry
renders at `/editorial/changelog`, robots meta unchanged and correct
on sampled routes.
