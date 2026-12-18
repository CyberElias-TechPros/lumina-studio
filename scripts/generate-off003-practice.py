#!/usr/bin/env python3
"""Generate fully fictional, local-only practice data for CEA-OFF-003."""
from pathlib import Path
import csv

BASE = Path(__file__).resolve().parents[1] / "academic/02-office-and-data/CEA-OFF-003-data-entry/07-practice-files"
BASE.mkdir(parents=True, exist_ok=True)
CITIES = ["Port Harcourt", "Lagos", "Abuja", "Ibadan", "Enugu", "Kano"]
ITEMS = ["A4 Paper", "Marker Set", "Desk File", "Notebook Pack", "Stapler", "Pen Box", "Envelope Pack", "Label Roll"]


def write_csv(name, headers, rows):
    with (BASE / name).open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(headers)
        writer.writerows(rows)


# S1: clean source and learner copy with exactly seven planted issues.
s1_headers = ["Record ID", "Sample Name", "Phone Placeholder", "City", "Amount NGN", "Joined Date"]
s1 = []
for i in range(1, 13):
    s1.append([f"S1-{i:03d}", f"Sample Person {i:03d}", f"080X{i:07d}", CITIES[(i - 1) % len(CITIES)], str(1500 + i * 375), f"2026-11-{i:02d}"])
write_csv("S1-register-source.csv", s1_headers, s1)
messy = [row.copy() for row in s1]
messy[1][2] = ""  # missing placeholder 1
messy[4][2] = ""  # missing placeholder 2
messy[3][5] = "03/04/2026"  # ambiguous date
messy[5][1] = messy[5][1].upper()  # inconsistent case
messy[7][4] = "NGN 4,500"  # amount stored as text
messy[10] = messy[9].copy()  # duplicate a clean record to keep planted defects separable
messy.insert(9, ["", "", "", "", "", ""])  # blank row inside data
write_csv("S1-register-errors.csv", s1_headers, messy)

# S2: 188 distinct records plus 12 exact duplicate rows = 200 data rows.
s2_headers = ["Record ID", "Sample Name", "Phone Placeholder", "City", "Order Date", "Amount NGN"]
unique = []
for i in range(1, 189):
    row = [f"GS-{i:04d}", f"Sample Customer {i:03d}", f"080X{i:07d}", CITIES[(i - 1) % len(CITIES)], f"2026-{((i - 1) % 12) + 1:02d}-{((i - 1) % 27) + 1:02d}", str(900 + (i % 41) * 125)]
    if i in {13, 27, 44, 88, 101, 153}:
        row[1] = row[1].upper()
    if i in {20, 51, 72, 109}:
        row[4] = f"2026/{((i - 1) % 12) + 1:02d}/{((i - 1) % 27) + 1:02d}"
    if i in {33, 65, 97, 129, 161, 177}:
        row[2] = row[2][:4] + " " + row[2][4:]
    if i in {41, 120, 166}:
        row[5] = f"NGN {int(row[5]):,}"
    unique.append(row)
s2_rows = unique[:35] + [row.copy() for row in unique[:5]] + unique[35:] + [row.copy() for row in unique[5:12]]
assert len(s2_rows) == 200
write_csv("S2-customers-200-messy.csv", s2_headers, s2_rows)

# S3: printable fictional supplier source.
suppliers = []
for i in range(1, 13):
    suppliers.append([f"SUP-{i:03d}", f"Sample Supplier {i:03d}", ITEMS[(i - 1) % len(ITEMS)], str(2 + (i % 8)), str(1200 + (i % 9) * 325), CITIES[(i - 1) % len(CITIES)], f"080X{i:07d}"])
form = [
    "# S3 fictional supplier transcription source",
    "",
    "**Practice data only. Every supplier, item and placeholder is invented; do not substitute real records.**",
    "",
    "| Ref | Supplier label | Item | Qty | Unit price (NGN) | City | Phone placeholder |",
    "| --- | --- | --- | ---: | ---: | --- | --- |",
]
for row in suppliers:
    form.append("| " + " | ".join(row) + " |")
form.extend(["", "Source total (NGN): " + str(sum(int(row[3]) * int(row[4]) for row in suppliers)), "Expected records: 12. The phone values contain X and are not dialable."])
(BASE / "S3-supplier-form.md").write_text("\n".join(form) + "\n", encoding="utf-8")

# S3: clean source and a learner gauntlet with exactly ten planted data defects.
val_headers = ["Record ID", "Sample Name", "Phone Placeholder", "City", "Age", "Join Date"]
val = []
for i in range(1, 13):
    val.append([f"V-{i:03d}", f"Sample Candidate {i:03d}", f"080X{i:07d}", CITIES[(i - 1) % len(CITIES)], str(18 + (i % 45)), f"2026-{((i - 1) % 12) + 1:02d}-{((i - 1) % 27) + 1:02d}"])
