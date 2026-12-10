# Vibe Coding & Design Series — Topic Plan, Free Resource Packs, and Mastery Paths

Source documents:

1. *The Complete Vibe Coding Roadmap: From Zero to Full-Stack App Builder* (16-module curriculum)
2. *The Complete Guide to Website & Android App UI/UX Design Principles* (57 principles, 13 parts, 48-item screen audit)
3. *CEA Knowledge & Learning Excellence Framework* (12-stage production standard, explanation sequence, learning science, format playbooks, 16-criterion scorecard, universal master prompt)

This document turns those three into a publishable series: the topic list, the free-resource pack for each topic, the route from beginner to professional, and a set of additional topics the source documents do not cover.

**How to read the resource tables.** Each topic lists resources under three headings:

- **Free and permanent** — no trial, no card, no time limit.
- **Free with limits** — genuinely usable free tier, but you will meet the ceiling.
- **Worth paying for later** — only once the free option is actually blocking you.

Verification status is marked `[v]` for links this repository checked live, and `[d]` for canonical domains named because they are stable and well known but could not be fetched from the build sandbox. See §5.

---

## 1. The series at a glance

> **Where these live on the site.** All sixty are published at `/blog/<slug>` and
> grouped into four chapters of the Notes library, so they are browsable rather
> than only linkable:
>
> | Strand | Chapter URL | Posts |
> |---|---|---|
> | A — Build an app with AI | `/blog?chapter=build-with-ai` | 16 |
> | B — Design that works | `/blog?chapter=design-that-works` | 14 |
> | C — Teaching and producing content | `/blog?chapter=teaching-that-lands` | 6 |
> | D — Additional topics | `/blog?chapter=shipping-and-money` | 24 |
>
> Strand membership does not follow reading order (A and B alternate between
> 1101 and 1136), so each chapter carries an explicit `orders` list in
> `src/data/note-chapters.ts` rather than a range. `/blog` surfaces the four
> chapters above the search box, and every article names its strand in the
> chapter line under the title.

Thirty-six topics across three strands, plus twenty-four beyond the source documents — sixty in total. All thirty-six are published in `src/data/companion-posts.ts` (orders 1101–1136). The twenty-four additional topics in §4 are published as orders 1137–1160.

### Strand A — Build an app with AI

| # | Topic | Source | Status |
|---|---|---|---|
| A1 | What an app actually is: frontend, backend, database | Doc 1, M1 | **Published 1122** |
| A2 | Learning to build apps with AI | Doc 1, M1 | **Published 1101** |
| A3 | Free tools to build your first app | Doc 1, §3 | **Published 1102** |
| A4 | Building an app on a phone | Doc 1, §12 | **Published 1103** |
| A5 | Prompts that produce working code | Doc 1, M3, §6 | **Published 1104** |
| A6 | Planning an app on one page | Doc 1, M4, §5 | **Published 1108** |
| A7 | What to do when the AI's code stops working | Doc 1, §7 | **Published 1105** |
| A8 | Git and version control without the fear | Doc 1, M7 | **Published 1111** |
| A9 | Backend fundamentals: the part you cannot see | Doc 1, M8 | **Published 1115** |
| A10 | Databases and data modelling for beginners | Doc 1, M9 | **Published 1116** |
| A11 | Accounts, logins and permissions | Doc 1, M10 | **Published 1117** |
| A12 | Connecting the frontend to the backend | Doc 1, M11 | **Published 1112** |
| A13 | Testing what you actually built | Doc 1, M13 | **Published 1118** |
| A14 | Security for apps built by AI | Doc 1, M14 | **Published 1135** |
| A15 | Fourteen things to check before you publish | Doc 1, §9, M15 | **Published 1109** |
| A16 | Advanced workflows and staying current | Doc 1, M16 | **Published 1136** |

### Strand B — Design that works

