export const MAX_CSV_CHARACTERS = 500_000;

export type CsvParseResult = { ok: true; rows: string[][] } | { ok: false; error: string };

export interface CsvCleanOptions {
  trimCells: boolean;
  removeBlankRows: boolean;
  removeExactDuplicates: boolean;
  neutralizeFormulas: boolean;
  requiredHeaders: string[];
}

export interface CsvAuditResult {
  headers: string[];
  rows: string[][];
  cleanedRows: string[][];
  cleanedCsv: string;
  rowCount: number;
  cleanedRowCount: number;
  blankRowCount: number;
  duplicateExactRows: number;
  raggedRows: number;
  missingRequiredValues: number;
  formulaRiskCells: number;
  error?: undefined;
}

export interface CsvAuditError {
  error: string;
}

/** RFC 4180-style parser supporting quoted commas, quotes, CRLF and newlines. */
export function parseCsv(input: string): CsvParseResult {
  if (input.length > MAX_CSV_CHARACTERS) {
    return {
      ok: false,
      error: `This practice tool accepts up to ${MAX_CSV_CHARACTERS.toLocaleString()} characters at a time.`,
    };
  }
  const source = input.replace(/^\uFEFF/, "");
  if (!source.trim())
    return { ok: false, error: "Paste CSV text or choose a small .csv file to begin." };

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  let justEndedRow = false;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (character === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += character;
      }
      justEndedRow = false;
      continue;
    }

    if (character === '"' && cell.length === 0) {
      quoted = true;
      justEndedRow = false;
    } else if (character === ",") {
      row.push(cell);
      cell = "";
      justEndedRow = false;
    } else if (character === "\n" || character === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      justEndedRow = true;
    } else {
      cell += character;
      justEndedRow = false;
    }
  }

  if (quoted)
    return {
      ok: false,
      error: "A quoted cell was not closed. Check the source row before cleaning.",
    };
  if (!justEndedRow || row.length > 0 || cell.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return { ok: true, rows };
}

function isBlankRow(row: string[]): boolean {
  return row.every((value) => value.trim() === "");
}

function uniqueHeaders(rawHeaders: string[], width: number): string[] {
  const headers: string[] = [];
  const counts = new Map<string, number>();
  for (let index = 0; index < width; index += 1) {
    const original = rawHeaders[index]?.trim() ?? "";
    const base = original || `Column ${index + 1}`;
    const count = (counts.get(base.toLocaleLowerCase()) ?? 0) + 1;
    counts.set(base.toLocaleLowerCase(), count);
    headers.push(count === 1 ? base : `${base} (${count})`);
  }
  return headers;
}

function dangerousSpreadsheetCell(value: string): boolean {
  return /^[\s]*[=+\-@\t\r]/.test(value);
}

function serializeCell(value: string, neutralizeFormulas: boolean): string {
  const safe = neutralizeFormulas && dangerousSpreadsheetCell(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function serializeCsv(
  headers: string[],
  rows: string[][],
  neutralizeFormulas = true,
): string {
  return [headers, ...rows]
    .map((row) => row.map((cell) => serializeCell(cell, neutralizeFormulas)).join(","))
    .join("\r\n");
}

export function auditCsv(input: string, options: CsvCleanOptions): CsvAuditResult | CsvAuditError {
  const parsed = parseCsv(input);
  if (!parsed.ok) return { error: parsed.error };
  if (parsed.rows.length === 0 || isBlankRow(parsed.rows[0])) {
    return { error: "The first non-empty row must contain column headings." };
  }

  const originalHeaders = parsed.rows[0];
  const originalRows = parsed.rows.slice(1);
  const width = Math.max(originalHeaders.length, ...originalRows.map((row) => row.length), 0);
  const headers = uniqueHeaders(originalHeaders, width);
  const blankRowCount = originalRows.filter(isBlankRow).length;
  const raggedRows = originalRows.filter((row) => !isBlankRow(row) && row.length !== width).length;

  let rows = originalRows.map((row) => {
    const normalized = Array.from({ length: width }, (_, index) => row[index] ?? "");
    return options.trimCells ? normalized.map((cell) => cell.trim()) : normalized;
  });
  if (options.removeBlankRows) rows = rows.filter((row) => !isBlankRow(row));

  let duplicateExactRows = 0;
  if (options.removeExactDuplicates) {
    const seen = new Set<string>();
    rows = rows.filter((row) => {
      const key = JSON.stringify(row);
      if (seen.has(key)) {
        duplicateExactRows += 1;
        return false;
      }
      seen.add(key);
      return true;
    });
  } else {
    const seen = new Set<string>();
    for (const row of rows) {
      const key = JSON.stringify(row);
      if (seen.has(key)) duplicateExactRows += 1;
      else seen.add(key);
    }
  }

  const required = new Set(options.requiredHeaders);
  const missingRequiredValues = rows.reduce(
    (sum, row) =>
      sum +
      row.reduce((rowSum, value, index) => {
        if (required.has(headers[index]) && value.trim() === "") return rowSum + 1;
        return rowSum;
      }, 0),
    0,
  );
  const formulaRiskCells = [headers, ...rows].reduce(
    (sum, row) => sum + row.filter(dangerousSpreadsheetCell).length,
    0,
  );

  return {
    headers,
    rows: originalRows.map((row) => Array.from({ length: width }, (_, index) => row[index] ?? "")),
    cleanedRows: rows,
    cleanedCsv: serializeCsv(headers, rows, options.neutralizeFormulas),
    rowCount: originalRows.filter((row) => !isBlankRow(row)).length,
    cleanedRowCount: rows.length,
    blankRowCount,
    duplicateExactRows,
    raggedRows,
    missingRequiredValues,
    formulaRiskCells,
  };
}
