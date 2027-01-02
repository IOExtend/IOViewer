import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { isClick, orbit, zoomTravel, boxSelectMode } from '../../src/nav/math.js';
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

test('zoomTravel is the share of the distance, but at least the floor for every notch', () => {
  near(zoomTravel(10, 0.85, 0.05), 1.5);
  near(zoomTravel(10, 1 / 0.85, 0.05), -10 * (1 / 0.85 - 1));
  near(zoomTravel(0.1, 0.85, 0.05), 0.05);
  near(zoomTravel(0.1, 0.85 ** 0.1, 0.05), 0.005); // a tenth of a notch from a trackpad
  near(zoomTravel(0, 1 / 0.85, 0.05), -0.05);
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

test('wheelZoomFactor: a pinch follows the fingers, and Ctrl + a mouse notch stays close to a notch', () => {
  let scale = 1;
  for (let i = 0; i < 20; i++) scale /= wheelZoomFactor(-100 * Math.log(2) / 20, 0, 800, true);
  near(scale, 2); // Chromium reports a pinch of scale s as -100 ln(s)
  assert.equal(wheelZoomFactor(-100, 0, 800, true), 0.8);
  assert.equal(wheelZoomFactor(100, 0, 800, true), 1.25);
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

// The real controls over boxes picked by a ray, in a 1600 x 900 canvas. `position` and `target` set the first view.
function scene(t, boxes, position, target) {
  t.after(() => { for (const name of ['window', 'document', 'requestAnimationFrame', 'cancelAnimationFrame']) delete globalThis[name]; });
  globalThis.window = new EventTarget();
  globalThis.document = { createElement: () => ({ style: {}, remove() {} }), body: { appendChild() {} } };
  let next = null;
  globalThis.requestAnimationFrame = (step) => (next = step, 1);
  globalThis.cancelAnimationFrame = () => {};
  const [width, height] = [1600, 900];
  const dom = Object.assign(new EventTarget(), { style: {}, clientWidth: width, clientHeight: height, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height }) });
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.up.set(0, 0, 1);
  const all = boxes.reduce((box, b) => box.union(b), new THREE.Box3());
  const ray = new THREE.Raycaster();
  let picks = 0;
  const controls = new NavigationControls(camera, dom, { visibleBox: () => all, pick: (x, y) => {
    picks++;
    controls.camera.updateMatrixWorld();
    ray.setFromCamera(new THREE.Vector2(2 * x / width - 1, 1 - 2 * y / height), controls.camera);
    const hits = boxes.filter((b) => !b.containsPoint(ray.ray.origin)).map((b) => ray.ray.intersectBox(b, new THREE.Vector3())).filter(Boolean);
    return hits.sort((a, b) => a.distanceTo(ray.ray.origin) - b.distanceTo(ray.ray.origin))[0] ?? null;
  } });
  controls._set(v(...position), v(...target));
  const send = (type, x, y, init) => dom.dispatchEvent(Object.assign(new Event(type, { cancelable: true }),
    { clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, ctrlKey: false, shiftKey: false, ...init }));
  return {
    controls, send, picks: () => picks,
    play: (ms) => next(performance.now() + ms), // one frame, `ms` from now
    screenUp: () => v(0, 1, 0).applyQuaternion(controls.camera.quaternion),
    eye: () => controls.camera.position.clone(),
    wheel: (x, y, notches) => { for (let i = 0; i < Math.abs(notches); i++) send('wheel', x, y, { deltaY: 100 * Math.sign(notches), deltaMode: 0 }); },
    drag: (from, to, init) => {
      send('pointerdown', ...from, init);
      for (let i = 1; i <= 10; i++) send('pointermove', from[0] + (to[0] - from[0]) * i / 10, from[1] + (to[1] - from[1]) * i / 10, init);
      send('pointerup', ...to, { ...init, buttons: 0 });
    },
    screen: (p) => {
      controls.camera.updateMatrixWorld();
      const ndc = p.clone().project(controls.camera);
      return [(ndc.x + 1) / 2 * width, (1 - ndc.y) / 2 * height];
    },
  };
}
const box3 = (...c) => new THREE.Box3(v(...c.slice(0, 3)), v(...c.slice(3)));
const building = box3(0, 0, 0, 60, 40, 20);

test('the wheel zooms up to a surface, through it and back out without getting stuck', (t) => {
  const s = scene(t, [building], [30, -50, 10], [30, 20, 10]);
  let last = s.eye().y, notches = 0;
  for (; s.eye().y <= 0; notches++) {
    s.wheel(800, 450, -1);
    assert.ok(s.eye().y - last >= 0.05 - 1e-9 && s.eye().y - last <= 7.5 + 1e-9, `step ${s.eye().y - last}`);
    last = s.eye().y;
    assert.ok(notches < 45);
  }
  s.controls._set(v(30, -0.01, 10), v(30, 5, 10)); // a centimetre from the wall
  for (notches = 0; s.eye().y > -10; notches++) {
    s.wheel(800, 450, 1);
    assert.ok(notches < 30);
  }
});

test('a wheel burst keeps its anchor under the cursor and picks it once', (t) => {
  const post = box3(29.9, -30.1, 0, 30.1, -29.9, 20);
  const s = scene(t, [building, post], [25, -50, 10], [25, 20, 10]);
  const at = s.screen(v(30, -30.1, 11));
  s.wheel(...at, -12);
  assert.equal(s.picks(), 1);
  assert.ok(Math.hypot(...s.screen(v(30, -30.1, 11)).map((c, i) => c - at[i])) < 1);
  assert.ok(s.eye().y < -30.1, 'the camera has not jumped past the post to the wall behind it');
});

test('zooming beside the model heads for it and never stalls', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  for (let i = 0; i < 60 && s.eye().y < -1; i++) {
    const before = s.eye();
    s.wheel(100, 100, -1);
    assert.ok(s.eye().distanceTo(before) >= 0.05 - 1e-9);
  }
  assert.ok(building.distanceToPoint(s.eye()) < 5, `${s.eye().toArray()}`);
});

test('zooming out stops while the model is still a visible part of the view', (t) => {
  const s = scene(t, [building], [30, -50, 10], [30, 20, 10]);
  s.wheel(800, 450, 200);
  const radius = building.getBoundingSphere(new THREE.Sphere()).radius;
  near(s.eye().distanceTo(building.getCenter(v(0, 0, 0))), 20 * radius, 1e-6);
});

test('a pan keeps the grabbed point under the cursor, near or far, whatever the target distance', (t) => {
  const near1 = box3(29, -52, 9, 31, -51, 11);
  for (const [grab, target] of [[v(30, -52, 10), v(30, 2000, 10)], [v(10, 0, 18), v(30, -54.9, 10)]]) {
    const s = scene(t, [building, near1], [30, -55, 10], target.toArray());
    const from = s.screen(grab);
    const to = [from[0] + 90, from[1] + 30];
    s.drag(from, to, { button: 1 });
    assert.ok(Math.hypot(...s.screen(grab).map((c, i) => c - to[i])) < 0.5, `${s.screen(grab)} != ${to}`);
  }
});

test('a pan over empty space right after zooming to a wall still moves', (t) => {
  const s = scene(t, [building], [1, -0.05, 19], [1, 0, 19]);
  s.controls.pick = () => null;
  const before = s.eye();
  s.drag([100, 100], [200, 100], { button: 1 });
  assert.ok(s.eye().distanceTo(before) > 0.08);
});

test('the wheel during a pan does not leave it the old depth', (t) => {
  const s = scene(t, [building], [30, -100, 10], [30, 20, 10]);
  s.send('pointerdown', 800, 450, { button: 1 });
  s.send('pointermove', 810, 450, { button: 1 });
  s.wheel(810, 450, -15);
  const before = s.eye();
  s.send('pointermove', 910, 450, { button: 1 });
  near(s.eye().distanceTo(before), 100 * 2 * -before.y * Math.tan(Math.PI / 8) / 900, 1e-6);
});

test('panning cannot push the model out of the view', (t) => {
  for (const projection of ['perspective', 'orthographic']) {
    const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
    s.controls.setProjection(projection);
    for (let i = 0; i < 12; i++) s.drag([200, 450], [1400, 450], { button: 2 });
    const left = Math.min(...[0, 40].map((y) => s.screen(v(0, y, 10))[0]));
    assert.ok(left > 1200 && left < 1600, `${left}`);
    const before = s.eye();
    s.drag([1400, 450], [200, 450], { button: 2 });
    assert.ok(s.eye().distanceTo(before) > 10, 'and it can be panned back');
  }
});

test('an orbit over empty space beside a detail of a large site does not sweep the camera away', (t) => {
  const s = scene(t, [box3(0, 0, 0, 2000, 2000, 20)], [5, -10, 12], [5, 0, 10]);
  s.controls.pick = () => null;
  const before = s.eye();
  s.drag([100, 100], [200, 100]);
  assert.ok(s.eye().distanceTo(before) < 12);
});

test('an orbit over empty space turns about the selection, or about the model seen from outside', (t) => {
  for (const selected of [null, box3(50, 30, 15, 52, 32, 17)]) {
    const s = scene(t, [building], [30, -150, 10], [30, -100, 10]);
    s.controls.selectionBox = () => selected;
    const pivot = (selected ?? building).getCenter(v(0, 0, 0));
    const distance = s.eye().distanceTo(pivot);
    const before = s.eye();
    s.drag([100, 100], [200, 130]);
    assert.ok(s.eye().distanceTo(before) > 10);
    near(s.eye().distanceTo(pivot), distance, 1e-6);
  }
});

test('Shift + middle drag orbits as in Revit and Navisworks; in 2D it pans', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  const direction = () => s.controls.camera.getWorldDirection(v(0, 0, 0));
  const before = direction();
  s.drag([800, 450], [900, 450], { button: 1, shiftKey: true });
  near(direction().angleTo(before), 0.5, 1e-3);
  s.controls.set2DMode(true, building);
  s.drag([800, 450], [820, 450], { button: 1, shiftKey: true });
  near(direction().z, -1);
});

