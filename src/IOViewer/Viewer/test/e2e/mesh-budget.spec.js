import { expect, test } from '@playwright/test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { MIB } from '../../src/stream/manifest.js';
import { MESH_FORMAT, pageBytes, viewsOfPage } from '../../src/stream/meshPages.js';
import { viewerDir } from './global-setup.js';

const boundsAt = (x) => ({ min: [x - 0.5, -0.5, 0], max: [x + 0.5, 0.5, 0] });
const focus = boundsAt(-4), far = boundsAt(4);
const bounds = { min: focus.min, max: far.max };
const vertices = 3, small = 3, large = 48;
let viewer, html, css, manifest, pages;

test.beforeAll(async () => {
  const sources = [[focus, small, []], [focus, small, [0]], [far, large, []], [bounds, small, [1, 2]]];
  let bytes = 0;
  pages = sources.map(([box, indices, children]) => {
    const page = { ...box, vertices, indices, children, opaque: indices, offset: bytes, error: children.length ? 1 : 0 };
    const buffer = new ArrayBuffer(pageBytes(vertices, indices));
    const view = viewsOfPage(buffer, page);
    const [x, y] = box.min;
    view.position.set([x, y, 0, x + 1, y, 0, x, y + 1, 0]);
    view.normal.set([0, 0, 32767, 0, 0, 32767, 0, 0, 32767]);
    view.color.fill(255);
    for (let i = 0; i < indices; i++) view.index[i] = i % vertices;
    bytes += buffer.byteLength;
    return { page, body: Buffer.from(buffer) };
  });
  manifest = { ...bounds, focus, origin: [0, 0, 0], format: MESH_FORMAT, roots: [3],
    bytes, triangles: (small + large) / 3, pages: pages.map(({ page }) => page) };

  // Keep the actual loader and renderer; only substitute the budget so the fixture stays small.
  const result = await build({ absWorkingDir: viewerDir, entryPoints: ['src/stream/meshLod.js'],
    bundle: true, write: false, format: 'esm', plugins: [{ name: 'mesh-test-budget', setup(builder) {
      builder.onResolve({ filter: /^\.\/manifest\.js$/ }, ({ importer }) =>
        importer.endsWith('meshLod.js') ? { path: 'budget', namespace: 'mesh-test' } : undefined);
      builder.onLoad({ filter: /^budget$/, namespace: 'mesh-test' }, () => ({
        contents: `export const MIB = ${MIB}; export const MESH_BUDGET = Number(new URL(location.href).searchParams.get('budget'));`,
      }));
    } }] });
  viewer = result.outputFiles[0].text;
  [html, css] = await Promise.all(['stream.html', 'styles/viewer.css'].map((file) => readFile(join(viewerDir, file), 'utf8')));
});

for (const admitsLargePage of [false, true]) {
  const name = admitsLargePage ? 'evicts the small page when that makes room for the large page'
    : 'keeps the small page when evicting it cannot admit the large page';
  test(`streaming loader ${name}`, async ({ page }) => {
    const charge = (indices) => pageBytes(vertices, indices) + indices * 2;
    // On the wider view, the branch is protected but its small leaf can be evicted.
    const budget = 2 * charge(small) + charge(admitsLargePage ? large : small);
    const requests = [0, 0, 0, 0];
    await page.route('http://mesh-budget.test/**', async (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/') await route.fulfill({ contentType: 'text/html', body: html });
      else if (pathname === '/stream.js') await route.fulfill({ contentType: 'text/javascript', body: viewer });
      else if (pathname === '/viewer.css') await route.fulfill({ contentType: 'text/css', body: css });
      else if (pathname === '/manifest.json') await route.fulfill({ json: manifest });
      else if (pathname.startsWith('/pages/')) {
        const id = Number(pathname.split('/').at(-1));
        const { body } = pages[id];
        requests[id]++;
        await route.fulfill({ body, headers: { 'Content-Length': String(body.length) } });
      } else await route.abort();
    });
    const stats = () => page.evaluate(() => window.__ioviewerMeshLod?.stats());
    await page.goto(`http://mesh-budget.test/?budget=${budget}`);
    await expect.poll(stats).toMatchObject({ exact: 1, resident: 3, pending: 0, requested: 2, evictions: 0 });
    expect(requests).toEqual([1, 1, 0, 1]);

    await page.evaluate(() => window.__ioviewerMeshLod.controls.restoreViewCamera({
      position: [0, 0, 18], target: [0, 0, 0], up: [0, 1, 0],
    }));
    // The wider cut needs the large leaf; its parent or the other branch must fall back.
    await expect.poll(async () => (await stats()).fallback).toBe(1);
    await expect.poll(stats).toMatchObject({ pending: 0, resident: 3, failures: [],
      requested: admitsLargePage ? 3 : 2, evictions: admitsLargePage ? 1 : 0, exact: admitsLargePage ? 1 : 0 });
    expect(requests).toEqual([1, 1, Number(admitsLargePage), 1]);
  });
}
