import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { viewerDir } from './global-setup.js';

async function open(page, name = 'building') {
  const errors = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', `${name}.html`)).href);
  await page.evaluate(() => window.__ioviewer.ready);
  await page.evaluate(() => {
    window.__events = [];
    const { controls } = window.__ioviewer;
    for (const type of ['click', 'contextmenu', 'boxselect'])
      controls.addEventListener(type, (e) => window.__events.push({ type, ...e.detail }));
  });
  return errors;
}

const events = (page) => page.evaluate(() => window.__events);
const frame = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const distance = (page) =>
  page.evaluate(() => {
    const { camera, controls } = window.__ioviewer;
    return camera.position.distanceTo(controls.target);
  });
// Distance to what the wheel zooms to: the point that was under the client point (640, 400) when first asked.
const anchorDistance = (page) =>
  page.evaluate(() => {
    const { camera, picker } = window.__ioviewer;
    window.__anchor ??= picker.pick(640, 400).point;
    return camera.position.distanceTo(window.__anchor);
  });
const shot = (page) => page.screenshot({ clip: { x: 340, y: 200, width: 600, height: 400 } });
const overlayCount = (page) =>
  page.evaluate(() => [...document.querySelectorAll('div')].filter((d) => d.style.position === 'fixed').length);

async function drag(page, button, from, to, modifier) {
  if (modifier) await page.keyboard.down(modifier);
  await page.mouse.move(...from);
  await page.mouse.down({ button });
  await page.mouse.move((from[0] + to[0]) / 2, (from[1] + to[1]) / 2);
  await page.mouse.move(...to);
  await page.mouse.up({ button });
  if (modifier) await page.keyboard.up(modifier);
  await frame(page);
}

test('left drag to the right orbits clockwise seen from above, without click or menu', async ({ page }) => {
  const errors = await open(page);
  const before = await shot(page);
  const x0 = await page.evaluate(() => window.__ioviewer.camera.position.x);
  await drag(page, 'left', [500, 400], [700, 400]);
  expect((await shot(page)).equals(before)).toBe(false);
  // From the front-right (+X, -Y) the camera moves towards the front-left.
  expect(await page.evaluate(() => window.__ioviewer.camera.position.x)).toBeLessThan(x0);
  expect(await events(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('short left click emits click with modifier flags', async ({ page }) => {
  await open(page);
  await page.mouse.click(600, 400);
  await page.keyboard.down('Control');
  await page.mouse.click(610, 410);
  await page.keyboard.up('Control');
  expect(await events(page)).toEqual([
    { type: 'click', x: 600, y: 400, button: 0, ctrl: false, shift: false },
    { type: 'click', x: 610, y: 410, button: 0, ctrl: true, shift: false },
  ]);
});

test('short right click emits contextmenu, right drag pans without it', async ({ page }) => {
  const errors = await open(page);
  await page.mouse.click(600, 400, { button: 'right' });
  expect(await events(page)).toEqual([{ type: 'contextmenu', x: 600, y: 400 }]);
  await page.keyboard.press('Escape'); // close the menu it opened: a press outside an open menu only dismisses it

  const before = await page.evaluate(() => window.__ioviewer.controls.target.toArray());
  await drag(page, 'right', [500, 400], [600, 450]);
  const after = await page.evaluate(() => window.__ioviewer.controls.target.toArray());
  expect(after).not.toEqual(before);
  expect(await events(page)).toHaveLength(1);
  expect(errors).toEqual([]);
});

test('wheel zooms by 0.85 per notch and the model stays inside near/far', async ({ page }) => {
  await open(page);
  const d0 = await anchorDistance(page);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, -100);
  await frame(page);
  const d1 = await anchorDistance(page);
  expect(d1 / d0).toBeCloseTo(0.85, 3);
  await page.mouse.wheel(0, 100);
  await frame(page);
  expect((await anchorDistance(page)) / d1).toBeCloseTo(1 / 0.85, 3);

  const covered = await page.evaluate(() => {
    const { camera, scene } = window.__ioviewer;
    const box = scene.visibleBox();
    const centre = box.getCenter(box.min.clone());
    const radius = box.min.distanceTo(box.max) / 2;
    return camera.near > 0 && camera.near < camera.far && camera.far >= camera.position.distanceTo(centre) + radius;
  });
  expect(covered).toBe(true);
});

for (const projection of ['perspective', 'orthographic']) {
  test(`extreme ${projection} zoom out still permits pan and a quick return`, async ({ page }) => {
    const errors = await open(page);
    await page.evaluate((kind) => window.__ioviewer.controls.setProjection(kind), projection);
    const scale = () => page.evaluate(() => {
      const { camera, controls } = window.__ioviewer;
      return camera.position.distanceTo(controls.target) / camera.zoom;
    });
    const wheel = (count, deltaY) => page.evaluate(({ count, deltaY }) => {
      const { dom } = window.__ioviewer.controls;
      for (let i = 0; i < count; i++) {
        dom.dispatchEvent(new WheelEvent('wheel', { deltaY, clientX: 640, clientY: 400, bubbles: true, cancelable: true }));
      }
    }, { count, deltaY });
    const fit = await scale();
    await wheel(120, 600);
    await frame(page);
    const far = await scale();
    expect(far / fit).toBeGreaterThan(5);
    expect(far / fit).toBeLessThan(30);

    const target = () => page.evaluate(() => window.__ioviewer.controls.target.toArray());
    const before = await target();
    await drag(page, 'right', [640, 400], [655, 404]);
    expect(await target()).not.toEqual(before);
    expect((await scale()) / far).toBeCloseTo(1, 5);
    await drag(page, 'right', [655, 404], [640, 400]);
    await wheel(5, -600);
    await frame(page);
    expect((await scale()) / fit).toBeLessThan(1);
    expect(await page.evaluate(() => {
      const { camera } = window.__ioviewer;
      return camera.near > 0 && camera.far > camera.near && camera.projectionMatrix.elements.every(Number.isFinite);
    })).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('zooming on beside the model, by wheel or by pinch, never leaves an empty view', async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);
  // Share of a grid of points of the canvas that show the model.
  const shown = () => page.evaluate(() => {
    const { left, top, width, height } = window.__ioviewer.controls.dom.getBoundingClientRect();
    let hits = 0;
    for (let i = 0; i < 24; i++) for (let j = 0; j < 16; j++) {
      if (window.__ioviewer.picker.pick(left + ((i + 0.5) * width) / 24, top + ((j + 0.5) * height) / 16)) hits++;
    }
    return hits / (24 * 16);
  });
  // Orthographic zoom keeps the distance: what shows the zoom is the distance over the camera zoom.
  const scale = () => page.evaluate(() => {
    const { camera, controls } = window.__ioviewer;
    return camera.position.distanceTo(controls.target) / camera.zoom;
  });
  for (const projection of ['perspective', 'orthographic']) {
    await page.evaluate((kind) => window.__ioviewer.controls.setProjection(kind), projection);
    for (const at of [[100, 100], [1150, 650], [200, 640], [800, 230]]) {
      const [x, y] = at;
      for (const pinch of [false, true]) {
        const label = `${projection} ${at} ${pinch ? 'pinch' : 'wheel'}`;
        await page.evaluate(() => window.__ioviewer.controls.fitBox(window.__ioviewer.controls.visibleBox(), false));
        const before = await scale();
        if (pinch) {
          // Real touch input: synthetic pointer events carry no active pointer, so the capture would throw and nothing would move.
          const cdp = await page.context().newCDPSession(page);
          const fingers = (spread) => [{ x: x - spread, y, id: 1 }, { x: x + spread, y, id: 2 }];
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: fingers(20) });
          for (let i = 1; i <= 12; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: fingers(20 + 6 * i) });
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          await cdp.detach();
        } else {
          await page.evaluate(({ x, y }) => {
            const { dom } = window.__ioviewer.controls;
            for (let i = 0; i < 60; i++) dom.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, clientX: x, clientY: y, bubbles: true, cancelable: true }));
          }, { x, y });
        }
        await page.waitForFunction(() => !window.__ioviewer.controls.animating);
        expect(await scale(), `${label} zooms`).toBeLessThan(before);
        expect(await shown(), label).toBeGreaterThan(0.01);
      }
    }
  }
});

