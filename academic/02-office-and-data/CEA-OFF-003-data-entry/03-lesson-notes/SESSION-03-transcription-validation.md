# CEA Lesson Note — CEA-OFF-003 · Session 3: Transcription & Validation

| Field       | Value                         |
| ----------- | ----------------------------- |
| Document ID | CEA-ACA-NOTE-OFF-003-S3       |
| Version     | 1.1 (proposed)                           |
| Session     | 3 of 4 · 105 minutes · Week 2 |
| Status      | Draft — proposed v1.1; independent review, pilot and approval pending |

## 0–10 · Review & warm-up

Project S2 cleanup results: 0 duplicates expectation vs actual. Quick recap question bank (Table
anchor, phone-as-text, TRIM). Anyone whose file broke — what broke?

## 10–25 · Teaching block

**Transcription.** Copy only from the supplied fictional form or practice file. Keep the source
unchanged; type one field at a time; look _at the cell after landing_; and do not guess or rely on
autocomplete.

**Double-keying.** For high-risk records, two operators can independently key the same authorised
source and compare results. In this course, practise the method only with supplied synthetic data;
never bring bank, health, school or other real records into class.

**Validation.** Rules a value must satisfy: required; valid date; phone-placeholder text length 11
(the supplied `080X…` values are not phone numbers); age 0–120; quantity ≥ 0; or an allowed-list
value. Excel: Data ▸ Data Validation. Sheets: Data ▸ Data validation. Use a clear error message.

**Error checking.** Compare a source column with its matching entered column. `=EXACT(A2,B2)` returns
TRUE for an exact match and FALSE for a difference (including case); `=NOT(EXACT(A2,B2))` flags a
mismatch. For corresponding ranges, use `=SUMPRODUCT(--(EXACT(A2:A13,B2:B13)=FALSE))`. The two
ranges must be the source and entry columns, not the same range twice.

**File naming & folders.** Pattern: `YYYY-MM-DD-PracticeDataset-vN.ext`, for example
`2026-12-16-PracticeDataset-v1.xlsx`. Keep the source unchanged, save a working copy, and use no
learner, client or organisation names in filenames.

## 25–45 · Guided demonstration

Instructor uses the supplied fictional `S3-supplier-form.md` to model side-by-side source checking,
field order, a post-entry check, an `EXACT` mismatch formula and a query flag. Then
builds a folder tree `CEA-Practice\GraceStores\2026\Register\` with date-prefixed filenames and a
3-line README.txt.

## 45–70 · Guided practice

In pairs (A keys, B checks; roles swap every six rows): transcribe the 12 fictional rows from
`S3-supplier-form.md` into a new sheet. Compare the entry with the clean source using the supplied
range formula; correct or flag mismatches. Record elapsed time as practice only.

## 70–90 · Independent practice

Solo: use `S3-filename-rescue.md` to sort and rename the 15 invented filenames, then write a
README. For validation practice, compare `S3-practice-records-gauntlet.csv` with the clean
`S3-practice-records-source.csv`, locate and flag ten planted defects, and report the count. Both
files contain synthetic data only; there are no scans or real admission records.

## 90–100 · Correction & check

KC3: (1) Why is the source never marked up? (2) What does EXACT see that eyes miss?
(3) Name three validation rule types. (4) Three practice cells are unclear — what do you do?
(5) Rename `final-final.xlsx` using the course filename convention. Self-mark.

## 100–105 · Summary & next session

Source → eyes → cell → verify, flag don't guess, name files so they can be found. Next session:
measured accuracy and speed, the final report — bring glasses, rest hands, no energy drinks.

## Answers — KC3

1. It is evidence; corrections must be traceable. 2) Case differences & trailing spaces. 3) Any
   three of required / format / range / list. 4) Flag the cells as queries, complete the rest, ask the instructor — never invent values.
5) Use the neutral pattern, e.g. `2026-12-16-PracticeDataset-v1.xlsx`; do not use learner, client or organisation names.

## Homework (20 min)

Re-use `S3-supplier-form.md` to practise one verification pass at home or in open lab. Do not bring, photograph or submit real bills, receipts, forms or records.
