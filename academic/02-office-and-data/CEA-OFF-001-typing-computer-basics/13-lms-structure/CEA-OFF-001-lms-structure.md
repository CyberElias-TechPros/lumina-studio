# CEA LMS Structure — CEA-OFF-001 Typing & Computer Basics

| Field          | Value                                       |
| -------------- | ------------------------------------------- |
| Institution    | Cyber Elias Academy                         |
| Document ID    | CEA-ACA-LMS-OFF-001                         |
| Version        | 1.1 (proposed)                              |
| Status         | Draft — pending pilot and academic approval |
| Prepared by    | CEA academic development                    |
| Reviewed by    | — pending independent academic review —     |
| Approved by    | —                                           |
| Effective date | Not effective until approved                |
| Review date    | Before first pilot; after pilot feedback    |

This is a proposed learning sequence for the academy LMS. It does not describe a feature as live
unless it has been implemented and tested. Student progress records belong only in an
access-controlled system; do not place marks or personal records in public lesson pages.

## Course tree

```text
CEA-OFF-001 · Typing & Computer Basics
├── Overview (purpose, outcomes, equipment, access and safety notice)
├── Roadmap (two weeks; four 105-minute sessions)
├── Session 1 · Understanding the Computer
│   ├── Lesson note and component map
│   ├── Practice: start, open, close, sign out/shut down
│   ├── Knowledge Check 1
│   └── Assignment A1: safe start/leave sequence
├── Session 2 · Keyboard & Mouse
│   ├── Lesson note and key map
│   ├── Practice: mouse/touchpad, home row and shortcuts
│   ├── Typing baseline and A2 practice log
│   └── Knowledge Check 2
├── Session 3 · Files & Internet
│   ├── Lesson note and folder map
│   ├── Practice: file operations, clean USB and known CEA download
│   ├── Assignment A3: file-organisation practice
│   └── Knowledge Check 3
├── Session 4 · Digital Independence
│   ├── Lesson note
│   ├── Local email and form simulations (no send or data storage)
│   ├── Fictional credential/scam scenarios
│   ├── Final typing check and 15-minute practical
│   └── Knowledge Check 4
├── Results (component scores, competency evidence, gate status, feedback)
└── Course feedback (voluntary; not a certificate condition)
```

## Learner-facing access and privacy

- Student-facing documents use fictional files, names and `@example.test` addresses.
- No personal email account, password, recovery code, one-time code, phone number or private inbox
  is required or collected for lessons or assessment.
- Email/form simulation pages are local practice tools. Label them as simulations; do not imply a
  real message or submission has occurred.
- If an actual LMS implementation stores scores or evidence, use the academy's access-control,
  retention and privacy rules. Store the minimum necessary information; never store credentials.
- Learners can download or print the text notes and practice steps. The course must remain usable
  during a temporary internet interruption; defer only evidence that truly requires the website.

## Records and assessment states

Record only the evidence needed for instruction and certification: attendance, component score,
competency status (**Demonstrated / Not yet / Pending**), feedback and reassessment outcome. A
connection, power or equipment failure is **Pending** until a make-up observation; it is not a
learner's failure. A learner may use an agreed accessible input method without an assessment
penalty.

Keep payment state separate from academic progress. Do not store learner passwords, real email
messages, customer files or unnecessary personal information in the course record.

## Course-to-website alignment

The public course record is `computer-basics-typing` in `src/data/academy/catalog.ts`; its outcomes,
sessions, assessment description and safety notice must match this package. Public lesson pages may
link to the practice simulator and known safe attachment, but must not expose instructor answer keys
or learner records. Recheck the links and static assets on the deployed preview before pilot.

## Change history

| Version        | Change                                                                                                                                                     | Date       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1.0            | Original proposed LMS map; historical approval record does not imply implementation or pilot.                                                              | 2026-11-16 |
| 1.1 (proposed) | Aligned the tree to revised activities, made privacy and offline handling explicit, and separated pending evidence from learner failure. Not yet approved. | 2026-12-16 |
