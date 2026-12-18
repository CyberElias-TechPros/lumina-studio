# CEA Lesson Note — Session 4: Excel Fundamentals

| Field       | Value                                          |
| ----------- | ---------------------------------------------- |
| Document ID | CEA-ACA-NOTE-OFF-002-S4                        |
| Version     | 1.1 (proposed)                                            |
| Status  | Draft — not approved for delivery; independent review and pilot pending |
| Course      | CEA-OFF-002 · Week 2 · Session 4 · 105 minutes |
| Effective   | 2026-11-16                                     |

**Session timing (105 minutes)**

| Time | Activity |
| --- | --- |
| 0–10 | Check-in and retrieval (S3: Professional Documents) |
| 10–25 | Topic and key concepts |
| 25–45 | Instructor demonstration |
| 45–70 | Guided practice |
| 70–90 | Independent practice |
| 90–100 | Knowledge check and feedback |
| 100–105 | Summary and exit |

**1 — Outcomes**
Explain workbook vs worksheet; navigate rows, columns, cells, ranges; understand cell references;
enter and edit data; format cells (number, date, currency, borders, widths, heights); write basic
formulas; use SUM, AVERAGE, MIN, MAX, COUNT.

**2 — Prerequisites**
Sessions 1–3 (documents side). Typing of numbers expected. No formulas background assumed.

**3 — Introduction**
Word tells the story; Excel does the arithmetic. The same expenses sheet that took Grace Stores 45
minutes by calculator with mistakes now takes 3 minutes with formulas that cannot be wrong. Every
shop, salon, school and NGO in Port Harcourt runs on spreadsheets — today you learn the grammar.

**4 — Key concepts**
Workbook (.xlsx, many sheets — tabs at bottom) vs worksheet; cell address (B7 = column B row 7);
ranges (B2:B20); active cell, Name Box, formula bar; data types (text, numbers, dates — Excel stores
dates as serials); number formats (General, Number 2dp, Currency ₦, Percentage 1dp, Date DD/MM/YYYY);
raw vs formatted (₦1,500 vs 1500 — same number); borders & fills for structure; column width/row
height (double-click border to autofit); formulas always start `=`; SUM(range), AVERAGE(range),
MIN(range), MAX(range), COUNT(range); cell references update when you drag the fill handle.

**5 — Demonstration**
Build a sales sheet live for Grace Stores: columns A date, B item, C qty, D unit price, E line total
(=C2*D2); SUM for column E; AVERAGE of qty; MAX/MIN of line totals; format E as Currency ₦; dates
as DD/MM/YY; autofit columns; border the table; freeze top row (View → Freeze). Save as
`sales-2026-11.xlsx`.

**6 — Guided practice**
Students open `GraceStores-sales.xlsx` from the fictional practice pack (use the first 8 data rows for this guided task). They verify
cell by cell: data types, formatting, formulas and autofit. Instructor circulates; everyone ends with
a working total. The file is also printable if the lab has no individual screen.

**7 — Independent practice**
Use at least 10 fictional rows from `GraceStores-sales.xlsx` or the supplied practice card; add one
SUM, one AVERAGE and one MIN or MAX; format currency where appropriate; save to `CEA-2026\Office\`.

**8 — Real-world example**
A fictional catering business replaces rough estimates with a checked spreadsheet and catches a
calculation discrepancy. Formulas recalculate consistently, but they can still be wrong; check the
inputs, ranges and results before relying on them.

**9 — Knowledge check 4**

1. Workbook vs worksheet? 2. Cell C7 means? 3. Which symbol starts a formula?
4. What does Currency format show that General doesn't? 5. Write the formula for the total of cells E2 to E11.

**10 — Common mistakes**
Forgetting the `=`; typing ₦ into a number and getting text (let the format add it); blaming Excel
for #VALUE! — it means the cell holds text where a number was expected; merged cells breaking
references — avoid merge, use Center Across Selection; deleting with Backspace before weak formulas
(always click the cell, read the formula bar).

**11 — Summary**
Workbook>sheet>cell>range. Formats make numbers readable — don't type symbols. Formulas start with
= and update when dragged. SUM/AVERAGE/MIN/MAX/COUNT cover 90% of beginner needs.

**12 — Assignment**
A2 begins as a formative plan using the supplied fictional Grace Stores one-week expense dataset.
Outline the table, live SUM and one suitable chart; do not use personal spending. Final A2 is due at
S5 and is worth 7.5% total.

**13 — Reflection**
Formulas click slowly for some; that is normal. By S5 you sort, filter and chart — by S6 you present.

**Control:** CEA-ACA-NOTE-OFF-002-S4 · v1.1 (proposed) · © CEA.