write_csv("S3-practice-records-source.csv", val_headers, val)
gauntlet = [row.copy() for row in val]
gauntlet[0][2] = "080X00001"  # 1 short placeholder
gauntlet[1][2] = "080X00000001"  # 2 long placeholder
gauntlet[2][3] = "Port Harcourt West"  # 3 invalid city
gauntlet[3][4] = "130"  # 4 age over maximum
gauntlet[4][4] = "-2"  # 5 negative age
gauntlet[5][5] = "2026-02-30"  # 6 impossible date
gauntlet[6][1] = ""  # 7 missing sample name
gauntlet[7][3] = "Unknown City"  # 8 invalid city
gauntlet[8][5] = "not-a-date"  # 9 invalid date text
gauntlet[9][0] = gauntlet[8][0]  # 10 duplicated record ID
write_csv("S3-practice-records-gauntlet.csv", val_headers, gauntlet)

# S4: fixed 40-record, five-field accuracy test (200 scorable cells).
accuracy_headers = ["Record ID", "Item", "Qty", "Unit Price NGN", "Date"]
accuracy = []
for i in range(1, 41):
    accuracy.append([f"A-{i:03d}", ITEMS[(i - 1) % len(ITEMS)], str(1 + (i % 9)), str(850 + (i % 17) * 275), f"2026-12-{((i - 1) % 28) + 1:02d}"])
write_csv("S4-accuracy-test-source.csv", accuracy_headers, accuracy)
write_csv("S4-accuracy-test-key.csv", accuracy_headers, accuracy)

# S4 portfolio dataset: 485 distinct rows plus 15 duplicates = 500 records.
cleanup_headers = ["Record ID", "Item", "Qty", "Unit Price NGN", "Order Date", "Branch"]
clean_rows = []
for i in range(1, 486):
    row = [f"D-{i:04d}", ITEMS[(i - 1) % len(ITEMS)], str(1 + (i % 25)), str(600 + (i % 37) * 190), f"2026-{((i - 1) % 12) + 1:02d}-{((i - 1) % 27) + 1:02d}", CITIES[(i - 1) % len(CITIES)]]
    if i in {21, 83, 144, 309}:
        row[1] = row[1].upper()
    if i in {33, 177, 402}:
        row[2] = ""
    if i in {51, 223, 350}:
        row[3] = f"NGN {int(row[3]):,}"
    if i in {61, 121, 242, 317, 440}:
        row[4] = f"2026/{((i - 1) % 12) + 1:02d}/{((i - 1) % 27) + 1:02d}"
    clean_rows.append(row)
cleanup_rows = clean_rows + [row.copy() for row in clean_rows[:15]]
assert len(cleanup_rows) == 500
cleanup_rows.insert(249, ["", "", "", "", "", ""])  # one blank row to remove
write_csv("GraceStores-dump-500.csv", cleanup_headers, cleanup_rows)

# Text-only course assets; no real names, contacts or business records.
(BASE / "S3-filename-rescue.md").write_text(
    "# S3 fictional filename-rescue drill\n\n"
    "Rename these invented files using `YYYY-MM-DD-PracticeDataset-vN.ext`; do not include learner, client or organisation names.\n\n"
    + "\n".join(f"- `{name}`" for name in ["doc1.xlsx", "final.xlsx", "Untitled (2).csv", "sheet-new.xlsx", "registerFINAL.xlsx", "data.csv", "Book1.xlsx", "scan copy 1.png", "scan copy 2.png", "work-new-new.xlsx", "table (3).csv", "cleaned.xlsx", "final-final.xlsx", "backup-old.csv", "notes.docx"])
    + "\n",
    encoding="utf-8",
)
(BASE / "S4-speed-sample.txt").write_text(
    "A careful data worker reads one record at a time, keeps the source visible, and checks each field before moving on. Use the same short practice passage for every attempt, record the elapsed time and mistakes, and treat the result as a learning measure rather than a promise about future work. Accuracy comes first; a useful speed measure always reports how it was calculated and what was counted.\n",
    encoding="utf-8",
)
(BASE / "accuracy-report-template.md").write_text(
    "# Fictional course accuracy report template\n\n"
    "**Practice data only. Do not add a legal name, phone number, address, employer or client record.**\n\n"
    "- Candidate code (optional):\n- Date:\n- Test source / version:\n- Scorable fields:\n- Correct fields:\n- Errors found and corrected:\n- Accuracy formula (`correct ÷ scorable × 100`):\n- Timed speed result and method (report only):\n- Verification checks used:\n- Questions/limitations:\n\n"
    "This is a classroom measurement on a fictional exercise, not a credential, client reference or guarantee of job performance.\n",
    encoding="utf-8",
)
print("Generated OFF-003 fictional CSV and paper-source practice assets.")
