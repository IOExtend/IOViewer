export const QUANTITY_COLUMNS = ['length_m', 'area_m2', 'volume_m3'];
const NUMERIC_COLUMNS = new Set(['elementId', 'categoryId', 'typeId', ...QUANTITY_COLUMNS]);
const DECIMAL = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
const textOrder = new Intl.Collator(undefined, { sensitivity: 'base' });
const TOTAL_ROW_ID = 'TOTAL';
const SUBTOTAL_ROW_ID = 'SUBTOTAL';
const ELEMENT_COUNT_COLUMN = 'element_count';

// RFC 4180-style fields, including escaped quotes and line breaks inside a field.
function readRows(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let closed = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') field += ch;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (ch === ',' || ch === '\r' || ch === '\n') {
      row.push(field);
      field = '';
      closed = false;
      if (ch === ',') continue;
      if (ch === '\r' && text[i + 1] === '\n') i++;
      rows.push(row);
      row = [];
    } else if (ch === '"' && !field && !closed) {
      quoted = true;
    } else {
      if (closed || ch === '"') throw new Error('Invalid CSV quoting');
      field += ch;
    }
  }
  if (quoted) throw new Error('Unclosed CSV field');
  if (row.length || field || closed) rows.push([...row, field]);
  return rows;
}

export function parseElementCsv(text) {
  const [columns, ...records] = readRows(text.replace(/^\uFEFF/, ''));
  const idColumn = columns?.indexOf('elementId') ?? -1;
  if (idColumn < 0 || new Set(columns).size !== columns.length) throw new Error('Missing or duplicate CSV columns');
  const footer = records[records.length - 1];
  const hasFooter = footer?.[idColumn] === TOTAL_ROW_ID && footer.length === columns.length && columns.includes(ELEMENT_COUNT_COLUMN);
  // These rows summarize an earlier export. Re-import the elements and recalculate their totals.
  const hasCategories = columns.includes('category');
  const rows = hasFooter ? records.filter((row, index) =>
    index !== records.length - 1 && !(hasCategories && row[idColumn] === SUBTOTAL_ROW_ID && row.length === columns.length)) : records;
  const rowById = new Map();
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const id = row[idColumn];
    const number = Number(id);
    if (row.length !== columns.length || !Number.isSafeInteger(number) || String(number) !== id || rowById.has(id)) {
      throw new Error('Invalid or duplicate CSV element id');
    }
    rowById.set(id, i);
  }
  return { columns, rows, idColumn, rowById };
}

export function reconcileElementRows(csv, glbUniqueIds) {
  if (!glbUniqueIds) return { csv, conflicts: 0 };
  const uniqueIdColumn = csv.columns.indexOf('uniqueId');
  const rows = csv.rows.filter((row) => {
    const glbId = glbUniqueIds[row[csv.idColumn]];
    const csvId = row[uniqueIdColumn];
    // Null marks an elementId assigned to different UniqueIds by nodes in the GLB itself.
    return glbId !== null && (glbId === undefined || !csvId?.trim() || glbId === csvId);
  });
  const conflicts = csv.rows.length - rows.length;
  return { csv: conflicts ? { ...csv, ...indexRows(csv, rows) } : csv, conflicts };
}

export function filterElementRows(csv, search, category) {
  const query = search.trim().toLowerCase();
  if (!query && category === null) return csv;

  const nameColumn = csv.columns.indexOf('name');
  const categoryColumn = csv.columns.indexOf('category');
  const rows = [];
  const rowById = new Map();
  for (const row of csv.rows) {
    const id = row[csv.idColumn];
    if (category !== null && row[categoryColumn] !== category) continue;
    if (query && !id.includes(query) && !row[nameColumn]?.toLowerCase().includes(query)) continue;
    rowById.set(id, rows.length);
    rows.push(row);
  }
  return { rows, rowById };
}

export function sortElementRows(csv, results, column, ascending) {
  return indexRows(csv, sortRows(results.rows, column, csv.columns[column], ascending));
}

