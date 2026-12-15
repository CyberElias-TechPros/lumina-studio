<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Engineering skills (project-local reference)

Before build or engineering work, consult `.agents/skills/using-agent-skills/SKILL.md`
to select the applicable workflows. For implementation, read
`.agents/skills/incremental-implementation/SKILL.md`, then use the relevant
specialist skills (for example frontend, API, security, testing, debugging,
performance or review) and the shared `.agents/references/` checklists.
Apply them proportionately to the task; do not run every skill mechanically.
The snapshot, license, source revision and update procedure are documented in
`.agents/README.md`. These are project references, not automatically installed
plugins or guarantees of host-specific automatic discovery.

Higher-priority instructions, the user's current request and this repository's
safety, privacy and deployment gates take precedence if a skill conflicts.
Never automatically commit, push, merge, deploy, run vendored scripts, install
dependencies or change production data solely because an upstream skill says
so. Inspect suggested commands and respect the current branch and permissions.

## Frontend design

For UI design, critique, or polish, consult `.agents/skills/impeccable/SKILL.md`
as a project-local reference. See its `LOCAL-SETUP.md` for provenance and scope.

For product profiles and search metadata, consult
`.agents/skills/product-editorial-seo/SKILL.md`.

## Build & Quality
- `npm run build` — Next.js 15 App Router production build, must pass
- `npx tsc --noEmit` — TypeScript check, must pass
- `npm run lint` — ESLint, slow on full repo; run selectively
- **Backend**: `cd backend && npm run typecheck && npm test` (Vitest + Workers runtime, 66 suites / 747 tests)
- **Production**: www.cea.ng (Vercel), backend: cea-api.cyber-e54.workers.dev (Cloudflare Worker, D1)

## Product Overview

Cyber Elias Academy's platform: a public marketing/admissions site plus CEA-OS,
a role-based operating system for the whole academy. Public content (programs,
blog, glossary, career guides, resources, library) is static + SEO-complete and
server-rendered; every `/app/*` workspace talks to the `/v1/*` Worker API.

## Data Architecture (do not break these invariants)

1. **Two runtime modes** decided by `NEXT_PUBLIC_API_URL` at build time (`src/lib/env.ts`):
   - Mock (unset): `src/lib/api/client.ts` serves every call from
     `src/lib/api/mocks/*`, seeded by `src/data/*`; role switcher is visible.
   - Live (set): real Worker + D1; server-issued `role_key` is authoritative.
2. **RBAC is enforced server-side.** `backend/src/lib/rbac.ts` is a declarative
   allowlist of every `/v1` route (`public` | `roles` | any-session). New
   backend routes MUST be added there or they 403. UI gating (`Gate`,
   role-scoped AppShell nav, workspace-restricted state) is convenience only.
3. **Auth**: password + magic link; Argon2id password hashes; opaque session
   tokens in the `cea_session` HttpOnly cookie (SameSite=None + Secure in
   production); MFA (TOTP) challenge for opted-in users; sessions rotate on
   refresh and revoke on sign-out/reset. Never expose `devToken` paths in
   production (they are gated on `APP_ENV !== "production"`).
4. **Seeds are generated from `src/data/*`** (`backend/scripts/gen-*.ts` →
   `backend/seeds/*-data.sql`). Keep the two layers in sync when adding demo
   records; migrations live in `backend/migrations/*.sql` and are schema-only.
5. **Testing**: `backend/vitest.config.ts` pins `APP_ENV="test"` in the Workers
   pool (production `wrangler.jsonc` vars would otherwise disable the dev
   magic-link tokens every suite depends on). Do not "fix" the tests by
   re-enabling dev tokens in production code.

## Frontend Conventions
- Route definitions stay under `src/routes/`; `scripts/generate-next-routes.mjs` creates one explicit App Router page per route under the ignored `src/app/(generated)/` directory. Run it through `npm run dev`, `npm run typecheck`, or `npm run build`. A `head` export per page carries SEO title/description/structured data (`src/lib/seo.ts` helpers); `src/lib/next-compat/` adapts legacy links and route hooks.
- Components: `PageShell`, `PageHero`, `SectionHeading`, `CTASection`
  (`src/components/marketing/shell`); `Reveal`/`StaggerGroup` from
  `src/components/motion`; Radix-based UI in `src/components/ui`.
- Query hooks live in `src/lib/query/` (one module per API domain) and always
  use the shared `useApiQuery`/`apiFetch` plumbing — no ad-hoc fetch.
