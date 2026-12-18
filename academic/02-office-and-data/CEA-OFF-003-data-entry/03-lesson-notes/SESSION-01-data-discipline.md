# CEA Lesson Note — CEA-OFF-003 · Session 1: Data Discipline

| Field       | Value                         |
| ----------- | ----------------------------- |
| Document ID | CEA-ACA-NOTE-OFF-003-S1       |
| Version     | 1.1 (proposed)                           |
| Session     | 1 of 4 · 105 minutes · Week 1 |
| Status      | Draft — proposed v1.1; independent review, pilot and approval pending |

## 0–10 · Review & warm-up

Welcome. Instructor shows two short fictional entry examples with different errors; learners
identify the mismatch, not who typed faster. Takeaway: this course practises careful verification,
not speed competition.

## 10–25 · Teaching block

**What data entry is.** Someone captures information into a system so it can be found, computed and
trusted: bank tellers posting deposits, clinics recording vitals, schools capturing marks, shops
invoicing, churches running membership registers. The work is the same everywhere: source →
structured record → verification.

**Fields & records.** A register table: each row is a record (one person, one invoice), each column
is a field (surname, phone, date joined). Never merge cells in a raw data sheet. Never leave a blank
where a field belongs — flag it.

**Data types.** Text (names, addresses and identifiers), number (quantities and amounts — do not
type "₦" into the value; apply a number format), date (use the stated unambiguous format), and
yes/no values. Phone-like practice values such as `080X0000001` are invented, non-dialable
placeholders and must be stored as text so the leading zero remains. A numeric-looking identifier
such as `00001234` is not a quantity.

**Accuracy mindset & detail discipline.** For this course's fixed test, accuracy is correct cells
divided by 200. The 98% course gate means at least 196 correct cells; it is a training threshold,
not a universal industry standard. Habits: eyes source→cell, one record at a time, verify in batches,
flag uncertainty and never "fix" by guessing.

**Speed is reported, not gated.** Job measures vary by task and field count; this course sets no
universal WPM or records-per-hour target. We practise a repeatable timing method in S4 and report
its result beside accuracy.

## 25–45 · Guided demonstration

Instructor demonstrates a 10-row entry from the supplied fictional `S1-register-source.csv`,
narrating the source-to-cell check. Then opens a separate copy of `S1-register-errors.csv` and
shows how to correct the seven planted issues without changing the clean source.

## 45–70 · Guided practice

In pairs on machines: type the 12 fictional records from `S1-register-source.csv` into a new
spreadsheet. Then inspect a separate copy of `S1-register-errors.csv` and find the seven planted
issues: two missing phone placeholders, one ambiguous date, one inconsistent name case, one amount
stored as text, one duplicate record and one blank row.

## 70–90 · Independent practice

Solo: make a working copy of `S1-register-errors.csv`, locate and correct the seven planted
issues against the clean source, and write a short check note. Instructor circulates with the
flag-and-ask rule: unsure → mark the cell as a query → continue → raise it before submission.

## 90–100 · Correction & check

KC1: (1) A record and a field — define each. (2) Why is a phone placeholder text, not a number?
(3) What is the Block A denominator and the minimum passing count? (4) What do you do with an
unclear practice value? (5) Why does this course report speed without setting a pass threshold?
Self-mark; discuss Q3–Q4.

## 100–105 · Summary & next session

Accuracy first, verifiable second, fast third. Next: the spreadsheet home of data entry — formatting,
sort, filter and de-duplication.

## Answers — KC1

1. Record = one row/one entity; field = one attribute. 2) The leading zero is part of the
   fictional identifier; phone placeholders are stored as text. 3) Block A has 200 scored cells;
   at least 196 must be correct (no more than four errors). 4) Mark it as a query, continue, and ask;
   never guess. 5) Speed expectations vary by task; the course records a practice result and method
   without gating speed.

## Homework (30 min)

Create a small fictional list with ten invented items and quantities, or re-use a copy of
`S1-register-source.csv`; use no household purchases or real contact/business data. Bring the
practice workbook to S2.