function sortRows(rows, column, name, ascending) {
  const numeric = NUMERIC_COLUMNS.has(name);
  const keyed = rows.map((row) => {
    const text = row[column].trim();
    const key = numeric ? decimalNumber(text) : text;
    return { row, key, missing: numeric ? !Number.isFinite(key) : !text };
  });
  keyed.sort((a, b) => {
    if (a.missing || b.missing) return Number(a.missing) - Number(b.missing);
    const comparison = numeric ? a.key - b.key : textOrder.compare(a.key, b.key);
    return ascending ? comparison : -comparison;
  });
  return keyed.map(({ row }) => row);
}

function indexRows(csv, rows) {
  const rowById = new Map();
  rows.forEach((row, index) => rowById.set(row[csv.idColumn], index));
  return { rows, rowById };
}

export function groupElementRows(csv, results, sortColumn = -1, ascending = true) {
  const categoryColumn = csv.columns.indexOf('category');
  if (categoryColumn < 0) return results;
  const byCategory = new Map();
  for (const row of results.rows) {
    const category = row[categoryColumn];
    if (!byCategory.has(category)) byCategory.set(category, []);
    byCategory.get(category).push(row);
  }

  const groups = [...byCategory].sort(([a], [b]) => {
    if (!a || !b) return Number(!a) - Number(!b);
    const order = textOrder.compare(a, b);
    return sortColumn === categoryColumn && !ascending ? -order : order;
  }).map(([category, rows]) => {
    const totals = sumElementQuantities(csv, rows);
    if (sortColumn >= 0 && sortColumn !== categoryColumn) rows = sortRows(rows, sortColumn, csv.columns[sortColumn], ascending);
    return { category, rows, totals };
  });
  let offset = 0;
  for (const group of groups) {
    group.start = offset;
    offset += group.rows.length;
  }
  return { ...indexRows(csv, groups.flatMap((group) => group.rows)), groups };
}

export function sumElementQuantities(csv, rows) {
  return QUANTITY_COLUMNS.map((name) => {
    const column = csv.columns.indexOf(name);
    if (column < 0) return null;
    let sum = 0;
    let hasValue = false;
    for (const row of rows) {
      const value = decimalNumber(row[column].trim());
      if (!Number.isFinite(value)) continue;
      sum += value;
      hasValue = true;
    }
    return hasValue && Number.isFinite(sum) ? sum : null;
  });
}

function decimalNumber(text) {
  return DECIMAL.test(text) ? Number(text) : NaN;
}

export function formatElementCsv(columns, rows, quantityTotals = null, groups = null) {
  const appendCount = quantityTotals !== null && !columns.includes(ELEMENT_COUNT_COLUMN);
  const headings = appendCount ? [...columns, ELEMENT_COUNT_COLUMN] : columns;
  const lines = [headings.map(encodeField).join(',')];
  const appendRows = (elements) => {
    for (const row of elements) lines.push(row.map(encodeField).join(',') + (appendCount ? ',' : ''));
  };
  const appendTotal = (id, count, sums, category = '') => {
    const row = headings.map((name) => {
      if (name === 'elementId') return id;
      if (name === ELEMENT_COUNT_COLUMN) return String(count);
      if (name === 'category') return category;
      const sum = sums[QUANTITY_COLUMNS.indexOf(name)];
      return sum == null ? '' : String(sum);
    });
    lines.push(row.map(encodeField).join(','));
  };
  if (groups) {
    for (const group of groups) {
      appendRows(group.rows);
      appendTotal(SUBTOTAL_ROW_ID, group.rows.length, group.totals, group.category);
    }
  } else {
    appendRows(rows);
  }
  if (quantityTotals !== null) appendTotal(TOTAL_ROW_ID, rows.length, quantityTotals);
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

function encodeField(value) {
  const trimmed = value.trimStart();
  // Plain signed numbers include Revit IDs and measurements. Other formula-like fields are written as text.
  const signedNumber = /^[+-]/.test(trimmed) && DECIMAL.test(trimmed.trimEnd());
  if (/^[\t\r\n]/.test(value) || (!signedNumber && /^[=+@-]/.test(trimmed))) value = "'" + value;
  return /[",\r\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
}
