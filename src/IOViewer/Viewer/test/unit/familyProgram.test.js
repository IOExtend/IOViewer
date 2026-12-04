import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ModelScene, ModelTooLargeError } from '../../src/engine/modelScene.js';
import { octDecodeInto } from '../../src/engine/quantize.js';
import { computedTypes, familyTypeData } from '../../src/engine/familyProgram.js';
import { showFamilyType } from '../../src/ui/familyTypesPanel.js';

const none = (t) => ({ o: 0, n: 0, t });

// A family page: two elements, two materials; the program names the material 42 of the family and none (0).
const page = () => ({
  meta: {
    elements: [{ id: 7 }, { id: 9 }],
    materials: [{ color: [0.5, 0.5, 0.5], opacity: 1, texture: null }, { color: [1, 0, 0], opacity: 1, texture: null }],
    geometries: [],
    instances: { count: 0, geometry: none('u32'), material: none('u32'), element: none('i32'), matrix: none('f32') },
    rtcOffset: [10, 20, 30],
    familyTypes: { saved: 0, types: [], program: { materials: { 0: 0, 42: 1 } } },
  },
  props: (id) => ({ id }),
});

// A triangle as the program gives it: in the coordinates of the scene, with the id of its material.
const triangle = (material, x) => ({
  material,
  positions: Float64Array.of(x, 20, 30, x + 1, 20, 30, x, 21, 30),
  normals: Float64Array.of(0, 0, 1, 0, 0, 1, 0, 0, 1),
  indices: Uint32Array.of(0, 1, 2),
});

test('the meshes of a computed type become model data on the elements of the page', () => {
  const base = page();
  const data = familyTypeData(base, { elements: [{ id: 9, meshes: [triangle(42, 11), triangle(-1, 13)] }, { id: 7, meshes: [] }] });
  const { instances, geometries, elements, materials } = data.meta;
  assert.equal(elements, base.meta.elements);
  assert.equal(materials, base.meta.materials);
  assert.equal(instances.count, 2);
  assert.deepEqual([...data.view(instances.element)], [1, 1]);
  assert.deepEqual([...data.view(instances.material)], [1, 0]);
  assert.deepEqual([...data.view(instances.geometry)], [0, 1]);
  assert.deepEqual([...data.view(instances.matrix).subarray(12)], [1, 0, 0, 0, 1, 0, 0, 0, 1, 3, 0, 0]);
  const [first] = geometries;
  assert.deepEqual(first.bbox, { min: [0, 0, 0], max: [1, 1, 0] });
  assert.deepEqual([...data.view(first.positions)], [0, 0, 0, 1, 0, 0, 0, 1, 0]);
  assert.equal(first.indices.t, 'u16');
  assert.deepEqual([...data.readView(first.indices)], [0, 1, 2]);
  const normal = [];
  octDecodeInto(normal, 0, ...data.view(first.normals).subarray(0, 2));
  assert.deepEqual(normal, [0, 0, 1]);
  // The measure tool reads one instance at its offset.
  assert.deepEqual([...data.readView({ t: 'u32', o: instances.geometry.o + 4, n: 1 })], [1]);
  assert.deepEqual(data.props(5), { id: 5 });
});

test('a mesh of more vertices than 16 bits count keeps 32-bit indices', () => {
  const vertices = 65537;
  const mesh = {
    material: 0, positions: new Float64Array(vertices * 3), normals: new Float64Array(vertices * 3),
    indices: Uint32Array.of(0, 1, vertices - 1),
  };
  const data = familyTypeData(page(), { elements: [{ id: 7, meshes: [mesh] }] });
  const [geometry] = data.meta.geometries;
  assert.equal(geometry.indices.t, 'u32');
  assert.deepEqual([...data.view(geometry.indices)], [0, 1, vertices - 1]);
});

test('the data of a computed type draws in the model', () => {
  const scene = new ModelScene(familyTypeData(page(), { elements: [{ id: 9, meshes: [triangle(42, 11)] }] }));
  assert.deepEqual(scene.elementBox(1).min.toArray(), [1, 0, 0]);
  assert.deepEqual(scene.elementBox(1).max.toArray(), [2, 1, 0]);
  assert.equal(scene.slotCount, 1);
  assert.ok(scene.elementBox(0).isEmpty());
});

test('a program that names an element or a material the page does not have is an error', () => {
  assert.throws(() => familyTypeData(page(), { elements: [{ id: 8, meshes: [] }] }), /element 8/);
  assert.throws(() => familyTypeData(page(), { elements: [{ id: 9, meshes: [triangle(43, 0)] }] }), /material 43/);
});