| # | Topic | Source | Status |
|---|---|---|---|
| B1 | You cannot design for users you have not spoken to | Doc 2, §2–3 | **Published 1110** |
| B2 | Designing a screen people can actually use | Doc 2, Part XII | **Published 1107** |
| B3 | Colour contrast before anyone complains | Doc 2, §13, §20 | **Published 1106** |
| B4 | Layout, spacing and alignment on a grid | Doc 2, §14–15, §18, §23 | **Published 1114** |
| B5 | Typography that people can read | Doc 2, §21 | **Published 1120** |
| B6 | A colour system with meaning, not decoration | Doc 2, §20, §24 | **Published 1133** |
| B7 | Forms that people finish | Doc 2, §28 | **Published 1119** |
| B8 | Empty, loading, error and success states | Doc 2, §32 | **Published 1113** |
| B9 | Touch targets, thumbs and Android conventions | Doc 2, §34 | **Published 1134** |
| B10 | Accessibility as a basic requirement | Doc 2, §36–37 | **Published 1121** |
| B11 | Writing interface words that help | Doc 2, §10 | **Published 1129** |
| B12 | Usability testing with five people | Doc 2, §47 | **Published 1130** |
| B13 | Dark patterns and the ethics of interface | Doc 2, §41 | **Published 1131** |
| B14 | Speed as a design feature | Doc 2, §42 | **Published 1132** |

### Strand C — Teaching and producing content

| # | Topic | Source | Status |
|---|---|---|---|
| C1 | Writing a lesson that actually teaches | Doc 3, §3 | **Published 1123** |
| C2 | The explanation sequence, explained | Doc 3, §3 | **Published 1124** |
| C3 | What learning science says about your notes | Doc 3, §4 | **Published 1125** |
| C4 | The 16-point quality check for any content | Doc 3, §9 | **Published 1126** |
| C5 | The universal prompt for producing knowledge work | Doc 3, §10 | **Published 1127** |
| C6 | Testing your material on a first-time user | Doc 3, §13 | **Published 1128** |

### Strand D — Additional topics not in the source documents

See §4. Twenty-four topics. All are now published as orders 1137–1160.

---

## 2. Resource packs and mastery paths

Each topic below gives: the **goal**, the **free stack**, **what to pay for only when blocked**, and a **three-stage route to professional competence**. The stages are deliberately shaped as *finish something → finish something harder → finish something for someone else*. Competence comes from completed artefacts, not from watched hours.

### A1 — What an app actually is

**Goal:** explain, in your own words, what happens between a tap and a saved record.

**Free and permanent**

- MDN Web Docs — "What is a web server?" and the HTTP overview `[d]` https://developer.mozilla.org
- freeCodeCamp — Responsive Web Design certification, first module `[v]` https://github.com/freeCodeCamp/freeCodeCamp
- Web Development for Beginners, Microsoft — lessons 1–3 on how the web works `[v]` https://github.com/microsoft/Web-Dev-For-Beginners
- System Design Primer — the opening chapters on client–server, latency, caching `[v]` https://github.com/donnemartin/system-design-primer
- Public APIs `[v]` https://github.com/public-apis/public-apis — the fastest way to see a real backend someone else wrote

**Route to pro:** (1) draw the four boxes for three apps you use daily and name what each box stores; (2) explain a school records system on one page without notes; (3) read one real API's documentation and describe its endpoints to someone else.

---

### A2 — Learning to build apps with AI *(published 1101)*

**Goal:** a repeatable method for taking an idea to a working app.

**Free and permanent**

- The Odin Project — full curriculum, no paywall `[v]` https://github.com/TheOdinProject/curriculum
- Free curricula collection `[v]` https://github.com/EbookFoundation/free-programming-books
- App Ideas — graded project briefs `[v]` https://github.com/florinpop17/app-ideas
- Developer Roadmaps `[v]` https://github.com/nilbuild/developer-roadmap
- OSSU — a free computer science degree path `[v]` https://github.com/ossu/computer-science

**Free with limits:** Lovable, Bolt and Replit all give a small daily allowance; enough for one small project each, not for a month of iteration.

**Route to pro:** (1) ship one single-page app; (2) ship one app with a database and logins; (3) rebuild the same app twice with different tools and write down which parts were the tool and which were you.

---

### A3 — Free tools to build your first app *(published 1102)*

**Goal:** pick one tool per category and stop shopping.

**Free and permanent**

- Supabase free tier — Postgres, auth, storage, generous enough for a first product `[v]` https://github.com/supabase/supabase
- Vercel Hobby — hosting for personal projects `[v]` https://github.com/vercel/next.js
- Vercel examples — working reference apps you can clone `[v]` https://github.com/vercel/examples
- GitHub Free — private repositories and Actions minutes `[v]` https://github.com
- Tailwind CSS `[v]` https://github.com/tailwindlabs/tailwindcss
- Figma free tier `[d]` https://www.figma.com

**Free with limits:** Supabase pauses inactive projects; Vercel Hobby is non-commercial; Replit's free tier sleeps.

