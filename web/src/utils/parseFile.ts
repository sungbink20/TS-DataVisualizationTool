export type ColumnType = "numeric" | "date" | "string";

export interface ParsedData {
  headers: string[];
  data: Record<string, string | number>[];
  /** Inferred type per column */
  columnTypes: Record<string, ColumnType>;
  /** True if data was truncated due to maxRows */
  truncated?: boolean;
  /** Max rows applied (if any) */
  maxRows?: number;
}

const DEFAULT_MAX_ROWS = 10_000;

/**
 * Parse a single CSV line respecting RFC 4180 quoted fields (commas inside quotes).
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let i = 0;
  while (i < line.length) {
    if (line[i] === '"') {
      let field = "";
      i++;
      while (i < line.length) {
        if (line[i] === '"') {
          i++;
          if (line[i] === '"') {
            field += '"';
            i++;
          } else {
            break;
          }
        } else {
          field += line[i];
          i++;
        }
      }
      result.push(field);
      if (line[i] === ",") i++;
    } else {
      let field = "";
      while (i < line.length && line[i] !== ",") {
        field += line[i];
        i++;
      }
      result.push(field.trim());
      if (line[i] === ",") i++;
    }
  }
  return result;
}

function inferColumnType(values: (string | number)[]): ColumnType {
  let allNumeric = true;
  let allDate = true;
  for (const v of values) {
    const s = String(v).trim();
    if (s === "") continue;
    const num = parseFloat(s);
    if (isNaN(num)) allNumeric = false;
    const date = Date.parse(s);
    if (isNaN(date)) allDate = false;
  }
  if (allNumeric && values.some((v) => String(v).trim() !== "")) return "numeric";
  if (allDate && values.some((v) => String(v).trim() !== "")) return "date";
  return "string";
}

function inferColumnTypes(
  data: Record<string, string | number>[],
  headers: string[]
): Record<string, ColumnType> {
  const columnTypes: Record<string, ColumnType> = {};
  for (const h of headers) {
    const values = data.map((row) => row[h]).filter((v) => v !== undefined);
    columnTypes[h] = inferColumnType(values);
  }
  return columnTypes;
}

/**
 * Normalize value for storage: dates as ISO string, numbers as number, else string.
 */
function normalizeValue(
  value: string,
  columnType: ColumnType
): string | number {
  const trimmed = value.trim();
  if (columnType === "numeric") {
    const n = parseFloat(trimmed);
    return isNaN(n) ? trimmed : n;
  }
  if (columnType === "date") {
    const d = new Date(trimmed);
    return isNaN(d.getTime()) ? trimmed : d.toISOString().slice(0, 10);
  }
  return trimmed;
}

export function parseCSV(
  text: string,
  options?: { maxRows?: number }
): ParsedData {
  const maxRows = options?.maxRows ?? DEFAULT_MAX_ROWS;
  const lines = text.trim().split(/\r?\n/).filter((l) => l.length > 0);
  if (lines.length < 2) {
    throw new Error("CSV file must have at least a header row and one data row");
  }
  const headerRow = parseCSVLine(lines[0]);
  const headers = headerRow.map((h) => h.trim());
  const data: Record<string, string | number>[] = [];
  const rowCount = Math.min(lines.length - 1, maxRows);
  let truncated = lines.length - 1 > maxRows;

  for (let i = 1; i < 1 + rowCount; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length !== headers.length) continue;
    const row: Record<string, string | number> = {};
    headers.forEach((header, index) => {
      row[header] = values[index].trim();
    });
    data.push(row);
  }

  const columnTypes = inferColumnTypes(data, headers);
  const normalizedData: Record<string, string | number>[] = data.map((row) => {
    const out: Record<string, string | number> = {};
    headers.forEach((h) => {
      out[h] = normalizeValue(String(row[h] ?? ""), columnTypes[h]);
    });
    return out;
  });

  return {
    headers,
    data: normalizedData,
    columnTypes,
    truncated: truncated || undefined,
    maxRows: truncated ? maxRows : undefined,
  };
}

export function parseJSON(
  text: string,
  options?: { maxRows?: number }
): ParsedData {
  const maxRows = options?.maxRows ?? DEFAULT_MAX_ROWS;
  const raw = JSON.parse(text);
  if (!Array.isArray(raw)) {
    throw new Error("JSON must be an array of objects");
  }
  if (raw.length === 0) {
    throw new Error("JSON array cannot be empty");
  }
  const headers = Object.keys(raw[0]);
  const truncated = raw.length > maxRows;
  const slice = raw.slice(0, maxRows) as Record<string, unknown>[];
  const data: Record<string, string | number>[] = slice.map((row) => {
    const out: Record<string, string | number> = {};
    headers.forEach((h) => {
      const v = row[h];
      if (typeof v === "number") out[h] = v;
      else if (typeof v === "string") out[h] = v;
      else out[h] = String(v ?? "");
    });
    return out;
  });
  const columnTypes = inferColumnTypes(data, headers);
  const normalizedData: Record<string, string | number>[] = data.map((row) => {
    const out: Record<string, string | number> = {};
    headers.forEach((h) => {
      out[h] = normalizeValue(String(row[h] ?? ""), columnTypes[h]);
    });
    return out;
  });
  return {
    headers,
    data: normalizedData,
    columnTypes,
    truncated: truncated || undefined,
    maxRows: truncated ? maxRows : undefined,
  };
}
