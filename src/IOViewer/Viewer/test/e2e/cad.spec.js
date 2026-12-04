import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

test('text-only spaces fit and draw their annotations, including wrapped and hidden labels', async ({ page }) => {
  await page.addInitScript(() => {
    window.drawnLabels = [];
    const { clearRect, fillText } = CanvasRenderingContext2D.prototype;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas.classList.contains('ioviewer-annotations')) window.drawnLabels = [];
      return clearRect.call(this, ...args);
    };
    CanvasRenderingContext2D.prototype.fillText = function (...args) {
      if (this.canvas.classList.contains('ioviewer-annotations')) window.drawnLabels.push(args[0]);
      return fillText.call(this, ...args);
    };
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results/cad-annotations.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);

  const labels = () => page.evaluate(() => window.drawnLabels);
  const mode = () => page.evaluate(() => window.__ioviewer.controls.is2D);
  const paper = page.getByRole('tab', { name: 'Paper' });
  const model = page.getByRole('tab', { name: 'Model' });
  await expect(page.locator('#ioviewer-message')).toBeHidden();
  await expect.poll(labels).toEqual(['Plan']);
  expect(await mode()).toBe(false);

  await paper.click();
  await expect.poll(labels).toEqual(['North', 'South', 'East']);
  expect(await mode()).toBe(true);

  await page.evaluate(() => window.__ioviewer.scene.setVisible([1], false));
  await expect.poll(labels).toEqual([]);
  await page.evaluate(() => window.__ioviewer.scene.isolate([1]));
  await expect.poll(labels).toEqual(['North', 'South', 'East']);

  await model.click();
  await expect.poll(labels).toEqual([]);
  await page.evaluate(() => window.__ioviewer.scene.showAll());
  await expect.poll(labels).toEqual(['Plan']);
  expect(await mode()).toBe(false);
  expect(errors).toEqual([]);
});

test('indexed points keep their colors and unused vertices do not frame points or lines', async ({ page }) => {
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results/cad-indexed.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);

  const result = await page.evaluate(() => {
    const { scene, controls, points, lines } = window.__ioviewer;
    const offsetX = JSON.parse(document.getElementById('ioviewer-meta').textContent).rtcOffset[0];
    const worldTargetX = () => controls.target.x + offsetX;
    const initialTarget = worldTargetX();
    const pointGeometry = points.root.children[0].geometry;
    const lineGeometry = lines.root.children[0].geometry;
    const fitElement = (element) => {
      scene.isolate([element]);
      const bounds = scene.visibleBox();
      controls.fitBox(bounds, false);
      return { width: bounds.max.x - bounds.min.x, target: worldTargetX() };
    };
    return {
      pointCount: pointGeometry.getAttribute('position').count,
      colors: Array.from(pointGeometry.getAttribute('color').array),
      lineVertexCount: lineGeometry.getAttribute('position').count,
      initialTarget,
      pointFrame: fitElement(0),
      lineFrame: fitElement(1),
    };
  });

  expect(result).toEqual({
    pointCount: 2,
    colors: [0, 0, 1, 1, 0, 0],
    lineVertexCount: 2,
    initialTarget: 1,
    pointFrame: { width: 2, target: 1 },
    lineFrame: { width: 2, target: 1 },
  });
});
