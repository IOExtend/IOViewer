import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { viewDirection, regionAt, alignedFace, arrowView, headingSide, poleView, rollView } from '../../src/nav/viewCube.js';
import { interpolateView, poleCrossing } from '../../src/nav/math.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
const close = (a, b, eps = 1e-9) => assert.ok(a.distanceTo(b) < eps, `${a.toArray()} != ${b.toArray()}`);

test('viewDirection points from the target to the camera for the six faces (Z up)', () => {
  close(viewDirection('front'), v(0, -1, 0));
  close(viewDirection('back'), v(0, 1, 0));
  close(viewDirection('right'), v(1, 0, 0));
  close(viewDirection('left'), v(-1, 0, 0));
  close(viewDirection('top'), v(0, 0, 1));
  close(viewDirection('bottom'), v(0, 0, -1));
});

test('viewDirection of an edge or a corner is the normalized sum of its faces', () => {
  close(viewDirection('front-right'), v(1, -1, 0).divideScalar(Math.SQRT2));
  close(viewDirection('top-front-right'), v(1, -1, 1).normalize());
  close(viewDirection('bottom-back-left'), v(-1, 1, -1).normalize());
});

test('viewDirection rejects unknown or opposite faces', () => {
  assert.throws(() => viewDirection('side'), RangeError);
  assert.throws(() => viewDirection('front-back'), RangeError);
  assert.throws(() => viewDirection('front-front'), RangeError);
});

test('regionAt names the face, edge or corner under a point of the cube surface', () => {
  assert.equal(regionAt(v(0, -1, 0)), 'front');
  assert.equal(regionAt(v(0.3, 0.2, 1)), 'top');
  assert.equal(regionAt(v(0.9, -1, 0.1)), 'front-right');
  assert.equal(regionAt(v(-0.9, 0.95, 1)), 'top-back-left');
  for (const name of ['front-right', 'top-front-right', 'bottom-left', 'top-back']) {
    assert.equal(regionAt(viewDirection(name).multiplyScalar(Math.sqrt(3))), name);
  }
});

test('alignedFace finds a face within about one degree, otherwise null', () => {
  assert.equal(alignedFace(v(0, -1, 0)), 'front');
  assert.equal(alignedFace(v(Math.sin(0.01), 0, Math.cos(0.01))), 'top'); // animateTo keeps 0.01 rad off the pole
  assert.equal(alignedFace(v(Math.sin(0.03), -Math.cos(0.03), 0)), null);
  assert.equal(alignedFace(v(1, -1, 0).normalize()), null);
});

test('arrow right from front gives right; left gives left; up and down go to top and bottom facing that side', () => {
  close(arrowView(v(0, -1, 0), 'right'), viewDirection('right'));
  close(arrowView(v(0, -1, 0), 'left'), viewDirection('left'));
  close(arrowView(v(1, 0, 0), 'right'), viewDirection('back'));
  close(arrowView(v(0, -1, 0), 'up'), v(0, -Math.sin(0.01), Math.cos(0.01)));
  close(arrowView(v(1, 0, 0), 'down'), v(Math.sin(0.01), 0, -Math.cos(0.01)));
});

test('arrows from the top and bottom lead to the side face on that side of the screen', () => {
  // Top view reached from the front: the camera sits 0.01 rad towards -Y and the back is at the top of the screen.
  const offset = v(0, -Math.sin(0.01), Math.cos(0.01));
  close(arrowView(offset, 'up'), viewDirection('back'));
  close(arrowView(offset, 'down'), viewDirection('front'));
  close(arrowView(offset, 'right'), viewDirection('right'));
  close(arrowView(offset, 'left'), viewDirection('left'));
  // Bottom view seen from the front: the front is at the top of the screen.
  close(arrowView(v(0, -Math.sin(0.01), -Math.cos(0.01)), 'up'), viewDirection('front'));
  close(arrowView(v(0, -Math.sin(0.01), -Math.cos(0.01)), 'down'), viewDirection('back'));
});

test('every arrow leads to the face next to that side of the screen, from every face and heading', () => {
  const faces = ['front', 'right', 'back', 'left', 'top', 'bottom'];
  const views = [...faces.slice(0, 4).map(viewDirection)];
  for (const pole of ['top', 'bottom']) for (const side of faces.slice(0, 4)) views.push(poleView(pole, viewDirection(side)));
  for (const offset of views) {
    const view = new THREE.Matrix4().lookAt(offset, v(0, 0, 0), v(0, 0, 1));
    const [x, y] = [v(0, 0, 0).setFromMatrixColumn(view, 0), v(0, 0, 0).setFromMatrixColumn(view, 1)];
    for (const [arrow, side] of [['right', x], ['left', x.clone().negate()], ['up', y], ['down', y.clone().negate()]]) {
      assert.ok(arrowView(offset, arrow).angleTo(side) < 0.03, `${offset.toArray()} ${arrow}`);
    }
  }
});

