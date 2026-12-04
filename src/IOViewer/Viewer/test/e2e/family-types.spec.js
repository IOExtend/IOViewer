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

// RGB of the screen pixels from (x, y) rightwards; the PNG is decoded by the page itself.
async function pixelRow(page, [x, y], width) {
  const png = await page.screenshot({ clip: { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: 1 } });
  return page.evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: 1 });
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const { data } = context.getImageData(0, 0, image.width, 1);
    return Array.from({ length: image.width }, (_, i) => [...data.slice(4 * i, 4 * i + 3)]);
  }, png.toString('base64'));
}

const pixel = async (page, at) => (await pixelRow(page, at, 1))[0];

// Revit shades a family with one light fixed to the view, in the colour values of the screen: colour x (0.5 + 0.988 n·L +
// 0.433 (n·H)^55), n the normal and L = (-0.338, 0.175, 0.925) in view space (x right, y up, z to the viewer), H halfway
// between L and the viewer; fitted to its shots of a sample valve. The boxes here are (120, 140, 160). With the camera
// turned 30 degrees round them, the face -Y looks 30 degrees to the left of the viewer and the face +X 60 to the right.
// Turns the camera 30 degrees round the boxes and returns the screen points of the middle of their faces -Y and +X.
const turnedFaces = (page) => page.evaluate(() => {
  const { controls, scene } = window.__ioviewer;
  const { min, max } = scene.visibleBox();
  const centre = min.clone().add(max).multiplyScalar(0.5);
  const eye = centre.clone().set(Math.sin(Math.PI / 6), -Math.cos(Math.PI / 6), 0).multiplyScalar(3).add(centre);
  controls.setProjection('orthographic');
  controls.restoreViewCamera({ position: eye.toArray(), target: centre.toArray(), up: [0, 0, 1], orthographicHeight: 1 });
  controls.camera.updateMatrixWorld();
  const rect = document.getElementById('ioviewer-canvas').getBoundingClientRect();
  return [[centre.x, min.y, centre.z], [max.x, centre.y, centre.z]].map((at) => {
    const p = centre.clone().set(...at).project(controls.camera);
    return [rect.left + ((p.x + 1) / 2) * rect.width, rect.top + ((1 - p.y) / 2) * rect.height];
  });
});

const facePixels = async (page, faces) => {
  await frame(page);
  return [await pixel(page, faces[0]), await pixel(page, faces[1])];
};

const near = (actual, expected, label) => expected.forEach((value, i) =>
  expect(Math.abs(actual[i] - value), `${label}: ${actual} instead of ${expected}`).toBeLessThanOrEqual(2));

test('a family is shaded as Revit shades it', async ({ page }) => {
  const errors = await open(page, 'family-flat');
  const [left, right] = await facePixels(page, await turnedFaces(page));
  near(left, [176, 206, 235], 'face -Y');
  near(right, [80, 94, 107], 'face +X');
  expect(errors).toEqual([]);
});

// Revit's shading is brighter than the viewer's lights; on the colours the viewer itself puts on a part it would clip
// white mode into one flat patch and turn the orange of a selection yellow.
test('highlight and white mode look on a family page as on other pages', async ({ page }) => {
  const looks = {};
  const errors = [];
  for (const name of ['flat', 'family-flat']) {
    errors.push(await open(page, name));
    await page.evaluate(() => window.__ioviewer.scene.isolate([0])); // the box the saved type of the family shows
    const faces = await turnedFaces(page);
    await page.evaluate(() => window.__ioviewer.scene.setDisplayMode('white'));
    const white = await facePixels(page, faces);
    await page.evaluate(() => {
      window.__ioviewer.scene.setDisplayMode('materials');
      window.__ioviewer.scene.setHighlighted([0]);
    });
    const highlighted = await facePixels(page, faces);
    await page.evaluate(() => window.__ioviewer.scene.setHighlighted([]));
    looks[name] = { white, highlighted, after: await facePixels(page, faces) };
  }
  for (const look of ['white', 'highlighted']) {
    looks['family-flat'][look].forEach((actual, face) => near(actual, looks.flat[look][face], `${look}, face ${face}`));
  }
  near(looks['family-flat'].after[0], [176, 206, 235], 'face -Y with the highlight gone');
  expect(errors.flat()).toEqual([]);
});

