---
name: free-tier-architecture
description: Plan or review Lumina Studio changes that affect hosting, vendor quotas, deployment capacity, or operating costs. Use before adding a hosted integration or increasing production resource use.
---

# Free-tier architecture

Treat zero new spend as a release constraint, not a promise about lifetime costs. Never enable billing, automatic overages, or a paid fallback without explicit approval.

1. **Locate the workload.** Public marketing and lesson content should stay static or cacheable where practical. CEA-OS uses the existing Worker API and D1; inspect the relevant application and deployment configuration before recommending another service. Keep the existing mock mode for demos and synthetic tests. A working mock preview is not production verification.
2. **Verify the limits.** For each affected service, record plan, verification date, source, billing behavior at exhaustion, limit unit and window, current usage if known, owner, and exit path. Include build minutes, bandwidth, requests, database reads/writes and storage, not just compute. Check eligibility and terms separately. Unknown terms or unconfirmed overage behavior block a zero-spend assurance.
3. **Estimate the workload.** Show normal and peak usage in each provider's unit. Include retries, rebuilds, background jobs, and abuse headroom. Mark assumptions explicitly, and compare against remaining quota rather than the advertised total.
4. **Design the fallback.** Preserve public information where safe. Make exhausted optional features unavailable with a clear message. For enrollment, attendance, grading, and other writes, report success only after persistence; avoid silent loss and duplicate writes. Never bypass permissions or publish private data to save quota. Record export and restore steps and keep credentials and personal data out of fixtures and reports.
5. **Verify before rollout.** Exercise exhaustion and recovery with synthetic data; avoid deliberate load against production. Document limits, alert thresholds, test evidence, rollback triggers, and what still needs a human decision. Obtain approval separately for any production deployment or spending change.

**Review output:** proposed change, per-service quota table, peak assumptions, failure behavior, portability, test evidence, and a recommendation of proceed, defer, or seek approval.