**Route to pro:** (1) build with one tool only; (2) add a second only when you hit a limit you can name; (3) learn what each free tier actually caps, in writing, before you recommend it to anyone.

---

### A4 — Building an app on a phone *(published 1103)*

**Goal:** a working, published project built with no computer.

**Free and permanent**

- GitHub mobile web + GitHub Codespaces free hours `[d]` https://github.com
- Termux (Android) — a Linux terminal on the phone
- Acode / Spck Editor — free code editors for Android
- MDN Learning Area — examples small enough to read on a phone `[v]` https://github.com/mdn/learning-area

**Route to pro:** (1) publish a page; (2) publish an app with data; (3) keep a phone-only project going for a month and note where the phone genuinely slows you down.

---

### A5 — Prompts that produce working code *(published 1104)*

**Goal:** get a plan and one testable stage, not a 4,000-line dump.

**Free and permanent**

- The Vibe Coding Master Prompt in Doc 1 §6 — free, and the best starting template in the sources
- The CEA Universal Knowledge Production Prompt in Doc 3 §10 — the same structure applied to writing
- Prompt engineering guidance in each tool's own documentation — always more accurate than third-party prompt lists
- 33 JavaScript Concepts `[v]` https://github.com/leonardomso/33-js-concepts — so you can read what comes back

**Route to pro:** (1) write a prompt with a definition of done; (2) reject three outputs that fail it; (3) keep a file of prompts that worked, with the reason they worked.

---

### A6 — Planning an app on one page *(published 1108)*

**Goal:** a scope you can defend when someone adds a feature mid-build.

**Free and permanent**

- App Ideas — examples of tightly scoped briefs `[v]` https://github.com/florinpop17/app-ideas
- System Design Primer — how to talk about components before building them `[v]` https://github.com/donnemartin/system-design-primer
- Project Guidelines `[v]` https://github.com/elsewhencode/project-guidelines
- Any free note app; the tool does not matter, one page does.

**Route to pro:** (1) plan and build one small app; (2) plan a second and correctly predict which requirement you got wrong; (3) write a one-page spec another person can build from without asking you questions.

---

### A7 — When the AI's code stops working *(published 1105)*

**Goal:** diagnose instead of rebuilding.

**Free and permanent**

- Browser developer tools — Network and Console tabs, the two that answer most questions `[d]` https://developer.mozilla.org
- Git Flight Rules — recovering from version-control mistakes `[v]` https://github.com/k88hudson/git-flight-rules
- Playwright — free browser automation for reproducing a bug `[v]` https://github.com/microsoft/playwright
- JavaScript Testing Best Practices `[v]` https://github.com/goldbergyoni/javascript-testing-best-practices

**Route to pro:** (1) fix five bugs without a rebuild; (2) reproduce a bug in an automated test before fixing it; (3) keep a bug log with cause and fix, and read it when you meet the same shape again.

---

### A8 — Git and version control without the fear

**Goal:** save a working version in under ten seconds, and recover a broken one.

**Free and permanent**

- GitHub Git Guides — short, practical `[v]` https://github.com/git-guides
- Git Flight Rules `[v]` https://github.com/k88hudson/git-flight-rules
- First Contributions — practise a pull request on a real repository `[v]` https://github.com/firstcontributions/first-contributions
- Pro Git (free book, on the Git website) `[d]` https://git-scm.com/book
- Learn Git Branching — interactive branching in the browser `[d]` https://learngitbranching.js.org

**Route to pro:** (1) commit and push daily for two weeks; (2) recover a deleted branch deliberately; (3) contribute one small change to someone else's repository.

---

### A9 — Backend fundamentals

**Goal:** know which work belongs on the server, and why.

**Free and permanent**

- Node.js Best Practices `[v]` https://github.com/goldbergyoni/nodebestpractices
- Supabase documentation and local development `[v]` https://github.com/supabase/supabase
- Full Stack Open — free, university-grade, covers the server side properly `[d]` https://fullstackopen.com
- MDN HTTP reference `[d]` https://developer.mozilla.org

**Route to pro:** (1) write one endpoint that reads and one that writes; (2) add validation and an error response; (3) explain where each of your permission checks runs and why it cannot run anywhere else.

---

### A10 — Databases and data modelling

**Goal:** model the things and their relationships before writing a query.

**Free and permanent**

- Supabase free Postgres `[v]` https://github.com/supabase/supabase
- System Design Primer — storage and data-model sections `[v]` https://github.com/donnemartin/system-design-primer
- SQLBolt — free interactive SQL `[d]` https://sqlbolt.com
- PostgreSQL official documentation `[d]` https://www.postgresql.org/docs/
- A spreadsheet — the honest first database for most small projects

