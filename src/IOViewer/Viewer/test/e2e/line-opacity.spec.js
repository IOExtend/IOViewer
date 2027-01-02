import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

// Element indices of the synthetic line scene exported by global setup.
const OPAQUE_RED = 0, PARTIAL_RED = 1, CLEAR_RED = 2, NEAR_GREEN = 3, FAR_GREEN = 5, NEAR_BLUE = 6;
const MIXED_GREEN = 7, MIXED_BLUE = 8;
const BACKGROUND = [31, 34, 40];

const tool = (page, id) => page.locator(`[data-tool="${id}"]`);
const frame = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const pick = (page, at) => page.evaluate(([x, y]) => window.__ioviewer.picker.pick(x, y)?.element ?? null, at);

// Frames every line in an orthographic view from either side of Z, then returns the screen centre of each line by element index.
// From +Z, nearer lines have larger z, so a near line and a far line with the same x and y project to the same point.
function layOut(page, offsetZ = 8) {
  return page.evaluate((dz) => {
    const { controls, lines } = window.__ioviewer;
    lines.root.updateMatrixWorld(true);
    const m = lines.root.matrixWorld.elements;
    const world = [];
    for (const child of lines.root.children) {
      const position = child.geometry.getAttribute('position');
      const slot = child.geometry.getAttribute('lineSlot');
      for (let i = 0; i < position.count; i++) {
        const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
        world.push({ slot: slot.getX(i), p: [0, 1, 2].map((r) => m[r] * x + m[r + 4] * y + m[r + 8] * z + m[r + 12]) });
      }
    }
    const centre = [0, 1, 2].map((axis) => world.reduce((sum, v) => sum + v.p[axis], 0) / world.length);
    controls.setProjection('orthographic');
    controls.restoreViewCamera({
      position: [centre[0], centre[1], centre[2] + dz], target: centre, up: [0, 1, 0],
    });
    const { camera } = controls;
    camera.updateMatrixWorld();
    const q = camera.matrixWorldInverse.elements;
    const e = camera.projectionMatrix.elements;
    const canvas = document.getElementById('ioviewer-canvas').getBoundingClientRect();
    const sums = new Map();
    for (const { slot, p } of world) {
      const view = [0, 1, 2].map((r) => q[r] * p[0] + q[r + 4] * p[1] + q[r + 8] * p[2] + q[r + 12]);
      const clip = [0, 1, 2, 3].map((r) => e[r] * view[0] + e[r + 4] * view[1] + e[r + 8] * view[2] + e[r + 12]);
      const s = sums.get(slot) ?? { x: 0, y: 0, n: 0 };
      s.x += clip[0] / clip[3]; s.y += clip[1] / clip[3]; s.n++;
      sums.set(slot, s);
    }
    return [...sums.entries()].sort(([a], [b]) => a - b).map(([, s]) => [
      canvas.left + ((s.x / s.n) + 1) * canvas.width / 2,
      canvas.top + (1 - s.y / s.n) * canvas.height / 2,
    ]);
  }, offsetZ);
}

// Ink of the 7x7 window around a screen point: the colour difference from the background, summed over the pixels that
// differ from it by more than the background's own noise. Lines are anti-aliased over one or two rows, and blending is
// linear in alpha, so the ink of a line of alpha a is a times the ink of an opaque line of the same geometry.
async function ink(page, [x, y]) {
  const png = await page.screenshot({ clip: { x: Math.round(x) - 3, y: Math.round(y) - 3, width: 7, height: 7 }, timeout: 4000 });
  const bytes = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const context = document.createElement('canvas').getContext('2d');
    context.drawImage(image, 0, 0);
    return [...context.getImageData(0, 0, 7, 7).data];
  }, png.toString('base64'));
  const total = [0, 0, 0];
  for (let i = 0; i < bytes.length; i += 4) {
    const d = [0, 1, 2].map((c) => bytes[i + c] - BACKGROUND[c]);
    if (Math.max(...d.map(Math.abs)) > 6) d.forEach((v, c) => { total[c] += Math.abs(v); });
  }
  return total;
}
const sum = (v) => v[0] + v[1] + v[2];
const dominant = (v) => ['red', 'green', 'blue'][v.indexOf(Math.max(...v))];