for (const pickFloat of [true, false]) {
  for (const file of ['building.html', 'cad-indexed.html', 'mixed-point-tools.html']) {
    test(`the nearest visible point is where a pick finds it (${file}, pickFloat: ${pickFloat})`, async ({ page }) => {
      await page.addInitScript((value) => { window.IOVIEWER_TEST = { pickFloat: value }; }, pickFloat);
      await page.goto(pathToFileURL(path.join(viewerDir, 'test-results', file)).href);
      await page.evaluate(() => window.__ioviewer.ready);
      const result = await page.evaluate(() => {
        const { picker, controls } = window.__ioviewer;
        const { left, top, width, height } = controls.dom.getBoundingClientRect();
        let worst = 0;
        for (const [u, v] of [[0.05, 0.1], [0.5, 0.5], [0.9, 0.2], [0.3, 0.8]]) {
          const point = picker.near(left + u * width, top + v * height);
          if (!point) return 'nothing found';
          const ndc = point.clone().project(controls.camera);
          const [x, y] = [left + ((ndc.x + 1) / 2) * width, top + ((1 - ndc.y) / 2) * height];
          let error = Infinity; // a search pixel covers four of the canvas
          for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
            const hit = picker.pick(x + i, y + j);
            if (hit) error = Math.min(error, hit.point.distanceTo(point) / point.distanceTo(controls.camera.position));
          }
          worst = Math.max(worst, error);
        }
        return { worst, all: picker.near(left, top, 1) };
      });
      expect(result.worst).toBeLessThan(0.01);
      expect(result.all).toBeNull(); // the view is not filled
    });
  }
}

test('pan and wheel recover when the target is a centimetre away but the geometry is farther', async ({ page }) => {
  await open(page);
  const depth = 1;
  await page.evaluate((depth) => {
    const { controls, camera } = window.__ioviewer;
    controls.restoreViewCamera({ position: [0, -5, 1], target: [0, -4.99, 1], up: [0, 0, 1] });
    controls.near = null; // look for geometry with the picks below
    controls.pick = (x) => x === 640 ? camera.position.clone().set(0, -5 + depth, 1) : null;
  }, depth);
  await drag(page, 'right', [640, 400], [740, 400]);
  const eye = () => page.evaluate(() => window.__ioviewer.controls.camera.position.toArray());
  expect((await eye())[0]).toBeCloseTo(-2 * depth * Math.tan(Math.PI / 8) * 100 / 800, 6);

  await page.mouse.move(660, 400); // miss under the cursor, with geometry at the centre of the viewport
  await page.mouse.wheel(0, 100);
  await frame(page);
  expect((await eye())[1]).toBeCloseTo(-5 - (1 / 0.85 - 1) * depth, 6);
  expect(await distance(page)).toBeCloseTo(depth / 0.85, 6);
});

test('shift drag emits boxselect: dashed overlay for crossing, solid for window', async ({ page }) => {
  await open(page);
  await page.keyboard.down('Shift');
  await page.mouse.move(700, 500);
  await page.mouse.down();
  await page.mouse.move(600, 450);
  await page.mouse.move(500, 400);
  const overlay = await page.evaluate(() => {
    const div = [...document.querySelectorAll('div')].find((d) => d.style.position === 'fixed');
    return { style: div.style.borderStyle, width: div.style.width };
  });
  await page.mouse.up();
  await page.keyboard.up('Shift');
  expect(overlay).toEqual({ style: 'dashed', width: '200px' });
  expect(await events(page)).toEqual([
    { type: 'boxselect', rect: { x: 500, y: 400, width: 200, height: 100 }, mode: 'crossing', ctrl: false, shift: true },
  ]);

  await drag(page, 'left', [500, 400], [700, 500], 'Shift');
  expect((await events(page))[1]).toMatchObject({ type: 'boxselect', mode: 'window' });
  expect(await overlayCount(page)).toBe(0);
});

test('left button pan mode pans on drag and still emits click', async ({ page }) => {
  await open(page);
  await page.evaluate(() => window.__ioviewer.controls.setLeftButtonMode('pan'));
  const offset = () =>
    page.evaluate(() => window.__ioviewer.camera.position.clone().sub(window.__ioviewer.controls.target).toArray());
  const before = await offset();
  const targetBefore = await page.evaluate(() => window.__ioviewer.controls.target.toArray());
  await drag(page, 'left', [500, 400], [600, 400]);
  expect(await offset()).toEqual(before); // only translated: same direction and distance
  expect(await page.evaluate(() => window.__ioviewer.controls.target.toArray())).not.toEqual(targetBefore);
  await page.mouse.click(600, 400);
  expect((await events(page)).map((e) => e.type)).toEqual(['click']);
});

