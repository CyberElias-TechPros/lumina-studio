---
name: lumina-production-reliability
description: Define health checks, diagnose service degradation, or prepare response runbooks for Lumina.
---

# Lumina Production Reliability

Define the affected journey and its success signal: page delivery, lesson access, application submission, or an authorized CEA-OS write. Start with the smallest read-only evidence pass: deploy timeline, error rate, latency, and quota usage. Separate frontend, API, database, and provider failure. Keep telemetry low-cardinality and exclude learner records, tokens, and raw form inputs. Simulate failure only in an isolated environment, confirm fallback and recovery, and report impact, evidence, owner, and next action. Escalate production changes and paid capacity increases for approval.
