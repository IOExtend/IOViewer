import assert from 'node:assert/strict';
import test from 'node:test';
import { filterElementRows, formatElementCsv, groupElementRows, parseElementCsv, reconcileElementRows, sortElementRows, sumElementQuantities } from '../../src/model/elementCsv.js';

test('reconciles supplied UniqueIds and keeps rows lacking either identity', () => {
  const parsed = parseElementCsv([
    'elementId,uniqueId,volume_m3', '101,foreign,100', '102,wall,2', '103,,3', '104,csv-only,4',
    '105,ambiguous,100', '106,  ,6', '107,unmodeled,7',
  ].join('\n'));
  const glbUniqueIds = { 101: 'wall', 102: 'wall', 103: 'known', 105: null, 106: 'known' };
  const { csv, conflicts } = reconcileElementRows(parsed, glbUniqueIds);
  assert.equal(conflicts, 2);
  assert.deepEqual([...csv.rowById], [['102', 0], ['103', 1], ['104', 2], ['106', 3], ['107', 4]]);
  assert.deepEqual(sumElementQuantities(csv, csv.rows), [null, null, 22]);
  assert.equal(parsed.rows.length, 7);

  const legacy = parseElementCsv('elementId,volume_m3\n101,1');
  assert.deepEqual(reconcileElementRows(legacy, glbUniqueIds), { csv: legacy, conflicts: 0 });
  assert.deepEqual(reconcileElementRows(parsed, undefined), { csv: parsed, conflicts: 0 });
});

test('reads RvtIO CSV with BOM, LF/CRLF, Unicode, quotes, empty cells and zero', () => {
  const value = parseElementCsv('\uFEFFelementId,name,volume_m3\r\n-2,"Стена, ""А""\r\nсекция",\r\n0,,0');
  assert.deepEqual(value.columns, ['elementId', 'name', 'volume_m3']);
  assert.deepEqual(value.rows, [['-2', 'Стена, "А"\r\nсекция', ''], ['0', '', '0']]);
  assert.equal(value.rowById.get('0'), 1);
  assert.deepEqual(parseElementCsv('elementId,name\n').rows, []);
});

test('rejects missing and duplicate keys, malformed fields and noncanonical ids', () => {
  for (const csv of ['name\nWall', 'elementId,elementId\n1,1', 'elementId\n1\n1',
    'elementId,name\n1', 'elementId,name\n1,"unfinished', 'elementId,name\n1,"x"oops',
    'elementId\n1e2', 'elementId\n"10\n"', 'elementId\n-0', 'elementId\n9007199254740993']) {
    assert.throws(() => parseElementCsv(csv));
  }
});

test('matches partial IDs or names within a category and indexes filtered rows in CSV order', () => {
  const csv = parseElementCsv('elementId,name,category\n21,Стена A,Стены\n2,Колонна,Опоры\n30,Стена Б,Стены\n31,,');
  const category = filterElementRows(csv, '  сТЕНА ', 'Стены');
  assert.deepEqual([...category.rowById], [['21', 0], ['30', 1]]);
  assert.deepEqual([...filterElementRows(csv, '2', 'Опоры').rowById], [['2', 0]]);
  assert.deepEqual([...filterElementRows(csv, '', '').rowById], [['31', 0]]);
  assert.deepEqual(filterElementRows(csv, 'стена', 'Опоры').rows, []);
  assert.equal(filterElementRows(csv, ' ', null), csv);
  assert.equal(filterElementRows(parseElementCsv('elementId\n21'), '2', null).rows.length, 1);
});

test('writes UTF-8 CSV headings, quoted fields and negative numbers in the original column order', () => {
  const columns = ['elementId', 'length_m', 'name'];
  const rows = [['-2', '-1.2e-3', 'Стена, "А"\r\nсекция'], ['21', '0', '']];
  const output = formatElementCsv(columns, rows);
  assert.equal(output, '\uFEFFelementId,length_m,name\r\n-2,-1.2e-3,"Стена, ""А""\r\nсекция"\r\n21,0,\r\n');
  assert.deepEqual(parseElementCsv(output).rows, rows);
  assert.equal(formatElementCsv(columns, []), '\uFEFFelementId,length_m,name\r\n');
});

test('sorts IDs and quantities numerically and keeps missing values last in either direction', () => {
  const csv = parseElementCsv([
    'elementId,categoryId,typeId,length_m,area_m2,volume_m3',
    '10,-2,10,10,10,10',
    '2,-10,2,2,2,2',
    '-3,,,,,',
    '4,-2,4,-0.4,4e-1,4e-1',
    '11,-2,11,2,2,2',
    '5,-2,5,n/a,n/a,n/a',
  ].join('\n'));
  const ids = (column, ascending) => [...sortElementRows(csv, csv, column, ascending).rowById.keys()];
  assert.deepEqual(ids(0, true), ['-3', '2', '4', '5', '10', '11']);
  assert.deepEqual(ids(1, true), ['2', '10', '4', '11', '5', '-3']);
  assert.deepEqual(ids(2, false), ['11', '10', '5', '4', '2', '-3']);
  for (const column of [3, 4, 5]) {
    assert.deepEqual(ids(column, true), ['4', '2', '11', '10', '-3', '5']);
    assert.deepEqual(ids(column, false), ['10', '2', '11', '4', '-3', '5']);
  }
  assert.deepEqual([...csv.rowById.keys()], ['10', '2', '-3', '4', '11', '5']);
});

