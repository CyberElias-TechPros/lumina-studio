# First cohort: release evidence and remaining gates

**Decision (2026-12-14): keep the paid intake closed.** The existing local backend checks passed. They do not prove deployment readiness or that the academy has approved a deliverable offer.

## Repeat the local gate

After `npm ci --prefix backend`, run `npm run test:first-cohort` and `npm --prefix backend run typecheck`. The test command uses isolated Worker test fixtures. It does not require live provider keys, bill a customer, or launch an intake.

| Gate | Evidence |
| --- | --- |
| Application, offer, capacity, payment, and learner access | 48 enrollment tests passed locally, including seat contention and reconciliation. |
| Payment safety | 2 production-payment-safety tests passed locally. Simulated production configuration is not a production deployment. |
| Assignment handoff | 10 assignment handoff tests passed locally, including rollback on persistence failure. |
| Backend types | Passed locally. |
| Local browser | All 7 tuition cases and 3 private-cache cases passed across two runs. |
| Hosted staging and real delivery | Not verified. |

## Required before taking payment

1. **Academy owner:** approve one course, instructor, dates, actual capacity, equipment, price, and refund terms. Keep other offerings interest-only when delivery is unconfirmed.
2. **Platform owner:** identify isolated staging, verify quotas and overage behavior for the required providers, rehearse a backup restore, and review the migration and frontend/Worker release order. Keep no-charge fallbacks explicit; never simulate success for payment or enrollment.
3. **QA and academy owner:** execute the [protected tuition staging drill](CEA_PROTECTED_TUITION_RUNBOOK.md#staging-drill) on desktop and phone. Capture test-mode receipts, mailbox delivery, learner access, submission and feedback, and demonstrate safe recovery from a failed or duplicate action. Do not record keys or learner data in the evidence log.
4. **Release owner:** separately confirm the [go-live gates](go-live-checklist.md) and approve production rollout. Only open the cohort after the real offer and its delivery are approved.

No deployment, live payment, or production data change was performed for this record.

## Follow-up: browser and broader checks (2026-12-14)

- Playwright reported **3 private-cache checks passed**. All seven tuition cases stopped before the browser could exercise the UI: Chromium exited with code 127 because the sandbox lacks NSS/NSPR shared libraries (`libnss3.so`, `libnssutil3.so`, `libnspr4.so`). This is an environment block, not a tuition assertion failure. Rerun with a supported Chromium installation before accepting desktop or phone-width UI evidence.
- The broader backend run did not return a final summary during this verification. Its partial output flagged the application idempotency case in `architecture-hardening.test.ts`; rerun it separately and inspect the failure before attributing it to code or test runtime contention.
- Frontend `tsc --noEmit` did not finish within the command limit; no pass recorded. Hosted staging and owner approval remain outstanding. Keep the paid intake closed.

## Follow-up: local verification complete

- **Backend:** the standard `npm --prefix backend test` command passed **1,048 tests across 94 files**. This command excludes the separate `test/ai.test.ts` suite. The architecture-hardening suite, including duplicate-application protection, also passed in isolation. No product fix was needed to clear that earlier result.
- **Frontend:** `tsc --noEmit` passed with generated routes present.
- **Local browser:** with Chromium's NSS/NSPR dependencies available, all four desktop/mobile-width intake cases and all three private-cache checks passed. The local dev server stopped during the first run; after restarting it without concurrent backend workers, the remaining three cases passed (policy and private headers, owner worklist, and general payment guidance). This is mock-backed browser evidence, not hosted provider or physical-device evidence.
- **Decision unchanged:** hosted staging, verified restore and provider delivery, current quotas, and an owner-approved offer remain outstanding. No paid intake was opened.