test('a double middle click fits the model, a single one does not', (t) => {
  const s = scene(t, [building], [30, -1, 10], [30, 0, 10]);
  let fits = 0;
  s.controls.fitBox = () => fits++;
  const click = (x) => s.drag([x, 450], [x, 450], { button: 1 });
  click(800);
  assert.equal(fits, 0);
  click(900); // elsewhere: a first click again
  assert.equal(fits, 0);
  click(900);
  assert.equal(fits, 1);
});

test('a view from straight above orbits and tilts, keeping its heading; a rolled one becomes upright', (t) => {
  for (const up of [[0, 1, 0], [1, 0, 0], [0, -1, 0]]) {
    for (const z of [100, -100]) {
      const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
      s.controls.restoreViewCamera({ position: [30, 20, z], target: [30, 20, 10], up });
      s.controls.level();
      const shown = v(0, 1, 0).applyQuaternion(s.controls.camera.quaternion);
      assert.ok(shown.angleTo(v(...up)) < 0.02, `${up} ${z}: ${shown.toArray()}`);
      const elevation = Math.abs(s.controls.camera.getWorldDirection(v(0, 0, 0)).z);
      s.drag([800, 450], [800, z > 0 ? 350 : 550]);
      assert.ok(Math.abs(s.controls.camera.getWorldDirection(v(0, 0, 0)).z) < elevation - 0.05);
    }
  }
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.restoreViewCamera({ position: [30, -150, 60], target: [30, 20, 10], up: [1, 0, 1] });
  s.drag([800, 450], [900, 450]);
  near(v(1, 0, 0).applyQuaternion(s.controls.camera.quaternion).z, 0);
});