test('sorts filtered text rows alphabetically with stable ties and reindexes the rows', () => {
  const csv = parseElementCsv('elementId,name,category\n10,Bravo,A\n3,,A\n9,alpha,A\n4,Alpha,A\n5,Able,B');
  const results = sortElementRows(csv, filterElementRows(csv, '', 'A'), 1, true);
  assert.deepEqual([...results.rowById], [['9', 0], ['4', 1], ['10', 2], ['3', 3]]);
});

test('sums finite quantities in the filtered rows and distinguishes missing measurements from zero', () => {
  const csv = parseElementCsv([
    'elementId,category,name,volume_m3,length_m,area_m2',
    '1,Стены,Стена А,1.25,2,0',
    '2,Стены,Стена Б,,4.5e0,0',
    '3,Стены,Стена В,2.75, n/a ,0x10',
    '4,Стены,Дверь,90,99,99',
    '5,Колонны,Стена Г,25,29,29',
    '6,Стены,Стена Д,Infinity,-.5,',
  ].join('\n'));
  const { rows } = filterElementRows(csv, 'стена', 'Стены');
  assert.deepEqual(sumElementQuantities(csv, rows), [6, 0, 4]);
  assert.deepEqual(sumElementQuantities(csv, []), [null, null, null]);
  const lengthOnly = parseElementCsv('elementId,length_m\n1,0');
  assert.deepEqual(sumElementQuantities(lengthOnly, lengthOnly.rows), [0, null, null]);
});

test('appends and reopens a totals footer with the original quantity column order', () => {
  const csv = parseElementCsv('name,length_m,elementId,volume_m3,area_m2\nA,10.5,2,,4\nB,-3,1,,');
  const { rows } = sortElementRows(csv, csv, csv.idColumn, true);
  const output = formatElementCsv(csv.columns, rows, sumElementQuantities(csv, csv.rows));
  assert.equal(output, '\uFEFFname,length_m,elementId,volume_m3,area_m2,element_count\r\n' +
    'B,-3,1,,,\r\nA,10.5,2,,4,\r\n,7.5,TOTAL,,4,2\r\n');

  const reopened = parseElementCsv(output.replace('TOTAL,,4,2', 'TOTAL,,4,99'));
  assert.deepEqual([...reopened.rowById.keys()], ['1', '2']);
  assert.equal(formatElementCsv(reopened.columns, reopened.rows, sumElementQuantities(reopened, reopened.rows)), output);

  for (const invalid of ['elementId\nTOTAL', 'elementId,element_count\nTOTAL,0\n1,', 'elementId,element_count\nTOTAL']) {
    assert.throws(() => parseElementCsv(invalid));
  }
});

test('groups filtered rows, sorts inside each category and round-trips subtotal rows', () => {
  const csv = parseElementCsv([
    'elementId,category,length_m,name', '9,B,2,Keep', '3,A,5,Keep', '2,B,10,Keep',
    '1,A,,Keep', '4,,1,Keep', '5,A,99,Other',
  ].join('\n'));
  const filtered = filterElementRows(csv, 'Keep', null);
  const results = groupElementRows(csv, filtered, 2, false);
  assert.deepEqual([...results.rowById], [['3', 0], ['1', 1], ['2', 2], ['9', 3], ['4', 4]]);
  assert.deepEqual(results.groups.map(({ category, start, totals }) => [category, start, totals]), [
    ['A', 0, [5, null, null]], ['B', 2, [12, null, null]], ['', 4, [1, null, null]],
  ]);
  assert.deepEqual(groupElementRows(csv, filtered, 1, false).groups.map(group => group.category), ['B', 'A', '']);

  const output = formatElementCsv(csv.columns, results.rows, sumElementQuantities(csv, filtered.rows), results.groups);
  assert.equal(output, '\uFEFF' + [
    'elementId,category,length_m,name,element_count',
    '3,A,5,Keep,', '1,A,,Keep,', 'SUBTOTAL,A,5,,2',
    '2,B,10,Keep,', '9,B,2,Keep,', 'SUBTOTAL,B,12,,2',
    '4,,1,Keep,', 'SUBTOTAL,,1,,1', 'TOTAL,,18,,5', '',
  ].join('\r\n'));
  assert.deepEqual(parseElementCsv(output).rows.map(row => row.slice(0, -1)), results.rows);
  assert.throws(() => parseElementCsv('elementId,category,element_count\nSUBTOTAL,A,1'));
});

test('writes formula-like spreadsheet fields as text without doubling existing protection', () => {
  const input = ['=1+2', ' +1+2', '-2-3', '@SUM(1)', '\t12', '\n12', "'=1+2", '+2.5'];
  const csv = formatElementCsv(['elementId', 'name'], input.map((value, i) => [String(i), value]));
  assert.deepEqual(parseElementCsv(csv).rows.map((row) => row[1]), [
    "'=1+2", "' +1+2", "'-2-3", "'@SUM(1)", "'\t12", "'\n12", "'=1+2", '+2.5',
  ]);
});
