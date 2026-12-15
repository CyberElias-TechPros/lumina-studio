---
name: lumina-access-control
description: Design or review CEA-OS roles, authorization, and sensitive record access.
---

# Lumina Access Control

Identify the requested action, authenticated actor, target record, and relevant ownership or tenant relationship. Read existing Worker authorization and policy tests before changing roles. Write an allow/deny matrix covering anonymous, wrong-role, wrong-record, revoked, and authorized users. Enforce authorization at the API even when the UI hides the action. Use synthetic accounts to verify allowed and denied paths; verify denial leaves persisted state unchanged. Avoid including sensitive record data in logs or error messages. Report coverage gaps and human policy decisions separately.
