# CEA Lesson Note — CEA-OFF-003 · Session 2: Spreadsheets for Data Work

| Field       | Value                         |
| ----------- | ----------------------------- |
| Document ID | CEA-ACA-NOTE-OFF-003-S2       |
| Version     | 1.1 (proposed)                           |
| Session     | 2 of 4 · 105 minutes · Week 1 |
| Status      | Draft — proposed v1.1; independent review, pilot and approval pending |

## 0–10 · Review & warm-up

Review KC1 using a copy of the supplied fictional register. Spot-check number formats and
placeholder-as-text handling; do not project learner files or real lists.

## 10–25 · Teaching block

**Rows & columns as a system.** Row 1 is _always_ the header row. One row per record, one column per
field, no gaps, no merged cells, no title banner above the header in a working data sheet (banner
belongs on a summary sheet). Convert range → **Table** (Ctrl+T): banded rows, filter arrows,
structured references, grows safely.

**Data formatting rules.** Dates: use one documented, unambiguous format and check the source
before conversion; `03/04/2026` can mean two different dates. Phone-like values in this pack (for
example `080X0000001`) are non-dialable 11-character placeholders: keep them as text, not numbers.
Amounts are numeric values with a currency format, not hand-typed `₦` strings. Use consistent name
case when the source permits it; trim leading/trailing spaces with `=TRIM()`.

**Sorting & filtering.** Sort A→Z / Z→A on one field; multi-level sort (surname, then first). Filter
to show only rows meeting criteria (e.g. "Lagos city only" in the supplied fictional file). Sort preserves whole rows; a sort on
a single column with unsorted others scrambles data — always Table-convert or select all columns
before sorting.

**Removing duplicates.** Data ▸ Remove Duplicates (select key columns!). Planted duplicates in the
practice sheet: catch pairs that differ only by trailing space or case — `=TRIM()` + `=UPPER()` helper
columns expose them; case-insensitive compare with `=A2=B2` after TRIM.

**Freeze panes.** Freeze row 1 so headers stay visible on scroll.

## 25–45 · Guided demonstration

Open a working copy of `S2-customers-200-messy.csv`: 200 fictional records with 12 duplicate rows,
four year-first slash dates (`YYYY/MM/DD`), six inconsistent phone-placeholder strings and several
name/amount format issues. Convert the unambiguous slash dates to `YYYY-MM-DD`. Explain that CSV has
no merged cells or workbook formatting. Import to a new workbook, keep the source unchanged, then use
a Table, helper columns, filters and duplicate preview to clean it.

## 45–70 · Guided practice

Each learner follows on a working copy: one group checks field types/date formats, the other reviews
duplicate logic and row counts; then they swap tasks and verify. Target: 0 duplicate rows after cleanup
and consistent `YYYY-MM-DD` dates; keep the source CSV unchanged.

## 70–90 · Independent practice

Solo: work on the first 40 data rows of a separate copy of `S2-customers-200-messy.csv` (five
planted duplicate rows are in this subset). Deliver a clean Table and a short change log with counts;
use only the supplied fictional data.

## 90–100 · Correction & check

KC2: (1) Why is row 1 used for field names? (2) How do you keep the fictional `080X0000001`
placeholder as text? (3) What does `=TRIM("  Sample  Person ")` return? (4) Sort or Filter — which
hides rows without deleting them? (5) Name two safe habits before sorting. Self-mark.

## 100–105 · Summary & next session

Structure survives growth: headers, Tables, one locale, text phones. Next: transcription discipline,
validation and file naming for client work.

## Answers — KC2

1. Sort/filter/Table anchor — software reads row 1 as field names. 2) Format column as Text before
   entry (or use a leading apostrophe). 3) `Sample  Person` — TRIM removes leading/trailing spaces;
   the internal double space remains. 4) Filter. 5) Select all columns or convert to a Table; keep a
   source copy and make one reversible change at a time.

## Homework (30 min)

Re-open a copy of `S1-register-source.csv`: import it, convert the range to a Table, add a correctly labelled total where appropriate and freeze row 1. Do not add real data.
