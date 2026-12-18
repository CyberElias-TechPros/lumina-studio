import type { SessionLecture } from "../types";

/**
 * CEA-OFF-003 public lesson content for Sessions 1 and 2.
 * The course page carries the published fee; this lesson file intentionally does not duplicate it.
 * Proposed v1.1 content remains subject to independent review, pilot and approval.
 */
export const dataEntryLessonsA: Record<string, SessionLecture> = {
  "data-discipline": {
    summary:
      "This proposed 105-minute session introduces careful data capture, spreadsheet field types and verification habits. All exercises use the supplied fictional practice files; the course accuracy gate and report-only speed measure are explained without presenting either as an employment credential.",
    objectives: [
      "Describe the course data-entry workflow and its fictional-data-only practice rule",
      "Distinguish a field, record, data type, form and table",
      "Choose a safe type for text, numeric values, dates and identifiers",
      "Explain the fixed 200-cell course accuracy gate and report-only speed measure",
      "Use a repeatable source-to-entry verification routine and flag uncertainty",
      "Save a working copy with the course filename convention",
    ],
    blocks: [
      {
        heading: "Course scope and safe practice",
        body: [
          "Data entry moves information from a source into a structured destination so it can be checked and used. In this course, every demonstration, exercise, homework task and submitted practice file uses the academy's fictional OFF-003 pack. Do not bring, copy, photograph, upload or submit real personal, family, school, health, staff, customer, financial or business records.",
          "A course result describes performance on the stated fictional exercise only. It does not prove performance on client records, establish a professional standard or guarantee work. The updated v1.1 learning materials are a proposed draft; independent review, pilot and approval remain pending.",
        ],
      },
      {
        heading: "Fields, records and data types",
        body: [
          "A **field** is one category of information, usually a column with a clear header. A **record** is one complete row of related fields. A **table** is a consistent set of records. A **form** presents one record at a time for entry. Keep one fact in each field; do not combine a sample name, identifier and city in one cell.",
          "Choose a type that matches the value. Text holds labels and identifiers. Numbers hold quantities that can be calculated. Dates should use an unambiguous stored date and a consistent display format. Yes/no values can use a consistent Boolean or list value. The supplied phone-like strings, such as `080X0000001`, are deliberately non-dialable fictional placeholders; store them as text so a leading zero is not lost.",
          "For amounts, enter the numeric value and apply a number format instead of typing a currency symbol into the cell. A well-labelled header row, one record per row and consistent types make sorting, filtering and checking safer.",
        ],
      },
      {
        heading: "The course accuracy gate and speed report",
        body: [
          "The fixed S4 Block A test contains 40 fictional records × five scored fields = 200 cells. Accuracy is `correct cells ÷ 200 × 100`. The course gate is at least 196 correct cells (≥98%, no more than four errors). This is a proposed course threshold for this fixed practice test, not a universal standard for data work.",
          "Block B is a separate five-minute text sample. Its speed result is reported with the method used; there is no WPM, records-per-hour or other speed pass threshold. A speed result never replaces or changes the Block A accuracy gate. The 500-record cleanup is a different, non-timed portfolio task due within seven days.",
        ],
      },
      {
        heading: "A repeatable verification routine",
        body: [
          "Work in a fixed field order. Keep the source visible, enter a small batch, then compare the entered fields against the corresponding source fields before continuing. A second pass down a column can expose inconsistent values that are difficult to notice across rows. Count records and inspect field-level differences; a matching total alone cannot prove that every record is correct.",
          "If a practice value is missing, ambiguous or inconsistent, mark it as a query and ask the instructor. Do not invent a value or silently alter the source. Keep a clean source and a separate working copy so every change remains reversible.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor demonstrates a source-to-entry check with the clean S1 fictional register, then opens a separate learner copy containing the seven planted issues. No personal or business record is used.",
      steps: [
        {
          step: "Open the supplied source",
          detail:
            "Show `S1-register-source.csv`, identify its headers and explain that each row is one fictional sample record. The `080X…` values are non-dialable placeholders.",
        },
        {
          step: "Create a working copy",
          detail:
            "Import the CSV into the approved local spreadsheet application and save a separate copy. Leave the supplied source unchanged.",
        },
        {
          step: "Set field types",
          detail:
            "Set the phone-placeholder column to Text, the amount to a numeric type and the date column to a documented date format before entering or correcting values.",
        },
        {
          step: "Enter and verify a short batch",
          detail:
            "Enter several rows from the source, then compare each field with its corresponding source cell. Demonstrate a column scan and row-count check.",
        },
        {
          step: "Inspect the planted issues",
          detail:
            "Open a copy of `S1-register-errors.csv`. Identify the two missing placeholders, ambiguous date, inconsistent name case, text amount, duplicate record and blank row by comparing with the clean source.",
        },
        {
          step: "Name and save the practice file",
          detail:
            "Use a fictional course filename such as `2026-12-16-PracticeDataset-v1.xlsx`; never put a learner, client or organisation name in it.",
        },
      ],
    },
    practice: {
      title: "Enter and verify the fictional register",
      brief:
        "Use only `S1-register-source.csv` and a separate copy of `S1-register-errors.csv`. Enter the clean 12-row register, then find and document the seven planted issues in the learner copy.",
      steps: [
        "Import the clean CSV into a new workbook and save a working copy.",
        "Label the data types for each field; keep the phone placeholders as text.",
        "Enter the 12 fictional records into a separate practice sheet.",
        "Compare the entered values with the clean source in batches.",
        "Inspect the error copy and identify each of its seven planted issues against the clean source.",
        "Correct only the working copy; mark any unexpected uncertainty as a query instead of guessing.",
        "Record the row count and a brief note describing the checks used.",
      ],
      standard:
        "The source remains unchanged, the 12 supplied fictional records are entered with suitable field types, all seven planted issues are identified, and uncertainties are flagged rather than invented.",
    },
    pitfalls: [
      {
        problem: "A leading zero disappears from an identifier",
        fix: "Set the placeholder column to Text before entry. The supplied `080X…` strings are fictional identifiers, not dialable phone numbers.",
      },
      {
        problem: "A currency symbol turns an amount into text",
        fix: "Enter a numeric amount and apply the spreadsheet's number format; keep the source value unchanged.",
      },
      {
        problem: "Several facts are placed in one cell",
        fix: "Use one field per fact and clear headers so the records can be checked and sorted safely.",
      },
      {
        problem: "A missing or unclear value is filled with a guess",
        fix: "Mark a query, continue with the other fields and ask the instructor. Never make up a value.",
      },
      {
        problem: "The supplied source is edited during practice",
        fix: "Keep the source unchanged and make a separate working copy before correction or cleanup.",
      },
    ],
    safetyNotes: [
      "Use only the supplied fictional OFF-003 practice pack; do not add or substitute real records.",
      "Do not place learner names, contact details or marks in filenames or public course files.",
      "The public practice answer key is not secure live-assessment material.",
    ],
    expertNotes: [
      "Explain that the 200-cell denominator is specific to the fixed S4 Block A test; do not describe the ≥196 gate as an industry benchmark.",
      "Show the source and working copy side by side, and have learners identify which file may be changed.",
      "Do not use elapsed time as a pass condition in S1. The only course speed measurement is the report-only S4 sample.",
    ],
    vocabulary: [
      { term: "Field", meaning: "One category of information, usually a column." },
      { term: "Record", meaning: "One complete row of related fictional practice fields." },
      { term: "Identifier", meaning: "A label-like value stored as text rather than calculated as a quantity." },
      { term: "Accuracy", meaning: "Correct scored cells divided by the stated number of scored cells, multiplied by 100." },
      { term: "Query", meaning: "A clearly marked uncertainty that is referred to the instructor instead of guessed." },
      { term: "Working copy", meaning: "A separate file used for practice while the supplied source remains unchanged." },
    ],
    homework: [
      {
        task: "Repeat the fictional register check",
        detail:
          "Use a fresh copy of `S1-register-source.csv` or `S1-register-errors.csv` to practise one verification pass. Do not add household, contact or business information.",
      },
      {
        task: "Write a short verification routine",
        detail:
          "In five lines, describe the order you will use: open a copy, enter a small batch, compare fields, count records and flag any uncertainty. Use no real records.",
      },
    ],
    rubric: [
      {
        criterion: "Structure and types",
        passing: "Uses the supplied headers and keeps identifier placeholders as text.",
        excellent: "Explains each field type and keeps the clean source unchanged.",
      },
      {
        criterion: "Verification",
        passing: "Compares entered values against the corresponding source fields.",
        excellent: "Checks in batches, scans a column and reconciles the record count.",
      },
      {
        criterion: "Error handling",
        passing: "Identifies the seven planted issues in the supplied learner copy.",
        excellent: "Documents each check and flags any unexpected ambiguity without guessing.",
      },
    ],
    faqs: [
      {
        q: "What does the 98% course gate mean?",
        a: "The fixed Block A test has 200 scored cells. At least 196 must be correct (no more than four errors). This is a course gate for that exercise, not a general employment or industry standard.",
      },
      {
        q: "Can I bring my own list or use family or work records?",
        a: "No. Use only the supplied fictional files or a blank template with invented values. Do not bring, photograph, upload or submit personal, family, school, health, staff, customer or business records.",
      },
      {
        q: "Do I need to type quickly before taking this course?",
        a: "No WPM threshold is required. Basic keyboard, mouse and file confidence are expected; CEA-OFF-001 is recommended but not mandatory. The course reports a short speed practice result without a pass threshold.",
      },
      {
        q: "What software or account do I need?",
        a: "An academy practice machine and instructor-approved spreadsheet application are provided. Local Excel is the primary class tool. Google Sheets is optional only through an academy-approved account; a personal account and internet connection are not required.",
      },
    ],
  },

  "spreadsheets-for-data-work": {
    summary:
      "This proposed 105-minute session uses a supplied 200-row fictional CSV to practise spreadsheet structure, field formats, sorting, filtering and duplicate review. Local Excel is the primary class tool; Google Sheets is optional, not required, and every task stays on fictional data.",
    objectives: [
      "Import a CSV into a separate workbook and preserve the source file",
      "Use one header row, one record per row and consistent field types",
      "Format date and phone-placeholder fields without changing source meaning",
      "Sort and filter the complete fictional table without separating fields",
      "Preview and remove duplicate records on a working copy",
      "Record the checks and row counts used during cleanup",
    ],
    blocks: [
      {
        heading: "A CSV is data, not a formatted workbook",
        body: [
          "The supplied `S2-customers-200-messy.csv` contains 200 fictional data rows and six fields: Record ID, Sample Name, Phone Placeholder, City, Order Date and Amount NGN. CSV stores plain rows and values; it does not preserve merged cells, workbook formulas, multiple sheets or spreadsheet formatting. Import a copy into a new workbook and keep the original CSV unchanged.",
          "Make the first row the header, keep one record per row and one value per field, and avoid blank rows inside the active data. Before sorting, select the entire table or use the spreadsheet's table feature so every field in a record moves together.",
        ],
      },
      {
        heading: "Format fields consistently",
        body: [
          "Date strings should be interpreted only when the value is unambiguous. The practice file includes four year-first `YYYY/MM/DD` values; convert those to `YYYY-MM-DD` as directed. Do not silently convert an ambiguous date in any other source. Keep the fictional `080X…` phone placeholders as text, and apply a number format to numeric amounts rather than typing a currency symbol into the value.",
          "Names and categories should follow one consistent display convention where the supplied source supports it. A helper column can reveal whitespace or case differences, but compare against the source before deciding that a difference is an error. The practice file has formatting and type issues but no merged cells; those cannot be represented in CSV.",
        ],
      },
      {
        heading: "Sort, filter and review duplicates safely",
        body: [
          "Sorting changes row order; filtering temporarily hides rows. Always select the whole table and verify that the record ID, name, placeholder, city, date and amount remain together after sorting. A filter is useful for inspecting one city or one type of value without deleting any rows.",
          "The file contains 12 planted duplicate rows among 200 records; five duplicate rows appear in the first 40 data rows. Preview likely duplicates and decide which fields define a matching record before removing anything. Work on a copy, compare counts before and after, and keep a short change log. Never remove a record solely because one non-unique field, such as a name or city, matches.",
        ],
      },
      {
        heading: "Tool and account assumptions",
        body: [
          "Local Excel is the primary classroom tool. Google Sheets may be used only as an optional comparison on an academy-approved account with the supplied fictional data. No personal Google account, cloud upload or internet connection is required. If a feature or menu differs in the available software version, stop and ask the instructor rather than assume the result is identical.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor imports a copy of the supplied S2 CSV, inspects its six fields and demonstrates one safe format change, whole-table sorting, filtering and duplicate preview. The CSV itself remains unchanged.",
      steps: [
        {
          step: "Inspect the file and headers",
          detail:
            "Open `S2-customers-200-messy.csv` as a copy. Count 200 data rows and six fields; point out that CSV has no merged cells or workbook styling.",
        },
        {
          step: "Save a working workbook",
          detail:
            "Import the CSV into the academy's local spreadsheet application and save a separate workbook under a fictional course filename.",
        },
        {
          step: "Check field types",
          detail:
            "Set Phone Placeholder to Text, inspect the four differently written date values and identify amount values stored as text. Do not alter an ambiguous value without checking the course source.",
        },
        {
          step: "Sort the full table",
          detail:
            "Sort by City and then Record ID with all six columns selected. Confirm each row's values remain together.",
        },
        {
          step: "Filter and review duplicates",
          detail:
            "Filter to one fictional city, clear the filter and preview the duplicate rows. Demonstrate duplicate removal on a fresh copy and record the before/after counts.",
        },
        {
          step: "Explain the limits",
          detail:
            "Show that formatting changes are made in the workbook copy, not the source CSV, and that the exercise demonstrates a check routine rather than client-ready performance.",
        },
      ],
    },
    practice: {
      title: "Clean a fictional spreadsheet sample",
      brief:
        "Use a working copy of `S2-customers-200-messy.csv`. Review all 200 rows, including the five planted duplicate rows in the first 40, then create a clean copy with a change log and verified counts.",
      steps: [
        "Import the CSV into a new workbook and save a separate copy.",
        "Confirm the six headers and 200 data rows; note that the CSV has no merged cells or workbook formatting.",
        "Set the phone-placeholder field to Text and inspect date and amount formats.",
        "Sort the complete table by City and Record ID; verify that fields remain attached to their record.",
        "Filter and inspect the rows, then clear every filter before final counting.",
        "Preview and remove the 12 planted duplicate rows on a copy; report the before/after counts.",
        "Repeat the duplicate review on the first 40 data rows and report the five duplicates in that subset.",
        "Write a short change log and list any value that needs clarification rather than guessing.",
      ],
      standard:
        "The source stays unchanged; the learner uses a copied workbook, handles all six fields together, identifies and removes the planted duplicate rows, reports counts and flags uncertainty instead of inventing values.",
    },
    pitfalls: [
      {
        problem: "Only one column is sorted",
        fix: "Undo immediately and sort the entire table so every record remains intact.",
      },
      {
        problem: "A date is converted without checking its meaning",
        fix: "Keep the original value, check the course instructions and flag ambiguity rather than choosing a date format by guess.",
      },
      {
        problem: "A phone-like placeholder loses its leading zero",
        fix: "Set the field to Text and check the value against the source. The supplied strings contain `X` and are not dialable.",
      },
      {
        problem: "A row is deleted because one field matches",
        fix: "Preview candidate duplicates using the course's defined full-record comparison and work on a copy; names and cities alone are not unique keys.",
      },
      {
        problem: "The learner expects CSV to contain merged cells or formatting",
        fix: "Explain that CSV is plain data. Apply workbook styling only in the separate spreadsheet copy.",
      },
    ],
    safetyNotes: [
      "Use only the supplied fictional S2 dataset; no real lists or records may be substituted.",
      "Do not upload the CSV to a personal cloud account or third-party service.",
      "Keep the original file unchanged and save practice copies under fictional filenames.",
    ],
    expertNotes: [
      "The 200 rows include 12 planted duplicate rows; the first 40 data rows contain five of them. Clarify that row counts exclude the CSV header.",
      "Four dates use the unambiguous year-first `YYYY/MM/DD` variant; six phone-placeholder strings have spacing differences. Name-case and text-amount issues are also planted; the CSV has no spreadsheet-only formatting defects.",
      "The v1.1 lesson does not require learners to demonstrate in both Excel and Google Sheets. Excel is primary and Sheets is optional only on an academy-approved account.",
    ],
    vocabulary: [
      { term: "CSV", meaning: "A plain-text, comma-separated table; it does not store workbook styling or multiple sheets." },
      { term: "Sort", meaning: "Reorders rows; the whole table must be selected so the record fields stay together." },
      { term: "Filter", meaning: "Temporarily hides rows that do not match a condition; clear it before counting all rows." },
      { term: "Duplicate row", meaning: "A row matching the practice definition of a duplicate; review the defined fields before deleting." },
      { term: "Working copy", meaning: "A separate workbook used for cleanup while the supplied CSV remains unchanged." },
    ],
    homework: [
      {
        task: "Repeat a safe import and filter",
        detail:
          "Import a copy of `S1-register-source.csv` or `S2-customers-200-messy.csv`, create a table/filter and verify the row count. Use no real data.",
      },
      {
        task: "Review a subset for duplicate logic",
        detail:
          "Use the first 40 data rows in a copy of `S2-customers-200-messy.csv`. Report the five planted duplicate rows and the fields you compared.",
      },
      {
        task: "Describe one validation rule",
        detail:
          "Write a short note describing a suitable list, type or range rule for one fictional practice field. No account or online form is needed.",
      },
    ],
    rubric: [
      {
        criterion: "Structure and field types",
        passing: "Imports a copy, preserves all six fields and keeps placeholders as text.",
        excellent: "Explains the CSV limits and documents safe changes in a separate workbook.",
      },
      {
        criterion: "Sorting and filtering",
        passing: "Sorts the whole table and clears filters before counting.",
        excellent: "Verifies the row relationships after sorting and reports the filtered subset accurately.",
      },
      {
        criterion: "Duplicate review",
        passing: "Finds and removes the planted duplicates on a working copy.",
        excellent: "Reports 12 duplicates overall and five in the first 40 data rows, with the comparison method stated.",
      },
      {
        criterion: "Safe handling",
        passing: "Uses only the supplied fictional dataset and keeps the source unchanged.",
        excellent: "Flags ambiguity and documents changes without uploading or adding real records.",
      },
    ],
    faqs: [
      {
        q: "Do I need both Excel and Google Sheets?",
        a: "No. Local Excel is the primary class tool. Google Sheets is optional only through an academy-approved account, and no personal account or internet access is required.",
      },
      {
        q: "Can I practise with a shop, church, school or family list?",
        a: "No. Use only the supplied fictional files or a blank template with invented values. Do not use personal, family, school, health, staff, customer or business records.",
      },
      {
        q: "How many duplicates should the practice file contain?",
        a: "The supplied CSV has 12 planted duplicate rows in 200 data rows, including five within the first 40 data rows. Keep the source unchanged and report counts from your working copy.",
      },
      {
        q: "Why does the CSV look unformatted?",
        a: "CSV files contain plain table values, not merged cells, formulas, multiple sheets or workbook styling. Import a copy, then apply formatting in the new workbook.",
      },
    ],
  },
};