test('orthographic projection keeps the pose and the visible size at the target', async ({ page }) => {
  const errors = await open(page);
  const result = await page.evaluate(async () => {
    const { controls } = window.__ioviewer;
    const persp = controls.camera;
    const halfHeight = persp.position.distanceTo(controls.target) * Math.tan((persp.fov / 2) * (Math.PI / 180));
    const position = persp.position.toArray();
    controls.setProjection('orthographic');
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const cam = controls.camera;
    const ok =
      cam.isOrthographicCamera && Math.abs(cam.top - halfHeight) < 1e-6 && cam.position.toArray().every((v, i) => v === position[i]);
    const headlight = cam.children.length > 0;
    controls.setProjection('perspective');
    return { ok, headlight, back: controls.camera === persp };
  });
  expect(result).toEqual({ ok: true, headlight: true, back: true });
  expect(errors).toEqual([]);
});

test('orthographic wheel zoom keeps the cursor point and the camera depth', async ({ page }) => {
  await open(page);
  const x = 730, y = 350;
  await page.mouse.move(x, y);
  const sample = () => page.evaluate(({ x, y }) => {
    const { camera, controls } = window.__ioviewer;
    camera.updateMatrixWorld();
    const depth = controls.target.clone().project(camera).z;
    const cursor = camera.position.clone().set(2 * x / innerWidth - 1, 1 - 2 * y / innerHeight, depth).unproject(camera);
    return {
      position: camera.position.toArray(),
      forward: camera.getWorldDirection(camera.position.clone()).toArray(),
      distance: camera.position.distanceTo(controls.target),
      cursor: cursor.toArray(),
      scale: camera.projectionMatrix.elements[5],
    };
  }, { x, y });

  await page.evaluate(() => window.__ioviewer.controls.setProjection('orthographic'));
  const before = await sample();
  await page.mouse.wheel(0, -100);
  await frame(page);
  const after = await sample();
  const depthShift = after.position.reduce((sum, v, i) => sum + (v - before.position[i]) * before.forward[i], 0);
  expect(depthShift).toBeCloseTo(0, 8);
  expect(after.distance).toBeCloseTo(before.distance, 8);
  expect(after.scale / before.scale).toBeCloseTo(1 / 0.85, 8);
  after.cursor.forEach((value, i) => expect(value).toBeCloseTo(before.cursor[i], 8));

  await page.evaluate(() => window.__ioviewer.controls.setProjection('perspective'));
  expect((await sample()).distance).toBeCloseTo(before.distance * 0.85, 8);
});

test('animateTo moves the camera to the requested pose', async ({ page }) => {
  await open(page);
  const final = await page.evaluate(async () => {
    const { controls, camera } = window.__ioviewer;
    const at = (x, y, z) => camera.position.clone().set(x, y, z);
    controls.animateTo({ position: at(0, -30, 0), target: at(0, 0, 0) }, 50);
    await new Promise((r) => setTimeout(r, 300));
    return [controls.camera.position.toArray(), controls.target.toArray()];
  });
  expect(final[0][1]).toBeCloseTo(-30, 2);
  expect(final[0][2]).toBeCloseTo(0, 2);
  expect(final[1]).toEqual([0, 0, 0]);
});

test('visibleBox is computed at most once during a 20-step drag', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const { scene } = window.__ioviewer;
    window.__boxCalls = 0;
    const original = scene.visibleBox.bind(scene);
    scene.visibleBox = () => (window.__boxCalls++, original());
  });
  await page.mouse.move(500, 400);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) await page.mouse.move(500 + i * 5, 400 + i);
  await page.mouse.up();
  expect(await page.evaluate(() => window.__boxCalls)).toBeLessThanOrEqual(1);
  // A visibility change invalidates the cache.
  const after = await page.evaluate(async () => {
    window.__boxCalls = 0;
    window.__ioviewer.scene.isolate([0]);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return window.__boxCalls;
  });
  expect(after).toBeGreaterThanOrEqual(1);
});

test('a lost pointer capture or window blur mid-drag does not leave the viewer stuck', async ({ page }) => {
  await open(page);
  for (const loseIt of [
    () => page.evaluate(() => window.dispatchEvent(new Event('blur'))),
    () => page.evaluate(() => document.getElementById('ioviewer-canvas').dispatchEvent(new Event('lostpointercapture'))),
  ]) {
    await page.mouse.move(500, 400);
    await page.mouse.down();
    await page.mouse.move(520, 400);
    await page.mouse.move(540, 400);
    await loseIt();
    await page.mouse.up(); // the release belongs to the dead drag and must not emit anything
    expect(await events(page)).toEqual([]);
    const x = await page.evaluate(() => window.__ioviewer.camera.position.x);
    await drag(page, 'left', [500, 400], [600, 400]);
    expect(await page.evaluate(() => window.__ioviewer.camera.position.x)).not.toBe(x);
  }
});

test('releasing another button during a drag does not end it or emit a click', async ({ page }) => {
  await open(page);
  await page.mouse.move(500, 400);
  await page.mouse.down();
  await page.mouse.move(520, 400);
  await page.mouse.move(540, 400);
  await page.mouse.down({ button: 'right' });
  await page.mouse.up({ button: 'right' });
  const x = await page.evaluate(() => window.__ioviewer.camera.position.x);
  await page.mouse.move(600, 400);
  expect(await page.evaluate(() => window.__ioviewer.camera.position.x)).not.toBe(x);
  await page.mouse.up();
  expect(await events(page)).toEqual([]);
});

test('animateTo between opposite views keeps the distance and a top view can be orbited afterwards', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const { controls, camera } = window.__ioviewer;
    const at = (x, y, z) => camera.position.clone().set(x, y, z);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    controls.animateTo({ position: at(0, -30, 5), target: at(0, 0, 0) }, 10);
    await wait(150);
    let min = Infinity;
    const sample = setInterval(() => (min = Math.min(min, controls.camera.position.distanceTo(controls.target))), 5);
    controls.animateTo({ position: at(0, 30, 5), target: at(0, 0, 0) }, 200);
    await wait(400);
    clearInterval(sample);
    controls.animateTo({ position: at(0, 0, 30), target: at(0, 0, 0) }, 10);
    await wait(150);
    const top = controls.camera.position.clone();
    return { min, up: camera.up.toArray(), top: top.toArray() };
  });
  expect(result.min).toBeGreaterThan(29);
  expect(result.up).toEqual([0, 0, 1]);
  const before = await page.evaluate(() => window.__ioviewer.camera.position.toArray());
  await drag(page, 'left', [500, 400], [600, 400]);
  expect(await page.evaluate(() => window.__ioviewer.camera.position.toArray())).not.toEqual(before);
});

// View cube: client point of a point given in cube coordinates (the cube spans -1..1).
const cubePoint = (page, p) =>
  page.evaluate((p) => {
    const { viewCube } = window.__ioviewer;
    const v = viewCube.camera.position.clone().set(...p).project(viewCube.camera);
    const r = viewCube.canvas.getBoundingClientRect();
    return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
  }, p);