test('arrows from a view between faces stop at multiples of 45 degrees', () => {
  const load = v(1, -1, 0.8).normalize();
  const degrees = (d) => [Math.atan2(d.y, d.x), Math.asin(d.z)].map((a) => Math.round(a * 180 / Math.PI * 1000) / 1000);
  const elevation = degrees(load)[1];
  assert.deepEqual(degrees(arrowView(load, 'right')), [0, elevation]);
  assert.deepEqual(degrees(arrowView(load, 'left')), [-90, elevation]);
  assert.deepEqual(degrees(arrowView(load, 'up')), [-45, 45]);
  assert.deepEqual(degrees(arrowView(load, 'down')), [-45, 0]);
  assert.equal(alignedFace(arrowView(arrowView(load, 'up'), 'up')), 'top');
  // Eight steps make a full turn, and each one moves.
  let view = load;
  for (let i = 0; i < 8; i++) {
    const next = arrowView(view, 'right');
    assert.ok(next.angleTo(view) > 0.5);
    view = next;
  }
  close(view, load);
  assert.throws(() => arrowView(load, 'sideways'), RangeError);
});

test('rollView turns the picture of a top or bottom view clockwise or back, and no other view', () => {
  const upOf = (offset) => v(0, 0, 0).setFromMatrixColumn(new THREE.Matrix4().lookAt(offset, v(0, 0, 0), v(0, 0, 1)), 1);
  for (const pole of ['top', 'bottom']) {
    const offset = poleView(pole, viewDirection('front'));
    const turned = rollView(offset, true);
    assert.equal(alignedFace(turned), pole);
    // The picture turns clockwise when what was up on the screen is now to the right.
    const right = v(0, 0, 0).setFromMatrixColumn(new THREE.Matrix4().lookAt(turned, v(0, 0, 0), v(0, 0, 1)), 0);
    assert.ok(right.angleTo(upOf(offset)) < 0.03, pole);
    close(rollView(turned, false), offset);
  }
  assert.equal(rollView(viewDirection('front'), true), null);
  assert.equal(rollView(v(1, -1, 0.8), true), null);
});

test('headingSide snaps to the nearest side; a 45 degree or vertical heading goes to front, then right, back, left', () => {
  assert.equal(headingSide(v(0.2, -1, 5)), 'front');
  assert.equal(headingSide(v(1, 0.3, -2)), 'right');
  assert.equal(headingSide(v(1, -1, 0.8)), 'front');
  assert.equal(headingSide(v(1 + 1e-13, -1, 0.8)), 'front'); // float noise does not flip a tie
  assert.equal(headingSide(v(1, 1, 0)), 'right');
  assert.equal(headingSide(v(-1, 1, 0)), 'back');
  assert.equal(headingSide(v(0, 0, 3)), 'front');
});

test('load view -> top -> up lands on the same face for any target and distance', () => {
  const load = v(1, -1, 0.8).normalize(); // main.js initial view direction
  const cases = [
    [v(0, 0, 0), 7.3],
    [v(0.3, 0.7, 1.1), 41.9],
    [v(-1234.5, 987.25, 3.3), 0.37],
    [v(1e5, -2e5, 50), 1234.5],
  ];
  for (const [target, distance] of cases) {
    const from = { position: load.clone().multiplyScalar(distance).add(target), target: target.clone() };
    const top = poleView('top', from.position.clone().sub(target));
    const to = { position: top.multiplyScalar(distance).add(target), target: target.clone() };
    const end = interpolateView(from, to, 1); // where animateTo stops
    const offset = end.position.clone().sub(end.target);
    assert.equal(alignedFace(offset), 'top');
    assert.equal(headingSide(offset), 'front');
    close(arrowView(offset, 'up'), viewDirection('back'));
    close(arrowView(offset, 'down'), viewDirection('front'));
  }
});

test('a diagonal top view (reached by orbiting) still gives whole faces for every arrow', () => {
  const diagonal = v(Math.sin(0.01) * Math.SQRT1_2, -Math.sin(0.01) * Math.SQRT1_2, Math.cos(0.01));
  close(arrowView(diagonal, 'up'), viewDirection('back'));
  close(arrowView(diagonal, 'right'), viewDirection('right'));
});

test('far-edge cube arrows cross the pole without swinging sideways or flipping camera up', () => {
  const target = v(2, 3, 4);
  const worldUp = v(0, 0, 1);
  for (const sign of [1, -1]) {
    const from = { position: v(0, -Math.sin(0.01), sign * Math.cos(0.01)).add(target), target };
    const to = { position: v(0, 1, 0).add(target), target };
    const up = v(0, sign * Math.cos(0.01), Math.sin(0.01));
    const next = poleCrossing(from, to, up, worldUp);
    close(next(0).position, from.position);
    close(next(0).up, up);
    close(next(1).position, to.position);
    close(next(1).up, worldUp);
    for (let i = 1; i <= 20; i++) {
      const step = next(i / 20);
      const offset = step.position.clone().sub(target);
      assert.ok(Math.abs(offset.x) < 1e-9);
      assert.ok(Math.abs(offset.dot(step.up)) < 1e-9);
      assert.ok(step.up.angleTo(next((i - 1) / 20).up) < 0.2);
    }
  }
});
