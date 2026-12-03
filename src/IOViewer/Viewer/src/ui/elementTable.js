import { formatCount, lang, t } from '../i18n.js';
import { filterElementRows, formatElementCsv, groupElementRows, parseElementCsv, QUANTITY_COLUMNS, reconcileElementRows, sortElementRows, sumElementQuantities } from '../model/elementCsv.js';
import { el } from './dom.js';

const PAGE_SIZE = 100;
const FIRST_COLUMNS = ['elementId', 'name', 'category', ...QUANTITY_COLUMNS];
const formatQuantity = new Intl.NumberFormat(lang, { maximumSignificantDigits: 6 }).format;
const message = (key, values) => t(key).replace(/\{(\w+)\}/g, (_, name) => values[name]);

function createTotals(label) {
  const element = el('dl', 'ioviewer-csv-totals');
  element.setAttribute('aria-label', label);
  const values = ['elements', ...QUANTITY_COLUMNS.map((name) => `csv.quantity.${name}`)].map((key) => {
    const value = el('dd');
    const item = el('div');
    item.append(el('dt', '', t(key)), value);
    element.append(item);
    return value;
  });
  return {
    element,
    update(count, sums) {
      values[0].textContent = formatCount(count);
      sums.forEach((sum, i) => {
        values[i + 1].textContent = sum === null ? '—' : `${formatQuantity(sum)} ${t(`csv.unit.${QUANTITY_COLUMNS[i]}`)}`;
      });
    },
  };
}