const viewDirection = (page) =>
  page.evaluate(() => {
    const { camera, controls } = window.__ioviewer;
    return camera.position.clone().sub(controls.target).normalize().toArray();
  });
// Waits until the camera animation has ended and the next frame (main view and cube) is drawn.
async function settle(page) {
  await expect.poll(() => page.evaluate(() => window.__ioviewer.controls.animating), { timeout: 3000 }).toBe(false);
  await frame(page);
}
// After the animation: the view (target to camera) is `expected`.
async function expectView(page, expected) {
  await settle(page);
  const d = await viewDirection(page);
  expect(Math.hypot(...d.map((c, i) => c - expected[i]))).toBeLessThan(1e-6);
}
const arrow = (page, name) => page.locator(`.ioviewer-viewcube-arrow[data-arrow="${name}"]`);
const s2 = Math.SQRT1_2;
const s3 = 1 / Math.sqrt(3);
// Top views stay 0.01 rad off the pole, towards their heading side.
const [tilt, lift] = [Math.sin(0.01), Math.cos(0.01)];

test('view cube: a click on «Спереди» looks from the front (-Y) without touching the main controls', async ({ page }) => {
  const errors = await open(page);
  const faces = await page.evaluate(() =>
    Object.fromEntries(window.__ioviewer.viewCube.faces.children.map((f) => [f.userData.label, f.position.toArray()])),
  );
  expect(Object.keys(faces).sort()).toEqual(['Сверху', 'Снизу', 'Сзади', 'Слева', 'Спереди', 'Справа'].sort());
  await page.mouse.click(...(await cubePoint(page, faces['Спереди'])));
  await expectView(page, [0, -1, 0]);
  expect(await events(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('view cube shows the face the camera looks from after orbits, also in orthographic', async ({ page }) => {
  await open(page);
  // The face the camera looks from, worked out from the main camera alone, and the cube region at the canvas centre.
  const facing = () =>
    page.evaluate(() => {
      const { viewCube, camera, controls } = window.__ioviewer;
      const d = camera.position.clone().sub(controls.target).normalize();
      const normals = { right: [1, 0, 0], left: [-1, 0, 0], back: [0, 1, 0], front: [0, -1, 0], top: [0, 0, 1], bottom: [0, 0, -1] };
      const dot = (name) => d.x * normals[name][0] + d.y * normals[name][1] + d.z * normals[name][2];
      const expected = Object.keys(normals).reduce((a, b) => (dot(b) > dot(a) ? b : a));
      const r = viewCube.canvas.getBoundingClientRect();
      return { expected, shown: viewCube.regionAtClient(r.left + r.width / 2, r.top + r.height / 2) };
    });
  await drag(page, 'left', [500, 400], [700, 400]); // heading about -102 degrees, 29 degrees up
  expect(await facing()).toEqual({ expected: 'front', shown: 'front' });
  await drag(page, 'left', [500, 400], [500, 600]); // about 86 degrees up
  expect(await facing()).toEqual({ expected: 'top', shown: 'top' });
  await page.locator('[data-tool="projection"]').click();
  await drag(page, 'left', [500, 400], [500, 200]); // back to about 29 degrees up
  await drag(page, 'left', [300, 400], [900, 400]); // heading about +86 degrees
  expect(await page.evaluate(() => window.__ioviewer.camera.isOrthographicCamera)).toBe(true);
  expect(await facing()).toEqual({ expected: 'back', shown: 'back' });
});

test('view cube: edges and corners are clickable and highlighted on hover', async ({ page }) => {
  await open(page);
  const edge = await cubePoint(page, [0.9, -1, 0]);
  await page.mouse.move(...edge);
  expect(await page.evaluate(() => window.__ioviewer.viewCube.hovered)).toBe('front-right');
  expect(await page.evaluate(() => window.__ioviewer.viewCube.highlight.visible)).toBe(true);
  await page.mouse.click(...edge);
  await expectView(page, [s2, -s2, 0]);
  await page.mouse.click(...(await cubePoint(page, [0.9, -1, 0.9])));
  await expectView(page, [s3, -s3, s3]);
  await page.mouse.move(640, 600); // off the cube
  expect(await page.evaluate(() => window.__ioviewer.viewCube.highlight.visible)).toBe(false);
});

test('view cube: from the load view «Сверху» faces the front, and the up arrow then lands on the back', async ({ page }) => {
  await open(page);
  await page.mouse.click(...(await cubePoint(page, [0, 0, 1]))); // the load heading is 45 degrees: a tie, front wins
  await expectView(page, [0, -tilt, lift]);
  await arrow(page, 'up').click();
  await expect(arrow(page, 'up')).not.toBeFocused();
  await expectView(page, [0, 1, 0]);
});

test('view cube suppresses the browser menu and refreshes hover while the pointer stays still', async ({ page }) => {
  await open(page);
  const cube = await page.locator('.ioviewer-viewcube-canvas').boundingBox();
  const x = cube.x + cube.width / 2;
  const y = cube.y + cube.height / 2;
  const hover = () => page.evaluate(() => window.__ioviewer.viewCube.hovered);
  await page.mouse.move(x, y);
  const before = await hover();
  expect(before).not.toBeNull();
  await page.evaluate(() => {
    window.addEventListener('contextmenu', (e) => (window.__cubeMenuPrevented = e.defaultPrevented), { once: true });
  });
  await page.mouse.click(x, y, { button: 'right' });
  expect(await page.evaluate(() => window.__cubeMenuPrevented)).toBe(true);
  await page.evaluate(() => {
    const { controls } = window.__ioviewer;
    const { position } = controls.camera;
    const distance = position.distanceTo(controls.target);
    controls.animateTo({ position: position.clone().set(0, 1, 0).multiplyScalar(distance).add(controls.target) });
  });
  await expectView(page, [0, 1, 0]);
  expect(await hover()).toBe('back');
  expect(await hover()).not.toBe(before);
});

test('view cube arrows always show and step between views', async ({ page }) => {
  await open(page);
  for (const name of ['up', 'down', 'left', 'right']) await expect(arrow(page, name)).toBeVisible();
  const roll = (name) => page.locator(`.ioviewer-viewcube-roll[data-roll="${name}"]`);
  await expect(roll('cw')).toBeHidden();
  await page.mouse.click(...(await cubePoint(page, [0, -1, 0])));
  await expectView(page, [0, -1, 0]);
  await expect(arrow(page, 'right')).toBeVisible();
  await expect(arrow(page, 'right')).toHaveAttribute('aria-label', 'Повернуть вправо');
  await arrow(page, 'right').click();
  await expectView(page, [1, 0, 0]);
  await arrow(page, 'up').click();
  await expectView(page, [tilt, 0, lift]); // top, still facing right
  await expect(arrow(page, 'up')).toBeVisible();
  const up = () => page.evaluate(() => { const e = window.__ioviewer.camera.matrixWorld.elements; return [e[4], e[5], e[6]]; });
  const dot = (a, b) => a.reduce((sum, c, i) => sum + c * b[i], 0);
  const upBefore = await up();
  await roll('cw').click(); // turns the picture about the view: the eye and the heading stay, the picture turns 90 degrees
  await expectView(page, [tilt, 0, lift]);
  expect(Math.abs(dot(upBefore, await up()))).toBeLessThan(1e-6);
  await roll('ccw').click();
  await expectView(page, [tilt, 0, lift]);
  expect(dot(upBefore, await up())).toBeGreaterThan(1 - 1e-6);
  await arrow(page, 'right').click(); // the side at the right of the screen
  await expectView(page, [0, 1, 0]);
  await expect(roll('cw')).toBeHidden();
});

test('view cube arrows: a second click during the turn adds up, the focus stays, and the model gets no click', async ({ page }) => {
  await open(page);
  await page.mouse.click(...(await cubePoint(page, [0, -1, 0])));
  await expectView(page, [0, -1, 0]);
  await arrow(page, 'right').dblclick();
  await expectView(page, [0, 1, 0]);
  await arrow(page, 'left').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expectView(page, [0, -1, 0]);
  await expect(arrow(page, 'left')).toBeFocused();
  expect(await events(page)).toEqual([]);
});

test('view cube: a drag orbits without also choosing a view, and the wheel over the cube zooms', async ({ page }) => {
  await open(page);
  const { x, y, width, height } = await page.locator('.ioviewer-viewcube-canvas').boundingBox();
  const [cx, cy] = [x + width / 2, y + height / 2];
  const before = await viewDirection(page);
  await drag(page, 'left', [cx, cy], [cx + 25, cy]); // 0.5 radians about +Z
  await settle(page);
  const after = await viewDirection(page);
  expect(after[2]).toBeCloseTo(before[2], 6);
  expect(Math.atan2(before[1], before[0]) - Math.atan2(after[1], after[0])).toBeCloseTo(0.5, 4);
  const eye = () => page.evaluate(() => window.__ioviewer.camera.position.toArray());
  const still = await eye();
  await page.mouse.wheel(0, -100);
  await frame(page);
  expect(await eye()).not.toEqual(still);
  expect(await events(page)).toEqual([]);
});

test('view cube shows the selection, or else the whole model, wherever the camera was left', async ({ page }) => {
  await open(page);
  const lost = () => page.evaluate(() => {
    const { controls, camera } = window.__ioviewer;
    controls.restoreViewCamera({ position: [500, 500, 1], target: [500, 500.01, 1], up: [1, 0, 1] });
    return camera.up.toArray();
  });
  const centred = (element) => page.evaluate((element) => {
    const { scene, controls } = window.__ioviewer;
    const box = element === null ? scene.visibleBox() : scene.elementBox(element);
    return box.getCenter(box.min.clone()).distanceTo(controls.target);
  }, element);
  await lost();
  await arrow(page, 'right').click();
  await settle(page);
  expect(await centred(null)).toBeLessThan(1e-6);
  expect(await page.evaluate(() => window.__ioviewer.camera.up.toArray())).toEqual([0, 0, 1]);
  await page.evaluate(() => window.__ioviewer.selection.set([3]));
  await lost();
  await arrow(page, 'right').click();
  await settle(page);
  expect(await centred(3)).toBeLessThan(1e-6);
});

test('view cube does not lead to a hidden selection', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const { selection, scene } = window.__ioviewer;
    selection.set([3]);
    scene.setVisible([3], false);
  });
  await arrow(page, 'right').click();
  await settle(page);
  expect(await page.evaluate(() => {
    const { scene, controls } = window.__ioviewer;
    const box = scene.visibleBox();
    return box.getCenter(box.min.clone()).distanceTo(controls.target);
  })).toBeLessThan(1e-6);
});

test('view cube turn buttons keep the zoom, and turn a saved view from above by 90 degrees', async ({ page }) => {
  await open(page);
  const view = () => page.evaluate(() => {
    const { camera, controls } = window.__ioviewer;
    return { up: camera.up.clone().set(0, 1, 0).applyQuaternion(camera.quaternion).toArray(), target: controls.target.toArray(),
      distance: camera.position.distanceTo(controls.target) };
  });
  for (const [name, up] of [['cw', [0, 1, 0]], ['ccw', [0, -1, 0]]]) {
    await page.evaluate(() => window.__ioviewer.controls.restoreViewCamera({ position: [4, 3, 25], target: [4, 3, 5], up: [1, 0, 0] }));
    await frame(page);
    await page.locator(`.ioviewer-viewcube-roll[data-roll="${name}"]`).click();
    await settle(page);
    const after = await view();
    expect(Math.hypot(...after.up.map((c, i) => c - up[i]))).toBeLessThan(0.02);
    expect(after.target).toEqual([4, 3, 5]);
    expect(after.distance).toBeCloseTo(20, 6);
  }
});

for (const projection of ['perspective', 'orthographic']) {
  test(`a ${projection} wheel burst picks afresh when it straddles a cube turn`, async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 500 });
    await open(page, 'overhead');
    await page.evaluate((projection) => {
      const { scene, controls, camera } = window.__ioviewer;
      scene.setVisible([2, 3], false);
      const centre = scene.elementBox(0).getCenter(camera.position.clone());
      const eye = centre.clone();
      eye.z += 1 / Math.tan(camera.fov * Math.PI / 360);
      controls.setProjection(projection);
      controls.restoreViewCamera({ position: eye.toArray(), target: centre.toArray(), up: [0, 1, 0], orthographicHeight: 2 });
    }, projection);
    await frame(page);
    const result = await page.evaluate(() => {
      const { scene, controls, picker } = window.__ioviewer;
      const canvas = document.querySelector('#ioviewer-canvas');
      const turn = document.querySelector('.ioviewer-viewcube-roll[data-roll="cw"]');
      const wheel = () => canvas.dispatchEvent(new WheelEvent('wheel', { clientX: 960, clientY: 250, deltaY: -100 }));
      const pickPanel = (index) => {
        const camera = controls.camera;
        camera.updateMatrixWorld();
        const point = scene.elementBox(index).getCenter(camera.position.clone()).project(camera);
        if (Math.abs(point.x) >= 1 || Math.abs(point.y) >= 1 || Math.abs(point.z) >= 1) return null;
        return picker.pick(500 * (1 + point.x), 250 * (1 - point.y))?.element ?? null;
      };
      const before = [pickPanel(0), pickPanel(1)];
      const overEmptySpace = !picker.pick(960, 250);
      wheel(); // What is nearest here is the right-hand panel.
      turn.click();
      wheel(); // Land the turn and continue at the same pixel in the same burst window.
      const rightAfterTurn = pickPanel(1);
      for (let i = 0; i < 8; i++) wheel();
      return { before, overEmptySpace, rightAfterTurn, centreAfterZoom: pickPanel(0) };
    });
    expect(result).toEqual({ before: [0, 1], overEmptySpace: true, rightAfterTurn: null, centreAfterZoom: 0 });
  });

  test(`a turned ${projection} top view stays turned through a wheel notch and a right drag`, async ({ page }) => {
    const errors = await open(page);
    await page.evaluate((kind) => {
      const { controls } = window.__ioviewer;
      controls.setProjection(kind);
      controls.restoreViewCamera({ position: [4, 3, 25], target: [4, 3, 5], up: [0, 1, 0] });
    }, projection);
    await frame(page);
    await page.locator('.ioviewer-viewcube-roll[data-roll="cw"]').press('Enter');
    await settle(page);
    const screenUp = () => page.evaluate(() => {
      const { camera } = window.__ioviewer;
      return camera.up.clone().set(0, 1, 0).applyQuaternion(camera.quaternion).toArray();
    });
    const turned = await screenUp();
    expect(Math.abs(turned[0])).toBeCloseTo(1, 6);
    const pose = () => page.evaluate(() => [...window.__ioviewer.camera.position.toArray(), window.__ioviewer.camera.zoom]);
    const kept = async (input, act) => {
      const before = await pose();
      await act();
      await frame(page);
      expect(await pose(), input).not.toEqual(before);
      (await screenUp()).forEach((value, i) => expect(value, input).toBeCloseTo(turned[i], 6));
    };
    await kept('wheel', async () => {
      await page.mouse.move(640, 400);
      await page.mouse.wheel(0, -100);
    });
    await kept('right drag', () => drag(page, 'right', [640, 400], [680, 400]));
    expect(errors).toEqual([]);
  });
}

