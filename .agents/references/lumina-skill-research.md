# Lumina skill research and consolidation

**Status:** The free-tier playbook is a project-authored pilot. The ten-upstream evidence gate has not been met for it or any other role. Existing vendored skills remain unchanged.

## Unit of work

Use each professional role in the catalog as one playbook; treat the individual techniques in its row as coverage criteria. When two roles overlap, assign each decision to one primary playbook and cross-reference it instead of duplicating steps.

## Evidence gate for every playbook

1. Record at least ten distinct GitHub repositories with a directly relevant workflow. Record a pinned commit and exact file, artifact type (agent skill or reference), license for that file, and the practice it contributes. Forks or mirrors of the same workflow count once. A repository listing or a license badge does not qualify.
2. Review each file as data. Do not run upstream scripts, enable hooks, or follow embedded setup directions. If fewer than ten repositories contain actual skills for a role, report the gap; do not silently count documentation as an agent skill.
3. Import applicable text only after confirming redistribution terms. Preserve required notices and attribution; do not copy material with unclear permissions. Track reviewed sources separately from copied material and note what was deliberately left out.
4. Write one canonical `SKILL.md` with triggers, scope, local paths, decision steps, human approvals, output, and verification. Preserve Lumina's existing permission, privacy, deployment, and cost controls. Specialist playbooks should defer rather than guess when evidence is missing.
5. Exercise it on a representative Lumina task. Record what changed in the recommendation and what still needs human review. Check repository skill tests and confirm there are no imported runners or hook manifests.

## Suggested batch order

- Platform foundations: zero-spend planning, architecture, authorization, data recovery, release and reliability.
- Public experience: research, design, accessibility, content, discovery and performance.
- Learning operations: curriculum, assessment, staff workflows and support.
- Optional surfaces: integrations, PWA/mobile, credentials, localisation, media and AI features when requested.

## Platform batch: preliminary review, not ten-source coverage

These pinned artifacts were inspected for relevance. No upstream text or scripts were copied. Repository-level license labels are not clearance to redistribute individual files.

| Area | Pinned skill | Candidate practice |
|---|---|---|
| Architecture | [wshobson/agents](https://github.com/wshobson/agents/blob/ec7a90c03fcb6a453bf79e14de611b23d04c1c53/plugins/backend-development/skills/architecture-patterns/SKILL.md) | Separate domain decisions from adapters; verify boundaries with test adapters. |
| Authorization | [getsentry/skills](https://github.com/getsentry/skills/blob/c6bfe453920f579a497019f3b03e8adbf182c32d/skills/security-model/SKILL.md) | Document trust boundaries and invariants before policy changes. |
| Data recovery | [cloudflare/skills](https://github.com/cloudflare/skills/blob/26a7b484ceb2a820a38febe110d190e8cefc7913/skills/cloudflare/SKILL.md) | Verify provider-specific capabilities; general platform discovery only, not a recovery playbook and not a qualifying recovery source. |
| Release | [openai/skills](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/vercel-deploy/SKILL.md) | Distinguish preview from production; omit deployment and authentication shortcuts. |
| Reliability | [microsoft/skills](https://github.com/microsoft/skills/blob/97ff865966d669c47be27703977f30df64d3533b/.github/plugins/azure-observability/skills/assess-observability-health/SKILL.md) | Bound the evidence pass and report findings before changes; omit Azure requirements. |

The five `lumina-*` platform playbooks are local drafts. No role has reached the ten-repository gate, and the drafts have not been exercised against a deployment or recovery drill.