export function mountElementTable(body, elements, selection, glbUniqueIds) {
  const elementById = new Map();
  elements.forEach((element, index) => {
    if (element.sourceId != null) elementById.set(element.sourceId, index);
  });

  const input = el('input');
  input.type = 'file';
  input.accept = '.csv,text/csv';
  input.hidden = true;
  input.setAttribute('aria-label', t('csv.open'));
  const actions = el('div', 'ioviewer-csv-actions');
  const open = el('button', 'ioviewer-text-button', t('csv.open'));
  const download = el('button', 'ioviewer-text-button', t('csv.download'));
  open.type = download.type = 'button';
  download.disabled = true;
  open.addEventListener('click', () => input.click());
  actions.append(open, download);
  const status = el('p', 'ioviewer-csv-status', t('csv.choose'));
  status.setAttribute('role', 'status');
  const filters = el('div', 'ioviewer-csv-filters');
  const search = el('input');
  search.type = 'search';
  search.placeholder = t('csv.searchPlaceholder');
  search.setAttribute('aria-label', t('csv.search'));
  const category = el('select');
  category.setAttribute('aria-label', t('category'));
  const groupToggle = el('label', 'ioviewer-csv-group-toggle');
  const groupByCategory = el('input');
  groupByCategory.type = 'checkbox';
  groupToggle.append(groupByCategory, el('span', '', t('csv.groupByCategory')));
  filters.append(search, category, groupToggle);
  const totals = createTotals(t('csv.totals'));
  totals.element.setAttribute('aria-live', 'polite');
  totals.element.setAttribute('aria-atomic', 'true');
  const outside = el('p', 'ioviewer-csv-feedback', t('csv.outsideFilters'));
  outside.setAttribute('aria-live', 'polite');
  const empty = el('p', 'ioviewer-csv-feedback', t('csv.noResults'));
  const scroller = el('div', 'ioviewer-csv-scroll');
  const table = el('table');
  table.setAttribute('aria-label', t('panel.elements'));
  const header = table.createTHead();
  const pinnedRows = table.createTBody();
  scroller.append(table);
  const pagination = el('div', 'ioviewer-csv-pagination');
  const previous = el('button', 'ioviewer-text-button', t('csv.previous'));
  const next = el('button', 'ioviewer-text-button', t('csv.next'));
  previous.type = next.type = 'button';
  const range = el('span');
  pagination.append(previous, range, next);
  filters.hidden = totals.element.hidden = outside.hidden = empty.hidden = scroller.hidden = pagination.hidden = true;
  body.append(actions, input, status, filters, totals.element, outside, scroller, empty, pagination);

  let csv;
  let downloadName;
  let results;
  let quantityTotals;
  let columnOrder;
  let sortColumn = -1;
  let ascending = true;
  let page = 0;
  let loadRequest = 0;
  let visibleRows = new Map();
  let pageBodies = [];
  let pinned;

  function markSelection() {
    const linkedRows = pinned ? [...visibleRows.values(), pinned] : visibleRows.values();
    for (const { index, row, button } of linkedRows) {
      const selected = String(selection.has(index));
      row.dataset.selected = selected;
      button.setAttribute('aria-pressed', selected);
    }
  }

  function addRow(group, values) {
    const id = values[csv.idColumn];
    const index = elementById.get(id);
    const row = group.insertRow();
    let button;
    for (const column of columnOrder) {
      const cell = row.insertCell();
      if (column === csv.idColumn && index !== undefined) {
        button = el('button', 'ioviewer-csv-element', id);
        button.type = 'button';
        cell.append(button);
      } else {
        cell.textContent = values[column];
        cell.title = values[column];
      }
    }
    if (index === undefined) row.title = t('csv.noGeometry');
    else {
      row.dataset.linked = 'true';
      row.addEventListener('click', () => selection.set([index]));
    }
    return { id, index, row, button };
  }

  function renderPage() {
    for (const tbody of pageBodies) tbody.remove();
    pageBodies = [];
    visibleRows = new Map();
    const start = page * PAGE_SIZE;
    const end = Math.min(start + PAGE_SIZE, results.rows.length);
    function addPageRows(tbody, first, last) {
      for (let i = first; i < last; i++) {
        const item = addRow(tbody, results.rows[i]);
        if (item.button) visibleRows.set(item.index, item);
      }
    }
    if (results.groups) {
      for (const group of results.groups) {
        const first = Math.max(start, group.start);
        const last = Math.min(end, group.start + group.rows.length);
        if (first >= last) continue;
        const tbody = table.createTBody();
        pageBodies.push(tbody);
        const heading = el('th', 'ioviewer-csv-group-heading');
        heading.scope = 'rowgroup';
        heading.colSpan = columnOrder.length;
        const summary = el('div', 'ioviewer-csv-group-summary');
        const subtotal = createTotals(t('csv.categoryTotals'));
        subtotal.update(group.rows.length, group.totals);
        summary.append(el('strong', '', group.category || t('noCategory')), subtotal.element);
        heading.append(summary);
        tbody.insertRow().append(heading);
        addPageRows(tbody, first, last);
      }
    } else {
      const tbody = table.createTBody();
      pageBodies.push(tbody);
      addPageRows(tbody, start, end);
    }
    markSelection();
    empty.hidden = results.rows.length !== 0;
    pagination.hidden = results.rows.length <= PAGE_SIZE;
    range.textContent = message('csv.range', { first: start + 1, last: end, total: results.rows.length });
    previous.disabled = page === 0;
    next.disabled = end === results.rows.length;
  }

  function syncSelection() {
    if (!csv) return;
    let selectedRow;
    let outsideId;
    for (const index of selection.values()) {
      const id = elements[index]?.sourceId;
      if (!csv.rowById.has(id)) continue;
      const position = results.rowById.get(id);
      if (position === undefined) {
        outsideId = id;
        break;
      }
      const selectedPage = Math.floor(position / PAGE_SIZE);
      if (selectedPage !== page) {
        page = selectedPage;
        renderPage();
      }
      selectedRow = visibleRows.get(index)?.row;
      break;
    }
    if (outsideId !== pinned?.id) {
      pinnedRows.replaceChildren();
      pinned = outsideId === undefined ? undefined : addRow(pinnedRows, csv.rows[csv.rowById.get(outsideId)]);
    }
    outside.hidden = !pinned;
    scroller.hidden = !pinned && results.rows.length === 0;
    markSelection();
    (pinned?.row ?? selectedRow)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function applyFilters() {
    results = filterElementRows(csv, search.value, category.selectedIndex > 0 ? category.value : null);
    quantityTotals = sumElementQuantities(csv, results.rows);
    totals.update(results.rows.length, quantityTotals);
    totals.element.hidden = false;
    if (groupByCategory.checked) results = groupElementRows(csv, results, sortColumn, ascending);
    else if (sortColumn !== -1) results = sortElementRows(csv, results, sortColumn, ascending);
    page = 0;
    renderPage();
    scroller.scrollTop = 0;
    syncSelection();
  }

  download.addEventListener('click', () => {
    const blob = new Blob([formatElementCsv(csv.columns, results.rows, quantityTotals, results.groups)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = el('a');
    link.href = url;
    link.download = downloadName;
    link.hidden = true;
    document.body.append(link);
    try {
      link.click();
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  });
  previous.addEventListener('click', () => { page--; renderPage(); scroller.scrollTop = 0; });
  next.addEventListener('click', () => { page++; renderPage(); scroller.scrollTop = 0; });
  search.addEventListener('input', applyFilters);
  category.addEventListener('change', applyFilters);
  groupByCategory.addEventListener('change', applyFilters);
  selection.addEventListener('change', syncSelection);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    const request = ++loadRequest;
    input.value = '';
    download.disabled = true;
    status.textContent = t('csv.loading');
    try {
      const text = await file.text();
      if (request !== loadRequest) return;
      const parsed = parseElementCsv(text);
      const { csv: compatible, conflicts } = reconcileElementRows(parsed, glbUniqueIds);
      csv = compatible;
      downloadName = file.name.replace(/\.csv$/i, '') + '-filtered.csv';
      sortColumn = -1;
      ascending = true;
      columnOrder = [
        ...FIRST_COLUMNS.filter((name) => csv.columns.includes(name)),
        ...csv.columns.filter((name) => !FIRST_COLUMNS.includes(name)),
      ].map((name) => csv.columns.indexOf(name));
      header.replaceChildren();
      const headerRow = header.insertRow();
      for (const column of columnOrder) {
        const cell = el('th');
        cell.scope = 'col';
        const name = csv.columns[column];
        const sort = el('button', 'ioviewer-csv-sort');
        sort.type = 'button';
        sort.title = name;
        const indicator = el('span', 'ioviewer-csv-sort-indicator');
        indicator.setAttribute('aria-hidden', 'true');
        sort.append(el('span', 'ioviewer-csv-sort-label', name), indicator);
        sort.addEventListener('click', () => {
          ascending = sortColumn !== column || !ascending;
          sortColumn = column;
          headerRow.querySelector('[aria-sort]')?.removeAttribute('aria-sort');
          cell.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
          applyFilters();
        });
        cell.append(sort);
        headerRow.append(cell);
      }
      let matched = 0;
      for (const id of elementById.keys()) if (csv.rowById.has(id)) matched++;
      status.textContent = message(matched || conflicts ? 'csv.loaded' : 'csv.noMatch', { file: file.name, matched, total: parsed.rows.length });
      if (conflicts) status.append(' · ', message('csv.conflicts', { count: formatCount(conflicts) }));
      const categoryColumn = csv.columns.indexOf('category');
      category.hidden = categoryColumn < 0;
      groupToggle.hidden = category.hidden;
      groupByCategory.checked = false;
      category.replaceChildren(new Option(t('csv.allCategories'), ''));
      if (categoryColumn >= 0) {
        const categories = [...new Set(csv.rows.map((row) => row[categoryColumn]))];
        categories.sort((a, b) => a.localeCompare(b));
        for (const name of categories) category.add(new Option(name || t('noCategory'), name));
      }
      filters.hidden = csv.rows.length === 0;
      search.value = '';
      pinnedRows.replaceChildren();
      pinned = undefined;
      applyFilters();
      download.disabled = false;
    } catch {
      if (request === loadRequest) {
        status.textContent = t('csv.invalid');
        download.disabled = !csv;
      }
    }
  });
}
