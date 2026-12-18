# CEA Instructor Guide — CEA-OFF-003 Data Entry

| Field       | Value                                                                  |
| ----------- | ---------------------------------------------------------------------- |
| Document ID | CEA-ACA-GUI-OFF-003                                                    |
| Version     | 1.1 (proposed) · **Instructor use**                                    |
| Status      | Draft — independent review, pilot and approval pending                 |

**Instructor use.** This repository is public; answer keys and practice data here are not secure
assessment content. Keep learner results in the access-controlled LMS, not this repository.

## 1. Course purpose

Teach accurate, structured, privacy-safe data handling using only the fictional practice pack.
Students learn to format fields, transcribe from supplied sources, verify without guessing, and
report a measured classroom result without presenting it as client or employment evidence.

## 2. Preparation

Use an academy practice machine with the instructor-approved spreadsheet application. Internet and
personal accounts are not required. Print `S3-supplier-form.md` if a paper source is needed. Load
local copies of:

- `S1-register-source.csv` and `S1-register-errors.csv`;
- `S2-customers-200-messy.csv`;
- `S3-practice-records-source.csv`, `S3-practice-records-gauntlet.csv` and `S3-filename-rescue.md`;
- `S4-accuracy-test-source.csv`, its practice key, `S4-speed-sample.txt`, `GraceStores-dump-500.csv`
  and `accuracy-report-template.md`.

Keep all source files unchanged and create a working copy for each exercise. Do not request, collect
or display real personal, school, health, church, staff, customer, financial or business records.
Because the pack and key are public, prepare a fresh, access-controlled assessment version before
any authorised live delivery.

## 3. Session timing and cohort plan

S1–S3 each use the 105-minute sequence: 0–10 warm-up · 10–25 teaching · 25–45 demonstration ·
45–70 guided practice · 70–90 independent practice · 90–100 knowledge check/feedback · 100–105 close.

S4 uses the same 105-minute sequence per assessed wave. Cap an assessor/station at five learners;
a 15-learner cohort needs three waves or three staffed parallel stations. Each wave receives the full
105 minutes. Do not attempt to score all 15 learners in one 105-minute station session.

## 4. Session failure points

- **S1:** learners may enter placeholder identifiers as numbers. Use `080X0000001` (not dialable) to
  demonstrate text handling and retain the leading zero. Do not use a real telephone number.
- **S2:** sorting one column can scramble records. Demonstrate on a copy, undo the example, then
  teach selecting the whole Table and checking the result.
- **S3:** learners may guess an unclear value or compare a range with itself. Show that `EXACT` must
  compare separate source and entry columns; flag unclear values rather than inventing them.
- **S4:** timer anxiety is a reason to pause and offer the documented reassessment, not to lower the
  stated gate or pressure learners to disclose personal data. Speed is reported only.

## 5. Assessment guidance

- Knowledge checks: four checks × five items; 2.5% each, 10% total.
- Workbook: 25% based on the signed workbook checklist.
- A1: 15%, using the first 40 fictional rows of `S2-customers-200-messy.csv`; check a sample and
  record the verification method.
- Final assessment package F1–F7: 40%. Block A uses 40 records × five fields = 200 cells. Accuracy is
  `correct ÷ 200 × 100`; the gate is ≥196/200 (≥98%, at most four errors). One reassessment is
  available within two weeks. Block B is a five-minute speed sample; report the calculation but do
  not gate on speed. The 500-record cleanup is non-timed portfolio work due within seven days.
- Show-and-tell: separate 10 points; it is not part of the 40-point final score. Each learner gives a
  one-minute explanation of one fictional practice error and its verification or flagging.

Do not treat a 500-row cleanup as the 200-cell timed gate. A matching sum is not proof that every
record is correct: check counts, field values and flagged exceptions too. Do not promise that a course
result predicts client performance.

## 6. Equity, accessibility and safety

Offer large-print source tables, screen zoom, breaks and an untimed practice run before the assessment.
Do not use colour alone: pair a highlighted cell with a note or visible query marker. Learners may
use a documented accessible alternative for the source layout. Keep personal phones put away during
the timed block but do not collect or inspect devices. No internet or cloud account is needed.

## 7. Classroom management

Give clear start/stop signals and display the test duration. Permit water and planned rest breaks
between waves. Learners work independently during assessment; partners may verify only during guided
practice. Store marks and any learner identifiers in the restricted LMS, never in the practice pack.

## 8. Knowledge-check keys

**KC1:** 1) Record = one row/entity; field = one attribute. 2) A leading zero is meaningful; the
fictional phone placeholders are text. 3) Block A has 200 scored cells; at least 196 must be correct
(≤4 errors). 4) Mark a query, continue and ask; never guess. 5) Speed requirements vary; report the
method rather than claim a universal target.

**KC2:** 1) The header row names each field. 2) Format the placeholder column as Text before entry
(or use the text import setting). 3) `TRIM` removes leading/trailing spaces; an internal double
space remains. 4) Filter. 5) Select the whole dataset or convert it to a Table; keep a clean source
copy and verify the result.

**KC3:** 1) The source is evidence and must stay unchanged. 2) `EXACT(A2,B2)` returns FALSE when the
corresponding values differ, including case; compare separate source and entry ranges. 3) Any three:
required, format, range, list. 4) Flag, continue, report and ask; do not invent. 5) Use a
`YYYY-MM-DD-PracticeDataset-vN.ext` filename without learner/client names.

**KC4:** 1) 200 scored cells. 2) ≥196 correct (no more than four errors). 3) Different errors can
cancel or leave a total unchanged; compare counts and individual records. 4) Flag, continue, ask; do
not guess. 5) No; speed is a report-only practice measure.

## 9. Expected outputs and calibration

S1: 12 clean rows entered; seven planted issues in the separate copy identified. S2: copied dataset
cleaned with duplicates and formatting issues counted. S3: ten gauntlet defects found or explicitly
flagged, with source and entry ranges compared correctly. S4: score is reproducible from the 200
scored cells; speed method is recorded separately; the 500-row fictional cleanup is submitted later
as practice, not timed exam work. Calibrate scoring with another instructor before pilot.

## 10. Rubric use

Use the point values on `CEA-OFF-003-assessments.md` (40 F1–F7 final-assessment-package points plus
separate 10-point show-and-tell). The accuracy gate is calculated on the fixed 200-cell Block A; do not round
97.6% to 98%. Record the number correct, the denominator, reassessment decision and any flagged
source ambiguity in the restricted cohort file. The proposed rubric is not an approval or delivery
authorization.
