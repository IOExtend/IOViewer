import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { pickMeshSurface } from '../../src/stream/meshTools.js';
import { Sections } from '../../src/tools/sections.js';

test('exact selection traverses both leaves and clips them with one world-space plane', async () => {
  const vec = (x, y, z) => new THREE.Vector3(x, y, z);
  const bounds = new THREE.Box3(vec(0, 0, 0), vec(2, 1, 0));
  const nodes = [
    { id: 0, box: new THREE.Box3(vec(0, 0, 0), vec(1, 1, 0)), children: [], pick: true },
    { id: 1, box: new THREE.Box3(vec(1, 0, 0), vec(2, 1, 0)), shift: [1, 0, 0], children: [], pick: true },
    { id: 2, box: bounds, children: [0, 1] },
  ];
  const sections = new Sections({ setClipping() {} }, bounds);
  const page = async (node) => ({
    position: [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0],
    color: new Uint8Array(16).fill(255),
    index: [0, 1, 2, 1, 3, 2],
    tags: [node.id, node.id],
  });
  const surface = (x, y, signal) => pickMeshSurface(new THREE.Ray(vec(x, y, 1), vec(0, 0, -1)),
    [nodes[2]], nodes, page, sections, signal);
  const pick = async (...args) => (await surface(...args))?.element ?? null;
  assert.deepEqual((await surface(1.01, 0.25)).point, vec(1.01, 0.25, 0));
  assert.equal(await pick(0.99, 0.25), 0);
  assert.equal(await pick(1.01, 0.25), 1);
  // Both sides of a surface are drawn, so it is hit from behind as well.
  const behind = await pickMeshSurface(new THREE.Ray(vec(1.01, 0.25, -1), vec(0, 0, 1)), [nodes[2]], nodes, page, sections);
  assert.equal(behind?.element, 1);
  sections.addPlane('y');
  assert.equal(await pick(0.99, 0.25), 0);
  assert.equal(await pick(1.01, 0.25), 1);
  assert.equal(await pick(0.99, 0.75), null);
  assert.equal(await pick(1.01, 0.75), null);
  sections.setBox(new THREE.Box3(vec(0.9, 0.1, -0.1), vec(1.1, 0.4, 0.1)));
  assert.equal(await pick(1.01, 0.25), 1);
  assert.equal(await pick(1.01, 0.75), null);
  sections.setBoxMode('cutInside');
  assert.equal(await pick(1.01, 0.25), null);
  assert.equal(await pick(1.01, 0.75), 1);
  await assert.rejects(pick(0.99, 0.25, AbortSignal.abort()), { name: 'AbortError' });
});

test('picking rejects a surface beyond the near plane and picks the visible one behind it', async () => {
  const vec = (x, y, z) => new THREE.Vector3(x, y, z);
  const bounds = new THREE.Box3(vec(-1, -1, -1.001), vec(1, 1, 0.001));
  const nodes = [
    { id: 0, box: new THREE.Box3(vec(-1, -1, -1.001), vec(1, 1, -0.999)), children: [], pick: true },
    { id: 1, box: new THREE.Box3(vec(-1, -1, -0.001), vec(1, 1, 0.001)), children: [], pick: true },
    { id: 2, box: bounds, children: [0, 1] },
  ];
  const sections = new Sections({ setClipping() {} }, bounds);
  const page = async (node) => ({
    position: node.id === 0 ? [-1, -1, -1, 1, -1, -1, 0, 1, -1] : [-1, -1, 0, 0, 1, 0, 1, -1, 0],
    color: new Uint8Array(12).fill(255),
    index: [0, 1, 2],
    tags: [node.id],
  });
  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 100);
  const pick = async (distance) => {
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const ray = new THREE.Ray(camera.position.clone(), camera.getWorldDirection(new THREE.Vector3()));
    return (await pickMeshSurface(ray, [nodes[2]], nodes, page, sections, undefined, undefined, camera))?.element ?? null;
  };
  // The nearer blue sheet faces away from the camera; inside the near plane it is not visible.
  assert.equal(await pick(0.005), 0);
  assert.equal(await pick(0.02), 1);
});

test('a tie in one draw goes to the later triangle or instance, as the opaque draw shows it', async () => {
  // Opposite windings; rounding puts the second corner order a hair farther along this ray than the first.
  const corners = [-1.1529905796051025, -1.0059113502502441, 2.4353837966918945, 2.941817045211792, -1.5537052154541016,
    6.31758451461792, -1.1591970920562744, 2.395749568939209, 5.376058101654053];
  const ray = new THREE.Ray(new THREE.Vector3(0.26424586179863935, 0.41199488211981716, 9),
    new THREE.Vector3(0.030956810154550304, -0.03527596185752548, -0.9988980340455583));
  const box = new THREE.Box3().setFromArray(corners).expandByScalar(0.1);
  const sections = new Sections({ setClipping() {} }, box);
  const pick = async (node, position, tags, placements) => {
    const page = async () => ({ position: [...corners, ...position], color: new Uint8Array(24).fill(255),
      index: placements ? [0, 1, 2] : [0, 1, 2, 5, 4, 3], tags: placements ? undefined : tags, placements });
    return (await pickMeshSurface(ray, [node], [node], page, sections)).element;
  };
  const leaf = { id: 0, box, children: [], pick: true };
  for (const tags of [[0, 1], [1, 0]]) {
    assert.equal(await pick(leaf, corners, tags), tags[1]);
    // Another draw of the page does not take the tie, and a face a little farther off is no tie.
    assert.equal(await pick({ ...leaf, opaque: 3 }, corners, tags), tags[0]);
    assert.equal(await pick(leaf, corners.map((value, i) => (i % 3 === 2 ? value - 0.001 : value)), tags), tags[0]);
    const placements = { offset: new Float32Array(6), rgba: new Uint8Array(8).fill(255), elements: tags };
    assert.equal(await pick({ ...leaf, count: 2 }, [], undefined, placements), tags[1]);
  }
});
