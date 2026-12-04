import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { REPLACED_INCLUDES, patchLambert } from '../../src/engine/slotShader.js';

const count = (source, text) => source.split(text).length - 1;

// The shader as three would compile it for the material: onBeforeCompile is called as a method of the material.
function compiled(material) {
  const { vertexShader, fragmentShader } = THREE.ShaderLib.lambert;
  const shader = { vertexShader, fragmentShader, uniforms: {} };
  material.onBeforeCompile(shader);
  return shader;
}

// The source with `#ifndef NAME ... #endif` blocks dropped for each NAME in `defines`.
function active(source, defines) {
  return Object.keys(defines).reduce((s, name) => s.replace(new RegExp(`#ifndef ${name}\\n[\\s\\S]*?#endif`, 'g'), ''), source);
}

test('each of the 7 replaced includes occurs exactly once in ShaderLib.lambert', () => {
  const { vertexShader, fragmentShader } = THREE.ShaderLib.lambert;
  assert.equal(REPLACED_INCLUDES.length, 7);
  for (const include of REPLACED_INCLUDES) assert.equal(count(vertexShader + fragmentShader, include), 1, include);
});

test('patched source contains the hide branch unless IO_NO_HIDE_BRANCH', () => {
  const uniforms = { slotInfo: { value: null }, slotState: { value: null } };
  const material = patchLambert(new THREE.MeshLambertMaterial(), uniforms);
  const shader = compiled(material);
  assert.equal(shader.uniforms.slotInfo, uniforms.slotInfo);
  assert.equal(shader.uniforms.slotState, uniforms.slotState);
  const kept = ['#include <clipping_planes_vertex>', '#include <opaque_fragment>']; // code is added before or after them
  for (const include of REPLACED_INCLUDES) {
    assert.equal(count(shader.vertexShader + shader.fragmentShader, include), kept.includes(include) ? 1 : 0, include);
  }
  assert.equal(material.index0AttributeName, 'q');
  // The octahedral normal comes in three's own `normal` attribute: without one three shades Lambert flat.
  assert.match(shader.vertexShader, /ioOct\( normal\.xy \)/);
  const hide = 'if ( state.a < 0.5 ) gl_Position';
  assert.equal(count(active(shader.vertexShader, material.defines ?? {}), hide), 1);

  const without = patchLambert(new THREE.MeshLambertMaterial(), uniforms, true);
  assert.deepEqual(Object.keys(without.defines), ['IO_NO_HIDE_BRANCH']);
  assert.equal(count(active(compiled(without).vertexShader, without.defines), hide), 0);
  // One shared function: three keys its program cache on it, so every model material shares one program.
  assert.equal(without.onBeforeCompile, material.onBeforeCompile);
});

test("a family material takes Revit's shading in place of the lights, and keeps the shared program function", () => {
  const uniforms = { slotInfo: { value: null }, slotState: { value: null } };
  const plain = patchLambert(new THREE.MeshLambertMaterial(), uniforms);
  const family = patchLambert(new THREE.MeshLambertMaterial(), uniforms, false, true);
  assert.deepEqual(Object.keys(family.defines), ['IO_REVIT_SHADING']);
  assert.equal(plain.defines?.IO_REVIT_SHADING, undefined);
  assert.deepEqual(Object.keys(patchLambert(new THREE.MeshLambertMaterial(), uniforms, true, true).defines).sort(),
    ['IO_NO_HIDE_BRANCH', 'IO_REVIT_SHADING']);
  assert.equal(family.onBeforeCompile, plain.onBeforeCompile);
  const { fragmentShader } = compiled(family);
  // The shading is set before three writes the pixel, and only under the define.
  const at = fragmentShader.indexOf('outgoingLight = sRGBTransferEOTF');
  const guard = fragmentShader.lastIndexOf('#ifdef IO_REVIT_SHADING', at);
  assert.ok(guard > fragmentShader.indexOf('vec3 outgoingLight') && at < fragmentShader.indexOf('#include <opaque_fragment>'));
});

test('instanced normals use the cofactor matrix, not the column-length division three documents as shear-blind', () => {
  const material = patchLambert(new THREE.MeshLambertMaterial(), { slotInfo: { value: null }, slotState: { value: null } });
  const { vertexShader } = compiled(material);
  assert.equal(count(vertexShader, '#include <defaultnormal_vertex>'), 0);
  assert.equal(count(vertexShader, 'cross( im[ 1 ], im[ 2 ] )'), 2); // a cofactor column and the determinant
  assert.equal(count(vertexShader, 'vec3 transformedNormal = objectNormal;'), 1);
  assert.doesNotMatch(vertexShader, /shear transforms are not supported|dot\( im\[ 0 \], im\[ 0 \] \)/);
  // Same sign rule as chunks.js (det < 0 ? -1 : 1): sign() would give a singular instance a zero, then NaN, normal.
  assert.equal(count(vertexShader, 'cross( im[ 1 ], im[ 2 ] ) ) < 0.0 ? -1.0 : 1.0 )'), 1);
  assert.doesNotMatch(vertexShader, /\bsign\(/);
  // The swap sits between beginnormal (objectNormal) and normal_vertex (which normalizes transformedNormal).
  const at = vertexShader.indexOf('vec3 transformedNormal');
  assert.ok(vertexShader.indexOf('vec3 objectNormal') < at && at < vertexShader.indexOf('#include <normal_vertex>'));
});
