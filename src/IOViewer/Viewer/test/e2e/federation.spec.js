import { test, expect } from '@playwright/test';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

test.use({ locale: 'en-US', offline: true });

test('placed sources keep independent visibility, properties and geometry in one offline page', async ({ page }) => {
  const errors = [];
  const network = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => { if (/^https?:/.test(request.url())) network.push(request.url()); });
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', 'federated.html')).href);
  await page.evaluate(() => window.__ioviewer.ready);

  const model = await page.evaluate(() => {
    const { scene } = window.__ioviewer;
    const meta = JSON.parse(document.getElementById('ioviewer-meta').textContent);
    const { rtcOffset } = meta;
    return {
      ids: meta.elements.map((element) => element.id),
      boxes: [0, 2, 3].map((index) => {
        const box = scene.elementBox(index);
        return [box.min, box.max].map((v) => v.toArray().map((value, i) => value + rtcOffset[i]));
      }),
    };
  });
  expect(new Set(model.ids).size).toBe(4);
  const expected = [
    [[0, 0, 0], [0.3, 0.3, 0.3]],
    [[9.7, 20, 3], [10, 20.3, 3.3]],
    [[9.7, 20.5, 3], [10, 20.8, 3.3]],
  ];
  model.boxes.flat(2).forEach((value, i) => expect(value).toBeCloseTo(expected.flat(2)[i], 2));

  const visible = () => page.evaluate(() => Array.from({ length: 4 }, (_, i) => window.__ioviewer.scene.isVisible(i)));
  await page.locator('.ioviewer-rail-button[data-panel="links"]').click();
  const links = page.locator('.ioviewer-side-panel[data-panel="links"]');
  const architecture = links.getByRole('checkbox', { name: /^Architecture/ });
  const services = links.getByRole('checkbox', { name: /^Services/ });
  await expect(architecture).toBeChecked();
  await expect(services).toBeChecked();
  await architecture.uncheck();
  expect(await visible()).toEqual([false, false, true, true]);
  await services.uncheck();
  expect(await visible()).toEqual([false, false, false, false]);
  await architecture.check();
  expect(await visible()).toEqual([true, true, false, false]);
  await services.check();

  await page.locator('.ioviewer-rail-button[data-panel="model"]').click();
  await page.getByRole('searchbox').fill('Services part 1');
  await page.getByRole('treeitem', { name: /^Services part 1/ }).click();
  const properties = page.locator('#ioviewer-properties');
  await expect(properties).toContainText('Discipline');
  await expect(properties.getByText('Services', { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
  expect(network).toEqual([]);
});

function annotationSource(dir, name, annotations, hasElement = true) {
  const file = path.join(dir, name + '.json');
  const scene = {
    Kind: 'ioscene', Format: 1, Title: name,
    Models: [{ Id: 1, Key: 'fixture', Name: name }],
    Elements: hasElement ? [{ Id: 1, Name: name, ModelId: 1 }] : [],
    Geometries: hasElement ? [{ Id: 1, Vertices: [0, 0, 0, 1, 0, 0, 0, 1, 0], Indices: [0, 1, 2] }] : [],
    Instances: hasElement ? [{ ElementId: 1, GeometryId: 1 }] : [],
  };
  writeFileSync(file, JSON.stringify({ Kind: 'ioviewer', Format: 2, Scene: scene, Annotations: annotations }));
  return file;
}

test('linked files independently hide free labels, including an annotation-only model', async ({ page }, testInfo) => {
  const dir = testInfo.outputPath('annotation-federation');
  mkdirSync(dir, { recursive: true });
  const source = (name, annotations, hasElement) => annotationSource(dir, name, annotations, hasElement);
  const label = (Text, y, ElementId) => ({ Text, Position: [0, y, 0], Height: 1, ElementId });
  const host = source('Host', [label('HOST', 0)]);
  const added = source('Added', [label('OWNED', 0, 1), label('FREE', 2), label('ORPHAN', 4, 42)]);
  const empty = source('Empty', [label('EMPTY', 0)], false);
  const html = path.join(dir, 'federated.html');
  const cli = path.resolve(viewerDir, '../../IOViewer.Cli/bin/Release/net10.0/IOViewer.Cli.dll');
  execFileSync('dotnet', [cli, host, '--add', added, '--placement', '6,0,0,0',
    '--add', empty, '--placement', '12,0,0,0', '-o', html], { stdio: 'pipe' });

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
  const errors = [], network = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/.test(request.url())) network.push(request.url()); });
  await page.goto(pathToFileURL(html).href);
  await page.evaluate(() => window.__ioviewer.ready);
  const labels = () => page.evaluate(() => window.drawnLabels);
  const elements = () => page.evaluate(() => [0, 1].map(i => window.__ioviewer.scene.isVisible(i)));
  await expect.poll(labels).toEqual(['HOST', 'OWNED', 'FREE', 'ORPHAN', 'EMPTY']);
  await page.locator('.ioviewer-rail-button[data-panel="links"]').click();
  const links = page.locator('.ioviewer-side-panel[data-panel="links"]');
  const hostCheck = links.getByRole('checkbox', { name: /^Host/ });
  const addedCheck = links.getByRole('checkbox', { name: /^Added/ });
  const emptyCheck = links.getByRole('checkbox', { name: /^Empty/ });

  await page.evaluate(() => {
    const { scene } = window.__ioviewer;
    window.linkChanges = [];
    scene.root.addEventListener('change', event => {
      if (event.detail.kind === 'visibility')
        window.linkChanges.push({
          elements: [0, 1].map(i => scene.isVisible(i)),
          labels: Array.from({ length: 5 }, (_, i) => scene.isAnnotationVisible(i)),
        });
    });
  });
  const changes = () => page.evaluate(() => window.linkChanges.splice(0));

  // The annotation-only checkbox needs a visibility notification even with no hidden element layer.
  await emptyCheck.uncheck();
  expect(await changes()).toEqual([{ elements: [true, true], labels: [true, true, true, true, false] }]);
  await emptyCheck.check();
  expect(await changes()).toEqual([{ elements: [true, true], labels: [true, true, true, true, true] }]);

  await addedCheck.uncheck();
  expect(await changes()).toEqual([{ elements: [true, false], labels: [true, false, false, false, true] }]);
  await expect.poll(labels).toEqual(['HOST', 'EMPTY']);
  expect(await elements()).toEqual([true, false]);
  await page.evaluate(() => window.__ioviewer.scene.showAll());
  await expect.poll(labels).toEqual(['HOST', 'EMPTY']);
  await emptyCheck.uncheck();
  await expect.poll(labels).toEqual(['HOST']);
  expect(await page.evaluate(() => window.__ioviewer.scene.visibleBox().max.x
    + JSON.parse(document.getElementById('ioviewer-meta').textContent).rtcOffset[0])).toBeLessThan(6);
  await hostCheck.uncheck();
  await expect.poll(labels).toEqual([]);
  await addedCheck.check();
  await expect.poll(labels).toEqual(['OWNED', 'FREE', 'ORPHAN']);
  expect(await elements()).toEqual([false, true]);
  await emptyCheck.focus();
  await page.keyboard.press('Space');
  await expect(emptyCheck).toBeChecked();
  await expect.poll(labels).toEqual(['OWNED', 'FREE', 'ORPHAN', 'EMPTY']);
  expect(errors).toEqual([]);
  expect(network).toEqual([]);
});