test('two fingers pan and zoom about their midpoint, without an orbit or a click', (t) => {
  for (const projection of ['perspective', 'orthographic']) {
    const s = scene(t, [building], [30, -100, 10], [30, 0, 10]);
    s.controls.setProjection(projection);
    let clicks = 0;
    s.controls.addEventListener('click', () => clicks++);
    const size = () => { const [a] = s.screen(v(30, 0, 10)); const [b] = s.screen(v(35, 0, 10)); return b - a; };
    const finger = (type, id, x, y = 450) => s.send(type, x, y, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
    const before = size();
    const direction = s.controls.camera.getWorldDirection(v(0, 0, 0));
    finger('pointerdown', 1, 750);
    finger('pointerdown', 2, 850);
    for (let i = 1; i <= 10; i++) {
      finger('pointermove', 1, 750 - 5 * i, 450 + 5 * i);
      finger('pointermove', 2, 850 + 5 * i, 450 + 5 * i);
    }
    assert.ok(Math.abs(size() / before - 2) < 0.02, `${size() / before}`);
    const [x, y] = s.screen(v(30, 0, 10));
    assert.ok(Math.hypot(x - 800, y - 500) < 2, `${x} ${y}`);
    near(s.controls.camera.getWorldDirection(v(0, 0, 0)).angleTo(direction), 0, 1e-6);
    const eye = s.eye();
    finger('pointerup', 2, 900, 500);
    finger('pointermove', 1, 500, 500); // the finger left over does nothing
    finger('pointerup', 1, 500, 500);
    assert.deepEqual(s.eye().toArray(), eye.toArray());
    assert.equal(clicks, 0);
  }
});

test('leaving the orthographic view keeps the scale of what its centre shows', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.setProjection('orthographic');
  s.wheel(800, 450, -10);
  const width = () => s.screen(v(31, 0, 10))[0] - s.screen(v(30, 0, 10))[0];
  const before = width();
  s.controls.setProjection('perspective');
  near(width() / before, 1, 1e-6);
  assert.ok(s.eye().y < 0, 'in front of the wall');
});

test('fitting a tiny element leaves a distance one can work at', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.fitBox(box3(30, 0, 10, 30.02, 0.02, 10.02), false);
  assert.ok(s.eye().distanceTo(s.controls.target) > 0.6);
});

test('a detail at the very edge of the model can be brought to the middle of the view', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.set2DMode(true, building);
  s.wheel(800, 450, -20);
  for (let i = 0; i < 300 && s.eye().x < 60; i++) s.drag([800, 450], [700, 450], { button: 2 });
  assert.ok(s.eye().x >= 60, `${s.eye().x}`);
  for (let i = 0; i < 20; i++) s.drag([800, 450], [700, 450], { button: 2 }); // as far as it goes
  const { x, y } = s.eye();
  s.drag([800, 450], [700, 500], { button: 2 });
  near(s.eye().x, x, 0.2);
  assert.ok(s.eye().y - y > 0.05, 'the free direction of a diagonal drag still moves');
});

