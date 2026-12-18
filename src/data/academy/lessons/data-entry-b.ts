import type { SessionLecture } from "../types";

/**
 * CEA-OFF-003 public lesson content for Sessions 3 and 4.
 * The course page carries the published fee; this lesson file intentionally does not duplicate it.
 * Proposed v1.1 content remains subject to independent review, pilot and approval.
 */
export const dataEntryLessonsB: Record<string, SessionLecture> = {
  "transcription-and-validation": {
    summary:
      "This proposed 105-minute session practises transcription and verification with supplied fictional forms and CSV files. Learners compare an entry against its source, apply simple validation rules, flag uncertainty and use a safe filename; no real records, scans, receipts or handwriting are required.",
    objectives: [
      "Set up a separate working copy of a fictional source file",
      "Transcribe supplied sample records in a fixed field order",
      "Compare separate source and entry values using a repeatable check",
      "Apply required, type, length, range and list validation to fictional fields",
      "Flag missing or inconsistent values rather than guessing",
      "Save a practice file using the academy filename convention",
    ],
    blocks: [
      {
        heading: "A source-to-entry routine",
        body: [
          "Transcription copies values from a source into a structured destination without changing their meaning. Use only the supplied fictional OFF-003 source files. Keep the source unchanged, make a working copy, set the field order before typing and work in small batches while the corresponding source row is easy to see.",
          "After a batch, compare each entered field with the matching source field. A second pass down a column or a simple comparison formula can reveal differences, but it does not replace checking what the source actually says. Count the records as well as checking values; a matching total alone does not prove that every row or field is correct. In a double-keying method, two people independently enter the same supplied fictional sample and compare their copies; this course introduces the idea without using or requesting real records.",
        ],
      },
      {
        heading: "Flag ambiguity; never invent a value",
        body: [
          "If a supplied practice value is missing, unclear or internally inconsistent, mark it as a query and ask the instructor. Do not fill a gap with a plausible guess, and do not change the source to make a copy appear to match. The S3 practice files are readable synthetic examples; there is no requirement to interpret handwriting, photographs, receipts or personal documents.",
          "Use a short query note that identifies the row or record and the field that needs review. Keep the question attached to the practice copy, not to a learner's personal information. Any example value used in class must remain fictional.",
        ],
      },
      {
        heading: "Compare source and entry values",
        body: [
          "Place the source field and its corresponding entered field in separate columns. In a spreadsheet that supports `EXACT`, a check such as `=EXACT(A2,B2)` returns TRUE for an exact match and FALSE when the two text values differ, including letter case or spaces. Change the cell references to the actual source and entry columns; do not compare a range with itself.",
          "Validation checks whether a value follows an agreed rule. Examples in the fictional files include a required sample label, a text placeholder of the stated length, an age within the exercise range, a city from the supplied list and a valid date. Validation helps catch some errors; it cannot confirm that an invented or incorrect source value is true.",
          "Reconcile row counts and any supplied totals as additional checks. Totals can help reveal some omissions or amount errors, but different errors can cancel each other or leave a total unchanged. Compare individual fields and record counts as well.",
        ],
      },
      {
        heading: "File naming and folders",
        body: [
          "Save practice work with a neutral course filename such as `2026-12-16-PracticeDataset-v1.xlsx`. Keep the source separate from the working file. Do not use a learner, family, organisation or client name, and do not upload course data to a personal cloud account.",
          "When the supplied instructions request a README, state the fictional file used, the checks performed and any open query. Do not label a practice sample as client work or use a course accuracy figure as proof of employment performance.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor uses `S3-supplier-form.md` and a local spreadsheet to model one safe transcription and comparison. All names, items, amounts and placeholder strings in the supplied form are invented.",
      steps: [
        {
          step: "Open the supplied form and create a copy",
          detail:
            "Show the 12-row fictional supplier form, identify its headers and save a separate working workbook. Do not add a real supplier or contact detail.",
        },
        {
          step: "Enter one row in a fixed order",
          detail:
            "Type a sample record field by field and keep the `080X…` placeholder as text. Demonstrate how a fixed order helps prevent skipped fields.",
        },
        {
          step: "Compare separate source and entry columns",
          detail:
            "Use a cell-by-cell source comparison or `EXACT` formula with distinct source and entry references. Explain what a TRUE and FALSE result means.",
        },
        {
          step: "Apply a validation rule",
          detail:
            "Demonstrate one local rule from the exercise, such as an allowed city list or a length check on a fictional placeholder. Explain that validation checks format, not truth.",
        },
        {
          step: "Flag a query without guessing",
          detail:
            "Use a practice example with a missing or uncertain field. Add a query marker in the copy and show how to ask the instructor while leaving the source unchanged.",
        },
        {
          step: "Save the file safely",
          detail:
            "Use the `YYYY-MM-DD-PracticeDataset-vN` convention and verify that neither the source nor the filename contains a learner or real organisation name.",
        },
      ],
    },
    practice: {
      title: "Transcribe and verify fictional records",
      brief:
        "Enter the 12 rows in `S3-supplier-form.md` into a separate workbook. Then compare the supplied 12-row clean reference with the gauntlet copy and locate or flag its ten planted defects.",
      steps: [
        "Create a new workbook and save it as a neutral fictional practice file.",
        "Enter the 12 rows from `S3-supplier-form.md` in a fixed field order; keep placeholder values as text.",
        "Compare the entry against the source using separate source and entry columns.",
        "Open `S3-practice-records-source.csv` and `S3-practice-records-gauntlet.csv` as copies.",
        "Use the stated validation rules to locate or flag the ten planted defects.",
        "Record the row count, checks used and any question; do not invent a correction.",
        "Save the source, working copy and short README separately using fictional filenames.",
      ],
      standard:
        "All 12 form rows are checked against their source; the ten planted gauntlet defects are located or explicitly flagged; the original files remain unchanged; and the learner does not guess missing values.",
    },
    pitfalls: [
      {
        problem: "The source and entry ranges are accidentally the same",
        fix: "Keep the source and entered values in distinct columns and verify the cell references before using `EXACT`.",
      },
      {
        problem: "A validation rule is treated as proof that a value is true",
        fix: "Explain that a rule checks format or range only; compare the value against the supplied source as well.",
      },
      {
        problem: "A missing or inconsistent practice value is guessed",
        fix: "Mark a query, keep the source unchanged and ask the instructor.",
      },
      {
        problem: "A total match is treated as proof that every field is correct",
        fix: "Check counts and corresponding values too. Different errors can cancel or leave a total unchanged.",
      },
      {
        problem: "A real form or record is brought in to make practice easier",
        fix: "Stop and use only the supplied synthetic files. No personal, school, health, staff, customer or business records are needed.",
      },
    ],
    safetyNotes: [
      "Use only the supplied fictional S3 form and CSV files; do not bring, photograph or upload source records.",
      "Do not use personal accounts or real learner, family, staff, customer or organisation details.",
      "Keep source files unchanged and store learner marks only in the access-controlled academy system.",
    ],
    expertNotes: [
      "The supplied S3 form has 12 fictional rows; the validation gauntlet has ten planted field defects against its clean 12-row reference.",
      "The public practice files are not a secure live exam bank. Do not use the published key or source unchanged for a high-stakes assessment.",
      "Avoid presenting a checksum or multiple-of-nine pattern as proof of the cause of an error; use counts and cell-level comparison to investigate discrepancies.",
    ],
    vocabulary: [
      { term: "Transcription", meaning: "Copying a value from a supplied source into a structured destination." },
      { term: "Validation", meaning: "A rule that checks whether a value follows an expected type, length, range or list." },
      { term: "EXACT", meaning: "A spreadsheet comparison function that tests whether two values match exactly." },
      { term: "Query", meaning: "A clearly marked uncertainty referred to the instructor rather than guessed." },
      { term: "Reconciliation", meaning: "An additional comparison of counts or totals; it does not prove every field is correct." },
      { term: "Source copy", meaning: "The supplied file retained unchanged while edits are made in a separate working copy." },
    ],
    homework: [
      {
        task: "Repeat the supplied fictional transcription",
        detail:
          "Use a fresh copy of `S3-supplier-form.md` to practise one verification pass. Do not use real bills, receipts, forms, handwriting or records.",
      },
      {
        task: "Complete the filename-rescue exercise",
        detail:
          "Rename the 15 invented examples in `S3-filename-rescue.md` using the course convention. Keep filenames neutral and use no learner, client or organisation names.",
      },
      {
        task: "Write a validation note",
        detail:
          "Describe one rule that would catch a planted defect in the supplied gauntlet and one kind of error that rule cannot detect.",
      },
    ],
    rubric: [
      {
        criterion: "Transcription fidelity",
        passing: "Enters the supplied fictional rows and compares them with the source.",
        excellent: "Uses a fixed field order and identifies every mismatch without altering the source.",
      },
      {
        criterion: "Validation and queries",
        passing: "Uses at least one relevant rule and flags uncertain values.",
        excellent: "Locates or flags all ten planted defects and explains what the chosen rules can and cannot establish.",
      },
      {
        criterion: "Safe file handling",
        passing: "Keeps the source unchanged and uses a neutral filename.",
        excellent: "Maintains separate source and working copies and submits no real personal or business data.",
      },
    ],
    faqs: [
      {
        q: "Do I need a handwritten source or a real receipt?",
        a: "No. All practice uses the supplied fictional form and CSV files. Do not bring or photograph personal, family, school, health, staff, customer, financial or business records.",
      },
      {
        q: "What does `EXACT` check?",
        a: "It compares two separate values and returns TRUE when they match exactly or FALSE when they differ, including case or spaces. It does not determine which value is correct; compare both with the supplied source.",
      },
      {
        q: "Does a matching total prove every record is right?",
        a: "No. Different errors can cancel one another or leave a total unchanged. Check record counts and compare individual fields as well.",
      },
      {
        q: "Can I use my Google account to upload the practice files?",
        a: "No personal account or upload is required. Local Excel is the primary class tool. Google Sheets is optional only through an academy-approved account and only with fictional data.",
      },
    ],
  },

  "accuracy-and-speed-practical": {
    summary:
      "This proposed 105-minute S4 lesson uses a fixed 200-cell fictional accuracy test with a gate of at least 196 correct. A separate five-minute speed sample is reported with its method and has no pass threshold; the 500-record fictional portfolio cleanup is non-timed and due within seven days.",
    objectives: [
      "Complete the fixed 40-record, five-field Block A entry test and calculate its accuracy",
      "Apply the proposed ≥196/200 accuracy gate without rounding a lower result up",
      "Record the five-minute speed sample and its method without treating speed as a gate",
      "Explain why a total check does not prove every field is correct",
      "Complete a separate non-timed fictional cleanup portfolio and anonymous report",
      "Describe the draft status and limitations of the course practice result",
    ],
    blocks: [
      {
        heading: "The fixed accuracy test",
        body: [
          "Block A uses `S4-accuracy-test-source.csv`: 40 fictional records with five scored fields each, for a fixed denominator of 200 cells. Accuracy is `correct cells ÷ 200 × 100`. At least 196 cells must be correct (≥98%, no more than four errors). Do not round a lower score up; one reassessment is available within two weeks. The source is intended to be legible; if an unexpected ambiguity appears, flag it and ask the assessor rather than guessing.",
          "The result is a course measurement on this fixed sample. It is not a universal industry standard, an employment credential or proof of performance on client records. Keep the source unchanged and do the work in a separate copy. The answer key is visible in the public practice pack, so these files are not secure live-assessment material.",
        ],
      },
      {
        heading: "A separate report-only speed sample",
        body: [
          "Block B uses `S4-speed-sample.txt` for five minutes. Record the elapsed time, count the characters entered correctly against the fixed passage (including spaces and punctuation) and state the method. One possible gross WPM calculation is `correct characters ÷ 5 ÷ elapsed minutes`; this figure is for learning only. There is no WPM, records-per-hour or other speed pass threshold.",
          "Do not combine the speed sample with the Block A accuracy denominator. Do not use a speed result to excuse an accuracy error or to imply a future work rate.",
        ],
      },
      {
        heading: "A separate non-timed portfolio task",
        body: [
          "The `GraceStores-dump-500.csv` exercise is a separate fictional portfolio cleanup due within seven days. It contains 500 nonblank data records plus a planted blank row; the sample includes duplicate rows and formatting/type issues. Work from a copy, remove the planted duplicates, standardise fields, document questions and report row counts and checks.",
          "This cleanup is not a 90-minute exam and is not performed during the 20-minute timed Block A/B. Label the output as fictional course practice. Do not represent it as client work, a credential or a guarantee of employment performance.",
        ],
      },
      {
        heading: "Assessment map and 105-minute classroom plan",
        body: [
          "The proposed course assessment map is knowledge checks 10%, workbook 25%, A1 fictional cleaned register 15%, the final assessment package F1–F7 40%, and a separate show-and-tell 10%. The 40-point F1–F7 package includes the Block A gate, Block B method/reporting and portfolio checks; the 500-record portion remains non-timed and due within seven days. The show-and-tell uses a guided-practice error, not the scored Block A source.",
          "The proposed 105-minute S4 wave is: 0–10 review and warm-up; 10–25 teaching; 25–45 instructor demonstration; 45–70 guided practice; 70–90 Block A (15 minutes) and Block B (five minutes); 90–100 five one-minute show-and-tells plus KC4 feedback; 100–105 close and portfolio instructions. Cap a station at five learners. A 15-learner cohort needs three waves or three staffed parallel stations, each with the full 105 minutes.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor demonstrates the method using a short section of the fictional practice source, then models the separate speed calculation and explains the non-timed portfolio. Do not reveal or use a secure live assessment key in this public practice lesson.",
      steps: [
        {
          step: "Prepare a working copy",
          detail:
            "Open `S4-accuracy-test-source.csv`, confirm 40 records and five scored fields, then create a separate workbook without changing the source.",
        },
        {
          step: "Enter a short sample",
          detail:
            "Type the first few fictional rows in the stated field order and compare each entered cell with the public practice key after the demonstration attempt.",
        },
        {
          step: "Calculate the accuracy gate",
          detail:
            "Count correct cells out of 200 and calculate `correct ÷ 200 × 100`. Explain that 196 is the minimum and lower percentages are not rounded up.",
        },
        {
          step: "Report speed separately",
          detail:
            "Use a short practice passage to demonstrate elapsed time and the stated character-count formula. Make clear that there is no pass threshold for speed.",
        },
        {
          step: "Explain the portfolio boundary",
          detail:
            "Show `GraceStores-dump-500.csv` as a separate non-timed exercise due within seven days; explain that it is fictional practice, not client work.",
        },
      ],
    },
    practice: {
      title: "Fixed accuracy practice, report-only speed and separate portfolio",
      brief:
        "During a proposed 105-minute S4 wave, complete the 15-minute Block A test on the fixed 200-cell fictional source, then the separate five-minute speed sample. Later, complete the 500-record fictional cleanup as non-timed portfolio work due within seven days.",
      steps: [
        "Keep the source files unchanged and work independently in a separate copy.",
        "For Block A, enter 40 records × five fields in 15 minutes; compare 200 scored cells with the practice key.",
        "Record the correct-cell numerator, fixed denominator 200, percentage and gate result; do not round up.",
        "For Block B, enter the fixed text sample for five minutes and record elapsed time, correct characters and calculation method.",
        "Record speed as a learning measure only; do not apply a speed pass threshold.",
        "Use a guided-practice error, not the scored Block A source, for the one-minute show-and-tell.",
        "Within seven days, clean a copy of `GraceStores-dump-500.csv`, document duplicates and checks, and complete the anonymous report template.",
      ],
      standard:
        "Block A is scored against exactly 200 cells with a gate of at least 196 correct; Block B reports its method without a speed gate; the 500-record cleanup is completed separately as non-timed fictional portfolio work; no real records or invented values are submitted.",
    },
    pitfalls: [
      {
        problem: "A score below 196 is rounded up to pass",
        fix: "Record the correct numerator out of 200 and apply the gate exactly; do not round a lower result up. Follow the proposed reassessment procedure if needed.",
      },
      {
        problem: "The speed result is treated as a pass condition",
        fix: "Record the method and result only. There is no WPM or records-per-hour threshold.",
      },
      {
        problem: "The 500-record cleanup is described as a timed test",
        fix: "Keep it separate from Blocks A and B. It is non-timed portfolio work due within seven days.",
      },
      {
        problem: "The public key is used as a secure exam key",
        fix: "It is public practice material. An authorised live assessment requires a fresh access-controlled version after review and approval.",
      },
      {
        problem: "A learner presents a real form or client file during show-and-tell",
        fix: "Use one error from guided fictional practice only; no real records or personal details are allowed.",
      },
    ],
    safetyNotes: [
      "Use only the supplied fictional OFF-003 practice files; do not bring or submit real records.",
      "Keep Block A source and key unchanged; the published practice key is not secure live-assessment material.",
      "Store marks in the access-controlled academy system, not this public repository.",
    ],
    expertNotes: [
      "Block A has exactly 200 scored cells; the ≥196 gate is fixed and independent of Block B speed.",
      "Block B's gross WPM example is `correct characters ÷ 5 ÷ elapsed minutes`; document the method and do not score the speed value against a threshold.",
      "The 500-record portfolio file has 500 nonblank records plus one blank row to remove. Portfolio work is not part of the 15-minute accuracy block or the five-minute speed sample.",
      "S4 has a 105-minute schedule per wave with a maximum of five learners per assessor/station. Do not attempt to run one 15-person station in 105 minutes.",
    ],
    vocabulary: [
      { term: "Scored cell", meaning: "One field compared against the fixed Block A practice key." },
      { term: "Accuracy gate", meaning: "At least 196 correct cells out of 200 (≥98%) on the fixed course practice test." },
      { term: "Report-only speed", meaning: "A timed practice result whose method is recorded but has no pass threshold." },
      { term: "Portfolio task", meaning: "A separate non-timed fictional cleanup due within seven days." },
      { term: "Show-and-tell", meaning: "A separate one-minute explanation of an error from guided fictional practice." },
      { term: "Public practice key", meaning: "An answer key visible in the repository; it is not secure live-exam material." },
    ],
    homework: [
      {
        task: "Complete the non-timed fictional cleanup",
        detail:
          "Within seven days, use a copy of `GraceStores-dump-500.csv` to remove planted duplicates, standardise fields, record the nonblank rows in/out and checks, and complete `accuracy-report-template.md`. Do not add legal names or contact details.",
      },
      {
        task: "Review your practice report",
        detail:
          "Check that the Block A denominator is 200, the gate is at least 196 correct, and any speed result states its method without claiming a pass threshold or future work rate.",
      },
    ],
    rubric: [
      {
        criterion: "Block A accuracy",
        passing: "Records the numerator and denominator correctly and meets the ≥196/200 gate after any permitted reassessment.",
        excellent: "Reports the exact count and percentage without rounding or overstating what the result means.",
      },
      {
        criterion: "Block B reporting",
        passing: "Records elapsed time, correct characters and the calculation method.",
        excellent: "Separates the report-only speed result from the accuracy gate and makes no performance guarantee.",
      },
      {
        criterion: "Portfolio cleanup",
        passing: "Completes the fictional cleanup outside the timed test and documents row counts and checks.",
        excellent: "Preserves the source, handles planted duplicates, standardises fields and flags questions clearly.",
      },
      {
        criterion: "Safe interpretation",
        passing: "Labels all outputs as fictional course practice.",
        excellent: "Explains that the public practice result is not client work, a credential or a universal standard.",
      },
    ],
    faqs: [
      {
        q: "What exactly is the Block A pass gate?",
        a: "At least 196 correct out of 200 scored cells (≥98%, no more than four errors). The denominator is fixed at 200. Do not round a lower result up.",
      },
      {
        q: "Is there a minimum WPM or records-per-hour score?",
        a: "No. The five-minute speed sample is reported with its calculation method for learning only; speed has no pass threshold and does not replace the accuracy gate.",
      },
      {
        q: "Is the 500-record cleanup part of the timed test?",
        a: "No. It is a separate, non-timed fictional portfolio task due within seven days. It is not a 90-minute exam or part of the 20-minute Block A/B sitting.",
      },
      {
        q: "Can I show this file to an employer as client work?",
        a: "No. Label it as fictional course practice. The result is a classroom measure on a fixed sample, not a client reference, employment credential or guarantee of future performance.",
      },
      {
        q: "Is this approved for live assessment?",
        a: "No. The v1.1 package is a proposed draft pending independent review, pilot and approval. The published practice key is not secure; any authorised live version needs fresh access-controlled materials.",
      },
    ],
  },
};
