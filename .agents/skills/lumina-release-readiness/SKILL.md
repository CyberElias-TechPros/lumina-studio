---
name: lumina-release-readiness
description: Prepare or verify releases for the public site, CEA-OS, and Worker API without deploying by default.
---

# Lumina Release Readiness

Inspect `.github/workflows/ci.yml`, `.github/workflows/deploy-backend.yml`, `vercel.json`, and `AGENTS.md`. Identify the release commit and affected surfaces. Record build, typecheck, relevant tests, and preview smoke evidence separately. Test mock preview and real API integration separately; neither stands in for the other. Confirm deployment order and backward compatibility for the frontend, Worker, and migrations. Record rollback criteria and a previous known-good version. Production deployment requires explicit approval; after an authorized rollout, verify public pages and role-based journeys with approved accounts.