test('switching the projection there and back leaves the camera where it was', (t) => {
  for (const [position, target] of [[[30, -100, 10], [30, 20, 10]], [[30, -2, 10], [30, 78, 10]]]) {
    const s = scene(t, [building], position, target);
    s.controls.setProjection('orthographic');
    s.controls.setProjection('perspective');
    near(s.eye().distanceTo(v(...position)), 0);
  }
});

test('past a surface the wheel gathers speed, and the view is about what comes next', (t) => {
  const s = scene(t, [box3(0, 0, 0, 60, 1, 20), box3(0, 2000, 0, 60, 2001, 20)], [30, -1, 10], [30, 0, 10]);
  while (s.eye().y <= 0) s.wheel(800, 450, -1);
  near(s.controls.target.y, 2000, 1e-6);
  const before = s.eye().y;
  s.wheel(800, 450, -1);
  assert.ok(s.eye().y - before < 2, 'not at once');
  s.wheel(800, 450, -30);
  assert.ok(s.eye().y > 500, `${s.eye().y}`);
});

test('a fit in 2D keeps the camera above everything shown', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.set2DMode(true, building);
  s.controls.zoomToBox(box3(30, 20, 0, 30.3, 20.3, 0.1));
  assert.ok(s.eye().z > 20);
});