test('placed equivalent large and wrapped annotation angles have the same drawn baseline', async ({ page }, testInfo) => {
  const dir = testInfo.outputPath('annotation-angle');
  mkdirSync(dir, { recursive: true });
  const angle = 1e20;
  const host = annotationSource(dir, 'Host', []);
  const added = annotationSource(dir, 'Added', [
    { Text: 'LARGE', Position: [0, 0, 0], Height: 1, RotationRadians: angle },
    { Text: 'WRAPPED', Position: [0, 0, 0], Height: 1, RotationRadians: Math.atan2(Math.sin(angle), Math.cos(angle)) },
  ]);
  const html = path.join(dir, 'placed.html');
  const cli = path.resolve(viewerDir, '../../IOViewer.Cli/bin/Release/net10.0/IOViewer.Cli.dll');
  execFileSync('dotnet', [cli, host, '--add', added, '--placement', '6,0,0,90', '-o', html], { stdio: 'pipe' });
  await page.addInitScript(() => {
    window.baselines = {};
    const { fillText } = CanvasRenderingContext2D.prototype;
    CanvasRenderingContext2D.prototype.fillText = function (text, ...args) {
      if (this.canvas.classList.contains('ioviewer-annotations')) {
        const { a, b } = this.getTransform();
        window.baselines[text] = Math.atan2(b, a);
      }
      return fillText.call(this, text, ...args);
    };
  });
  await page.goto(pathToFileURL(html).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await expect.poll(() => page.evaluate(() => Object.keys(window.baselines).sort())).toEqual(['LARGE', 'WRAPPED']);
  const delta = await page.evaluate(() => window.baselines.LARGE - window.baselines.WRAPPED);
  expect(Math.abs(Math.atan2(Math.sin(delta), Math.cos(delta)))).toBeLessThan(1e-7);
});
