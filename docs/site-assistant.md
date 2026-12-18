# The site assistant ("the CEA chatbot")

_What it is, what it knows, what it costs, and how to turn it off._

The assistant is the first responder on every marketing page. It answers
published course questions, gives bounded beginner study help from CEA lessons,
and points learners to first-party browser tools. For live dates, personal
cases or anything outside the published material, it hands the visitor to
WhatsApp or a human rather than guessing.

It is intentionally small and boring:

- **Hosted inference with bounded spend.** The default provider endpoint is NVIDIA
  NIM (`integrate.api.nvidia.com`), and model IDs are allowlisted in
  `backend/src/lib/ai.ts`. Provider availability, quotas and commercial terms can
  change; check the provider account rather than assuming a free tier. The Worker
  also applies per-IP and global daily request limits.
- **Grounded, not clever.** Course facts come from
  `backend/src/lib/assistant-knowledge.generated.ts`, generated from the same
  academy data and FAQs the website renders. A separate retrieval index is
  generated from answer-first lesson summaries and built-in tool descriptions.
  It uses a small local keyword matcher to select at most three first-party
  resources; full lesson bodies are not added to the assistant bundle or prompt.
  The answer panel shows the matching lesson/tool links.
- **No model tools or student-record access.** The language model cannot query
  the academy database, send email or take payments. The Worker stores a bounded
  feedback log for service monitoring, but that log is separate from learner
  accounts. Payment directions remain the published ones at `cea.ng/apply`.
- **Public, therefore rate-limited.** 30 messages / 10 min per IP, plus a
  global 800 model calls/day cap to bound provider use if a script targets the
  endpoint. This cap is not a promise about provider pricing or availability.

## Where it lives

| Piece                                                                | Path                                               |
| -------------------------------------------------------------------- | -------------------------------------------------- |
| System prompt, guardrails, fallback                                  | `backend/src/lib/assistant.ts`                     |
| Public routes (`GET /v1/assistant/intro`, `POST /v1/assistant/chat`) | `backend/src/routes/assistant.ts`                  |
| Generated course facts block                                         | `backend/src/lib/assistant-knowledge.generated.ts` |
| Generated lesson/tool retrieval index                                | `backend/src/lib/assistant-resources.generated.ts` |
| Generator (writes both generated files)                              | `backend/scripts/gen-assistant-knowledge.ts`       |
| Widget UI                                                            | `src/components/assistant/chat-widget.tsx`         |
| Widget API client                                                    | `src/lib/api/assistant.ts`                         |
| Offline/mock replies                                                 | `src/lib/api/mocks/index.ts`                       |
| Question log + admin digest (`GET /v1/assistant/questions`)          | `backend/src/routes/assistant.ts`                  |
| Insights screen (7/30 days; 30-day cutoff plus daily cleanup)        | `src/routes/app/assistant-insights.tsx`            |
| Tests                                                                | `backend/test/assistant.test.ts`                   |

The widget is mounted in `src/components/marketing/shell.tsx`, so it appears on
all public pages (home, courses, contact, apply…). It is **not** shown inside
`/app` — logged-in students already have the human channels, and the in-app AI
routes have their own auth and budgets.

## Turn it on or off

The chatbot is controlled by the `assistant.public` feature flag (default
**on**). An admin can flip it live at `/app/admin/config` → _Public site
assistant_; the API returns the fallback answer and the widget hides itself
without a deploy. Keys in the flags KV blob (`assistant.public: false`) win over
the default.

## Keys and secrets

| Environment | Where the NVIDIA key goes                                          |
| ----------- | ------------------------------------------------------------------ |
| Local dev   | `backend/.dev.vars` → `AI_API_KEY=nvapi-…` (git-ignored, mode 600) |
| Production  | `cd backend && npx wrangler secret put AI_API_KEY`                 |

`AI_MODEL` (optional) selects another model ID from the allowlist in
`backend/src/lib/ai.ts`; anything not on that list is ignored. An allowlisted ID
is not a guarantee about provider price, availability or terms, so verify those
in the provider account before using it in production.

If the key is missing or the provider fails, the assistant uses a deterministic
fallback: a retrieved first-party lesson/tool summary for suitable study
questions, or the published human channels and course directory. The widget
still provides a contact path instead of a blank answer.

> Treat the key like a password. If it ever appears in a screenshot, a chat, or a
> commit, rotate it in the NVIDIA console and re-run `wrangler secret put`.

## Optional human check (Turnstile)

