import type { SessionLecture } from "../types";

export const microsoftOfficeExcelLessons: Record<string, SessionLecture> = {
  "excel-fundamentals": {
    summary:
      "Excel is not a grid of boxes — it is a calculation engine that happens to look like a grid. This session builds the mental model: workbooks, worksheets, cells and references, then data entry, number formatting, and the five functions that do most real-world work.",
    objectives: [
      "Explain the difference between a workbook, a worksheet and a cell",
      "Read and write cell references such as B7 or D2:D40",
      "Enter and edit data correctly, including dates, currency and text",
      "Format cells, set number formats, and adjust column widths and row heights",
      "Write formulas using cell references rather than typed numbers",
      "Use SUM, AVERAGE, MIN, MAX and COUNT and choose the right one",
    ],
    blocks: [
      {
        heading: "The mental model: everything has an address",
        body: [
          "A **workbook** is the file itself (the .xlsx). Inside it are **worksheets** — the tabs along the bottom, three by default. Each worksheet is a grid of **cells**, and every cell has an address made from its column letter and row number: the cell where column C meets row 12 is C12. A **range** is a rectangular block of cells written with a colon: C12:C20 means every cell from C12 down to C20. The **active cell** is the one with the dark border, and its address appears in the Name Box at top-left. The **formula bar** above the grid shows what is actually inside the active cell — which matters enormously, because a cell displaying '₦45,000' might contain the number 45000 formatted as currency, or the text string '₦45,000' which cannot be calculated. Look at the formula bar to know the truth.",
          "Once you see Excel this way, everything else follows. You are never 'typing in boxes'; you are storing values at addresses and then referring to those addresses in formulas. That indirection is the whole reason spreadsheets are useful: change one input and every calculation that references it updates instantly.",
        ],
      },
      {
        heading: "Data entry: the rules that prevent broken sheets",
        body: [
          "The most important rule in Excel is: **one fact per cell**. Keep a fictional name and a placeholder phone field in separate columns; do not enter real contact details for practice. Never type '₦45,000' as text; type 45000 and format it as currency. Avoid blank rows in the middle of a list because they can interrupt range selection. Avoid merged cells in data tables because they interfere with sorting, filtering and formulas; merge only for display headings.",
          "Dates deserve particular care because of format confusion. Type dates in an unambiguous form and let formatting handle display. Excel stores recognised dates as serial numbers, so it can calculate differences. Alignment is only a default and can be changed; do not use it alone to identify data types. Check the formula bar or test a cell with `=ISNUMBER(A2)` when unsure.",
          "Editing: double-click a cell or press F2 to edit inside it. Press Enter to commit and move down, Tab to commit and move right, Escape to abandon the edit. Ctrl+; inserts today's date. Ctrl+' copies the formula from the cell directly above; check the formula bar because relative references adjust when copied.",
        ],
      },
      {
        heading: "Formatting: number formats, borders and dimensions",
        body: [
          "Number formatting changes how a value **displays** without changing what it **is**. The same number 45000 can show as 45000, 45,000, ₦45,000, 45000.00 or 4.5E+04 depending on format. Home → Number Format dropdown gives you General, Number, Currency, Accounting, Date, Percentage and Text. Use Accounting for financial columns because it aligns the currency symbol at the left of the cell and negatives in brackets, which is what Nigerian financial statements use. Use Percentage when the underlying value is a decimal (0.15 displays as 15%).",
          "The trap: formatting does not change the stored value. If a cell holds 45000.678 and you format it to zero decimals, it displays 45001 but any formula using it still uses 45000.678. When displayed totals do not add up to the sum of displayed rows, this is almost always why. Use ROUND() in the formula when the rounded value is the real business value.",
          "Then the visual layer: **borders** (Home → Borders) draw lines around cells — Excel's faint gridlines never print, so if you want lines on paper you must add borders. **Column width** is adjusted by double-clicking the boundary between column headers to auto-fit, or dragging it manually. **Row height** works the same way. **Wrap Text** makes long content flow onto multiple lines within its cell, and after enabling it you usually need to auto-fit the row height. Finally, **Freeze Panes** (View → Freeze Panes) locks your header row and first column in place so a long list stays readable as you scroll — set this on every table longer than a screen.",
        ],
      },
      {
        heading: "Formulas: the point of the whole exercise",
        body: [
          "Every formula begins with `=`. What follows can be arithmetic (`=B2*C2`), a function (`=SUM(B2:B20)`), or a mix. The critical discipline is that you reference cells, not values. A typed rate such as `=B2*0.15` is hard to update consistently; a later session shows how to store a fixed input in a cell and lock its reference.",
          "Operators in order of precedence: parentheses first, then exponent `^`, then multiplication and division `*` `/`, then addition and subtraction `+` `-`. Use parentheses liberally; `=(B2+C2)*0.15` and `=B2+C2*0.15` give completely different answers and only one of them is what you meant.",
          "The five functions that carry most everyday work: **SUM** adds a range (`=SUM(D2:D40)`); **AVERAGE** computes the mean (`=AVERAGE(D2:D40)`); **MIN** and **MAX** return the smallest and largest values; **COUNT** counts cells containing numbers — note the difference from **COUNTA**, which counts any non-empty cell including text. Choosing COUNT when you meant COUNTA, or the reverse, is one of the most common beginner errors. All of these ignore empty cells and text within the range, which is usually what you want but occasionally is not.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor builds a fictional Grace Stores sales sheet live, from a blank workbook to a formatted, formula-driven sheet with totals.",
      steps: [
        {
          step: "Set up the table structure",
          detail:
            "Rename Sheet1 to 'Sales Practice'. In row 1 type headers: Date, Item, Qty, Unit Price, Line Total. Row 1 is headers; data starts in row 2. Use the supplied fictional Grace Stores sales rows.",
        },
        {
          step: "Enter eight fictional sales rows",
          detail:
            "Use eight invented rows from `GraceStores-sales.xlsx`: date, item, quantity and unit price. Do not enter personal spending or real customer information. Type numbers without currency symbols; check values in the formula bar or with ISNUMBER.",
        },
        {
          step: "Demonstrate the one-fact-per-cell rule",
          detail:
            "Use a fictional item and a placeholder identifier to demonstrate one fact per cell; do not put a real person's contact information in the workbook.",
        },
        {
          step: "Format the amount column as currency",
          detail:
            "Select D2:D9, Home → Number Format → Accounting, choose the Naira symbol and 2 decimal places. Show that formatting changes display, not the stored value.",
        },
        {
          step: "Auto-fit columns and wrap the description",
          detail:
            "Double-click the boundary between column B and C headers to auto-fit. Select the Description column, click Wrap Text, then auto-fit the row heights by selecting all rows and double-clicking a row boundary.",
        },
        {
          step: "Add borders and freeze the header",
          detail:
            "Select A1:E9, Home → Borders → All Borders. Then View → Freeze Panes → Freeze Top Row. Scroll down and show that the headers stay visible.",
        },
        {
          step: "Write the SUM formula",
          detail:
            "In E2 type `=C2*D2`; drag the fill handle down to E9. Explain that the copied formula changes to `=C3*D3` because those references are relative. In E10 type `=SUM(E2:E9)` and label D10 'Total'.",
        },
        {
          step: "Add summary functions",
          detail:
            "Below the total, use `=AVERAGE(E2:E9)`, `=MIN(E2:E9)`, `=MAX(E2:E9)` and `=COUNT(E2:E9)` in separate cells. Label each result and explain what it describes in this fictional dataset.",
        },
        {
          step: "Change an input and verify recalculation",
          detail:
            "Change the quantity in C2. Confirm E2 and the SUM total update. If they do not, inspect the formula and range before changing anything else.",
        },
        {
          step: "Save and print",
          detail:
            "Save as `Session-04_GraceStores-Practice.xlsx`. Page Layout → set to fit one page wide, then Ctrl+P to preview. Export a PDF copy of the fictional sheet.",
        },
      ],
    },
    practice: {
      title: "Fictional Grace Stores sales sheet",
      brief:
        "Build a formula-driven sheet from the supplied fictional sales dataset. Use no learner, family, customer or business records. Add SUM, AVERAGE and MIN or MAX.",
      steps: [
        "Use headers: Date, Item, Qty, Unit Price, Line Total.",
        "Enter at least ten supplied fictional rows with correct data types.",
        "Calculate Line Total with `=C2*D2` and fill down; format Unit Price and Line Total as Naira accounting format.",
        "Auto-fit columns, add borders and freeze the header row.",
        "Add a Total row using SUM.",
        "Add AVERAGE, MIN, MAX and COUNT rows with labels.",
        "Optional extension after the core work: try a share-of-total formula if the instructor has introduced fixed references; this is not assessed in Session 4.",
        "Change one quantity and confirm dependent figures update.",
        "Save the .xlsx; use print preview to check pagination and readability, then export and inspect a PDF copy.",
      ],
      standard:
        "The fictional rows use formulas that reference cells, the header row is frozen, and changing an input updates the relevant total. Verify values in the formula bar rather than relying on alignment alone.",
    },
    pitfalls: [
      {
        problem: "A number is left-aligned and formulas ignore it",
        fix: "Excel read it as text, usually because of a leading apostrophe, a space, or a currency symbol typed by hand. Retype it as a plain number, or select the range and use Data → Text to Columns → Finish to force conversion.",
      },
      {
        problem: "SUM returns 0 or less than expected",
        fix: "There is text in the range, or the range does not cover the cells you think it does. Click the SUM cell and look at the coloured outline Excel draws around the referenced range — it shows you exactly what is included.",
      },
      {
        problem: "Your displayed total does not equal the sum of the displayed rows",
        fix: "Display rounding. The cells hold decimals but show whole numbers. Use =ROUND(value, 2) in the formula if the rounded figure is the true business value.",
      },
      {
        problem: "Sorting scrambles your data",
        fix: "You sorted one column instead of the whole table. Always select the entire data range (or click any cell and let Excel detect the region) before sorting, and confirm 'Expand the selection' when Excel asks.",
      },
      {
        problem: "Merged cells break your formulas",
        fix: "Unmerge. A merged cell occupies multiple addresses but stores its value in only the top-left one, so formulas referencing the others return empty. Use 'Centre Across Selection' in Format Cells → Alignment if you want the visual effect without the damage.",
      },
      {
        problem: "You typed a formula and the cell shows the text instead of the result",
        fix: "The cell is formatted as Text. Change the format to General, then double-click the cell and press Enter to re-evaluate it.",
      },
    ],
    expertNotes: [
      "Learn Ctrl+arrow keys immediately. Ctrl+Down jumps to the last populated cell in a column, Ctrl+Right to the last in a row. Add Shift to select everything in between. This is how professionals navigate 5,000-row sheets, and it takes one afternoon to become automatic.",
      "Convert a well-formed fictional practice range into an Excel Table (Ctrl+T). You get banded rows, filter buttons, automatic expansion and structured references like Table1[Amount].",
      "Optional extension: name a fixed input cell in the supplied fictional sheet, then use that name in a formula. This is not required for sign-off.",
      "Press Ctrl+` (the backtick) to toggle formula view, which shows every formula in the sheet instead of results. It is a fast way to audit a spreadsheet and check the supplied fictional practice file before sharing it.",
    ],
    vocabulary: [
      {
        term: "Workbook / worksheet",
        meaning:
          "The workbook is the file; worksheets are the tabs inside it. Every sheet has its own independent grid.",
      },
      {
        term: "Cell reference",
        meaning:
          "A cell's address, written column letter then row number — C12, or a range like C12:C20.",
      },
      {
        term: "Formula bar",
        meaning:
          "The bar above the grid showing the true contents of the active cell, revealing whether a value is a number, a date or text.",
      },
      {
        term: "Number format",
        meaning:
          "How a value is displayed without changing the stored value — currency, percentage, date, decimals.",
      },
      {
        term: "Accounting format",
        meaning:
          "A number format that left-aligns the currency symbol and shows negatives in brackets; the standard for financial statements.",
      },
      {
        term: "Freeze panes",
        meaning: "Locking header rows or columns in place so they remain visible while scrolling.",
      },
      {
        term: "Fill handle",
        meaning:
          "The small square at a cell's bottom-right corner used to copy formulas or continue a series by dragging.",
      },
      {
        term: "COUNT vs COUNTA",
        meaning:
          "COUNT counts cells containing numbers; COUNTA counts any non-empty cell including text.",
      },
    ],
    homework: [
      {
        task: "Practise on the supplied fictional expense rows",
        detail:
          "Use `GraceStores-expenses.xlsx` to total, average and identify the largest category. Do not record personal or family spending for class or homework.",
      },
      {
        task: "Practise cell references until they are automatic",
        detail:
          "On paper, write the addresses of ten cells the instructor calls out, and write the range notation for five blocks. Then do it in Excel against the clock.",
      },
      {
        task: "Build a class attendance sheet",
        detail:
          "Create a sheet with invented learner labels (Learner 01, Learner 02, etc.) and five fictional session dates. Use COUNT to total attendance; do not include real student names or attendance records.",
      },
      {
        task: "Diagnose a copy of the fictional practice sheet",
        detail:
          "On the supplied fictional data, deliberately enter a word in a numeric practice cell and insert a blank row in a copy of the sheet. Observe what SUM and COUNT do, then restore the clean file.",
      },
    ],
    rubric: [
      {
        criterion: "Data structure",
        passing: "One fact per cell, headers in row 1, no blank rows inside the data.",
        excellent:
          "Uses an Excel Table or named ranges, no merged cells in data, and consistent data types throughout.",
      },
      {
        criterion: "Data types",
        passing: "Amounts are real numbers, dates are real dates.",
        excellent:
          "Can inspect the formula bar or use ISNUMBER to verify a numeric/date value and explain date serial numbers; alignment alone is not proof.",
      },
      {
        criterion: "Formatting",
        passing: "Currency format applied, borders added, columns sized.",
        excellent:
          "Accounting format, frozen header, wrapped text with fitted rows, and a print setup that fits one page.",
      },
      {
        criterion: "Formulas",
        passing: "SUM, AVERAGE, MIN, MAX and COUNT return correct results.",
        excellent:
          "Uses cell references rather than typed values, understands relative referencing when filling, and can explain why a formula result changed.",
      },
    ],
    faqs: [
      {
        q: "Should I learn Excel or Google Sheets?",
        a: "Learn Excel first. It is what Nigerian employers specify, what government and bank forms assume, and it has the deeper feature set. Google Sheets is nearly identical in concept and you will pick it up in an afternoon once you know Excel — the formulas, references and formatting logic are the same.",
      },
      {
        q: "Why does Excel keep changing my phone numbers into scientific notation?",
        a: "It is treating the number as a numeric value and abbreviating a long one. Format the column as Text **before** typing, or prefix the entry with an apostrophe ('080X XXX XXXX). Phone numbers, account numbers and ID numbers are identifiers, not quantities — they should always be text so leading zeros survive.",
      },
      {
        q: "What is the difference between =SUM(A1:A10) and =A1+A2+A3...?",
        a: "They give the same answer today and behave completely differently tomorrow. The range version automatically adapts if you insert a row inside it; the typed-out version does not, and silently omits the new row. Always use the range version.",
      },
      {
        q: "How do I stop Excel from auto-completing my entries?",
        a: "File → Options → Advanced → untick 'Enable AutoComplete for cell values'. AutoComplete copies patterns from the column above, which is helpful for categories and dangerous for names and amounts.",
      },
      {
        q: "My formula shows ###### instead of a number. What happened?",
        a: "Nothing is wrong with the formula — the column is too narrow to display the value. Double-click the column boundary to auto-fit. If a date shows #####, it means the date is negative, which means a subtraction produced an impossible date.",
      },
    ],
  },

  "practical-excel": {
    summary:
      "The core Excel skills that turn supplied fictional data into a report: sorting, filtering, Tables, one share-of-total percentage, relative references, one appropriate chart and print setup.",
    objectives: [
      "Sort data by one or several columns without scrambling rows",
      "Filter a list to answer a specific question",
      "Convert a range into an Excel Table and use its features",
      "Calculate a share-of-total percentage with an absolute reference",
      "Use relative and absolute references deliberately",
      "Choose and build the right chart — bar, pie or line",
      "Set up a spreadsheet to print cleanly",
    ],
    blocks: [
      {
        heading: "Sorting and filtering: asking questions of your data",
        body: [
          "**Sorting** reorders rows. Data → Sort lets you sort by one column, or add levels — sort by Category, then within each category by Amount descending. The rule that prevents disaster: always sort the whole table, never a single column. If Excel prompts 'Expand the selection', choose it. Sorting one column alone shuffles that column against the others and destroys the relationship between a name and its amount, which is a data-integrity failure you may not notice for weeks.",
          "**Filtering** hides rows that do not match a condition, leaving the data intact. Select the table, Data → Filter, and dropdown arrows appear on the headers. Tick boxes for exact values, or use Text Filters / Number Filters for conditions like 'greater than 50000' or 'contains church'. The status bar then shows the count and sum of visible cells only — which is how you answer 'what did we spend on transport this month' in three clicks. To clear, use Data → Clear; the data was never deleted, only hidden.",
        ],
      },
      {
        heading: "Tables, percentages and calculations",
        body: [
          "Select a well-formed data range and press **Ctrl+T** to convert it to an Excel Table. You gain filter buttons, banded rows, automatic expansion and structured references. Practice with the supplied fictional data.",
          "A percentage is a ratio; Excel stores 15% as 0.15. For a share of total, divide a row value by a fixed total (for example `=C2/$C$14`) and format the result as Percentage. Check that the same total is used in each row and that the result is sensible. Tax rates and tax advice are outside this course; do not use a practice formula as tax guidance.",
          "Optional extension after the assessed task: practise a discount or running-total formula with invented sample values. These extensions are not assessed and are not tax or accounting advice.",
        ],
      },
      {
        heading: "Relative, absolute and mixed references",
        body: [
          "This is the concept that separates people who use Excel from people who fight it. When you copy a formula, Excel adjusts its references **relative** to how far the formula moved. `=B2*C2` filled down one row becomes `=B3*C3` — usually exactly what you want. But if that formula refers to a fixed cell, like a VAT rate in E1, filling it down turns E1 into E2, E3, E4 and your calculation quietly breaks.",
          "The dollar sign locks a reference. `$E$1` never changes no matter where the formula is copied — that is an **absolute** reference. `$E1` locks the column but lets the row move; `E$1` locks the row but lets the column move — these are **mixed** references and they are what make cross-tabulation tables work. Press **F4** while the cursor is inside a reference to cycle through the four forms. Learn to reach for F4 without thinking: it is the single keystroke that prevents the most expensive category of spreadsheet error, the one where the numbers look plausible and are wrong.",
        ],
      },
      {
        heading: "Charts: choosing the right picture",
        body: [
          "Charts exist to answer a question faster than reading numbers can. Choose by the question, not by what looks attractive. **Bar and column charts** compare quantities across categories — spending by category, sales by branch. Use columns for few categories with short labels and horizontal bars when labels are long. **Pie charts** show parts of a whole and are only honest with five slices or fewer, clearly different values, and a total that genuinely sums to 100% — otherwise use a bar chart. **Line charts** show change over time and are the correct choice for anything with dates on the horizontal axis; a pie chart of monthly figures is meaningless because months are not parts of a whole.",
          "Build them from properly structured data: categories in one column, values in the adjacent column, headers in row 1. Select both, Insert → the chart type. Then do the three things beginners skip: give the chart a title that states the finding rather than the topic ('Transport was 34% of September spending', not 'Spending Chart'), add axis titles with units, and add data labels only where they help. Delete the legend if the categories are already labelled on the axis. Resize by dragging corners, never edges, or you distort the proportions.",
        ],
      },
      {
        heading: "Printing spreadsheets that fit",
        body: [
          "Spreadsheets print badly by default because they are wide. Fix it deliberately: Page Layout → Orientation → Landscape for wide tables; Scale → 'Fit All Columns on One Page' so nothing spills onto a second sheet; Margins → Narrow if needed; and Page Layout → Print Area → Set Print Area to print only the table rather than the empty grid. Print Titles (Page Layout → Print Titles → Rows to repeat at top) makes your header row appear on every printed page, which is essential for multi-page reports.",
          "Before printing anything, Ctrl+P and read the preview page by page. Check that no column is split across pages, that totals appear on the last page, and that gridlines and headers are on if you want them (Page Layout → Sheet Options → Print → tick Gridlines and Row & Column Headings). Then export a PDF and inspect it in a second viewer; PDF reduces reflow differences but still needs checking.",
        ],
      },
    ],
    demonstration: {
      intro:
        "Starting from the supplied fictional Grace Stores inventory file, the instructor builds a print-ready report fitted to one page wide, with a summary and one chart.",
      steps: [
        {
          step: "Convert to a table",
          detail:
            "Open `GraceStores-inventory.xlsx`, click in the 12-row fictional dataset, press Ctrl+T and confirm the range includes headers. Note the filter arrows and banded rows.",
        },
        {
          step: "Sort and filter to answer a question",
          detail:
            "Sort Current Stock to find low-stock items. Filter to show items below their reorder level, then clear the filter and confirm no row was deleted.",
        },
        {
          step: "Calculate one share-of-total percentage",
          detail:
            "In C14 enter `=SUM(C2:C13)`. In E2 enter `=C2/$C$14`, fill down and format as Percentage. Explain why every row must use the same fixed total.",
        },
        {
          step: "Validate the percentage column",
          detail:
            "Check that each percentage uses the same total cell, then change one fictional stock value and confirm the percentage and total respond. Tax-rate calculations are outside the assessed lesson.",
        },
        {
          step: "Build a column chart",
          detail:
            "Select Item and Current Stock from the summary, Insert → Column Chart. Give it a descriptive title and axis labels. This is the single required chart for the core task.",
        },
        {
          step: "Discuss optional chart comparisons",
          detail:
            "Optional extension only: compare a pie chart for a small parts-of-a-whole set; learners do not need to build a second chart for sign-off.",
        },
        {
          step: "Build a line chart from dated data",
          detail:
            "Optional extension only: discuss when a line chart is suitable for a time trend. No additional chart is required.",
        },
        {
          step: "Set up printing",
          detail:
            "Landscape, Fit All Columns on One Page, Print Titles set to row 1, print area set to the report block. Preview every page.",
        },
        {
          step: "Audit before sending",
          detail:
            "Ctrl+` to show all formulas. Read every one aloud and confirm each references what it should. Then export the PDF.",
        },
      ],
    },
    practice: {
      title: "Fictional inventory report",
      brief:
        "Produce a print-ready report from `GraceStores-inventory.xlsx`, fitted to one page wide: sort and filter the fictional rows, calculate one share-of-total percentage, build one appropriate labelled chart, and export a print-ready PDF. Written interpretation or a second chart is optional enrichment, not a pass requirement.",
      steps: [
        "Convert the raw data into an Excel Table.",
        "Sort by Current Stock and filter for items below their Reorder Level.",
        "Enter `=SUM(C2:C13)` in C14; enter `=C2/$C$14` in E2, fill down and format as Percentage.",
        "Optional extension: add a discount formula using invented values; this is not assessed.",
        "Create one bar or column chart that answers the supplied question; justify the choice.",
        "Give the chart a descriptive title and label its axes.",
        "Optional extension: write one or two sentences interpreting the result.",
        "Set landscape orientation, fit to one page wide, set the print area, preview and export a PDF.",
      ],
      standard:
        "The report is fitted to one page wide; its single chart matches the question; the share-of-total formula uses a fixed denominator; and the PDF opens for checking. Optional extensions are not required for sign-off.",
    },
    pitfalls: [
      {
        problem: "Sorting one column destroys the row relationships",
        fix: "Always sort the whole table. When Excel asks, choose 'Expand the selection'. If you use an Excel Table, this cannot happen.",
      },
      {
        problem: "Your percentage shares do not add to the expected total",
        fix: "Check that rows are mutually exclusive, the denominator uses the same fixed total in every row, and no item was omitted. Do not infer a business or tax conclusion from an unverified sheet.",
      },
      {
        problem: "A percentage share is unexpected",
        fix: "Check the numerator, fixed denominator, selected range and percentage format. Use the fictional practice data and ask the instructor before treating a result as a business conclusion.",
      },
      {
        problem: "A pie chart with twelve slices is unreadable",
        fix: "Group the small categories into 'Other' or switch to a bar chart sorted descending. If you cannot read the slices, the reader cannot either.",
      },
      {
        problem: "A trend over time was shown with a category chart",
        fix: "Use a line chart when the question is change over time; use a bar or column chart to compare separate categories. Choose for the question, not decoration.",
      },
      {
        problem: "The report prints across four pages and columns are split",
        fix: "Page Layout → Scale → Fit All Columns on One Page, set the print area, and set Print Titles to repeat the header row. Preview before printing.",
      },
    ],
    expertNotes: [
      'Optional extension: demonstrate SUMIF and COUNTIF on the supplied fictional dataset after the assessed sort/filter/chart task. They are not required for sign-off.',
      "Use Paste Special → Values when you have finished with a calculation and want to freeze the results. Copy, then right-click → Paste Special → Values. The formulas become static numbers, which prevents someone editing an input and silently changing your delivered report.",
      "Duplicate a worksheet (right-click the tab → Move or Copy → Create a copy) before making experimental changes. It costs nothing and it means you can always compare against the original — the spreadsheet equivalent of keeping a backup.",
      "Name your charts' source ranges and keep chart data adjacent to the chart. When a chart is built from a range on another sheet, nobody can audit it six months later. Keep the summary block visible next to the chart it feeds.",
    ],
    vocabulary: [
      {
        term: "Filter",
        meaning:
          "Temporarily hides rows that do not match a condition. Data is never deleted, only hidden.",
      },
      {
        term: "Excel Table",
        meaning:
          "A structured range (Ctrl+T) with automatic formatting, filters, expansion and structured references.",
      },
      {
        term: "Absolute reference",
        meaning:
          "A cell reference with dollar signs — $E$1 — that does not change when the formula is copied.",
      },
      {
        term: "Mixed reference",
        meaning: "A reference locking either the row or the column only, such as $E1 or E$1.",
      },
      {
        term: "SUMIF / COUNTIF",
        meaning: "Functions that total or count only the rows matching a condition.",
      },
      {
        term: "Data labels",
        meaning:
          "Values printed directly on chart elements so the reader does not have to estimate from the axis.",
      },
      {
        term: "Print area",
        meaning: "The specific range Excel will print, excluding everything else on the sheet.",
      },
      {
        term: "Print titles",
        meaning: "Rows or columns repeated at the top or left of every printed page.",
      },
    ],
    homework: [
      {
        task: "A2 — fictional one-week expense sheet (due S5)",
        detail:
          "Use `GraceStores-expenses.xlsx` to build a mini expense sheet for one fictional shop week: at least eight data rows, a live SUM total, one appropriate chart, and a checked landscape PDF. Do not use personal, family, customer or private business records. A2 is worth 7.5% of the course total.",
      },
      {
        task: "Master F4",
        detail:
          "Use invented values to reference a fixed total cell. Fill a share-of-total formula down with and without an absolute reference, compare the results, and note what F4 does.",
      },
      {
        task: "Optional extension — compare chart types",
        detail:
          "Use fictional sample values to discuss one unsuitable chart and a better choice. This is optional enrichment; no additional chart is required for sign-off.",
      },
      {
        task: "Print the fictional report",
        detail:
          "Configure landscape page setup and fit the fictional report to one page wide. Preview it, check that no column is split, then print or export the PDF.",
      },
    ],
    rubric: [
      {
        criterion: "Data interrogation",
        passing: "Sorts and filters correctly without scrambling rows.",
        excellent:
          "Uses multi-level sorting, Excel Tables and SUMIF to answer questions without manual work.",
      },
      {
        criterion: "Calculation accuracy",
        passing: "The share-of-total percentage uses the right numerator and fixed denominator.",
        excellent:
          "Uses absolute and mixed references deliberately and can explain how to verify the result.",
      },
      {
        criterion: "Chart selection",
        passing: "One appropriate chart is built and readable.",
        excellent:
          "Each chart type is justified by the question, titled with its finding, and honestly represents the data.",
      },
      {
        criterion: "Reporting",
        passing: "One-chart report fits one page with a title and totals.",
        excellent:
          "Print area, titles and scale are configured; optional written interpretation is clear and based only on the fictional data.",
      },
    ],
    faqs: [
      {
        q: "When should I use a pie chart at all?",
        a: "Rarely. A pie chart is honest only when you have five or fewer categories, the slices are visibly different sizes, and the parts genuinely sum to a whole. For almost everything else a horizontal bar chart sorted from largest to smallest communicates the same information faster and more accurately.",
      },
      {
        q: "How do I calculate a running total?",
        a: "Use a mixed reference: `=SUM($D$2:D2)` in the first row, then fill down. The start is locked with dollar signs while the end moves, so each row sums everything from the top to itself. This is the clearest practical demonstration of why mixed references exist.",
      },
      {
        q: "My filter hides rows but the total at the bottom still counts them",
        a: "Correct — SUM ignores filters. Use SUBTOTAL(109, range) instead of SUM; the 109 tells it to sum only visible rows and to ignore other SUBTOTAL results. This is standard practice on any sheet people will filter.",
      },
      {
        q: "What is the difference between a chart and a PivotChart?",
        a: "A regular chart plots a range you prepared. A PivotChart is driven by a PivotTable, which summarises raw data interactively — drag a field and the totals recalculate. PivotTables are the next step beyond this session and are the single most valuable Excel skill for reporting work.",
      },
    ],
  },

  powerpoint: {
    summary:
      "The final session, and the one that puts you in front of a room. You learn to build a presentation that supports a speaker rather than replacing one: slides, layouts, themes, text, images, shapes, icons, transitions, animations, speaker notes and presentation mode — then you deliver a 5–7 slide presentation in the assessed 3–4 minute window.",
    objectives: [
      "Create a presentation and choose or build a coherent theme",
      "Use layouts instead of dragging text boxes around",
      "Write slide text that a room can read in three seconds",
      "Insert and position images, shapes and icons purposefully",
      "Apply transitions and animations sparingly and consistently",
      "Write speaker notes and present from them",
      "Deliver a 5–7 slide presentation confidently",
    ],
    blocks: [
      {
        heading: "What a slide is for",
        body: [
          "A slide is not a document. It is a visual aid for a person speaking, and its job is to make the speaker's point land faster than speech alone could. That single idea determines almost every rule in this session. If your slides can be read and understood without you, you have written a document and should have sent it as a PDF instead. If your slides are unreadable from the back of the room, they are decoration.",
          "The practical consequence: very little text per slide. One idea per slide. Large type — 28pt minimum for body, 40pt or more for headings, because a projection in a bright Nigerian hall with a weak projector loses more than you expect. Full sentences become fragments. And the speaker carries the detail, not the slide.",
        ],
      },
      {
        heading: "Slides, layouts and themes: structure before content",
        body: [
          "Every new slide should start from a **layout** (Home → Layout): Title Slide, Title and Content, Two Content, Section Header, Title Only, Blank. Layouts are pre-built arrangements with correct placeholder positions, sizes and inheritance from the theme. Beginners skip layouts and drag text boxes manually, which produces slides that are inconsistent with each other and impossible to restyle later. Choose the layout, then fill the placeholders.",
          "The **theme** (Design tab) sets the colour palette, the font pairing and the background for the entire presentation. Choose one before you build anything, because changing it later restyles every slide. If you need a change to apply to every slide — a logo, a footer, a heading position — do not format each slide; use View → Slide Master and edit the master. One edit, applied everywhere. That is the difference between a presentation you can maintain and one you must rebuild.",
        ],
      },
      {
        heading: "Text, images, shapes and icons",
        body: [
          "Text on a slide follows hierarchy rules: one heading, one level of body text, bullet fragments rather than sentences, and no more than six lines. If you need more, you need another slide. Use bold for the key phrase in a bullet rather than making everything bold.",
          "**Images** (Insert → Pictures) should be large and relevant — one strong image beats four small ones. Use Picture Format → Crop to remove the irrelevant parts, and Correct/Color to fix exposure. Always compress images (Picture Format → Compress Pictures) or your file becomes enormous and slow on a borrowed laptop. **Shapes** (Insert → Shapes) build diagrams, highlight regions and create simple flow charts; use Align (Shape Format → Align) to distribute them evenly rather than eyeballing. **Icons** are vector graphics that scale cleanly and can be recoloured to match your theme. Use Insert → Icons only if the installed Office version provides them locally; otherwise use a simple diagram built with Shapes or a supplied/licensed image. Do not depend on an internet connection or use identifiable photos without consent.",
        ],
      },
      {
        heading: "Transitions and animations: restraint is the skill",
        body: [
          "A **transition** is how one slide replaces the previous one. An **animation** is how an element within a slide appears or moves. Both exist to control the audience's attention, and both destroy attention when overused. The professional default is one subtle transition applied to all slides — Fade, applied via Transitions → Apply To All — and no animation at all on most slides.",
          "Use animation deliberately for one purpose: revealing bullet points one at a time so the room listens to you rather than reading ahead. Animations → Add Animation → Fade or Wipe, then Effect Options → By Paragraph. Set the trigger to 'On Click' so you control the pace. Avoid bounce, spin, and anything that draws attention to the effect rather than the content. If the audience notices your animation, you have used too much of it.",
        ],
      },
      {
        heading: "Speaker notes and presenting",
        body: [
          "**Speaker notes** (View → Notes, or the Notes pane at the bottom) hold what you will say, not what the slide says. Write them as prompts, not scripts — a script makes you read, and reading loses a room. Three or four keywords per slide are enough if you know the material.",
          "Then the delivery mechanics. **F5** starts from the beginning; **Shift+F5** starts from the current slide. Arrow keys and the space bar advance; Esc exits; the **B** key blacks the screen when you want attention back on you; **Ctrl+P** turns the cursor into a pen for drawing on slides. If you have a second screen, Presenter View (Slide Show → Use Presenter View) shows you the current slide, the next slide, your notes and a timer while the audience sees only the slide — practise with it, because it changes how you present.",
          "Finally, the habits that make delivery work: arrive early and test on the actual projector; keep a local copy on academy-approved storage and a PDF backup; do not email sensitive work to yourself or use an unapproved account. Rehearse aloud at least twice and time yourself.",
        ],
      },
    ],
    demonstration: {
      intro:
        "The instructor builds a seven-slide presentation live from a blank file, then delivers it — including two deliberate mistakes so the class learns to spot them.",
      steps: [
        {
          step: "Start from a theme, not a template",
          detail:
            "New blank presentation. Design → choose a simple theme. Explain why a plain theme with good typography beats a busy template that fights your content.",
        },
        {
          step: "Build the title slide with the correct layout",
          detail:
            "Home → Layout → Title Slide. Type the fictional presentation title and placeholder presenter/date. Note that you typed into placeholders rather than inserting text boxes.",
        },
        {
          step: "Add a section and content slides",
          detail:
            "New Slide → Title and Content, five times. Type one heading and no more than five bullet fragments on each. Read them aloud to show they are prompts, not sentences.",
        },
        {
          step: "Demonstrate the too-much-text mistake",
          detail:
            "Deliberately paste a full paragraph onto one slide at 14pt, then walk to the back of the room and try to read it. Delete it and replace with three fragments. This is the lesson the class will remember.",
        },
        {
          step: "Insert and crop an image",
          detail:
            "Insert → Pictures. Crop to the relevant portion. Resize by dragging a corner handle, never an edge. Use Picture Format → Align → Align Right to position precisely.",
        },
        {
          step: "Add icons and a simple diagram",
          detail:
            "Build three related symbols from simple shapes, recolour them to the theme accent, and arrange them in a row. Select them, Shape Format → Align → Distribute Horizontally. If local built-in icons are available, they are an optional substitute.",
        },
        {
          step: "Edit the slide master",
          detail:
            "View → Slide Master. Add a small footer with the date and a slide-number placeholder. Close Master View and show that every slide now has it.",
        },
        {
          step: "Apply one transition to all",
          detail:
            "Transitions → Fade → Apply To All. Set duration to 0.5 seconds. Show how the Bounce and Origami options look and explain why they are not used.",
        },
        {
          step: "Animate bullets on one slide",
          detail:
            "Select the bullet placeholder, Animations → Fade, Effect Options → By Paragraph, Start → On Click. Advance through them in Slide Show to demonstrate the pacing control.",
        },
        {
          step: "Write speaker notes and present",
          detail:
            "Open the Notes pane and write three keyword prompts per slide. Press F5, present the deck using Presenter View, use B to black the screen once, then Esc. Discuss what felt different about presenting from notes.",
        },
      ],
    },
    practice: {
      title: "Final project: a 5–7 slide presentation, delivered",
      brief:
        "Build a 5–7 slide presentation for the supplied fictional Grace Stores case or another non-sensitive fictional scenario. Deliver it in 3–4 minutes using speaker notes rather than reading the slides.",
      steps: [
        "Use the supplied fictional Grace Stores scenario card; do not use personal or private business information.",
        "Write your message as one sentence before opening PowerPoint.",
        "Choose a theme and build a title slide from the Title Slide layout.",
        "Build 3–5 content slides, one idea each, maximum five bullet fragments per slide.",
        "Add at least one image, one icon set or one simple shape diagram.",
        "Add a closing slide with a clear call to action or summary.",
        "Apply one transition to all slides and animate bullets on at most one slide.",
        "Write keyword speaker notes for every slide.",
        "Rehearse aloud twice, timing yourself to 3–4 minutes.",
        "Deliver to the class, then accept one round of feedback.",
      ],
      standard:
        "Every slide is readable, no slide is a paragraph, the presenter speaks rather than reads, timing lands within 3–4 minutes, and the fictional deck opens in PowerPoint and as a checked PDF.",
    },
    pitfalls: [
      {
        problem: "Your slides are full paragraphs",
        fix: "Cut to fragments. Move the sentences into speaker notes where they belong. If a slide needs a paragraph, it is a handout, not a slide.",
      },
      {
        problem: "Fonts change or the layout breaks on another computer",
        fix: "File → Options → Save → tick 'Embed fonts in the file', and always carry a PDF export as backup. A checked PDF is a useful backup, but inspect it in another viewer before presenting.",
      },
      {
        problem: "Images make the file huge and slow",
        fix: "Picture Format → Compress Pictures, choose 150ppi or 220ppi, and untick 'Apply only to this picture'. Also delete cropped areas, which otherwise stay in the file.",
      },
      {
        problem: "You stretched an image and it looks distorted",
        fix: "Always resize from a corner handle, which preserves aspect ratio. Dragging an edge handle stretches one axis only. If it is already distorted, use Picture Format → Reset Picture and start again.",
      },
      {
        problem: "Animations distract and slow the presentation",
        fix: "Remove all but the bullet reveal. Animations → Animation Pane makes it easy to see and delete everything you added. One subtle effect, applied consistently, is the ceiling.",
      },
      {
        problem: "You read the slides aloud",
        fix: "That means the slides hold too much text or your notes hold too little. Put fragments on the slide, keywords in the notes, and the detail in your head. Rehearse aloud — you cannot discover this problem silently.",
      },
    ],
    expertNotes: [
      "Write the presentation on paper first. One sentence for the overall message, then one line per slide. Only then open PowerPoint. Building slides before you know your argument is why most presentations wander, and no amount of design fixes a structure problem.",
      "Use the 10/20/30 discipline as a sanity check, adapted: no more than about ten slides, no more than twenty minutes, no font smaller than thirty points for a projected talk in a bright room. Nigerian halls and projectors are unforgiving — test your smallest text from the back.",
      "Design for the worst room you will present in. Low contrast dies under fluorescent light, thin fonts vanish on a cheap projector, and dark backgrounds with light text often reverse badly when printed as handouts. High contrast, heavy weights, and a light background are the safe defaults.",
      "Keep a local .pptx copy and a PDF export on academy-approved storage. Do not email work to personal accounts or upload it to unapproved services.",
    ],
    vocabulary: [
      {
        term: "Layout",
        meaning:
          "A pre-built slide arrangement with positioned placeholders. Choosing a layout beats dragging text boxes.",
      },
      {
        term: "Theme",
        meaning:
          "The presentation-wide set of colours, fonts and background. Set it before building content.",
      },
      {
        term: "Slide Master",
        meaning:
          "The underlying template controlling every slide. Edit here to apply a change everywhere at once.",
      },
      {
        term: "Placeholder",
        meaning:
          "A pre-formatted box on a layout that holds a title, body text, image or other content.",
      },
      { term: "Transition", meaning: "The effect used when moving from one slide to the next." },
      {
        term: "Animation",
        meaning:
          "The effect controlling how an element within a slide appears, emphasises or exits.",
      },
      {
        term: "Speaker notes",
        meaning:
          "The private notes pane holding your prompts, visible only to you in Presenter View.",
      },
      {
        term: "Presenter View",
        meaning:
          "A dual-screen mode showing you the current slide, next slide, notes and timer while the audience sees only the slide.",
      },
    ],
    homework: [
      {
        task: "Rewrite an existing presentation",
        detail:
          "Use the supplied fictional Grace Stores scenario brief to build a new deck or revise the supplied practice outline. Do not use or redistribute another person's private slides.",
      },
      {
        task: "Practise delivery twice, timed",
        detail:
          "Practise the fictional presentation aloud twice with a timer and use your notes to identify one improvement. Do not record or upload the presentation.",
      },
      {
        task: "Build a reusable master",
        detail:
          "Edit a Slide Master with a fictional organisation label in the footer and save it as a .potx template. Do not use another learner's name or contact details.",
      },
      {
        task: "Assemble your course portfolio",
        detail:
          "Save the three fictional practice artefacts and checked PDFs in one portfolio folder. This is a training portfolio; do not present placeholders or invented content as real employment history or client work.",
      },
    ],
    rubric: [
      {
        criterion: "Slide design",
        passing: "Slides use layouts, are readable and hold no more than six short lines.",
        excellent:
          "One idea per slide, strong visual hierarchy, purposeful imagery, and a theme applied consistently through the Slide Master.",
      },
      {
        criterion: "Visual elements",
        passing: "At least one image, icon set or diagram used correctly.",
        excellent:
          "Visuals are aligned, proportionally resized, compressed and recoloured to the theme.",
      },
      {
        criterion: "Motion",
        passing: "One transition applied to all slides.",
        excellent:
          "Motion used only to control attention, with bullet reveals paced by the speaker.",
      },
      {
        criterion: "Delivery",
        passing: "Presents the full deck within the time limit.",
        excellent:
          "Speaks from notes rather than reading, manages the room, handles the technology confidently and accepts feedback professionally.",
      },
      {
        criterion: "Course deliverable",
        passing: "All three artefacts submitted — document, spreadsheet, presentation.",
        excellent:
          "All three are professional quality, exported to PDF, organised in a portfolio folder and presentable to an employer.",
      },
    ],
    faqs: [
      {
        q: "How many words should be on a slide?",
        a: "As few as will carry the idea — commonly under twenty, and often just a heading. The test is whether someone at the back can read it in three seconds while still listening to you. If they must choose between reading and listening, the slide has failed.",
      },
      {
        q: "Should I use a template from the internet?",
        a: "Use one to start if it saves time, but strip it back. Most free templates are over-designed, use fonts your machine may not have, and put decoration where your content should be. A plain theme with disciplined typography looks more professional than a busy template.",
      },
      {
        q: "PowerPoint, Google Slides or Canva?",
        a: "PowerPoint for anything presented through a projector in a Nigerian office or hall, because .pptx is the format every machine has. Google Slides when a team edits together. Canva when the output is a visual document rather than a spoken presentation. The design principles in this session apply to all three.",
      },
      {
        q: "I am terrified of presenting. Does this course help?",
        a: "Yes, and deliberately so. The final project is delivered to a small supportive class, which is the safest place to discover what you need to work on. Preparation is most of the answer: knowing your material, having keyword notes, and having rehearsed aloud twice removes most of the fear, because most presentation anxiety is really unpreparedness.",
      },
      {
        q: "What do I get at the end of the Microsoft Office course?",
        a: "Three artefacts and a certificate. A formatted document (letter or CV) as a PDF, a working spreadsheet with formulas and charts, and a presentation you delivered — organised in a portfolio folder. That portfolio is what you attach to job applications, and it is far more convincing than a certificate on its own.",
      },
    ],
  },
};
