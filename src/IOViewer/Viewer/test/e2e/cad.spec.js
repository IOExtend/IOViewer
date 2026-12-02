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