const programDocument = {
  getElementById: (id) => (id === 'ioviewer-family-program' ? { textContent: '{"types":3}' } : null),
};

test('computed types start the program of the page once and say why a type has no geometry', async (t) => {
  let started = 0;
  globalThis.familyTypeProgram = async (json) => {
    started++;
    assert.equal(json, '{"types":3}');
    return {
      compute: (index) => {
        if (index === 1) return { elements: [{ id: 9, meshes: [triangle(42, 11)] }] };
        if (index === 2) return { refusal: { code: 'underdetermined', detail: '5' } };
        throw new RangeError('broken');
      },
    };
  };
  t.after(() => delete globalThis.familyTypeProgram);
  const logged = t.mock.method(console, 'error', () => {});
  const base = page();
  const computed = computedTypes(base, programDocument);
  assert.equal(computed.base, base);
  assert.equal(started, 0);
  await Promise.all([computed.start(), computed.start()]);
  assert.equal(computed.build(1).data.meta.instances.count, 1);
  assert.deepEqual(computed.build(2), { refusal: { code: 'underdetermined', detail: '5' } });
  assert.deepEqual(computed.build(3), { refusal: { code: 'failed', detail: 'broken' } });
  assert.equal(logged.mock.callCount(), 1);
  assert.equal(started, 1);
});

test('a program that cannot start refuses every type and says why', async (t) => {
  globalThis.familyTypeProgram = async () => {
    throw new Error('no streams');
  };
  t.after(() => delete globalThis.familyTypeProgram);
  t.mock.method(console, 'error', () => {});
  const computed = computedTypes(page(), programDocument);
  await computed.start();
  assert.deepEqual(computed.build(1), { refusal: { code: 'failed', detail: 'no streams' } });
});

test('a computed type must fit the export vertex limit as a whole', async (t) => {
  globalThis.familyTypeProgram = () => ({
    compute: () => ({ elements: [{ id: 7, meshes: [triangle(42, 11)] }, { id: 9, meshes: [triangle(0, 13)] }] }),
  });
  t.after(() => delete globalThis.familyTypeProgram);
  const base = page();
  const computed = computedTypes(base, programDocument);
  await computed.start();
  base.meta.familyTypes.program.maxVertices = 6;
  assert.equal(computed.build(1).data.meta.instances.count, 2);
  base.meta.familyTypes.program.maxVertices = 5;
  assert.deepEqual(computed.build(1), { refusal: { code: 'too-large', detail: '' } });
});

// What showFamilyType asks of the model.
const recorder = (setData = () => {}) => {
  const calls = [];
  return {
    calls,
    setData: (data) => {
      setData(data);
      calls.push(['data', data]);
    },
    setFamilyInstances: (typed, active) => calls.push(['instances', typed, active]),
  };
};
const types = {
  saved: 0,
  types: [
    { instances: [0, 1] },
    { instances: [] },
    { instances: [], refusal: { code: 'not-computed', detail: '' } },
  ],
  program: { materials: { 0: 0 } },
};

test('a page with a program draws a computed type from its meshes and the saved type from the page', () => {
  const base = {}, built = {};
  const asked = [];
  const computed = { base, build: (index) => (asked.push(index), { data: built }) };
  const scene = recorder();
  assert.equal(showFamilyType(scene, types, 1, computed), null);
  assert.deepEqual(scene.calls.splice(0), [['data', built]]);
  assert.equal(showFamilyType(scene, types, 0, computed), null);
  assert.deepEqual(scene.calls.splice(0), [['data', base], ['instances', [0, 1], [0, 1]]]);
  assert.deepEqual(showFamilyType(scene, types, 2, computed), types.types[2].refusal);
  assert.deepEqual(scene.calls.splice(0), [['data', base], ['instances', [0, 1], []]]);
  assert.deepEqual(asked, [1]);
});

test('a type the program refuses or the model cannot draw shows nothing and says why', () => {
  const base = {};
  const refusal = { code: 'inconsistent', detail: '4' };
  const scene = recorder();
  assert.deepEqual(showFamilyType(scene, types, 1, { base, build: () => ({ refusal }) }), refusal);
  assert.deepEqual(scene.calls, [['data', base], ['instances', [0, 1], []]]);

  const big = {};
  const full = recorder((data) => {
    if (data === big) throw new ModelTooLargeError(2, 1);
  });
  assert.equal(showFamilyType(full, types, 1, { base, build: () => ({ data: big }) }).code, 'too-large');
  assert.deepEqual(full.calls, [['data', base], ['instances', [0, 1], []]]);
});