**Route to pro:** (1) model three related tables and query them with a join; (2) add a constraint that makes bad data impossible; (3) migrate a live dataset without losing a row.

---

### A11 — Accounts, logins and permissions

**Goal:** users see their data and nobody else's.

**Free and permanent**

- Supabase Auth — free tier, including row-level security `[v]` https://github.com/supabase/supabase
- OWASP Cheat Sheet Series — password storage, session management `[v]` https://github.com/OWASP/CheatSheetSeries
- WebAuthn guidance for passkeys `[d]` https://developer.mozilla.org

**Route to pro:** (1) add sign-up and sign-in; (2) create two accounts and prove one cannot read the other; (3) write down every place a permission is checked and confirm each one runs server-side.

---

### A12 — Connecting the frontend to the backend

**Goal:** a form whose data survives a refresh and a different device.

**Free and permanent**

- supabase-js client and documentation `[v]` https://github.com/supabase/supabase-js
- Fetch API guide on MDN `[d]` https://developer.mozilla.org
- Public APIs — practise against a real one `[v]` https://github.com/public-apis/public-apis
- Next.js documentation `[v]` https://github.com/vercel/next.js

**Route to pro:** (1) connect one form to one table; (2) handle failure and duplicate submission; (3) build the same feature twice, once optimistically and once with a loading state, and decide which suits the task.

---

### A13 — Testing what you actually built

**Goal:** know a change did not break the last feature.

**Free and permanent**

- Vitest `[v]` https://github.com/vitest-dev/vitest
- Playwright — end-to-end, free and open source `[v]` https://github.com/microsoft/playwright
- JavaScript Testing Best Practices `[v]` https://github.com/goldbergyoni/javascript-testing-best-practices
- The CEA assessment ladder in Doc 3 §8 — recall, understanding, application, analysis, evaluation, creation

**Route to pro:** (1) test one function and one flow; (2) write the test before the fix for three real bugs; (3) run your suite on every push and treat red as "not finished".

---

### A14 — Security for apps built by AI

**Goal:** recognise the failures a demo-optimised tool will happily ship.

**Free and permanent**

- OWASP Cheat Sheet Series `[v]` https://github.com/OWASP/CheatSheetSeries
- OWASP Top 10 `[d]` https://owasp.org/www-project-top-ten/
- axe-core — accessibility and markup problems `[v]` https://github.com/dequelabs/axe-core
- npm audit and GitHub Dependabot — free on public repos
- Front-End Checklist — includes the exposure checks `[v]` https://github.com/thedaviddias/Front-End-Checklist

**Route to pro:** (1) audit your own app against the ten most common failures; (2) deliberately try to read another user's data and write up what happened; (3) get one person to attack your app and fix what they find.

**Note:** for anything handling money, health data or identity, a passing test suite is not a security review. Say so plainly in the published article.

---

### A15 — Fourteen things to check before you publish *(published 1109)*

**Goal:** ship without a preventable embarrassment.

**Free and permanent**

- Front-End Checklist `[v]` https://github.com/thedaviddias/Front-End-Checklist
- Front-End Performance Checklist `[v]` https://github.com/thedaviddias/Front-End-Performance-Checklist
- web-vitals `[v]` https://github.com/GoogleChrome/web-vitals
- PageSpeed Insights and Lighthouse — free, built into Chrome `[d]` https://pagespeed.web.dev
- GitHub Actions free minutes for CI

**Route to pro:** (1) run the full list on your own launch; (2) run it on someone else's and write the report; (3) automate the checks that can be automated and keep the human ones human.

---

### A16 — Advanced workflows and staying current

**Goal:** keep learning without chasing every new tool.

**Free and permanent**

- Roadmaps — one map, revisited quarterly `[v]` https://github.com/nilbuild/developer-roadmap
- Release notes for the three tools you actually use — the only news that matters
- Awesome lists `[v]` https://github.com/sindresorhus/awesome
- System Design Primer `[v]` https://github.com/donnemartin/system-design-primer
- free-programming-books `[v]` https://github.com/EbookFoundation/free-programming-books

**Route to pro:** (1) keep a learning log for a quarter; (2) rebuild one old project with what you now know; (3) teach one thing you learned to one person, in writing.

---

### B1 — You cannot design for users you have not spoken to *(published 1110)*