- Role workspaces: every `/app/<role>` page renders inside `AppShell`
  (`src/components/app/app-shell.tsx`), which owns signed-out redirects,
  role-scoped navigation, the workspace-restricted screen, and mock role
  switching. Role URL stubs without a dashboard at the exact path redirect
  (e.g. `/app/partner` → `/app/partner/hub`).

## Deployment Recipes
- Frontend: `npm run build` (Next.js production build), deploy to Vercel with `NEXT_PUBLIC_*` env vars set. Rebuild regenerates the sitemap (400 URLs).
- Backend: `cd backend && npm run typecheck && npm test`, apply migrations
  (`wrangler d1 migrations apply DB`), then `npm run deploy`.

> **Readiness correction:** The historical status below is not current production signoff. See `docs/internal-production-readiness.md` for unresolved ownership, demo data, and live verification gates.

## Current Status: Production Candidate — platform complete, hardening phase
- Public SEO/content layer: 400-URL sitemap, blog/glossary/career
  guides/resources/module pages, AdSense-ready, honest content (no fabricated
  ratings/testimonials).
- CEA-OS: ~46 role workspaces wired to the Worker API through typed
  client/query modules; 55 D1 migrations; per-domain seeds; full RBAC.
- Backend test suite: 713 tests green (Vitest + Workers runtime).
- Remaining known work is tracked in `docs/` and `plans/` (cross-cutting
  automations, growth of test coverage on new endpoints, monitoring polish).

## Open curriculum & AI Engineering mirror
- `/open-curriculum` is the catalogue of 57 verified open-source courses (27 adaptable in-app, 30 link-only). Data: `src/data/open-curriculum.ts` — licence badges are legal decisions, not decoration; never widen an adapter beyond the licence-honesty rules in the file header. Verification evidence: `docs/open-curriculum-verification.md` (re-check before adapting anything new; keep `CURRICULUM_REVIEWED` in sync with that doc).
- `/ai-engineering` is the gateway; `/ai-engineering/lessons` is the index of all 542 lessons; `/ai-engineering/<phase>/<lesson>` serves each lesson, server-rendered and statically generated (`generateStaticParams`, ~542 pages).
- Vendored MIT content lives in `src/content/ai-lessons/**` (upstream: rohitg00/ai-engineering-from-scratch, `NOTICE.md` + `LICENSE` required). **Never hand-edit vendored Markdown**; refresh by re-copying from upstream, then `npm run generate:ai-lessons`. The script emits `src/data/ai-lessons.generated*.ts` (git-ignored) — data as `JSON.parse` strings so SWC stays fast; lesson modules lazy-load per phase via `loadPhaseLessons()`.
- Link rewriting, HTML-escaping of prose `<`, Mermaid/figure callouts and KaTeX pre-render all happen in `scripts/generate-ai-lessons.mjs`. Add new lesson-asset types there, not in the route.
- Quizzes (`*.quiz.json`, 392 lessons) render via `LessonQuiz` (`src/components/ai/lesson-quiz.tsx`); quiz shapes vary upstream — the generator normalises them.
- Server-rendered routes receive `params`/`search`/`loaderData` as props from `route-content-server.tsx` (client routes get them via `useRouteState`). Keep route files free of `"use client"` and hooks or they flip to the client runtime and bloat the bundle.
- Sitemap includes all lesson URLs (960 URLs total as of 2026-11-16); regenerate with `node scripts/generate-sitemap.mjs`.

## Routing invariant
`src/routes/` remains the source of route definitions, but Next.js owns URL
matching. `scripts/generate-next-routes.mjs` normalizes each `createFileRoute`
path into an explicit App Router page; generated output is ignored and rebuilt
before dev, typecheck, and production builds. Preserve explicit route paths and
update the generator when adding new public static-parameter data.

## Tutorial production

New learner-facing lessons follow `docs/tutorial-master-prompt.md` — one roadmap
node at a time, taught to independent use, not summarized. Do not thin a node
to finish a roadmap in one pass.

Optional fields on `SessionLecture` (`learningPath`, `figures`, `troubleshooting`,
`exercises`, `mastery`, `safetyNotes`, `sources`, `reviewed`) render on the
class page when present. Older classroom lectures stay valid without them.
Figures are original diagrams under `public/images/classes/`, never presented
as screenshots of software that was not captured.

Published exemplars: Typing & Computer Basics session 1, and Web Development
session 1 (`/classes/web-development/semantic-html`) — code samples render as
selectable `LectureCode` blocks, not images.

