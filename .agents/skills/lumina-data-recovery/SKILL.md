---
name: lumina-data-recovery
description: Plan or rehearse changes to D1 schemas, backups, restore, or migration recovery.
---

# Lumina Data Recovery

Read `backend/wrangler.jsonc` and `backend/migrations`. Identify records, dependencies, recovery-point and recovery-time expectations, and the approved restore destination. Check what the current D1 plan actually supports. Prefer additive, backward-compatible migrations where possible. Rehearse restore or migration on an isolated disposable database using synthetic fixtures. Verify row counts, relationships, permission invariants, and a representative app read/write. Distinguish application rollback from data recovery; never assume a schema reversal recovers deleted records. Stop before production export, restore, migration, or deletion without approval.
