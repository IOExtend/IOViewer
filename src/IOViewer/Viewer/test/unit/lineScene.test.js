import test from 'node:test';
import assert from 'node:assert/strict';
import { NoBlending } from 'three';
import { LineScene } from '../../src/engine/lineScene.js';

test('line slots retain source opacity through filtering, appearance changes and picking', () => {
  const matrix = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
  const lines = new LineScene({
    view: value => value,
    meta: {
      lines: { count: 4, geometry: [0, 0, 0, 0], material: [0, 1, 2, 3], matrix: Array(4).fill(matrix).flat() },
      materials: [255, 64, 0, 150].map(a => ({ color: [1, 0, 0], opacity: a / 255 })),
      geometries: [{ kind: 'lines', positions: new Float32Array([0, 0, 0, 1, 0, 0]), indices: [0, 1] }],
    },
  });
  const alpha = () => [3, 7, 11, 15].map(i => lines._stateData[i]);
  assert.deepEqual(alpha(), [255, 64, 0, 150]);
  const scene = { lineOffset: 7, _opacity: 0.5, _highlight: [], instanceColorOverride: () => false };
  lines.syncVisibility({ ...scene, isInstanceVisible: i => i !== 8 });
  lines.syncAppearance(scene);
  assert.deepEqual(alpha(), [255, 0, 0, 150]);
  lines.syncVisibility({ ...scene, isInstanceVisible: () => true });
  assert.deepEqual(alpha(), [255, 64, 0, 150]);
  const materials = lines.root.children.map(o => o.material);
  assert.equal(materials.length, 2);
  for (const m of materials) {
    assert.equal(m.uniforms.opacity.value, 0.5);
    assert.ok(m.transparent);
  }
  // Global opacity blends the source-opaque batch but keeps its depth writes; translucent source lines never write depth.
  assert.deepEqual(materials.map(m => m.depthWrite), [true, false]);
  lines.syncAppearance({ ...scene, _opacity: 1 });
  const planes = [{}];
  lines.setClipping(planes, true);
  const pick = { uniforms: { lineState: {} }, clone: () => ({ uniforms: { lineState: {} } }) };
  const drawn = [];
  lines.withPickMaterial(pick, () => lines.root.children.forEach(o => drawn.push(o.material)));
  // Opaque batches keep the pick material; blended batches get a transparent, non-blending clone, so three.js sorts
  // them after the opaque batches as the colour pass does.
  assert.equal(drawn[0], pick);
  assert.notEqual(drawn[1], pick);
  assert.equal(drawn[1].transparent, true);
  assert.equal(drawn[1].blending, NoBlending);
  assert.equal(drawn[1].clippingPlanes, planes);
  assert.equal(pick.transparent, false);
  lines.root.children.forEach((o, i) => {
    assert.equal(o.material, materials[i]);
    assert.equal(o.material.clippingPlanes, planes);
    const opaque = !o.material.transparent;
    assert.equal(o.material.depthWrite, opaque);
    assert.deepEqual([...o.geometry.attributes.lineSlot.array], opaque ? [0, 0] : [1, 1, 2, 2, 3, 3]);
  });
  // Below 100 % global opacity the source-opaque batch is sorted with the blended ones, so its pick is transparent too.
  lines.syncAppearance({ ...scene, _opacity: 0.5 });
  lines.withPickMaterial(pick, () => {});
  assert.equal(pick.transparent, true);
  assert.equal(pick.blending, NoBlending);
});

