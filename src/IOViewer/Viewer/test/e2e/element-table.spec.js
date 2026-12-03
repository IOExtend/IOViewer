import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

const screenAt = (page, index, xFraction = 0.5) => page.evaluate(({ index, xFraction }) => {
  const { scene, camera } = window.__ioviewer;
  const box = scene.elementBox(index);
  const center = box.getCenter(box.min.clone());
  center.x = box.min.x + (box.max.x - box.min.x) * xFraction;
  center.project(camera);
  const rect = document.getElementById('ioviewer-canvas').getBoundingClientRect();
  return [rect.left + ((center.x + 1) / 2) * rect.width, rect.top + ((1 - center.y) / 2) * rect.height];
}, { index, xFraction });

test('CSV selects all GLB placements and picking in 3D finds the row on another page', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'element-table.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.getByRole('button', { name: 'Таблица элементов' }).click();
  const panel = page.getByRole('region', { name: 'Таблица элементов' });
  const chooser = page.waitForEvent('filechooser');
  await panel.getByRole('button', { name: 'Открыть CSV элементов' }).click();
  const unlinked = Array.from({ length: 100 }, (_, i) => `${1000 + i},Без геометрии,`);
  await (await chooser).setFiles({
    name: 'elements.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(['\uFEFFelementId,name,length_m', '101,"Стена, А",1.2', ...unlinked, '202,Колонна,0'].join('\r\n')),
  });
  await expect(panel.getByRole('status')).toContainText('2 из 102');
  const wall = panel.getByRole('row', { name: /Стена, А/ });
  await wall.getByText('Стена, А').click();
  await expect(wall.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => [...window.__ioviewer.selection.values()])).toEqual([0]);

  await page.mouse.click(...(await screenAt(page, 1)));
  const column = panel.getByRole('row', { name: /Колонна/ });
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => [...window.__ioviewer.selection.values()])).toEqual([1]);
  await page.keyboard.press('Escape');
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'false');
  await panel.locator('input[type=file]').setInputFiles({
    name: 'bad.csv', mimeType: 'text/csv', buffer: Buffer.from('elementId\n202\n202'),
  });
  await expect(panel.getByRole('status')).toContainText('Не удалось прочитать CSV');
  await expect(column).toBeVisible();
  expect(errors).toEqual([]);
});