test('view cube does nothing in 2D', async ({ page }) => {
  await open(page);
  await page.locator('[data-tool="mode2d"]').click();
  await frame(page);
  const before = await viewDirection(page);
  const { x, y, width, height } = await page.locator('.ioviewer-viewcube-canvas').boundingBox();
  await page.mouse.click(x + width / 2, y + height * 0.2);
  await page.mouse.click(x + width / 2, y - 12); // the up arrow
  await settle(page);
  expect(await viewDirection(page)).toEqual(before);
});

test('the projection button is lit only in the orthographic view', async ({ page }) => {
  await open(page);
  const button = page.locator('[data-tool="projection"]');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
});

test('an orbit marks its pivot; a double click zooms to an element and a double middle click fits the model', async ({ page }) => {
  await open(page);
  await page.mouse.move(640, 400);
  await page.mouse.down();
  await page.mouse.move(700, 400);
  expect(await overlayCount(page)).toBe(1);
  await page.mouse.up();
  expect(await overlayCount(page)).toBe(0);
  const fitted = (element) => page.evaluate((element) => {
    const { scene, controls } = window.__ioviewer;
    const box = element === null ? scene.visibleBox() : scene.elementBox(element);
    return box.getCenter(box.min.clone()).distanceTo(controls.target) < 1e-6;
  }, element);
  const element = await page.evaluate(() => window.__ioviewer.picker.pick(640, 400).element);
  await page.mouse.dblclick(640, 400);
  await settle(page);
  expect(await fitted(element)).toBe(true);
  await page.mouse.dblclick(640, 400, { button: 'middle' });
  await settle(page);
  expect(await fitted(null)).toBe(true);
});

