import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { isClick, orbit, zoomTowards, boxSelectMode } from '../../src/nav/math.js';
import { NavigationControls, needsLogarithmicDepth } from '../../src/nav/controls.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test('logarithmic depth covers a wide model or grids that extend beyond its bounds', () => {
  const bbox = { min: [0, 0, 0], max: [47, 0, 0] };
  assert.equal(needsLogarithmicDepth({ bbox, grids: null }), false);
  assert.equal(needsLogarithmicDepth({ bbox: { ...bbox, max: [48, 0, 0] } }), true);
  assert.equal(needsLogarithmicDepth({ bbox, grids: [{ start: [-2, 0, 0], end: [40, 0, 0] }] }), true);
  assert.equal(needsLogarithmicDepth({ bbox, grids: [{ points: [[0, 0, 0], [-2, 0, 0], [40, 0, 0]] }] }), true);
  assert.equal(needsLogarithmicDepth({}), true);
});

test('isClick uses a 4 px threshold', () => {
  assert.equal(isClick({ x: 0, y: 0 }, { x: 3, y: 0 }), true);
  assert.equal(isClick({ x: 0, y: 0 }, { x: 5, y: 0 }), false);
  assert.equal(isClick({ x: 0, y: 0 }, { x: 3, y: 3 }), false);
});

test('boxSelectMode: left to right is window, right to left is crossing', () => {
  assert.equal(boxSelectMode(10, 50), 'window');
  assert.equal(boxSelectMode(50, 10), 'crossing');
});

test('orbit with dx > 0 turns the camera clockwise seen from above and keeps the distance', () => {
  const pivot = v(1, 2, 0);
  const r = orbit(v(1, -8, 0), v(1, 2, 0), pivot, 100, 0, 0.005);
  assert.ok(r.position.x < pivot.x, 'camera moves from -Y towards -X');
  near(r.position.distanceTo(pivot), 10);
  near(r.position.z, 0);
  near(r.target.distanceTo(pivot), 0);
});

test('orbit around a pivot other than the target moves the target too', () => {
  const r = orbit(v(0, -10, 0), v(0, 0, 0), v(5, 0, 0), 100, 0, 0.005);
  near(r.target.distanceTo(v(5, 0, 0)), 5);
  near(r.position.distanceTo(r.target), 10);
});

test('orbit with dy > 0 raises the camera and never passes the pole', () => {
  const up = orbit(v(0, -10, 0), v(0, 0, 0), v(0, 0, 0), 0, 50, 0.005);
  assert.ok(up.position.z > 0);
  near(up.position.length(), 10);
  const pole = orbit(v(0, -10, 0), v(0, 0, 0), v(0, 0, 0), 0, 1e6, 0.005);
  assert.ok(pole.position.z < 10 && pole.position.z > 9.99);
});

test('zoomTowards halves the distance to the cursor point and shifts the target to it', () => {
  const cursor = v(4, 0, 0);
  const r = zoomTowards(v(0, -10, 0), v(0, 0, 0), cursor, 0.5);
  near(r.position.distanceTo(cursor), v(0, -10, 0).distanceTo(cursor) / 2);
  near(r.target.distanceTo(cursor), 2);
  near(r.position.distanceTo(r.target), 5);
});

import { wheelZoomFactor } from '../../src/nav/math.js';

test('wheelZoomFactor: a 100 px notch zooms by 0.85, small trackpad deltas by as much less, lines and pages in pixels', () => {
  near(wheelZoomFactor(-100, 0, 800), 0.85);
  near(wheelZoomFactor(100, 0, 800), 1 / 0.85);
  near(wheelZoomFactor(-4, 0, 800), 0.85 ** 0.04);
  assert.ok(Math.abs(wheelZoomFactor(-4, 0, 800) - 0.9935) < 1e-4);
  near(wheelZoomFactor(-3, 1, 800), 0.85); // Firefox: 3 lines per notch
  near(wheelZoomFactor(-0.5, 2, 800), 0.85 ** 4); // half a page of 800 px
  assert.equal(wheelZoomFactor(0, 0, 800), 1); // horizontal swipe, Shift+wheel
  assert.equal(wheelZoomFactor(-5000, 0, 800), 0.5);
  assert.equal(wheelZoomFactor(5000, 0, 800), 2);
});

import { interpolateView } from '../../src/nav/math.js';

test('interpolateView between opposite views keeps the distance and never crosses the target', () => {
  const a = { position: v(0, -10, 2), target: v(0, 0, 0) };
  const b = { position: v(0, 10, 2), target: v(0, 0, 0) };
  for (const k of [0, 0.25, 0.5, 0.75, 1]) {
    const r = interpolateView(a, b, k);
    near(r.position.distanceTo(r.target), a.position.length(), 1e-9);
  }
  near(interpolateView(a, b, 1).position.y, 10, 1e-9);
});

test('a top view keeps its azimuth from the other end and can still be orbited', () => {
  const from = { position: v(10, 0, 0), target: v(0, 0, 0) };
  const top = interpolateView(from, { position: v(0, 0, 10), target: v(0, 0, 0) }, 1);
  near(top.position.length(), 10, 1e-9);
  assert.ok(top.position.z > 9.99 && top.position.z < 10);
  assert.ok(top.position.x > 0, 'heading carried from the start view');
  const r = orbit(top.position, top.target, top.target, 100, 0, 0.005);
  assert.ok(r.position.distanceTo(top.position) > 0.01, 'yaw moves the camera off the top view');
  const down = orbit(top.position, top.target, top.target, 0, -100, 0.005);
  assert.ok(down.position.z < top.position.z);
});

