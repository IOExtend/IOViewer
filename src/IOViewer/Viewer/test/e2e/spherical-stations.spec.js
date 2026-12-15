import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { test, expect } from '@playwright/test';
import { viewerDir } from './global-setup.js';

// Synthetic E57 produced with libE57Format. Two stations 6 m apart on X, image entries in reverse scan order.
// Each panorama has four broad color sectors. West looks along +X first, and East looks along -X first.
// East's camera has a +90 degree yaw, so West's red and cyan landmarks and East's blue landmark
// verify both orientation and association. The fixture contains no real-world scanning data.
const fixture =
  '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' +
  'vzK9mWgAIAAA';

const output = path.join(viewerDir, 'test-results', 'spherical-stations');

test.beforeAll(() => {
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output + '.e57', gunzipSync(Buffer.from(fixture, 'base64')));
  execFileSync('dotnet', ['run', '--project', '../../IOViewer.Cli', '-c', 'Release', '-f', 'net10.0', '--',
    output + '.e57', '-o', output + '.html'], { cwd: viewerDir, stdio: 'pipe' });
});

test('offline E57 panoramas show the right station and direction', async ({ page }) => {
  const network = [];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route(/^https?:\/\//, (route) => {
    network.push(route.request().url());
    return route.abort();
  });
  await page.goto(pathToFileURL(output + '.html').href);
  await page.evaluate(() => window.__ioviewer.ready);

  const panel = page.locator('.scan-photo');
  const photo = panel.locator('canvas');
  const markers = page.locator('.scan-map-station');
  await expect(markers).toHaveCount(2);

  async function select(name) {
    const marker = markers.and(page.getByTitle(name, { exact: true }));
    await marker.click();
    await expect(marker).toHaveClass(/\bcurrent\b/);
    await expect(panel.locator('header > span')).toHaveText(name);
    await expect(photo).toBeVisible();
    await expect(panel.locator('.scan-photo-view > [role=status]')).toHaveText('');
  }

  async function colorNearCenter(expected) {
    // Capture the rendered canvas, rather than the source texture or a WebGL back buffer
    // that the browser may have discarded after compositing.
    const screenshot = await photo.screenshot({ scale: 'css' });
    const actual = await page.evaluate(async (encoded) => {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      const frame = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const sample = new OffscreenCanvas(frame.width, frame.height);
      const ctx = sample.getContext('2d');
      ctx.drawImage(frame, 0, 0);
      // Avoid the centre crosshair and the station button.
      return Array.from(ctx.getImageData(Math.floor(frame.width * .56), Math.floor(frame.height * .37), 1, 1).data);
    }, screenshot.toString('base64'));
    for (const [channel, value] of expected.entries())
      expect(Math.abs(value - actual[channel]), `RGB ${actual.slice(0, 3).join(',')}`).toBeLessThan(50);
  }

  await select('West panorama');
  await colorNearCenter([245, 41, 25]);
  for (let step = 0; step < 13; step++) await photo.press('ArrowLeft');
  await colorNearCenter([35, 219, 236]);
  await photo.press('Escape');
  await expect(panel).toBeHidden();
  await select('East panorama');
  await colorNearCenter([22, 71, 239]);
  await photo.press('Escape');
  await select('West panorama');
  await colorNearCenter([245, 41, 25]);
  expect(errors).toEqual([]);
  expect(network).toEqual([]);
});