// Parts of a family are told apart where their faces coincide by a bias of some depth-buffer units. A bias that also grew
// with the slope of a face would pull a face seen at a grazing angle in front of the one that hides it, as a line one pixel
// wide for every part before its own: in the bore of a flange, lines that Revit does not draw.
test('a face seen at a grazing angle just behind another does not show through it', async ({ page }) => {
  const errors = await open(page, 'family-hidden');
  const [from, to] = await page.evaluate(() => {
    const { controls, scene } = window.__ioviewer;
    const { min } = scene.visibleBox(); // the viewer centres a model: this is (0, 0, 0) of the document
    const front = (x) => min.clone().set(min.x + x, min.y, min.z + 0.15); // on the square, halfway up
    const centre = front(0.15);
    controls.setProjection('orthographic');
    controls.restoreViewCamera({
      position: [centre.x, centre.y - 3, centre.z], target: centre.toArray(), up: [0, 0, 1], orthographicHeight: 0.4,
    });
    controls.camera.updateMatrixWorld();
    const rect = document.getElementById('ioviewer-canvas').getBoundingClientRect();
    return [0.05, 0.25].map((x) => {
      const p = front(x).project(controls.camera);
      return [rect.left + ((p.x + 1) / 2) * rect.width, rect.top + ((1 - p.y) / 2) * rect.height];
    });
  });
  // The columns of the row across the front square that show the red strip.
  const red = async () => {
    await frame(page);
    const row = await pixelRow(page, from, to[0] - from[0]);
    return row.flatMap(([r, , b], column) => (r > b ? [column] : []));
  };
  expect(await red()).toEqual([]);
  await page.evaluate(() => window.__ioviewer.scene.setHiddenElements([0]));
  expect((await red()).length).toBeGreaterThan(50); // the strip is there behind the square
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

// The page `family-program` computes its second type: one box over x -0.65..1.35 of the view, where the saved type has
// two boxes of 0.3, at x -0.65 and 0.35.
const savedBoxes = { min: [-0.65, -0.15, -0.15], max: [0.65, 0.15, 0.15] };
const computedBox = { min: [-0.65, -0.15, -0.15], max: [1.35, 0.15, 0.15] };
const boxNear = (actual, expected) => ['min', 'max'].forEach((end) =>
  actual[end].forEach((value, axis) => expect(value, `${end} ${axis}`).toBeCloseTo(expected[end][axis], 5)));

test('a page with a program computes a type, draws it and comes back to the saved one', async ({ page }) => {
  const errors = await open(page, 'family-program');
  boxNear(await shownBox(page), savedBoxes);

  await typeSelect(page).selectOption('1');
  await expect(typePanel(page).getByText('Рассчитано по связям семейства')).toBeVisible();
  await expect(row(page, 'Width')).toHaveText('2000 mm');
  boxNear(await shownBox(page), computedBox);
  await page.locator('[data-tool="fit"]').click();
  await expect.poll(() => page.evaluate(() => window.__ioviewer.controls.target.x)).toBeCloseTo(0.35, 3);
  await frame(page);
  await page.mouse.click(...(await onScreen(page, computedBox)).centre);
  expect(await selected(page)).toEqual([0]);

  await typeSelect(page).selectOption('0');
  boxNear(await shownBox(page), savedBoxes);
  expect(await page.evaluate(() => window.__ioviewer.scene.instanceCount)).toBe(2);
  await typeSelect(page).selectOption('1');
  boxNear(await shownBox(page), computedBox);
  expect(errors).toEqual([]);
});

test('a family type can be computed offline when its labels fall back to English', async ({ page, context }) => {
  await context.setOffline(true);
  const url = pathToFileURL(file('family-program'));
  url.searchParams.set('lang', 'de');
  await page.goto(url.href);
  await page.evaluate(() => window.__ioviewer.ready);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(typeSelect(page)).toHaveAttribute('aria-label', 'Family type');
  await typeSelect(page).selectOption('1');
  await expect(typePanel(page).getByText('Computed from the family constraints')).toBeVisible();
  boxNear(await shownBox(page), computedBox);
});

test('while the program starts the page keeps what it shows, then shows the last type chosen', async ({ page }) => {
  const errors = await open(page, 'family-program');
  await page.evaluate(() => {
    const start = globalThis.familyTypeProgram;
    globalThis.familyTypeProgram = (json) => new Promise((resolve) => (window.startProgram = () => resolve(start(json))));
  });
  const state = typePanel(page).locator('.ioviewer-family-state');
  await typeSelect(page).selectOption('1');
  await expect(state).toHaveAttribute('aria-busy', 'true');
  boxNear(await shownBox(page), savedBoxes);
  await typeSelect(page).selectOption('2');
  await page.evaluate(() => window.startProgram());
  await expect(state).not.toHaveAttribute('aria-busy');
  await expect(typePanel(page)).toContainText('Связи противоречат друг другу: 7');
  expect(await page.evaluate(() => window.__ioviewer.scene.visibleBox().isEmpty())).toBe(true);

  await typeSelect(page).selectOption('1');
  await expect(typePanel(page).getByText('Рассчитано по связям семейства')).toBeVisible();
  boxNear(await shownBox(page), computedBox);
  expect(errors).toEqual([]);
});

test('the selection, hidden elements, section caps and measuring carry over to computed types', async ({ page }) => {
  const errors = await open(page, 'family-program');
  await page.evaluate(() => {
    const { scene, selection, sections, controls } = window.__ioviewer;
    selection.set([0]);
    scene.setHiddenElements([1]);
    sections.addPlane('z');
    sections.setGizmoVisible(false);
    sections.setFill(true);
    controls.setProjection('orthographic');
    controls.restoreViewCamera({ position: [0.35, 0, 5], target: [0.35, 0, 0], up: [0, 1, 0], orthographicHeight: 2 });
  });
  const screenOf = (at) => page.evaluate((at) => {
    const { camera, scene } = window.__ioviewer;
    camera.updateMatrixWorld();
    const rect = document.getElementById('ioviewer-canvas').getBoundingClientRect();
    const p = scene.visibleBox().min.clone().set(...at).project(camera);
    return [rect.left + ((p.x + 1) / 2) * rect.width, rect.top + ((1 - p.y) / 2) * rect.height];
  }, at);
  // The cut face between the two saved boxes is filled only while the computed box is there.
  const filled = async (x) => {
    await frame(page);
    const colour = await pixel(page, await screenOf([x, 0, 0]));
    return [233, 173, 104].every((value, i) => Math.abs(colour[i] - value) < 10);
  };
  await expect.poll(() => filled(-0.5)).toBe(true);
  expect(await filled(0)).toBe(false);

  await typeSelect(page).selectOption('1');
  expect(await page.evaluate(() => window.__ioviewer.scene.instanceColor(0).getHexString())).toBe('f59e0b');
  await expect.poll(() => filled(0)).toBe(true);

  // Measuring on the computed geometry, and with it off again, back on the saved one.
  await page.evaluate(() => window.__ioviewer.sections.reset());
  await page.locator('[data-tool="distance"]').click();
  // A cursor just inside a corner of the top face snaps to the corner.
  const snapped = async (x) => {
    await frame(page);
    return page.evaluate((at) => window.__ioviewer.measureSnap.target(...at)?.kind, await screenOf([x, 0.145, 0.15]));
  };
  expect(await snapped(1.345)).toBe('vertex');
  await page.locator('[data-tool="distance"]').click();
  await typeSelect(page).selectOption('0');
  expect(await page.evaluate(() => [0, 1].map((i) => window.__ioviewer.scene.isVisible(i)))).toEqual([true, false]);
  await page.locator('[data-tool="distance"]').click();
  expect(await snapped(-0.355)).toBe('vertex');
  expect(errors).toEqual([]);
});

test('section tools become usable when a computed type supplies the first meshes', async ({ page }) => {
  const html = readFileSync(file('family-program'), 'utf8');
  const metaBlock = /(<script id="ioviewer-meta" type="application\/json">)([^<]*)/;
  const emptySaved = html.replace(metaBlock, (_, open, json) => {
    const meta = JSON.parse(json);
    meta.familyTypes.types[0].instances = [];
    meta.instances.count = 0;
    for (const key of ['geometry', 'material', 'element', 'matrix']) meta.instances[key].n = 0;
    return open + JSON.stringify(meta);
  });
  expect(emptySaved).not.toBe(html);
  writeFileSync(file('family-program-empty-saved'), emptySaved);
  const errors = await open(page, 'family-program-empty-saved');
  const sectionRail = page.locator('.ioviewer-rail-button[data-panel="sections"]');
  const plane = page.locator('[data-tool="plane"]');
  await expect(sectionRail).toBeHidden();
  await expect(plane).toBeDisabled();

  await typeSelect(page).selectOption('1');
  await expect(sectionRail).toBeVisible();
  await expect(plane).toBeEnabled();
  await plane.click();
  const fill = page.getByRole('checkbox', { name: 'Заливка срезов' });
  await expect(fill).toBeEnabled();
  await fill.check();
  await expect(fill).toBeChecked();
  expect(errors).toEqual([]);
});

test('a type the program refuses or fails on shows nothing and says why', async ({ page }) => {
  const errors = await open(page, 'family-program');
  await typeSelect(page).selectOption('2');
  await expect(typePanel(page)).toContainText('Связи противоречат друг другу: 7');
  expect(await page.evaluate(() => window.__ioviewer.scene.visibleBox().isEmpty())).toBe(true);
  expect(errors).toEqual([]);

  await typeSelect(page).selectOption('3');
  await expect(typePanel(page)).toContainText('Расчёт на странице прерван ошибкой: no corners');
  expect(await page.evaluate(() => window.__ioviewer.scene.visibleBox().isEmpty())).toBe(true);
  expect(errors).toHaveLength(1);

  await typeSelect(page).selectOption('0');
  boxNear(await shownBox(page), savedBoxes);
  await expect(typePanel(page).getByText('Геометрия недоступна')).toBeHidden();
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