test('an overhead orbit uses the landing under the press instead of the floor below it', async ({ page }) => {
  await open(page, 'overhead');
  await page.evaluate(() => {
    const { scene, controls, camera } = window.__ioviewer;
    scene.setVisible([0, 1], false);
    const floor = scene.elementBox(2).getCenter(camera.position.clone());
    const eye = floor.clone();
    eye.z += 30;
    controls.setProjection('orthographic');
    controls.restoreViewCamera({ position: eye.toArray(), target: floor.toArray(), up: [0, 1, 0], orthographicHeight: 0.5 });
  });
  await frame(page);
  expect(await page.evaluate(() => window.__ioviewer.picker.pick(640, 400)?.element)).toBe(3);
  await page.mouse.move(640, 400);
  await page.mouse.down();
  await page.mouse.move(660, 380);
  const pivotElement = await page.evaluate(() => {
    const mark = [...document.querySelectorAll('div[style]')].find((el) => el.style.position === 'fixed' && el.style.borderRadius === '50%');
    return mark && window.__ioviewer.picker.pick(parseFloat(mark.style.left), parseFloat(mark.style.top))?.element;
  });
  await page.mouse.up();
  expect(pivotElement).toBe(3);
});

test('a click, a wheel notch and a click on a framed element keep the zoom', async ({ page }) => {
  await open(page);
  await page.mouse.dblclick(640, 400); // frames the element
  await settle(page);
  await page.waitForTimeout(450); // the next click starts on its own
  await page.mouse.click(640, 400);
  await page.mouse.wheel(0, -100);
  await frame(page);
  const eye = () => page.evaluate(() => window.__ioviewer.camera.position.toArray());
  const zoomed = await eye();
  await page.mouse.click(640, 400);
  await frame(page);
  expect(await page.evaluate(() => window.__ioviewer.controls.animating)).toBe(false);
  expect(await eye()).toEqual(zoomed);
});

test('a drag from another element turns the view about the selected one', async ({ page }) => {
  await open(page);
  await page.mouse.click(640, 400);
  const centre = () => page.evaluate(() => {
    const { scene, selection, camera } = window.__ioviewer;
    const box = scene.elementBox([...selection.values()][0]);
    return camera.position.distanceTo(box.getCenter(box.min.clone()));
  });
  const before = await centre();
  const eye = () => page.evaluate(() => window.__ioviewer.camera.position.toArray());
  const from = await eye();
  const other = await page.evaluate(() => {
    const { picker, selection } = window.__ioviewer;
    const selected = [...selection.values()][0];
    const seen = picker.pick(640, 400).point;
    let best = null;
    for (let x = 300; x < 1000; x += 20) for (let y = 150; y < 680; y += 20) {
      const hit = picker.pick(x, y);
      const distance = hit && hit.element !== selected ? hit.point.distanceTo(seen) : 0;
      if (distance > (best?.distance ?? 1)) best = { at: [x, y], distance };
    }
    return best.at;
  });
  await drag(page, 'left', other, [other[0] + 120, other[1]]);
  expect(await eye()).not.toEqual(from);
  expect(await centre()).toBeCloseTo(before, 6);
});