**Goal:** decisions backed by evidence rather than taste.

**Free and permanent**

- NN/g articles on user interviews and usability testing `[d]` https://www.nngroup.com/articles/
- Laws of UX — the psychological principles, free and illustrated `[d]` https://lawsofux.com
- "Rocket Surgery Made Easy" — the five-user testing method, in most libraries
- A notebook and five people who do the task

**Route to pro:** (1) interview five people and write it up; (2) design from those notes and check the design against them; (3) run a usability test where you say nothing and take notes.

---

### B2 — Designing a screen people can actually use *(published 1107)*

**Goal:** a ten-minute review that catches most failures.

**Free and permanent**

- Doc 2 Part XII — the 48-item screen audit, free in the source
- Material Design 3 guidance `[d]` https://m3.material.io
- Android design and quality guidance `[d]` https://developer.android.com/design
- NN/g heuristic evaluation articles `[d]` https://www.nngroup.com/articles/
- The A11y Project checklists `[v]` https://github.com/a11yproject/a11yproject.com

**Route to pro:** (1) audit your own screen; (2) audit three screens of apps you admire and find their faults; (3) have someone audit yours and act on every finding.

---

### B3 — Colour contrast before anyone complains *(published 1106)*

**Goal:** every text pair measured, not eyeballed.

**Free and permanent**

- WebAIM Contrast Checker `[d]` https://webaim.org/resources/contrastchecker/
- WCAG 2.2 understanding documents, W3C WAI `[d]` https://www.w3.org/WAI/
- axe-core, free automated checking `[v]` https://github.com/dequelabs/axe-core
- Chrome DevTools colour picker — shows the ratio inline
- Coolors contrast checker `[d]` https://coolors.co/contrast-checker

**Route to pro:** (1) measure your palette and record the numbers; (2) fix failures by darkening text, not by repainting the brand; (3) build the check into CI so a failing pair cannot ship.

---

### B4 — Layout, spacing and alignment on a grid

**Goal:** a layout that holds together at every width.

**Free and permanent**

- Every Layout — free online book on intrinsic layout `[d]` https://every-layout.dev
- CSS Tricks "A Complete Guide to Grid" and "Flexbox" `[d]` https://css-tricks.com
- MDN CSS layout guides `[d]` https://developer.mozilla.org
- Material Design layout guidance `[d]` https://m3.material.io
- Refactoring UI's free articles and videos `[d]` https://www.refactoringui.com

**Route to pro:** (1) rebuild one page on a 4/8 spacing scale; (2) rebuild it again with intrinsic layout and no breakpoints; (3) explain why a spacing value is 24 and not 23, on any screen.

---

### B5 — Typography that people can read

**Goal:** legible text at every size, and a hierarchy you can name.

**Free and permanent**

- Google Fonts — free, open-licensed `[d]` https://fonts.google.com
- Practical Typography by Matthew Butterick — free to read online `[d]` https://practicaltypography.com
- Material Design type scale `[d]` https://m3.material.io
- WebAIM articles on text size and readability `[d]` https://webaim.org/articles/
- Fontpair and Typescale — free pairing and scale tools `[d]` https://typescale.com

**Route to pro:** (1) set one page with a six-step scale; (2) test it at 200% zoom and on a phone in daylight; (3) design a second page in a different typeface and explain every choice.

---

### B6 — A colour system with meaning, not decoration

**Goal:** semantic tokens, not a palette of pretty hexes.

**Free and permanent**

- Material 3 colour roles — a complete, free semantic system `[d]` https://m3.material.io
- Coolors — free palette generation `[d]` https://coolors.co
- Adobe Color — free, including accessibility checks `[d]` https://color.adobe.com
- Tailwind's default palette — a well-tested open scale `[v]` https://github.com/tailwindlabs/tailwindcss
- Radix Colors — accessible scales with dark-mode pairs `[d]` https://www.radix-ui.com/colors

**Route to pro:** (1) name your tokens by role, not hue; (2) ship light and dark from the same tokens; (3) audit the result for contrast and colour-only meaning.

---

### B7 — Forms that people finish

**Goal:** fewer abandoned forms, fewer wrong submissions.

**Free and permanent**

- Gov.uk Design System — the best free form guidance written anywhere `[d]` https://design-system.service.gov.uk
- Material Design text field guidance `[d]` https://m3.material.io
- W3C WAI forms tutorial `[d]` https://www.w3.org/WAI/tutorials/forms/
- NN/g form articles `[d]` https://www.nngroup.com/articles/
- WebAIM accessible forms `[d]` https://webaim.org/techniques/forms/