test('conflicting UniqueIds prevent linking and exclude foreign quantities from totals and downloads', async ({ page }) => {
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'element-table.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.getByRole('button', { name: 'Таблица элементов' }).click();
  const panel = page.getByRole('region', { name: 'Таблица элементов' });
  const heading = 'elementId,uniqueId,name,category,volume_m3';
  const load = async (name, rows) => {
    await panel.locator('input[type=file]').setInputFiles({
      name, mimeType: 'text/csv', buffer: Buffer.from([heading, ...rows].join('\n')),
    });
    await expect(panel.getByRole('status')).toContainText(name);
  };

  const foreign = '101,other-wall-101,Чужая стена,Стены,100';
  await load('foreign.csv', [foreign]);
  await expect(panel.getByRole('status')).toContainText('Связано с 3D: 0 из 1');
  await expect(panel.getByRole('status')).toContainText('конфликта uniqueId: 1');
  await expect(panel.getByRole('button', { name: '101', exact: true })).toHaveCount(0);
  await expect(panel.locator('.ioviewer-csv-totals dd')).toHaveText(['0', '—', '—', '—']);

  const fallback = '202,csv-only-202,Колонна,Опоры,3';
  await load('mixed.csv', [foreign, fallback]);
  await expect(panel.getByRole('status')).toContainText('Связано с 3D: 1 из 2');
  await panel.getByRole('checkbox', { name: 'Группировать по категориям' }).check();
  await expect(panel.locator('.ioviewer-csv-group-heading strong')).toHaveText(['Опоры']);
  await expect(panel.locator('.ioviewer-csv-group-heading dd')).toHaveText(['1', '—', '—', '3 м³']);
  const download = page.waitForEvent('download');
  await panel.getByRole('button', { name: 'Скачать CSV' }).click();
  const file = await readFile(await (await download).path(), 'utf8');
  expect(file).toBe('\uFEFF' + [heading + ',element_count', fallback + ',', 'SUBTOTAL,,,Опоры,3,1', 'TOTAL,,,,3,1', ''].join('\r\n'));

  const toggle = page.getByRole('button', { name: 'Таблица элементов' });
  await toggle.click();
  // Element 101 has two placements. Aim inside the first, away from the gap between them.
  await page.mouse.click(...(await screenAt(page, 0, 0.25)));
  expect(await page.evaluate(() => [...window.__ioviewer.selection.values()])).toEqual([0]);
  await toggle.click();
  await expect(panel.getByRole('button', { name: '101', exact: true })).toHaveCount(0);
  await expect(panel.getByText('Чужая стена')).toHaveCount(0);

  await load('matching.csv', ['101,wall-101,Стена,Стены,5']);
  await expect(panel.getByRole('status')).toContainText('Связано с 3D: 1 из 1');
  await expect(panel.getByRole('status')).not.toContainText('конфликта uniqueId');
  await expect(panel.getByRole('button', { name: '101', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('search and category preserve two-way selection, including a picked row outside the filters', async ({ page }) => {
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'element-table.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.getByRole('button', { name: 'Таблица элементов' }).click();
  const panel = page.getByRole('region', { name: 'Таблица элементов' });
  const fillers = Array.from({ length: 100 }, (_, i) => `${1000 + i},Без геометрии,Колонны`);
  await panel.locator('input[type=file]').setInputFiles({
    name: 'elements.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(['elementId,name,category', '101,Стена А,Стены', '125,Перегородка,Стены',
      ...fillers, '202,Колонна Б,Колонны', '302,Прочее,'].join('\n')),
  });

  const search = panel.getByRole('searchbox', { name: 'Поиск по ID и имени' });
  const category = panel.getByRole('combobox', { name: 'Категория' });
  const wall = panel.getByRole('row', { name: /Стена А/ });
  const column = panel.getByRole('row', { name: /Колонна Б/ });
  const outside = panel.getByText('Выбранный элемент вне фильтра.');

  await search.fill('  сТеНа ');
  await category.selectOption('Стены');
  await expect(panel.locator('tbody tr')).toHaveCount(1);
  await wall.getByRole('button').click();
  await expect(wall.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => [...window.__ioviewer.selection.values()])).toEqual([0]);

  await page.mouse.click(...(await screenAt(page, 1)));
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await expect(outside).toBeVisible();
  await expect(search).toHaveValue('  сТеНа ');
  await expect(category).toHaveValue('Стены');
  await expect(wall.getByRole('button')).toHaveAttribute('aria-pressed', 'false');

  await wall.getByRole('button').click();
  await expect(column).toHaveCount(0);
  await expect(outside).toBeHidden();
  await search.fill('');
  await category.selectOption('Колонны');
  await page.mouse.click(...(await screenAt(page, 1)));
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByText('101–101 из 101')).toBeVisible();
  await expect(outside).toBeHidden();

  await search.fill('202');
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.locator('tbody tr')).toHaveCount(1);
  await search.fill('нет совпадений');
  await expect(panel.getByText('Подходящих строк нет.')).toBeVisible();
  await expect(column.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await expect(outside).toBeVisible();
  await page.mouse.click(920, 80);
  await expect(outside).toBeHidden();
  await expect(column).toHaveCount(0);
  await category.selectOption({ label: 'Без категории' });
  await search.fill('30');
  await expect(panel.getByRole('row', { name: /Прочее/ })).toBeVisible();
});

test('downloads sorted matches and their totals, excluding the pinned row', async ({ page }) => {
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'element-table.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.getByRole('button', { name: 'Таблица элементов' }).click();
  const panel = page.getByRole('region', { name: 'Таблица элементов' });
  const button = panel.getByRole('button', { name: 'Скачать CSV' });
  await expect(button).toBeDisabled();
  const heading = 'category,name,elementId,length_m,area_m2,volume_m3';
  const matching = ['Стены,Деталь А,101,0,2,3',
    ...Array.from({ length: 100 }, (_, i) => `Стены,Деталь ${i},${i === 99 ? 2 : 1000 + i},${i + 1},0.5,0.25`)];
  await panel.locator('input[type=file]').setInputFiles({
    name: 'model.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from([heading, ...matching, 'Колонны,Деталь Б,202,-1,50,60', 'Стены,Перегородка,303,,,'].join('\n')),
  });
  await expect(button).toBeEnabled();

  const search = panel.getByRole('searchbox');
  await search.fill('ДЕТАЛЬ');
  await panel.getByRole('combobox', { name: 'Категория' }).selectOption('Стены');
  const totals = panel.locator('dl[aria-label="Итоги выборки"]');
  await expect(totals.locator('dd')).toHaveText(['101', '5 050 м', '52 м²', '28 м³']);

  const id = panel.getByRole('columnheader', { name: 'elementId' });
  const length = panel.getByRole('columnheader', { name: 'length_m' });
  await id.getByRole('button').click();
  await expect(id).toHaveAttribute('aria-sort', 'ascending');
  await expect(panel.locator('tbody tr').first()).toContainText('Деталь 99');
  await length.getByRole('button').press('Enter');
  await expect(id).not.toHaveAttribute('aria-sort');
  await expect(length).toHaveAttribute('aria-sort', 'ascending');
  await expect(panel.locator('tbody tr').first()).toContainText('Деталь А');
  await length.getByRole('button').click();
  await expect(length).toHaveAttribute('aria-sort', 'descending');
  await expect(panel.locator('tbody tr').first()).toContainText('Деталь 99');

  await panel.getByRole('button', { name: 'Далее' }).click();
  await expect(panel.getByText('101–101 из 101')).toBeVisible();
  await page.mouse.click(...(await screenAt(page, 1)));
  await expect(panel.getByRole('button', { name: '202' })).toHaveAttribute('aria-pressed', 'true');
  await expect(totals.locator('dd')).toHaveText(['101', '5 050 м', '52 м²', '28 м³']);

  async function download() {
    const pending = page.waitForEvent('download');
    await button.click();
    const file = await pending;
    expect(file.suggestedFilename()).toBe('model-filtered.csv');
    return readFile(await file.path(), 'utf8');
  }

  const exportHeading = heading + ',element_count';
  const exported = await download();
  expect(exported).toBe('\uFEFF' + [
    exportHeading, ...[...matching].reverse().map((row) => row + ','), ',,TOTAL,5050,52,28,101', '',
  ].join('\r\n'));
  await panel.getByRole('combobox', { name: 'Категория' }).selectOption({ label: 'Все категории' });
  await expect(length).toHaveAttribute('aria-sort', 'descending');
  await expect(panel.getByText('101–102 из 102')).toBeVisible();
  await expect(panel.getByText('Выбранный элемент вне фильтра.')).toBeHidden();
  await expect(panel.getByRole('button', { name: '202' })).toHaveAttribute('aria-pressed', 'true');
  await expect(totals.locator('dd')).toHaveText(['102', '5 049 м', '102 м²', '88 м³']);
  await search.fill('Нет совпадений');
  await expect(panel.getByRole('button', { name: '202' })).toHaveAttribute('aria-pressed', 'true');
  await expect(totals.locator('dd')).toHaveText(['0', '—', '—', '—']);
  expect(await download()).toBe(`\uFEFF${exportHeading}\r\n,,TOTAL,,,,0\r\n`);

  await panel.locator('input[type=file]').setInputFiles({
    name: 'reopened.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(exported),
  });
  await expect(panel.getByRole('status')).toContainText('1 из 101');
  await expect(totals.locator('dd')).toHaveText(['101', '5 050 м', '52 м²', '28 м³']);
  await expect(panel.getByRole('row', { name: /TOTAL/ })).toHaveCount(0);
});

test('groups across pages, shows full category totals and downloads subtotals', async ({ page }) => {
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'element-table.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.getByRole('button', { name: 'Таблица элементов' }).click();
  const panel = page.getByRole('region', { name: 'Таблица элементов' });
  const heading = 'elementId,category,name,length_m,area_m2,volume_m3';
  const walls = ['101,Стены,Деталь А,0,2,3',
    ...Array.from({ length: 100 }, (_, i) => `${1000 + i},Стены,Деталь ${i},${i + 1},0.5,0.25`)];
  const column = '202,Опоры,Деталь Б,-1,50,60';
  await panel.locator('input[type=file]').setInputFiles({
    name: 'model.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from([heading, walls[0], column, ...walls.slice(1), '500,Стены,Перегородка,50,50,50'].join('\n')),
  });
  await panel.getByRole('searchbox').fill('Деталь');
  await panel.getByRole('checkbox', { name: 'Группировать по категориям' }).check();
  const groups = panel.locator('.ioviewer-csv-group-heading');
  const wallsHeader = groups.filter({ has: page.getByText('Стены', { exact: true }) });
  const supports = groups.filter({ has: page.getByText('Опоры', { exact: true }) });
  await expect(groups.locator('strong')).toHaveText(['Опоры', 'Стены']);
  await expect(wallsHeader.locator('dd')).toHaveText(['101', '5 050 м', '52 м²', '28 м³']);
  await expect(supports.locator('dd')).toHaveText(['1', '-1 м', '50 м²', '60 м³']);
  const sort = panel.getByRole('button', { name: 'length_m' });
  await sort.click();
  await sort.click();
  await expect(wallsHeader.locator('xpath=../following-sibling::tr[1]')).toContainText('Деталь 99');

  await panel.getByRole('button', { name: 'Далее' }).click();
  await expect(groups.locator('strong')).toHaveText(['Стены']);
  await expect(wallsHeader.locator('dd')).toHaveText(['101', '5 050 м', '52 м²', '28 м³']);
  await page.mouse.click(...(await screenAt(page, 1)));
  await expect(panel.getByRole('button', { name: '202' })).toHaveAttribute('aria-pressed', 'true');

  const download = page.waitForEvent('download');
  await panel.getByRole('button', { name: 'Скачать CSV' }).click();
  const file = await readFile(await (await download).path(), 'utf8');
  expect(file).toBe('\uFEFF' + [
    heading + ',element_count',
    column + ',', 'SUBTOTAL,Опоры,,-1,50,60,1',
    ...[...walls].reverse().map(row => row + ','), 'SUBTOTAL,Стены,,5050,52,28,101',
    'TOTAL,,,5049,102,88,102', '',
  ].join('\r\n'));
  await panel.locator('input[type=file]').setInputFiles({ name: 'reopened.csv', mimeType: 'text/csv', buffer: Buffer.from(file) });
  await expect(panel.getByRole('status')).toContainText('2 из 102');
  await expect(panel.getByRole('row', { name: /(?:SUBTOTAL|TOTAL)/ })).toHaveCount(0);
});
