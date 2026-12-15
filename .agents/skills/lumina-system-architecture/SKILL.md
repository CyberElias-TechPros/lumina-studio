---
name: lumina-system-architecture
description: Review changes to Lumina’s frontend, Worker API, persistence boundaries, or infrastructure.
---

# Lumina System Architecture

Read `AGENTS.md` and `free-tier-architecture` first. Sketch the public site, role-based app, Worker API and D1 boundaries. Trace one user action in both mock and real-data modes. Keep domain decisions on the server and isolate provider details at adapters; do not add a layer without a concrete testing or change-isolation benefit. Compare the existing stack, a minimal extension, and a replacement where warranted. Record compatibility, failure behavior, cost, and rollback in an ADR. Verify the chosen boundary with an API contract or integration test.