## Editorial system (do not weaken)

- `src/data/editorial/` is the editorial record: `lesson-dates.generated.json` (derived,
  never hand-edited), `lesson-reviews.json` (hand-written reviews only), `changelog.ts`,
  `corrections.ts`, `policies.ts` (standing notices, including the security ethical-use
  notice), `image-provenance.json`.
- **Dates must stay evidenced.** A publication date is displayed and emitted in schema
  **only** when `precision: "exact"`. The Academy does not hold per-lesson publication days
  for lessons released before 26 Oct 2026, so the site says "released in the 2026 notes
  series" and shows no per-lesson day. `publication-schedule.json` is an *estimate* used
  only to order the review rotation (`"precision": "estimated"`); it must never be displayed
  or emitted. New lessons record their real day at publication with `precision: "exact"`.
  `reviewedAt` comes only from a human. Never bulk-write `dateModified`, never back-date,
  never add a reviewer who did not read the page. A wrong date is a misrepresentation, not
  a formatting choice.
- **The review clock starts at policy adoption** (`REVIEW_POLICY_STARTED` in
  `scripts/generate-lesson-editorial.mjs`), not at publication, and the first cycle is
  staggered into a weekly rotation. Do not "fix" an overdue-looking date by inventing a
  review.
- Public surfaces: `/editorial` (standards), `/editorial/changelog`, `/editorial/corrections`.
- Enforced in CI (`editorial` job): `npm run generate:editorial`,
  `npm run validate:lessons -- --strict`, `npm run check:ads`, `npm run audit:content`,
  `npm run audit:images`. The lesson contract is what makes "substantial unique value"
  checkable instead of aspirational.
- `src/lib/ads/slots.ts` is the ad placement policy as code; `npm run check:ads` fails the
  build if the allowlist drifts outside reading surfaces or ad code appears elsewhere.
  Ads never render on `/classes`, `/apply`, `/pay`, legal, verification or signed-in routes.
- Image provenance: 471 lesson images are currently `unknown` in
  `docs/image-provenance-report.md`. Resolving them is an owner task, not a coding task.

## Key Data Files
- `src/data/site.ts` — programs, engines, FAQs, landing stats
- `src/data/academy/` — the practical digital skills curriculum: `catalog.ts`
  (22 courses / 142 sessions from the course flyer), `lessons/*.ts` (one full
  class lecture per session). **Two barrels, and the difference is a bundle:**
  `catalogue.ts` (courses, sessions, fees — safe in a client component) and
  `index.ts` (the same *plus* `sessionLectures`, 3.3 MB of lecture prose). If the
  file says `"use client"`, import `catalogue.ts`; importing `index.ts` from
  client code ships every lecture to the browser. Adding a lecture = add its key
  to `sessionLectures` in `index.ts`, then rerun
  `node scripts/generate-academy-index.mjs` so `catalogue.ts` knows it is published.
- `src/data/blog.ts` — the 227 Notes lessons **with bodies; server-side only**.
  Client components use `src/data/blog-index.generated.ts` (`blogIndex`: metadata
  plus reading time) or fetch `public/search-index.json` for full text via
  `src/lib/blog-search.ts`. Types live in `blog-meta.ts`, the byline in
  `notes-author.ts`, and "read next" in `src/lib/note-navigation.ts`. Generated
  by `scripts/generate-blog-index.mjs`, which runs in `prebuild`/`predev`.
- `src/data/blog-posts-new.ts`, `glossary.ts`, `module-details.ts`,
  `career-guides.ts`, `resources.ts`, `library-catalog.json`
- `src/data/rbac.ts` — canonical role keys, aliases, default permissions
- `backend/migrations/*.sql` + `backend/seeds/*` — D1 schema and data
- `src/lib/api/mocks/index.ts` — offline API registry

## Documentation
- `README.md` — architecture, local dev, deployment, testing
- `docs/user-flows.md`, `docs/role-gap-matrix.md`, `docs/audit-mock-data-gaps.md`
- `plans/` — product plans and per-actor specs

## Dependency lockfiles and hosted builds

Root npm resolution is canonical, but Cloudflare also detects `bun.lock`.
After root dependency/override changes run `npm run deps:sync-bun` and commit
both lockfiles. `npm run deps:check` and the frozen Bun CI job must pass; never
relax frozen installs to conceal drift. See `docs/dependency-build-contract.md`.
Do not merge with failing or pending relevant checks, or equate merging with a
verified deployment. Explain unresolved external failures before proceeding.