test('a selection cut away by a section no longer leads an orbit', async ({ page }) => {
  await open(page);
  await page.mouse.click(640, 400);
  const box = () => page.evaluate(() => window.__ioviewer.controls.selectionBox()?.min.toArray() ?? null);
  expect(await box()).not.toBeNull();
  await page.evaluate(() => {
    const { scene, selection, sections } = window.__ioviewer;
    const cut = scene.visibleBox();
    cut.max.z = scene.elementBox([...selection.values()][0]).min.z - 0.05;
    sections.setMode('box');
    sections.setBox(cut);
  });
  expect(await box()).toBeNull();
  await page.evaluate(() => window.__ioviewer.sections.setMode('off'));
  expect(await box()).not.toBeNull();
});

test('view cube home button restores the load view', async ({ page }) => {
  await open(page);
  const pose = () =>
    page.evaluate(() => {
      const { camera, controls } = window.__ioviewer;
      return [...camera.position.toArray(), ...controls.target.toArray()];
    });
  const load = await pose();
  await page.mouse.click(...(await cubePoint(page, [0, 0, 1])));
  await expectView(page, [0, -tilt, lift]);
  await drag(page, 'right', [500, 400], [560, 380]); // pan moves the target too
  const home = page.getByRole('button', { name: 'Исходный вид' });
  await home.click();
  await expect(home).not.toBeFocused();
  await settle(page);
  expect(Math.max(...(await pose()).map((c, i) => Math.abs(c - load[i])))).toBeLessThan(1e-6);
  await home.focus();
  await page.keyboard.press('Enter');
  await expect(home).toBeFocused();
});

test('the view cube takes no pointer events outside its box', async ({ page }) => {
  await open(page);
  const box = await page.locator('.ioviewer-viewcube').boundingBox();
  const canvas = await page.locator('.ioviewer-viewcube-canvas').boundingBox();
  await page.mouse.click(box.x - 4, canvas.y + canvas.height / 2);
  await page.mouse.click(canvas.x + canvas.width / 2, box.y + box.height + 4);
  expect((await events(page)).map((e) => e.type)).toEqual(['click', 'click']);
  const properties = await page.locator('#ioviewer-properties').evaluate((p) => getComputedStyle(p).top);
  expect(parseFloat(properties)).toBeGreaterThan(box.y + box.height);
});

// The main view still picks (a click selects) and orbits (the picture changes) after the cube has failed.
async function expectMainViewerWorks(page) {
  await page.mouse.click(640, 420); // the fitted building
  expect(await page.evaluate(() => window.__ioviewer.selection.size)).toBe(1);
  const before = await shot(page);
  await drag(page, 'left', [500, 400], [650, 400]);
  expect((await shot(page)).equals(before)).toBe(false);
}

test('without a WebGL context for the view cube it hides and the main viewer works', async ({ page }) => {
  const messages = [];
  page.on('console', (message) => messages.push(message.text()));
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (...args) {
      return this.classList.contains('ioviewer-viewcube-canvas') ? null : getContext.apply(this, args);
    };
  });
  const errors = await open(page);
  await expect(page.locator('.ioviewer-viewcube')).toBeHidden();
  expect(await page.evaluate(() => window.__ioviewer.viewCube.error.message)).toContain('WebGL 2');
  await expectMainViewerWorks(page);
  expect(errors).toEqual([]);
  expect(messages).toEqual([]);
});

test('a lost view cube context hides the cube and the main viewer keeps rendering and picking', async ({ page }) => {
  const messages = [];
  page.on('console', (message) => messages.push(message.text()));
  const errors = await open(page);
  await page.evaluate(() =>
    window.__ioviewer.viewCube.renderer.getContext().getExtension('WEBGL_lose_context').loseContext(),
  );
  await expect(page.locator('.ioviewer-viewcube')).toBeHidden();
  expect(await page.evaluate(() => window.__ioviewer.viewCube.error.message)).toContain('lost');
  await expectMainViewerWorks(page);
  expect(errors).toEqual([]);
  expect(messages).toEqual([]);
});

// Counts the model draws of the picker (one per pick, two without float targets) and the picks the controls ask for.
const countPicks = (page) =>
  page.evaluate(() => {
    const { picker, controls } = window.__ioviewer;
    window.__picks = { renders: 0, asked: 0 };
    const render = picker._render.bind(picker);
    picker._render = (...args) => (window.__picks.renders++, render(...args));
    const pick = controls.pick;
    controls.pick = (x, y) => (window.__picks.asked++, pick(x, y));
  });

test('wheel notches in quick succession pick once and zoom by 0.85 each towards that point', async ({ page }) => {
  await open(page);
  const d0 = await anchorDistance(page);
  await countPicks(page);
  await page.evaluate(() => (window.__ioviewer.picker._last = null)); // the test's own pick
  const zoomed = await page.evaluate(() => {
    const canvas = document.getElementById('ioviewer-canvas');
    for (let k = 0; k < 10; k++) canvas.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, clientX: 640, clientY: 400, bubbles: true, cancelable: true }));
    return window.__picks;
  });
  expect(zoomed).toEqual({ renders: 1, asked: 1 });
  expect((await anchorDistance(page)) / d0).toBeCloseTo(0.85 ** 10, 3);
  await frame(page);
  await page.waitForTimeout(600);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, -100); // a later turn of the wheel picks again
  await frame(page);
  expect(await page.evaluate(() => window.__picks)).toEqual({ renders: 2, asked: 2 });
});

test('small wheel deltas (a trackpad) zoom by as much less than notches; 3 lines are a notch; deltaY 0 does not zoom', async ({ page }) => {
  await open(page);
  const wheel = (init) =>
    page.evaluate((init) => {
      const canvas = document.getElementById('ioviewer-canvas');
      for (let k = 0; k < 10; k++) canvas.dispatchEvent(new WheelEvent('wheel', { clientX: 640, clientY: 400, bubbles: true, cancelable: true, ...init }));
    }, init);
  let d = await anchorDistance(page);
  const ratio = async () => {
    const next = await anchorDistance(page);
    const r = next / d;
    d = next;
    await frame(page);
    return r;
  };
  await wheel({ deltaY: -4 });
  const trackpad = await ratio();
  expect(trackpad).toBeCloseTo(0.85 ** 0.4, 3);
  await wheel({ deltaY: 4 });
  expect(await ratio()).toBeCloseTo(0.85 ** -0.4, 3);
  await wheel({ deltaY: -100 });
  const notches = await ratio();
  expect(notches).toBeCloseTo(0.85 ** 10, 3);
  expect(1 - trackpad).toBeLessThan((1 - notches) / 10);
  await wheel({ deltaY: -3, deltaMode: 1 });
  expect(await ratio()).toBeCloseTo(0.85 ** 10, 3);
  await wheel({ deltaY: 0, deltaX: -100 });
  expect(await ratio()).toBe(1);
});