**Route to pro:** (1) rebuild one form with labels, input types and inline errors; (2) test it with a keyboard and a screen reader; (3) watch five people complete it and count the places they hesitate.

---

### B8 — Empty, loading, error and success states

**Goal:** no screen that looks broken when it is merely empty.

**Free and permanent**

- Doc 2 §32 — the state checklist
- Material Design progress and empty-state patterns `[d]` https://m3.material.io
- NN/g articles on skeleton screens and progress indicators `[d]` https://www.nngroup.com/articles/
- Your own app, with the network turned off

**Route to pro:** (1) design all five states for one screen; (2) do it for every data-driven screen in a project; (3) throttle the network to slow 3G and fix what looks wrong.

---

### B9 — Touch targets, thumbs and Android conventions

**Goal:** one-handed use that does not require aiming.

**Free and permanent**

- Material 3 accessibility and touch-target guidance `[d]` https://m3.material.io
- Android accessibility guidance, including 48dp targets `[d]` https://developer.android.com/guide/topics/ui/accessibility
- TalkBack testing instructions `[d]` https://developer.android.com/guide/topics/ui/accessibility/testing
- Apple Human Interface Guidelines — useful even for Android work `[d]` https://developer.apple.com/design/human-interface-guidelines/

**Route to pro:** (1) measure every target on one screen; (2) use your own app one-handed while walking; (3) test with TalkBack enabled and fix the reading order.

---

### B10 — Accessibility as a basic requirement

**Goal:** usable with a keyboard, a screen reader and a small screen.

**Free and permanent**

- W3C WAI tutorials and WCAG quick reference `[d]` https://www.w3.org/WAI/
- The A11y Project `[v]` https://github.com/a11yproject/a11yproject.com
- axe-core and axe DevTools extension `[v]` https://github.com/dequelabs/axe-core
- WebAIM resources `[d]` https://webaim.org
- NVDA screen reader, free on Windows `[d]` https://www.nvaccess.org

**Route to pro:** (1) pass automated checks; (2) complete your main task with a keyboard only; (3) complete it with a screen reader, and fix everything that made you slow.

---

### B11 — Writing interface words that help

**Goal:** labels and errors that say what will happen.

**Free and permanent**

- Gov.uk content design guidance — free, and unusually good `[d]` https://www.gov.uk/guidance/content-design
- Mailchimp content style guide — free and widely imitated `[d]` https://styleguide.mailchimp.com
- Microsoft Writing Style Guide — free, comprehensive `[d]` https://learn.microsoft.com/style-guide/
- NN/g microcopy articles `[d]` https://www.nngroup.com/articles/

**Route to pro:** (1) rewrite every button label in one project; (2) rewrite every error message; (3) run a comprehension test where you ask five people what a screen will do.

---

### B12 — Usability testing with five people

**Goal:** watch, do not lead; write down what actually happened.

**Free and permanent**

- NN/g usability testing articles `[d]` https://www.nngroup.com/articles/
- Maze free tier — unmoderated tests with a small sample
- Loom free tier — record sessions and narrate findings
- A notebook; the method matters more than the tool

**Route to pro:** (1) run one test with three people and fix the top issue; (2) run a second round with different people and check the fix worked; (3) build a habit of testing every significant change before release.

---

### B13 — Dark patterns and the ethics of interface

**Goal:** recognise manipulation, including your own.

**Free and permanent**

- Deceptive Design pattern library `[d]` https://www.deceptive.design
- NN/g articles on deceptive patterns `[d]` https://www.nngroup.com/articles/
- The ethics section of Doc 2 §41
- Consumer protection guidance from your local regulator — free and authoritative for your jurisdiction

**Route to pro:** (1) audit your own flows for the ten common patterns; (2) audit a subscription service you use and document what it does; (3) write your own short policy for what you will not build.

---

### B14 — Speed as a design feature

**Goal:** measure, then fix, in that order.

**Free and permanent**

- PageSpeed Insights `[d]` https://pagespeed.web.dev
- web-vitals library `[v]` https://github.com/GoogleChrome/web-vitals
- web.dev performance guides `[d]` https://web.dev
- Lighthouse, built into Chrome DevTools
- Front-End Performance Checklist `[v]` https://github.com/thedaviddias/Front-End-Performance-Checklist

