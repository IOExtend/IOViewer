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
// verify both orientation and association. West omits its identity rotation and East writes a
// zero quaternion component as an explicitly closed empty Float. The fixture has no real scan data.
const fixture =
  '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' +
  'IAAA';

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