test('pressing again at the same spot with the camera unchanged draws no new pick; a hide or a section does', async ({ page }) => {
  await open(page);
  await countPicks(page);
  await page.mouse.move(640, 400);
  for (let k = 0; k < 3; k++) {
    await page.mouse.down(); // the orbit pivot
    await page.mouse.up(); // a click: selects through the same pick
    await frame(page);
    await page.waitForTimeout(450); // past the double-click time, or a second click zooms to the element
  }
  expect(await page.evaluate(() => window.__picks.renders)).toBe(1);
  const hit = await page.evaluate(() => window.__ioviewer.picker.pick(640, 400).element);
  await page.evaluate((i) => window.__ioviewer.scene.setVisible([i], false), hit);
  expect(await page.evaluate(() => window.__ioviewer.picker.pick(640, 400)?.element ?? null)).not.toBe(hit);
  expect(await page.evaluate(() => window.__picks.renders)).toBe(2);
  await page.evaluate(() => window.__ioviewer.sections.setMode('box'));
  await page.evaluate(() => window.__ioviewer.picker.pick(640, 400));
  expect(await page.evaluate(() => window.__picks.renders)).toBe(3);
});

test('view cube home after a frame revealed from zero size restores the first sized fit', async ({ page }) => {
  // The viewer starts in a 0 x 0 iframe; its first fit waits for the size, and Home must return to that fit.
  const wrapper = path.join(viewerDir, 'test-results', 'frame-home.html');
  writeFileSync(wrapper, '<!doctype html><iframe id="v" src="building.html" width="0" height="0" style="border:0"></iframe>');
  await page.goto(pathToFileURL(wrapper).href);
  const inner = await (await page.locator('#v').elementHandle()).contentFrame();
  await inner.evaluate(() => window.__ioviewer.ready);
  const pose = () =>
    inner.evaluate(() => {
      const { camera, controls } = window.__ioviewer;
      return [...camera.position.toArray(), ...controls.target.toArray()];
    });
  const waitFrame = () => inner.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  expect(await inner.evaluate(() => window.__ioviewer.controls.awaitingSize)).toBe(true);

  await page.evaluate(() => {
    const frame = document.getElementById('v');
    frame.style.width = '300px';
    frame.style.height = '900px';
  });
  await waitFrame();
  expect(await inner.evaluate(() => window.__ioviewer.controls.awaitingSize)).toBe(false);
  const sized = await pose();

  // Move the camera away with the view cube's own API, then press Home from the keyboard.
  await inner.evaluate(() => {
    const { camera, controls } = window.__ioviewer;
    controls.restoreViewCamera({ position: [...camera.position.toArray()].map((c, i) => (i === 2 ? c + 50 : c)), target: controls.target.toArray(), up: [0, 0, 1] });
  });
  await waitFrame();
  expect(Math.max(...(await pose()).map((c, i) => Math.abs(c - sized[i])))).toBeGreaterThan(1);

  const home = inner.getByRole('button', { name: 'Исходный вид' });
  await home.focus();
  await home.press('Enter');
  await expect.poll(() => inner.evaluate(() => window.__ioviewer.controls.animating), { timeout: 3000 }).toBe(false);
  await waitFrame();
  expect(Math.max(...(await pose()).map((c, i) => Math.abs(c - sized[i])))).toBeLessThan(1e-6);
});

test('a page that starts in 2D without a size frames the model in 3D and on Home like a sized one', async ({ page }) => {
  // The 3D view kept behind the initial 2D one waits for the frame's size too.
  const results = path.join(viewerDir, 'test-results');
  const html = readFileSync(path.join(results, 'building.html'), 'utf8');
  writeFileSync(path.join(results, 'initial-2d.html'), html.replace(
    /(<script id="ioviewer-meta" type="application\/json">)([^<]*)/,
    (_, open, json) => {
      const meta = JSON.parse(json);
      return open + JSON.stringify({ ...meta, options: { ...meta.options, initial2DMode: true } });
    }));

  const run = async (width, height) => {
    const wrapper = path.join(results, `frame-2d-${width}.html`);
    writeFileSync(wrapper, `<!doctype html><iframe id="v" src="initial-2d.html" width="${width}" height="${height}" style="border:0"></iframe>`);
    await page.goto(pathToFileURL(wrapper).href);
    const inner = await (await page.locator('#v').elementHandle()).contentFrame();
    await inner.evaluate(() => window.__ioviewer.ready);
    const waitFrame = () => inner.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.evaluate(() => {
      const frame = document.getElementById('v');
      frame.style.width = '300px';
      frame.style.height = '900px';
    });
    await waitFrame();
    // The camera, and how far the corners of the model reach on the screen: 1 is the edge of the view.
    const view = () => inner.evaluate(() => {
      const { camera, controls, scene } = window.__ioviewer;
      const { min, max } = scene.visibleBox();
      camera.updateMatrixWorld();
      let reach = 0;
      for (let i = 0; i < 8; i++) {
        const corner = min.clone().set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z).project(camera);
        reach = Math.max(reach, Math.abs(corner.x), Math.abs(corner.y));
      }
      return { pose: [...camera.position.toArray(), ...controls.target.toArray(), camera.zoom], reach };
    });
    const press = async (name) => {
      const button = inner.getByRole('button', { name });
      await button.focus();
      await button.press('Enter');
      await expect.poll(() => inner.evaluate(() => window.__ioviewer.controls.animating), { timeout: 3000 }).toBe(false);
      await waitFrame();
    };

    expect(await inner.evaluate(() => window.__ioviewer.controls.is2D)).toBe(true);
    const flat = await view();
    await press('Режим 2D / 3D');
    const switched = await view();
    await inner.evaluate(() => {
      const { camera, controls } = window.__ioviewer;
      const position = camera.position.toArray().map((c, i) => (i === 2 ? c + 50 : c));
      controls.restoreViewCamera({ position, target: controls.target.toArray(), up: [0, 0, 1] });
    });
    await press('Исходный вид');
    return { flat, switched, home: await view() };
  };

  const sized = await run(300, 900);
  const revealed = await run(0, 0);
  for (const step of ['flat', 'switched', 'home']) {
    expect(revealed[step].reach, step).toBeLessThanOrEqual(1);
    revealed[step].pose.forEach((c, i) => expect(Math.abs(c - sized[step].pose[i]), step).toBeLessThan(1e-6));
  }
});