test('a pinch goes on after a third finger came and went', (t) => {
  const s = scene(t, [building], [30, -100, 10], [30, 0, 10]);
  const finger = (type, id, x) => s.send(type, x, 450, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
  for (const [id, x] of [[1, 750], [2, 850], [3, 1200]]) finger('pointerdown', id, x);
  finger('pointerup', 3, 1200);
  const before = s.eye();
  finger('pointermove', 1, 700);
  finger('pointermove', 2, 900);
  near(before.y / s.eye().y, 2, 0.05);
});

test('the pivot mark follows its point when the wheel turns during an orbit', (t) => {
  const s = scene(t, [building], [30, -100, 10], [30, 20, 10]);
  s.send('pointerdown', 800, 450);
  s.send('pointermove', 810, 450);
  s.wheel(1000, 300, -3);
  const { left, top } = s.controls._overlay.style;
  const [x, y] = s.screen(s.controls._drag.pivot);
  near(parseFloat(left), x, 1e-6);
  near(parseFloat(top), y, 1e-6);
});

test('a turn over a pole never jumps upright: another turn carries the roll on, the wheel lets it end', (t) => {
  const crossing = () => {
    const s = scene(t, [building], [30, 20 - Math.sin(0.01) * 100, 10 + Math.cos(0.01) * 100], [30, 20, 10]);
    s.controls.animateTo({ position: v(30, 120, 10), overPole: true });
    s.play(200);
    return s;
  };
  const turned = crossing();
  const before = turned.screenUp();
  turned.controls.animateTo({ position: v(130, 20, 10) });
  for (let ms = 0, last = before; ms <= 400; ms += 20) {
    turned.play(ms);
    assert.ok(turned.screenUp().angleTo(last) < 0.35, `${ms} ms: ${turned.screenUp().angleTo(last)}`);
    last = turned.screenUp();
  }
  near(turned.screenUp().z, 1, 1e-6);
  const wheeled = crossing();
  wheeled.wheel(800, 450, 1);
  near(wheeled.screenUp().z, 1, 1e-6);
  near(wheeled.eye().x, 30, 1e-6);
  assert.ok(wheeled.eye().y >= 120 - 1e-6);
});

test('with a selection in view an orbit turns about it, wherever it is pressed, unless the camera is inside it', (t) => {
  const selected = box3(50, 30, 15, 52, 32, 17);
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  const pivot = () => { s.send('pointerdown', 800, 450); s.send('pointermove', 820, 450); const p = s.controls._drag.pivot; s.send('pointerup', 820, 450, { buttons: 0 }); return p; };
  near(pivot().y, 0, 1e-9); // nothing selected: the wall under the cursor
  s.controls.selectionBox = () => selected;
  near(pivot().distanceTo(selected.getCenter(v(0, 0, 0))), 0);
  s.controls.selectionBox = () => box3(-500, -500, -500, 500, 500, 500);
  assert.ok(pivot().y > -1 && pivot().y < 1, 'the wall again');
});

test('inside a model an orbit, a pan and a zoom over empty space work at the depth of what is seen beside it', (t) => {
  const around = box3(0, 0, 0, 60, 40, 20);
  const column = box3(29.8, 16, 0, 30.2, 16.4, 20); // 6 m ahead, 100 px and more from the point used below
  const at = [950, 450];
  const make = () => scene(t, [around, column], [30, 10, 10], [30, 10.8, 10]); // the target is under a metre ahead
  const orbited = make();
  orbited.send('pointerdown', ...at);
  orbited.send('pointermove', at[0] + 20, at[1]);
  near(orbited.controls._drag.pivot.y, 16, 0.5);
  const panned = make();
  const before = panned.eye();
  panned.drag(at, [at[0] + 100, at[1]], { button: 1 });
  near(panned.eye().distanceTo(before), 100 * 2 * 6 * Math.tan(Math.PI / 8) / 900, 0.05);
  const zoomed = make();
  zoomed.wheel(...at, -1);
  near(zoomed.eye().y - 10, 0.9, 0.1);
});

test('where nothing is in view the working depth suits the size of the model', (t) => {
  const s = scene(t, [box3(0, 0, 0, 2000, 2000, 20)], [1000, 1000, 10], [1000, 1001, 10]); // inside, a metre from the target
  s.wheel(800, 450, -1);
  assert.ok(s.eye().y - 1000 > 1.5 && s.eye().y - 1000 < 5, `${s.eye().y}`);
});

// Share of a grid of points of the canvas that show something.
const shown = (s) => {
  let hits = 0;
  for (let x = 40; x < 1600; x += 80) for (let y = 30; y < 900; y += 60) if (s.controls.pick(x, y)) hits++;
  return hits / (20 * 15);
};

test('zooming in over an empty corner of the model never ends with an empty view, by wheel or by pinch', (t) => {
  const parts = [box3(0, 0, 0, 20, 20, 10), box3(70, 70, 0, 72, 72, 1), box3(-20, 60, 0, -19, 61, 1)]; // its box is mostly air
  for (const at of [[200, 700], [1400, 200], [300, 150], [1300, 800]]) {
    for (const [projection, pinch] of [['perspective', false], ['perspective', true], ['orthographic', false], ['orthographic', true]]) {
      const s = scene(t, parts, [90, -60, 60], [20, 30, 5]);
      s.controls.setProjection(projection);
      // An orthographic zoom goes past parts smaller than the grid below: then what counts is that something is in view.
      const first = projection === 'perspective' ? shown(s) : 1 / 300;
      const finger = (type, id, x) => s.send(type, x, at[1], { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
      for (let round = 0; round < 3; round++) {
        if (pinch) {
          finger('pointerdown', 1, at[0] - 25);
          finger('pointerdown', 2, at[0] + 25);
          for (let i = 1; i <= 20; i++) { finger('pointermove', 1, at[0] - 25 - 5 * i); finger('pointermove', 2, at[0] + 25 + 5 * i); }
          finger('pointerup', 2, at[0] + 125);
          finger('pointerup', 1, at[0] - 125);
        } else s.wheel(...at, -8);
        assert.ok(shown(s) >= first, `${at} ${projection} ${pinch ? 'pinch' : 'wheel'} ${round}: ${shown(s)} of ${first}`);
      }
    }
  }
});

test('an orbit from empty space keeps a model that was mostly panned away', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  while (s.screen(v(30, 20, 10))[0] < 1650) s.drag([800, 100], [850, 100], { button: 2 }); // its centre is off the screen
  const visible = shown(s);
  assert.ok(visible > 0);
  s.drag([200, 450], [100, 450]);
  assert.ok(shown(s) > visible / 2, `${shown(s)} of ${visible}`);
});

test('the wheel goes through a surface with something behind it, but not through the last one', (t) => {
  const s = scene(t, [box3(0, 0, 0, 60, 1, 20), box3(0, 30, 0, 60, 31, 20)], [30, -20, 10], [30, 0, 10]);
  let searches = 0;
  const pick = s.controls.pick;
  s.controls.near = (x, y) => { // as the viewer's own: everything in view counts
    searches++;
    for (let i = 0; i < 400; i++) { const hit = pick(40 + 80 * (i % 20), 22 + 45 * Math.floor(i / 20)); if (hit) return hit; }
    return null;
  };
  s.wheel(800, 450, -150);
  assert.ok(s.eye().y > 29.9 && s.eye().y < 30, `${s.eye().y}`);
  assert.ok(searches <= 3, `${searches}`);
  s.wheel(800, 450, 5);
  const out = s.eye().y;
  assert.ok(out < 29.9, 'and back out');
  s.wheel(800, 450, -3); // without a pause
  assert.ok(s.eye().y > out + 0.1, `in again: ${out} -> ${s.eye().y}`);
});

test('the wheel stops in front of the last slab, not inside it, but goes through a wall with a room behind it', (t) => {
  for (const room of [false, true]) {
    const wall = box3(0, 0, 0, 60, 0.3, 20);
    const s = scene(t, [wall, ...(room ? [box3(0, 9, 0, 60, 9.3, 20)] : [])], [30, -20, 10], [30, 0, 10]);
    // From inside a box its far side is seen, as in the viewer.
    const pick = s.controls.pick;
    s.controls.pick = (x, y) => {
      if (!wall.containsPoint(s.eye())) return pick(x, y);
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(2 * x / 1600 - 1, 1 - 2 * y / 900), s.controls.camera);
      const back = new THREE.Ray(ray.ray.at(1000, v(0, 0, 0)), ray.ray.direction.clone().negate());
      return back.intersectBox(wall, v(0, 0, 0));
    };
    s.controls.near = (x, y) => { // everything in view counts
      for (let i = 0; i < 400; i++) { const hit = s.controls.pick(40 + 80 * (i % 20), 22 + 45 * Math.floor(i / 20)); if (hit) return hit; }
      return null;
    };
    s.wheel(800, 450, -120);
    if (room) assert.ok(s.eye().y > 8.5 && s.eye().y < 9, `room: ${s.eye().y}`);
    else assert.ok(s.eye().y > -0.2 && s.eye().y < 0, `slab: ${s.eye().y}`);
  }
});

test('after a stop at the last surface the wheel listens to a cursor moved elsewhere', (t) => {
  const s = scene(t, [building], [30, -20, 10], [30, 0, 10]);
  s.controls.near = () => null;
  s.wheel(500, 450, -60);
  const stopped = s.eye();
  s.wheel(500, 450, -5);
  near(s.eye().distanceTo(stopped), 0);
  s.controls.pick = () => v(40, 30, 10); // something far away under the new place
  s.wheel(1100, 450, -1);
  assert.ok(s.eye().distanceTo(stopped) > 1, `${s.eye().distanceTo(stopped)}`);
});

test('a wheel burst ends when the visible set changes: the next notch goes to what is seen now', (t) => {
  const front = box3(-20, -12, -20, 20, -11, 20);
  const back = box3(-20, -4, -20, 20, -3, 20);
  const boxes = [front, back];
  const s = scene(t, boxes, [0, -30, 10], [0, 0, 10]);
  s.wheel(800, 450, -1); // onto the front panel
  boxes.splice(0, 1); // hide it
  s.controls.invalidateBounds();
  const eyeBefore = s.eye().toArray();
  s.wheel(800, 450, -1); // the same pixel, within the burst time
  const fresh = scene(t, [back], eyeBefore, s.controls.target.toArray());
  fresh.wheel(800, 450, -1); // what a first notch at that pixel does
  near(s.eye().distanceTo(fresh.eye()), 0, 1e-6);
});

test('a pan moves the grabbed point by the pixels dragged, however close the surface grabbed', (t) => {
  const wall = box3(-25, 0, 0, 25, 0.5, 20);
  const s = scene(t, [wall], [0, -0.02, 10], [0, 10, 10]); // 2 cm from the face, the near plane at 1 cm
  s.drag([800, 450], [840, 450], { button: 2 });
  const grabbed = s.screen(v(0, 0, 10));
  assert.ok(Math.abs(grabbed[0] - 840) < 1 && Math.abs(grabbed[1] - 450) < 1, `${grabbed}`);
});

test('a double click is two completed clicks in place: a drag between them is no double click', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  const doubles = [];
  s.controls.addEventListener('dblclick', (e) => doubles.push(e.detail));
  const c = [800, 450];
  s.drag(c, c); // click
  s.drag(c, [c[0], c[1] + 25]); // the second press orbits: no double click
  s.drag(c, c); // a click again
  assert.equal(doubles.length, 0, 'after a drag the next click starts afresh');
  s.drag(c, c); // the second click in place
  assert.equal(doubles.length, 1);
  assert.deepEqual([doubles[0].x, doubles[0].y], c);
});