test('a fit made before the canvas has a size is made again at its first size', (t) => {
  t.after(() => { delete globalThis.window; delete globalThis.cancelAnimationFrame; });
  globalThis.window = new EventTarget();
  globalThis.cancelAnimationFrame = () => {};
  const box = new THREE.Box3(v(0, 0, 0), v(40, 10, 5));
  const create = (width, height) => {
    const dom = Object.assign(new EventTarget(), { style: {}, clientWidth: width, clientHeight: height });
    return new NavigationControls(new THREE.PerspectiveCamera(50, 1, 0.1, 100), dom, { visibleBox: () => box });
  };
  for (const is2D of [false, true]) {
    const load = (controls) => (is2D ? controls.set2DMode(true, box) : controls.fitBox(box, false));
    const expected = create(300, 600);
    load(expected);
    const controls = create(0, 0);
    load(controls);
    assert.ok(controls.camera.position.toArray().every(Number.isFinite));
    Object.assign(controls.dom, { clientWidth: 300, clientHeight: 600 });
    controls.resize();
    assert.ok(controls.camera.position.distanceTo(expected.camera.position) < 1e-9);
    near(controls.camera.zoom, expected.camera.zoom);

    // The first size does not undo a view chosen before it
    const moved = create(0, 0);
    load(moved);
    moved._set(v(1, 2, 90), v(1, 2, 0));
    Object.assign(moved.dom, { clientWidth: 300, clientHeight: 600 });
    moved.resize();
    assert.deepEqual(moved.camera.position.toArray(), [1, 2, 90]);
  }
});

test('a 3D fit kept behind a 2D view is made again at the first size too', (t) => {
  t.after(() => { delete globalThis.window; delete globalThis.cancelAnimationFrame; });
  globalThis.window = new EventTarget();
  globalThis.cancelAnimationFrame = () => {};
  const box = new THREE.Box3(v(0, 0, 0), v(40, 10, 5));
  const load = (width, height) => {
    const dom = Object.assign(new EventTarget(), { style: {}, clientWidth: width, clientHeight: height });
    const controls = new NavigationControls(new THREE.PerspectiveCamera(50, 1, 0.1, 100), dom, { visibleBox: () => box });
    controls.camera.position.set(1, -1, 0.8);
    controls.fitBox(box, false);
    return controls;
  };
  const reveal = (controls) => {
    Object.assign(controls.dom, { clientWidth: 300, clientHeight: 900 });
    controls.resize();
  };
  const sameView = ({ position, target }, other) => {
    assert.ok(position.distanceTo(other.position) < 1e-9);
    assert.ok(target.distanceTo(other.target) < 1e-9);
  };
  const expected = load(300, 900);
  const view = expected.view3D;
  expected.set2DMode(true, box);

  const controls = load(0, 0);
  controls.set2DMode(true, box);
  let announced;
  controls.addEventListener('sizedfit', () => (announced = controls.view3D));
  reveal(controls);
  sameView(announced, view);
  assert.ok(controls.camera.position.distanceTo(expected.camera.position) < 1e-9);
  near(controls.camera.zoom, expected.camera.zoom);
  controls.set2DMode(false);
  sameView(controls.view3D, view);

  // A view chosen in 2D before the size stays, and the 3D fit behind it is still made again
  const moved = load(0, 0);
  moved.set2DMode(true, box);
  moved._set(v(1, 2, 90), v(1, 2, 0));
  assert.equal(moved.awaitingSize, true);
  reveal(moved);
  assert.deepEqual(moved.camera.position.toArray(), [1, 2, 90]);
  sameView(moved.view3D, view);

  // Leaving 2D before the size keeps the 3D fit waiting
  const early = load(0, 0);
  early.set2DMode(true, box);
  early.set2DMode(false);
  assert.equal(early.awaitingSize, true);
  reveal(early);
  sameView(early.view3D, view);
});

test('the first sized fit announces itself, so a view captured before the size can be replaced', () => {
  globalThis.window = new EventTarget();
  globalThis.cancelAnimationFrame = () => {};
  const box = new THREE.Box3(v(0, 0, 0), v(40, 10, 5));
  const dom = Object.assign(new EventTarget(), { style: {}, clientWidth: 0, clientHeight: 0 });
  const controls = new NavigationControls(new THREE.PerspectiveCamera(50, 1, 0.1, 100), dom, { visibleBox: () => box });
  controls.fitBox(box, false);
  assert.equal(controls.awaitingSize, true);
  let sized = 0;
  controls.addEventListener('sizedfit', () => sized++);
  controls.resize(); // still no size: nothing happens
  assert.equal(sized, 0);
  Object.assign(dom, { clientWidth: 300, clientHeight: 600 });
  controls.resize();
  assert.equal(sized, 1);
  assert.equal(controls.awaitingSize, false);
  controls.resize();
  assert.equal(sized, 1);
  delete globalThis.window;
  delete globalThis.cancelAnimationFrame;
});