**Route to pro:** (1) record your LCP, INP and CLS on a real phone; (2) fix images and fonts first, since those usually win; (3) set a budget and fail the build when it is exceeded.

---

### C1 — Writing a lesson that actually teaches

**Goal:** the learner can do something afterwards that they could not before.

**Free and permanent**

- Doc 3 §3 and §4 — the explanation sequence and the learning-science table
- *Teaching the Science of Learning* (Weinstein, Madan & Sumeracki) — free on PubMed Central
- The Learning Scientists — free posters, podcasts and summaries `[d]` https://www.learningscientists.org
- *Understanding by Design* framework summaries — widely available free
- Cognitive Load Theory primers — free articles on retrieval and worked examples

**Route to pro:** (1) teach one 20-minute lesson and test recall at the end; (2) rebuild it around retrieval and worked examples; (3) have a beginner follow the lesson without your help and fix where they stop.

---

### C2 — The explanation sequence, explained

**Goal:** never introduce a concept without connecting it to something known.

**Free and permanent**

- Doc 3 §3 — connect, introduce, explain, illustrate, demonstrate, practise, check, transfer
- Feynman technique explanations — free, widely documented
- The Learning Scientists' six strategies `[d]` https://www.learningscientists.org
- Worked-example research summaries — free

**Route to pro:** (1) rewrite one explanation using all eight steps; (2) record yourself teaching it and watch where you skipped a step; (3) apply it to a genuinely difficult concept and check the result with a beginner.

---

### C3 — What learning science says about your notes

**Goal:** design study material that survives forgetting.

**Free and permanent**

- Retrieval practice, spacing, interleaving — free summaries from The Learning Scientists `[d]` https://www.learningscientists.org
- Anki — free spaced-repetition software `[d]` https://apps.ankiweb.net
- Dunlosky et al., "Improving Students' Learning With Effective Learning Techniques" — free preprint
- *Make It Stick* — in most libraries

**Route to pro:** (1) convert one set of notes into retrieval questions; (2) space the reviews over three weeks and log results; (3) redesign a whole module around spacing and interleaving.

---

### C4 — The 16-point quality check for any content

**Goal:** a score, not an impression.

**Free and permanent**

- Doc 3 §9 — the scorecard itself
- Plain-language guides from your national literacy body; free and localised
- Hemingway Editor — free, flags long sentences `[d]` https://hemingwayapp.com
- W3C WAI accessibility guidance `[d]` https://www.w3.org/WAI/

**Route to pro:** (1) score your own draft; (2) score published work you admire; (3) have someone else score yours and reconcile the differences.

---

### C5 — The universal prompt for producing knowledge work

**Goal:** a standing instruction set that produces consistent quality.

**Free and permanent**

- Doc 3 §10 — the full prompt, free
- Doc 3 §11 — the quality modules, so one prompt does not produce one style
- Your own saved prompt library, versioned in Git `[v]` https://github.com/git-guides

**Route to pro:** (1) run the prompt on three different formats; (2) note where the output still needed a specialist module; (3) maintain a versioned prompt library with the reason each change was made.

---

### C6 — Testing your material on a first-time user

**Goal:** evidence that the material works, not an assurance that it reads well.

**Free and permanent**

- Doc 3 §13 — the First-Time User Test procedure
- NN/g usability testing method `[d]` https://www.nngroup.com/articles/
- A notebook, a timer, and one person from the intended audience

**Route to pro:** (1) test one lesson on one person; (2) test a manual by asking someone to follow it exactly; (3) build testing into every release rather than a one-off review.

---

## 3. Cross-cutting free stacks

Before choosing anything, these are the permanent free options that cover most of the series.

| Need | Free option | Notes |
|---|---|---|
| Learn to code | freeCodeCamp, The Odin Project, MDN, Full Stack Open | All free, all complete, no card |
| Reference | MDN `[d]` | The authority for the web platform |
| Practise | Exercism, App Ideas | Free, mentored or self-directed |
| Code host | GitHub Free | Private repos, Actions minutes |
| Database and auth | Supabase free tier `[v]` | Postgres, row-level security |
| Hosting | Vercel Hobby, Netlify, Cloudflare Pages | Non-commercial on free tiers |
| Design tool | Figma free, Penpot (open source) | Penpot is genuinely free, no tier |
| Icons | Lucide `[v]`, Heroicons `[v]` | Open licence |
| Fonts | Google Fonts `[d]` | Open licence |
| Colour | Coolors, Radix Colors, Material 3 roles | Free |
| Accessibility testing | axe-core `[v]`, Lighthouse, NVDA | Free |
| Performance | PageSpeed Insights, web-vitals `[v]` | Free |
| Screen recording | OBS Studio, Loom free tier | Free |
| Notes and planning | Any plain-text editor, versioned in Git | Free |

