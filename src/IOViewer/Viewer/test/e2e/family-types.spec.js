import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

const file = (name) => path.join(viewerDir, 'test-results', `${name}.html`);

async function open(page, name) {
  const errors = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(file(name)).href);
  await page.evaluate(() => window.__ioviewer.ready);
  return errors;
}

// A page exported by the CLI, marked as the export of a family with incomplete geometry would be.
function marked(source, name) {
  const html = readFileSync(file(source), 'utf8');
  const changed = html.replace('"truncated":null', '"truncated":null,"incomplete":true');
  expect(changed).not.toBe(html);
  writeFileSync(file(name), changed);
}

test('an incomplete model shows the banner', async ({ page }) => {
  marked('building', 'incomplete');
  const errors = await open(page, 'incomplete');
  const banner = page.locator('.ioviewer-banner');
  await expect(banner).toHaveText('Геометрия неполная');
  await banner.locator('.ioviewer-panel-close').click();
  await expect(banner).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('an incomplete and truncated model names both in one banner', async ({ page }) => {
  const html = readFileSync(file('building'), 'utf8')
    .replace('"truncated":null', '"truncated":{"meshes":40,"totalMeshes":67},"incomplete":true');
  writeFileSync(file('incomplete-truncated'), html);
  await open(page, 'incomplete-truncated');
  const banner = page.locator('.ioviewer-banner');
  await expect(banner).toHaveCount(1);
  await expect(banner).toHaveText('Геометрия неполная · Показано 40 из 67 мешей: модель обрезана настройкой MaxMeshVertices');
});

const typePanel = (page) => page.locator('.ioviewer-side-panel[data-panel="familyType"]');
const typeSelect = (page) => typePanel(page).locator('select');
const row = (page, name) => typePanel(page).locator('tr', { has: page.locator('th', { hasText: name }) }).locator('td');
const shownInstances = (page) => page.evaluate(() => [0, 1].map((i) => window.__ioviewer.scene.isInstanceVisible(i)));
const frame = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const selected = (page) => page.evaluate(() => [...window.__ioviewer.selection.values()]);
const shownBox = (page) => page.evaluate(() => {
  const { min, max } = window.__ioviewer.scene.visibleBox();
  return { min: min.toArray(), max: max.toArray() };
});
// Client positions of the centre and the 8 corners of a box given as plain numbers, as the camera projects them now.
const onScreen = (page, box) => page.evaluate(({ min, max }) => {
  const { camera, scene } = window.__ioviewer;
  camera.updateMatrixWorld();
  const rect = document.getElementById('ioviewer-canvas').getBoundingClientRect();
  const point = (at) => {
    const p = scene.visibleBox().min.clone().set(...at).project(camera);
    return [rect.left + ((p.x + 1) / 2) * rect.width, rect.top + ((1 - p.y) / 2) * rect.height];
  };
  const corners = Array.from({ length: 8 }, (_, k) => point([0, 1, 2].map((axis) => (k >> axis & 1 ? max : min)[axis])));
  return { centre: point(min.map((value, axis) => (value + max[axis]) / 2)), corners };
}, box);

// Records the boxes of both types and frames them together, so that a click at the hidden one lands on the canvas.
async function frameBoth(page) {
  const saved = await shownBox(page);
  await typeSelect(page).selectOption('1');
  const other = await shownBox(page);
  await page.evaluate(([a, b]) => {
    const { controls, scene } = window.__ioviewer;
    const box = scene.visibleBox();
    box.min.set(...a.min.map((value, axis) => Math.min(value, b.min[axis])));
    box.max.set(...a.max.map((value, axis) => Math.max(value, b.max[axis])));
    controls.fitBox(box, false);
  }, [saved, other]);
  await typeSelect(page).selectOption('0');
  await frame(page);
  return { saved, other };
}

test('switching changes what is shown and keeps the camera', async ({ page }) => {
  const errors = await open(page, 'family');
  await expect(typePanel(page)).toBeVisible();
  await expect(typePanel(page).locator('h2')).toHaveText('Типоразмер');
  await expect(typeSelect(page)).toHaveValue('0');
  await expect(typeSelect(page).locator('option')).toHaveText(['Small · сохранённый', 'Wide', 'Missing']);
  await expect(row(page, 'Width')).toHaveText('300 mm');
  await expect(row(page, 'Material')).toHaveText('—');
  expect(await shownInstances(page)).toEqual([true, false]);
  const camera = () => page.evaluate(() => window.__ioviewer.camera.position.toArray());
  const before = await camera();

  await typeSelect(page).selectOption('1');
  expect(await shownInstances(page)).toEqual([false, true]);
  await expect(row(page, 'Width')).toHaveText('1300 mm');
  await expect(row(page, 'Material')).toHaveText('Steel');
  await frame(page);
  expect(await camera()).toEqual(before);

  await typeSelect(page).selectOption('0');
  expect(await shownInstances(page)).toEqual([true, false]);
  await expect(row(page, 'Material')).toHaveText('—');
  expect(errors).toEqual([]);
});

test('an unavailable type hides the family forms and says why', async ({ page }) => {
  const errors = await open(page, 'family');
  await typeSelect(page).selectOption('2');
  expect(await shownInstances(page)).toEqual([false, false]);
  expect(await page.evaluate(() => window.__ioviewer.scene.visibleBox().isEmpty())).toBe(true);
  await expect(typePanel(page)).toContainText('Геометрия недоступна');
  await expect(typePanel(page)).toContainText('Конструкция семейства пока не поддерживается: sweep');
  await expect(row(page, 'Width')).toHaveText('2000 mm');
  await expect(typePanel(page).getByText('Рассчитано по связям семейства')).toBeHidden();
  await frame(page);

  await typeSelect(page).selectOption('0');
  expect(await shownInstances(page)).toEqual([true, false]);
  await expect(typePanel(page).getByText('Геометрия недоступна')).toBeHidden();
  expect(errors).toEqual([]);
});

test('pick, box select, measure, section fit and zoom see only the active type', async ({ page }) => {
  const errors = await open(page, 'family');
  const { saved, other } = await frameBoth(page);
  const hidden = await onScreen(page, other);
  const active = await onScreen(page, saved);

  await page.mouse.click(...hidden.centre);
  expect(await selected(page)).toEqual([]);
  await page.mouse.click(...active.centre);
  expect(await selected(page)).toEqual([0]);

  await page.evaluate(() => window.__ioviewer.selection.clear());
  const all = [...active.corners, ...hidden.corners];
  const xs = all.map(([x]) => x), ys = all.map(([, y]) => y);
  await page.keyboard.down('Shift');
  await page.mouse.move(Math.min(...xs) - 15, Math.min(...ys) - 15);
  await page.mouse.down();
  await page.mouse.move(Math.max(...xs) + 15, Math.max(...ys) + 15, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.up('Shift');
  expect(await selected(page)).toEqual([0]);

  // A section plane stays where it is in the model, and a measurement does not outlive the geometry it was taken on.
  const planeBefore = await page.evaluate(() => {
    const { sections, measure, scene } = window.__ioviewer;
    sections.addPlane('x');
    sections.updatePlane(0, { offset: 0.05 });
    const plane = sections.clipPlane(0);
    const point = [...plane.normal.toArray(), plane.constant];
    sections.updatePlane(0, { enabled: false });
    measure.add(scene.visibleBox().min);
    measure.add(scene.visibleBox().max);
    return point;
  });
  await typeSelect(page).selectOption('1');
  const after = await page.evaluate(() => {
    const { sections, measure } = window.__ioviewer;
    const plane = sections.clipPlane(0);
    return {
      points: measure.points.length, plane: [...plane.normal.toArray(), plane.constant],
      model: { min: sections.modelBox.min.toArray(), max: sections.modelBox.max.toArray() },
    };
  });
  expect(after.points).toBe(0);
  after.plane.forEach((value, i) => expect(value).toBeCloseTo(planeBefore[i], 9));
  expect(after.model).toEqual(other);

  const fitted = await page.evaluate(() => {
    const { sections } = window.__ioviewer;
    sections.reset();
    sections.fitBoxToShown();
    return { min: sections.box.min.toArray(), max: sections.box.max.toArray() };
  });
  expect(fitted.min[0]).toBeCloseTo(other.min[0], 2);
  expect(fitted.max[0]).toBeCloseTo(other.max[0], 2);
  await page.evaluate(() => window.__ioviewer.sections.reset());

  await page.locator('[data-tool="fit"]').click();
  await expect.poll(() => page.evaluate(() => window.__ioviewer.controls.target.x))
    .toBeCloseTo((other.min[0] + other.max[0]) / 2, 3);
  expect(errors).toEqual([]);
});

test('the computed caption and the properties note appear only off the saved type', async ({ page }) => {
  const errors = await open(page, 'family');
  await page.evaluate(() => window.__ioviewer.selection.set([0]));
  const caption = typePanel(page).getByText('Рассчитано по связям семейства');
  const note = page.locator('#ioviewer-properties').getByText('Свойства описывают сохранённый типоразмер');
  await expect(page.locator('#ioviewer-properties')).toBeVisible();
  await expect(caption).toBeHidden();
  await expect(note).toBeHidden();

  await typeSelect(page).selectOption('1');
  await expect(caption).toBeVisible();
  await expect(note).toBeVisible();
  expect(await selected(page)).toEqual([0]);

  await typeSelect(page).selectOption('2');
  await expect(caption).toBeHidden();
  await expect(note).toBeVisible();
  await page.evaluate(() => window.__ioviewer.selection.set([1]));
  await expect(note).toBeVisible();

  await typeSelect(page).selectOption('0');
  await expect(caption).toBeHidden();
  await expect(note).toBeHidden();
  expect(errors).toEqual([]);
});

test('names, values and reasons of types are shown as text', async ({ page }) => {
  const errors = await open(page, 'family-text');
  await expect(typeSelect(page).locator('option')).toHaveText(
    ['сохранённый', '<img src=x onerror="window.__injected=1">', 'Типоразмер «Ё» "в кавычках"']);
  await typeSelect(page).selectOption('1');
  await expect(row(page, '</script><b>Note</b>')).toHaveText('<b>"quoted"</b>');
  await expect(typePanel(page)).toContainText('future-code: <i>why</i>');
  await typeSelect(page).selectOption('2');
  await expect(row(page, 'Ширина')).toHaveText('</script>');
  await expect(typePanel(page).locator('img, b, i, script')).toHaveCount(0);
  expect(await page.evaluate(() => window.__injected)).toBeUndefined();
  expect(errors).toEqual([]);
});

test('one type shows no panel', async ({ page }) => {
  const errors = await open(page, 'family-one');
  await expect(typePanel(page)).toHaveCount(0);
  await expect(page.locator('.ioviewer-rail-button[data-panel="familyType"]')).toHaveCount(0);
  expect(await shownInstances(page)).toEqual([true, true]);
  expect(errors).toEqual([]);
});

test('a model without geometry opens without errors', async ({ page }) => {
  const errors = await open(page, 'empty');
  await expect(page.locator('#ioviewer-message')).toHaveText('Нет геометрии');
  await expect(page.locator('.ioviewer-banner')).toHaveCount(0);
  expect(errors).toEqual([]);
});