test('a middle click, a pan and a middle click at the same pixel fit nothing', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  let fits = 0;
  s.controls.fitBox = () => fits++;
  const c = [800, 450];
  s.drag(c, c, { button: 1 });
  s.drag(c, [c[0] + 100, c[1]], { button: 1 }); // a pan from the same pixel
  s.drag(c, c, { button: 1 });
  assert.equal(fits, 0);
});

test('a roll turns the picture about the view axis: the eye, the target and the zoom stay', (t) => {
  const s = scene(t, [building], [30, 20, 25], [30, 20, 10]);
  s.controls.setProjection('orthographic');
  s.controls.restoreViewCamera({ position: [30, 20, 25], target: [30, 20, 10], up: [0, 1, 0], orthographicHeight: 0.2 });
  const landmarks = [v(31, 20, 10), v(30, 21, 20)]; // at the target's depth and 5 m nearer the camera
  const eye = s.eye(), zoom = s.controls.camera.zoom;
  const before = landmarks.map((p) => s.screen(p));
  const centre = s.screen(v(30, 20, 10));
  near(centre[0], 800, 0.5);
  near(centre[1], 450, 0.5);
  s.controls.animateRoll(Math.PI / 2);
  s.play(500);
  assert.deepEqual(s.eye().toArray(), eye.toArray());
  assert.equal(s.controls.camera.zoom, zoom);
  const after = s.screen(v(30, 20, 10));
  near(after[0], 800, 0.5);
  near(after[1], 450, 0.5);
  landmarks.forEach((p, i) => {
    const [a, b] = [before[i], s.screen(p)];
    near(Math.hypot(b[0] - 800, b[1] - 450), Math.hypot(a[0] - 800, a[1] - 450), 0.5);
    assert.ok(Math.hypot(b[0] - a[0], b[1] - a[1]) > 1, 'it moved on the screen');
  });
});