---

## 4. Additional topics not in the source documents

These are gaps in the three documents that the same readers will hit. Each is a publishable article in its own right, with the angle that makes it worth writing.

**Money and access**

1. **What "free" actually costs.** Every free tier's real ceiling — Supabase pausing projects, Vercel's non-commercial clause, AI builders' daily message limits. Readers plan around limits they can name.
2. **Pricing your first piece of work.** How to quote for a small site or app without underselling, including what to charge for changes.
3. **Invoicing and getting paid as a beginner.** Simple, local, and dull — and the single most common place new freelancers lose money.

**Infrastructure nobody explains**

4. **Domain names, DNS and HTTPS in plain language.** What actually happens when someone types your address, and why the padlock matters.
5. **What an API is, and how to use one without writing code.** The concept that unlocks the most capability per hour of learning.
6. **Backups for people who do not do backups.** The three-step rule, tested once, on a copy.
7. **Reading documentation without fear.** How to find the one paragraph you need in a page of reference material.

**Judgement**

8. **When the AI is confidently wrong.** How a plausible explanation can be entirely false, and the three checks that catch it.
9. **No-code, AI builder or real code: choosing honestly.** A decision table based on what you need to change later, not on what is fashionable.
10. **How to evaluate an AI tool before paying for it.** A one-hour test that reveals whether a tool suits your actual project.
11. **Reviewing AI output like a reviewer, not a reader.** What to check first, and why the code looking tidy means nothing.
12. **When to stop building and start charging.** The most common way a good project dies.

**Working with people**

13. **Writing a spec a developer can build from.** The document that prevents the expensive misunderstanding.
14. **Working with a designer when you are not one.** What to ask for, what to expect, what to pay for.
15. **Getting your first ten users.** Specific, unglamorous, and nothing to do with launch day.
16. **Maintaining an app after launch.** The work that begins when the project stops being interesting.
17. **Explaining technical work to a non-technical client.** Without condescension and without jargon.

**Local reality — the Nigerian context the sources assume but never address**

18. **Designing for expensive data and old phones.** Image budgets, offline states, and what "works on a cheap Android" actually requires.
19. **Building when the connection drops.** Offline-first habits, resumable forms, and honest error states.
20. **Data protection basics for small apps.** What the Nigeria Data Protection Act asks of a small app handling names, phone numbers and payments, in plain language.
21. **Taking payments in Nigeria.** The options available to a small builder, and the trade-offs between them.

**Learning itself**

22. **A twelve-week study plan built from this series.** Week by week, with what to finish each week and what to skip.
23. **How to keep a project log that is actually useful.** Decisions, working features, known issues, next task — four headings.
24. **Learning in public without performing.** Documenting work honestly, for your own benefit first.

---

## 5. Verification status and editorial rules

**What was checked.** Links marked `[v]` were fetched live from this repository's build environment and returned HTTP 200. There are 58 such entries, now in `src/data/external-links.ts` under three new folders:

- `External Resources / Vibe Coding & App Building` (20)
- `External Resources / Learn to Code — Free Curricula` (22)
- `External Resources / UI/UX Design & Accessibility` (16)

Links marked `[d]` are canonical domains named from established knowledge. They could not be fetched here because the sandbox permits outbound traffic only to a small allow-list. **They must be clicked once before any article that cites them is published.** Where a GitHub mirror exists, prefer it, because those are the ones that were verified.

**Editorial rules that apply to every article in this series.**

1. Blog bodies render as plain text. A URL pasted into prose is dead text. Resources belong in `external-links.ts`, and articles describe them by name.
2. Do not invent testimonials, graduate outcomes or proof. `graduateOutcomes` stays empty until real consented data exists.
3. Do not reproduce the source documents' image links. They are redirect URLs, not citable resources.
4. Every article needs a recovery paragraph ("if this went wrong") and at least one figure. `npm run validate:lessons -- --strict` enforces this.
5. Run `npm run generate:editorial` after adding or deleting a post, or validation fails with a missing editorial record.

**The quality bar.** Doc 3's standard applies to this series as much as to anything else: accuracy before fluency, a defined outcome per article, and a first-time-user test before publication. An article that reads well and leaves the reader unable to act has failed the standard.