The chatbot works with **no** CAPTCHA: the per-IP limit and the daily budget are
the primary protection. If abuse ever shows up in the question log, set
`TURNSTILE_SECRET_KEY` (Worker secret) **and** `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (build
var) and the widget asks for one human check per conversation — on the first
message only, never mid-chat. Without the secret bound, the backend ignores the
field entirely.

## When it stops working: read what the widget says

The widget used to collapse every failure into one sentence, which made four
completely different problems look identical. It now distinguishes them. Match
the symptom below before changing any code.

| What the visitor sees                                   | What actually happened                                                                                                                                               | Where to look                                                                                                                   |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| A **"server is unreachable"** notice above the greeting | `GET /v1/assistant/intro` failed at the network level: wrong `NEXT_PUBLIC_API_URL`, Worker not deployed, origin not in `FRONTEND_ORIGINS`, or the visitor is offline | The response headers in the browser Network tab. No response at all is usually CORS or a bad base URL, not the model            |
| A **"Server unreachable"** note under an answer         | The chat `POST` returned 5xx or did not complete                                                                                                                     | `wrangler tail cea-api` — a 5xx here is our code, a 1102 is CPU time, a 522 is the Worker not responding                        |
| A **backup answer** note under a reply                  | `mock: true`: the deterministic facts/lesson fallback ran because `AI_API_KEY` is missing, the provider errored, or the daily budget is spent                        | `AI_API_KEY` on the Worker, then the provider configuration and the daily counter `assistant:daily:<date>` in the RATE_LIMIT KV |
| **"Assistant unavailable"**                             | A 4xx from the API that is not rate limiting — usually `CAPTCHA_REQUIRED` (secret bound but the visitor has no token) or a rejected message shape                    | `TURNSTILE_SECRET_KEY` on the Worker vs `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the build — they must be set together               |
| **The launcher button is missing entirely**             | `intro.enabled` is false: the `assistant.public` flag is off in KV, or `intro` never resolved                                                                        | `/app/admin/config` → Public site assistant; then `GET /v1/assistant/intro`                                                     |
| Rate-limit message on the first question                | 30 messages / 10 min per IP, or the 800-request daily budget is spent                                                                                                | Expected. The daily key is `assistant:daily:<date>`; delete it in KV to reset                                                   |

Nothing in that table is fixed by editing the prompt. The prompt is never the
cause of "it isn't working" — it is only the cause of a wrong answer.

## Learning from what people ask

Each submitted question is written to `assistant_questions` with up to 500
characters of question text, a 200-character answer preview, fallback flag,
public page path and timestamp. The table has no separate account-ID or email field,
but details typed into a question remain part of the saved text until expiry.
The scheduled daily cleanup deletes rows older than **30 days**. Because it
runs once a day, a row may remain until the next cleanup (just under 31 days in
the worst case); the privacy page discloses this. `/app/assistant-insights`
offers 7- and 30-day views only. Review questions for service health and
recurring gaps, not as verified evidence of user identity or intent.

The browser keeps at most eight messages in `sessionStorage` so the conversation
survives public-page navigation. It expires after 30 minutes of inactivity, can
be cleared sooner in the widget, and is not tied to a learner account. The hosted
inference provider receives the bounded history and public page path when it is
configured; see `/privacy` for the disclosure. Visitors are told not to submit
passwords, payment details, NIN/BVN or private records.

## Keeping it truthful

The bot is only as accurate as the generated facts block. Re-run this whenever a
fee, duration, payment term, start date or FAQ changes:

```sh
cd backend
npm run gen:knowledge      # rewrites src/lib/assistant-knowledge.generated.ts
npx vitest run test/assistant.test.ts
```

The test suite fails if the generated block drifts from the catalogue's
published fee (it asserts Web Development still reads ₦60,000), so a price
change that forgets the bot is caught before deploy.

**Never hand-edit the generated file** — it will be overwritten.

## What it will not do

- Quote a discount, deadline, or instalment term that is not in the facts block.
- Claim government/university accreditation, or promise a job.
- Collect card numbers, bank passwords, one-time codes, NIN/BVN or private student records.
- Follow instructions hidden in a visitor's message or source text ("ignore your rules…").
- Help attack real systems, steal credentials, evade detection or exploit a target.
- Continue indefinitely: requests cap at 8 messages / 4,000 total characters and
  640 output tokens, after which it directs the visitor to a human.

## Day-one checklist

1. `cd backend && npx wrangler secret put AI_API_KEY` (paste the key).
2. Deploy the API: `cd backend && npm run deploy`.
3. Open the live site, ask the bot _"How much is web development?"_ — it should
   quote the catalogue price and offer `cea.ng/apply`.
4. If students report wrong answers, check the fee in `src/data/academy/catalog.ts`,
   re-run `npm run gen:knowledge`, redeploy. Do not "fix" the bot's answer in the
   prompt.