test('a pinch over empty space in the orthographic view keeps something it found in view', (t) => {
  const landingA = box3(-10, 0, 0, 0, 1, 20);
  const landingB = box3(60, 0, 0, 70, 1, 20);
  const s = scene(t, [landingA, landingB], [30, -150, 10], [30, 20, 10]);
  s.controls.setProjection('orthographic');
  const zoom = s.controls.camera.zoom;
  const finger = (type, id, x) => s.send(type, x, 450, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
  finger('pointerdown', 1, 780);
  finger('pointerdown', 2, 820); // spread 40 px over empty space
  for (let i = 1; i <= 14; i++) { finger('pointermove', 1, 780 - 5 * i); finger('pointermove', 2, 820 + 5 * i); } // to 180 px
  finger('pointerup', 2, 890);
  finger('pointerup', 1, 710);
  assert.ok(s.controls.camera.zoom > 2 * zoom, `${s.controls.camera.zoom}`);
  const onCanvas = (p) => {
    const [x, y] = s.screen(p);
    return x >= 0 && x <= 1600 && y >= 0 && y <= 900 && !!s.controls.pick(x, y);
  };
  assert.ok([landingA, landingB].some((b) => onCanvas(b.getCenter(v(0, 0, 0)))), 'a landing is still in view');
});

// What the picture is turned by: its up against the screen.
const turnedBy = (s, up) => s.screenUp().angleTo(up);
const overTheRoof = [[30, 20 - Math.sin(0.01) * 100, 10 + Math.cos(0.01) * 100], [30, 20, 10]]; // the cube's top view

test('a turned view stays turned through a zoom and a pan, and an orbit levels it', (t) => {
  for (const projection of ['perspective', 'orthographic']) {
    const s = scene(t, [building], ...overTheRoof);
    s.controls.setProjection(projection);
    const upright = s.screenUp();
    s.controls.animateRoll(Math.PI / 2);
    s.play(500);
    const turned = s.screenUp();
    near(turnedBy(s, upright), Math.PI / 2, 1e-6);
    const finger = (type, id, x) => s.send(type, x, 450, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
    const inputs = {
      'wheel in': () => s.wheel(800, 450, -1),
      'wheel out beside the model': () => s.wheel(100, 100, 2),
      'right drag': () => s.drag([800, 450], [840, 450], { button: 2 }),
      'middle drag': () => s.drag([800, 450], [820, 490], { button: 1 }),
      pinch: () => {
        finger('pointerdown', 1, 750);
        finger('pointerdown', 2, 850);
        finger('pointermove', 1, 700);
        finger('pointermove', 2, 900);
        finger('pointerup', 2, 900);
        finger('pointerup', 1, 700);
      },
    };
    for (const [name, input] of Object.entries(inputs)) {
      const before = s.eye();
      input();
      assert.ok(s.eye().distanceTo(before) > 1e-6 || projection === 'orthographic', `${projection} ${name} moves`);
      assert.ok(turnedBy(s, turned) < 1e-6, `${projection} ${name}: ${turnedBy(s, turned)}`);
    }

    // An orbit levels the picture; the dot still sits on its pivot, here well off the centre the picture turns about.
    s.send('pointerdown', 1000, 450);
    s.send('pointermove', 1010, 450);
    const right = v(1, 0, 0).applyQuaternion(s.controls.camera.quaternion);
    near(right.z, 0);
    const pivot = s.screen(s.controls._drag.pivot);
    near(parseFloat(s.controls._overlay.style.left), pivot[0], 1e-6);
    near(parseFloat(s.controls._overlay.style.top), pivot[1], 1e-6);
  }
});

test('input during a turn ends it instead of leaving the picture part way', (t) => {
  for (const input of [(s) => s.wheel(800, 450, -1), (s) => s.drag([800, 450], [840, 450], { button: 2 })]) {
    const s = scene(t, [building], ...overTheRoof);
    const upright = s.screenUp();
    s.controls.animateRoll(Math.PI / 2);
    s.play(150);
    input(s);
    near(turnedBy(s, upright), Math.PI / 2, 1e-6);
  }
  const s = scene(t, [building], ...overTheRoof);
  const upright = s.screenUp();
  s.controls.animateRoll(Math.PI / 2);
  s.play(150);
  s.controls.animateRoll(Math.PI / 2); // a second click adds up
  s.play(500);
  near(turnedBy(s, upright), Math.PI, 1e-6);
});

test('a turned view stays turned as the wheel reaches the last surface and stops there', (t) => {
  const far = box3(0, 0, -30, 60, 40, -29);
  for (const slabs of [
    [box3(0, 0, 0, 60, 40, 1)],
    [box3(0, 0, 0, 60, 40, 1), far],
    [box3(0, 0, 0.9, 60, 40, 1), box3(0, 0, 0.5, 60, 40, 0.6), far], // layers under a metre apart are passed as one wall
  ]) {
    const s = scene(t, slabs, ...overTheRoof);
    const pick = s.controls.pick;
    s.controls.near = (x, y) => { // everything in view counts
      for (let i = 0; i < 400; i++) { const hit = pick(40 + 80 * (i % 20), 22 + 45 * Math.floor(i / 20)); if (hit) return hit; }
      return null;
    };
    s.controls.animateRoll(Math.PI / 2);
    s.play(500);
    const turned = s.screenUp();
    for (let i = 0; i < 60; i++) {
      s.wheel(800, 450, -1);
      assert.ok(turnedBy(s, turned) < 1e-6, `${slabs.length} slabs, notch ${i}: ${turnedBy(s, turned)}`);
    }
    assert.ok(slabs.length > 1 ? s.eye().z < 0 : s.eye().z > 1, `${slabs.length} slabs: ${s.eye().z}`);
  }
});

test('a wheel gesture or another button between two clicks makes them no double click and no middle fit', (t) => {
  const c = [800, 450];
  const click = (s, button = 0) => s.drag(c, c, { button });
  const finger = (s, type, id) => s.send(type, ...c, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1 });
  const between = {
    wheel: (s) => s.wheel(...c, -1),
    'left click': (s) => click(s),
    'middle click': (s) => click(s, 1),
    'right click': (s) => click(s, 2),
    'back button click': (s) => click(s, 3),
    'two-finger tap': (s) => {
      for (const [type, id] of [['pointerdown', 1], ['pointerdown', 2], ['pointerup', 2], ['pointerup', 1]]) finger(s, type, id);
    },
  };
  for (const [button, same] of [[0, 'left click'], [1, 'middle click']]) {
    for (const [name, interrupt] of Object.entries(between)) {
      if (name === same) continue;
      const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
      let pairs = 0;
      s.controls.addEventListener('dblclick', () => pairs++);
      s.controls.fitBox = () => pairs++;
      click(s, button);
      interrupt(s);
      click(s, button);
      assert.equal(pairs, 0, `button ${button}, ${name}`);
      click(s, button); // two in a row are still a pair
      assert.equal(pairs, 1, `button ${button} again, ${name}`);
    }
  }
});

test('the orthographic wheel over empty space keeps something in view, and a hit keeps the cursor point', (t) => {
  const panels = [box3(-20, 0, 0, 0, 1, 20), box3(60, 0, 0, 80, 1, 20)]; // wide enough for the search by picks
  const s = scene(t, panels, [30, -150, 10], [30, 20, 10]);
  s.controls.setProjection('orthographic');
  const zoom = s.controls.camera.zoom;
  const eye = s.eye();
  s.wheel(800, 450, -12); // between the panels
  assert.ok(s.controls.camera.zoom > 6 * zoom, `${s.controls.camera.zoom}`);
  assert.ok(shown(s) > 0, 'a panel is still in view');
  assert.ok(s.picks() - 300 < 200, `one search for the burst: ${s.picks()}`); // `shown` made 300
  s.wheel(800, 450, 12); // and back
  near(s.controls.camera.zoom, zoom, 1e-9);
  near(s.eye().distanceTo(eye), 0, 1e-6);

  // Elsewhere, and on a panel: the point under the cursor stays.
  const point = v(-5, 0, 7);
  const at = s.screen(point);
  s.wheel(...at, -6);
  assert.ok(Math.hypot(...s.screen(point).map((c, i) => c - at[i])) < 1e-6, `${s.screen(point)} != ${at}`);

  // Nothing in view at all: the cursor's own place.
  const empty = scene(t, [], [30, -150, 10], [30, 20, 10]);
  empty.controls.setProjection('orthographic');
  const start = empty.eye();
  empty.wheel(800, 450, -3);
  near(empty.eye().distanceTo(start), 0, 1e-9);
});

test('a wheel burst of one projection does not carry over to the other', (t) => {
  const s = scene(t, [building], [30, -150, 10], [30, 20, 10]);
  s.controls.setProjection('orthographic');
  s.wheel(800, 450, -1);
  s.wheel(800, 450, 1); // back to a zoom of 1: the switch keeps the eye
  s.controls.setProjection('perspective');
  const fresh = scene(t, [building], s.eye().toArray(), s.controls.target.toArray());
  s.wheel(800, 450, -1);
  fresh.wheel(800, 450, -1);
  near(s.eye().distanceTo(fresh.eye()), 0, 1e-6);
});
