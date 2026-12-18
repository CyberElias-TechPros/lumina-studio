# CEA-OFF-003 fictional practice pack

**Status:** proposed v1.1 draft; not approved for delivery.

All names, records, dates, quantities, amounts and phone-like strings are invented training values. The `080X…` phone placeholders contain a letter and are not dialable. Do not add or substitute real learner, family, customer, staff, school, church, clinic or business records. These materials are practice inputs, not client work or evidence of employment performance.

## Files

- `S1-register-source.csv` — 12 clean fictional rows for the S1 entry exercise.
- `S1-register-errors.csv` — learner copy with seven planted issues: two missing phone placeholders, one ambiguous date, one inconsistent name case, one text amount, one duplicate record and one blank row.
- `S2-customers-200-messy.csv` — 200 fictional records including 12 duplicate rows (five in the first 40 data rows), four unambiguous year-first `YYYY/MM/DD` date values, and case, placeholder and amount-format inconsistencies.
- `S3-supplier-form.md` — printable 12-row transcription source; all supplier labels and values are fictional.
- `S3-practice-records-source.csv` — clean reference rows for the validation drill.
- `S3-practice-records-gauntlet.csv` — learner copy with ten planted validation defects.
- `S3-filename-rescue.md` — 15 invented filenames for the naming exercise; no personal or client names.
- `S4-accuracy-test-source.csv` and `S4-accuracy-test-key.csv` — 40 records × five fields (200 scorable fields) for a practice accuracy test. The key is openly present in this public repository, so this is not a secure live assessment bank.
- `S4-speed-sample.txt` — fixed text for a five-minute speed-practice measure; record correct characters (including spaces and punctuation) and the calculation method; there is no speed pass threshold.
- `GraceStores-dump-500.csv` — 500 nonblank fictional practice records (485 distinct plus 15 duplicate rows) and one planted blank row, with formatting/type issues for the non-timed portfolio cleanup.
- `accuracy-report-template.md` — anonymous course report outline; omit legal names and contact details.

## Use and handling

1. Keep source files unchanged. Import a copy into the spreadsheet application, then save working files under a course filename such as `2026-12-16-PracticeDataset-v1.xlsx`.
2. CSV files do not preserve workbook formatting, formulas or multiple sheets. Create a separate workbook for the exercise. Microsoft Excel is the primary class tool; Google Sheets is optional only through an academy-approved account and only with this fictional data.
3. `S4-accuracy-test-source.csv` contains 200 scored cells. Calculate `correct cells ÷ 200 × 100`; 98% requires at least 196 correct cells (no more than four incorrect). A flagged source ambiguity is discussed separately and must never be guessed.
4. The 500-row cleanup is separate, non-timed portfolio practice due within seven days. Label it as a fictional training sample; do not present it as a client deliverable or a guarantee of job performance.
5. These files and their answer key are public practice materials, not secure exam content. For a live assessment, the academic lead must prepare a fresh, access-controlled version and approve its use.

Before any delivery, verify the available spreadsheet software, import behaviour, accessibility and timing with the instructor/academic lead. Independent review and a learner/instructor pilot remain outstanding.