for (const pickFloat of [true, false]) {
test(`line source alpha shows in the exported page and in picking (pickFloat: ${pickFloat})`, async ({ page }) => {
  await page.addInitScript((value) => { window.IOVIEWER_TEST = { pickFloat: value }; }, pickFloat);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results/line-opacity.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  const at = await layOut(page);
  await frame(page);

  // Contrast: alpha 255 is drawn, alpha 64 carries about a quarter of its ink, alpha 0 is not drawn.
  const opaque = await ink(page, at[OPAQUE_RED]);
  const partial = await ink(page, at[PARTIAL_RED]);
  const clear = await ink(page, at[CLEAR_RED]);
  expect(dominant(opaque), `opaque ${opaque}`).toBe('red');
  expect(sum(opaque), `opaque ${opaque}`).toBeGreaterThan(100);
  expect(dominant(partial), `partial ${partial}`).toBe('red');
  expect(sum(partial) / sum(opaque), `partial ${partial} over opaque ${opaque}`).toBeGreaterThan(0.15);
  expect(sum(partial) / sum(opaque), `partial ${partial} over opaque ${opaque}`).toBeLessThan(0.35);
  expect(sum(clear), `alpha 0 ${clear}`).toBeLessThan(10);

  // Picking follows the drawn alpha: lines of alpha 255 and 64 are hit, alpha 0 is not.
  expect(await pick(page, at[OPAQUE_RED])).toBe(OPAQUE_RED);
  expect(await pick(page, at[PARTIAL_RED])).toBe(PARTIAL_RED);
  expect(await pick(page, at[CLEAR_RED])).toBeNull();

  // Overlap: the nearer opaque line wins in drawing and in picking, at 100 % and at 99 % global opacity. An opaque
  // line and a translucent one at the same depth and place resolve as drawn: the translucent blue covers the green.
  const pairs = [
    { point: at[NEAR_GREEN], colour: 'green', element: NEAR_GREEN },
    { point: at[FAR_GREEN], colour: 'blue', element: NEAR_BLUE },
    { point: at[MIXED_GREEN], colour: 'blue', element: MIXED_BLUE },
  ];
  for (const percent of [100, 99]) {
    if (percent < 100) {
      await tool(page, 'opacity').click();
      await page.locator('.ioviewer-opacity-slider').fill(String(percent));
      await page.keyboard.press('Escape');
      await frame(page);
    }
    for (const { point, colour, element } of pairs) {
      expect(dominant(await ink(page, point)), `colour at ${percent} %`).toBe(colour);
      expect(await pick(page, point), `pick at ${percent} %`).toBe(element);
    }
  }
  expect(errors).toEqual([]);
});

test(`same-pixel picking and measurement follow changes in line order (pickFloat: ${pickFloat})`, async ({ page }) => {
  await page.addInitScript((value) => { window.IOVIEWER_TEST = { pickFloat: value }; }, pickFloat);
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results/line-opacity.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);
  // From -Z the blended batch sorts behind the other batch once both are transparent.
  const point = (await layOut(page, -8))[MIXED_GREEN];
  await frame(page);
  const hits = [];
  for (const percent of [100, 99, 100]) {
    await tool(page, 'opacity').click();
    await page.locator('.ioviewer-opacity-slider').fill(String(percent));
    await page.keyboard.press('Escape');
    await frame(page);
    hits.push(await page.evaluate(([x, y]) => {
      const { picker } = window.__ioviewer;
      return [picker.pick(x, y)?.element, picker.measureTile(x, y, 3)?.element];
    }, point));
  }
  expect(hits).toEqual([[MIXED_BLUE, MIXED_BLUE], [MIXED_GREEN, MIXED_GREEN], [MIXED_BLUE, MIXED_BLUE]]);
});
}
