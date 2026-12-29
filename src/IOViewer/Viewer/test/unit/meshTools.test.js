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
