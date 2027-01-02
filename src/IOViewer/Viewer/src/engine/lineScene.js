import * as THREE from 'three';
import { ModelDataError } from '../data.js';
import { geometryPositions } from './quantize.js';

const ROW = 2048;
const CHUNK_LINE_VERTICES = 524288; // 262,144 segments per draw call (must be even)
const HIGHLIGHT = [245, 158, 11];
const WHITE = [235, 235, 237];

const LINE_VERTEX = /* glsl */ `
#include <common>
attribute float lineSlot;
uniform sampler2D lineState;
varying vec4 vColor;
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
  int slot = int(lineSlot + 0.5);
  vec4 state = texelFetch(lineState, ivec2(slot & 2047, slot >> 11), 0);
  vColor = state;
  vec3 transformed = position;
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  if (state.a == 0.0) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}`;

const LINE_FRAGMENT = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
uniform float opacity;
uniform float lightBg;
varying vec4 vColor;
void main() {
  #include <clipping_planes_fragment>
  #include <logdepthbuf_fragment>
  vec3 c = vColor.rgb;
  // AutoCAD-style ACI 7 adaptive contrast when switching between dark CAD and light paper backgrounds.
  if (lightBg > 0.5 && c.r > 0.90 && c.g > 0.90 && c.b > 0.90) {
    c = vec3(0.07, 0.09, 0.14);
  } else if (lightBg < 0.5 && c.r < 0.08 && c.g < 0.08 && c.b < 0.08) {
    c = vec3(0.95, 0.96, 0.98);
  }
  gl_FragColor = vec4(c, opacity * vColor.a);
}`;

/**
 * Vector line-segment batcher (META `lines`) drawn natively beside triangle chunks and point clouds.
 * Merges line segments into large `THREE.LineSegments` chunks with GPU per-instance slot visibility, highlight,
 * white mode, opacity, clipping planes and AutoCAD-style light/dark contrast adaptation.
 */
export class LineScene {
  constructor(data) {
    this.root = new THREE.Group();
    const lines = data.meta.lines;
    this.count = lines?.count ?? 0;
    this.clippingPlanes = null;
    this.clipIntersection = false;
    this._lightBg = false;
    if (!this.count) return;

    const geometryOf = data.view(lines.geometry);
    const materialOf = data.view(lines.material);
    const matrices = data.view(lines.matrix);
    const height = Math.ceil(this.count / ROW);
    this._stateData = new Uint8Array(ROW * height * 4);
    this._state = new THREE.DataTexture(this._stateData, ROW, height, THREE.RGBAFormat);
    this._state.colorSpace = THREE.SRGBColorSpace;
    this._state.minFilter = THREE.NearestFilter;
    this._state.magFilter = THREE.NearestFilter;
    this._state.generateMipmaps = false;

    this._alpha = new Uint8Array(this.count);
    this._baseColors = new Array(this.count);
    for (let i = 0; i < this.count; i++) {
      const m = data.meta.materials[materialOf[i]];
      const c = m?.color ?? [0.85, 0.85, 0.85];
      this._baseColors[i] = [Math.round(c[0] * 255), Math.round(c[1] * 255), Math.round(c[2] * 255)];
      const o = i * 4;
      this._stateData[o] = this._baseColors[i][0];
      this._stateData[o + 1] = this._baseColors[i][1];
      this._stateData[o + 2] = this._baseColors[i][2];
      this._alpha[i] = Math.round((m?.opacity ?? 1) * 255);
      this._stateData[o + 3] = this._alpha[i];
    }
    this._state.needsUpdate = true;

    this._uniforms = {
      lineState: { value: this._state },
      opacity: { value: 1 },
      lightBg: { value: 0 },
    };
    const makeMaterial = transparent => new THREE.ShaderMaterial({
      vertexShader: LINE_VERTEX,
      fragmentShader: LINE_FRAGMENT,
      uniforms: this._uniforms,
      transparent,
      depthWrite: !transparent,
      clipping: true,
    });

    // Keep opaque segments in the depth-writing pass even in drawings with translucent layers.
    this._material = makeMaterial(false);
    this._blended = makeMaterial(true);

    // Decode each referenced line geometry once and bake chunks with slot IDs.
    const cachedPos = new Map();
    const cachedIdx = new Map();
    const getGeo = (gi) => {
      if (!cachedPos.has(gi)) {
        const g = data.meta.geometries[gi];
        if (!g || g.kind !== 'lines') throw new ModelDataError(`Line instance references a geometry (${gi}) that is not lines.`);
        cachedPos.set(gi, geometryPositions(data, g));
        cachedIdx.set(gi, data.view(g.indices));
      }
      return { positions: cachedPos.get(gi), indices: cachedIdx.get(gi) };
    };

    const opaque = { verts: [], slots: [], material: this._material };
    const blended = { verts: [], slots: [], material: this._blended };
    const flush = ({ verts: chunkVerts, slots: chunkSlots, material }) => {
      if (chunkVerts.length === 0) return;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(chunkVerts), 3));
      geo.setAttribute('lineSlot', new THREE.BufferAttribute(new Float32Array(chunkSlots), 1));
      geo.computeBoundingSphere();
      const segs = new THREE.LineSegments(geo, material);
      segs.frustumCulled = false;
      this.root.add(segs);
      chunkVerts.length = 0;
      chunkSlots.length = 0;
    };

    for (let i = 0; i < this.count; i++) {
      const { positions, indices } = getGeo(geometryOf[i]);
      const o = i * 12;
      const m0 = matrices[o], m1 = matrices[o + 1], m2 = matrices[o + 2];
      const m3 = matrices[o + 3], m4 = matrices[o + 4], m5 = matrices[o + 5];
      const m6 = matrices[o + 6], m7 = matrices[o + 7], m8 = matrices[o + 8];
      const tx = matrices[o + 9], ty = matrices[o + 10], tz = matrices[o + 11];
      const segCount = indices.length - (indices.length % 2);
      const batch = this._alpha[i] === 255 ? opaque : blended;
      const { verts: chunkVerts, slots: chunkSlots } = batch;
      if (chunkSlots.length + segCount > CHUNK_LINE_VERTICES) flush(batch);

      for (let k = 0; k < segCount; k++) {
        const vi = indices[k] * 3;
        const x = positions[vi], y = positions[vi + 1], z = positions[vi + 2];
        chunkVerts.push(
          m0 * x + m3 * y + m6 * z + tx,
          m1 * x + m4 * y + m7 * z + ty,
          m2 * x + m5 * y + m8 * z + tz,
        );
        chunkSlots.push(i);
      }
    }
    flush(opaque);
    flush(blended);
  }

  setLightBackground(light) {
    this._lightBg = !!light;
    if (this._uniforms) this._uniforms.lightBg.value = this._lightBg ? 1 : 0;
  }

  syncVisibility(scene) {
    if (!this.count) return;
    const first = scene.lineOffset ?? (scene.instanceCount - this.count);
    for (let i = 0; i < this.count; i++) {
      this._stateData[i * 4 + 3] = scene.isInstanceVisible(first + i) ? this._alpha[i] : 0;
    }
    this._state.needsUpdate = true;
  }

  syncAppearance(scene) {
    if (!this.count) return;
    const first = scene.lineOffset ?? (scene.instanceCount - this.count);
    const whiteMode = scene._mode === 'white';
    const overrideColor = new THREE.Color();
    for (let i = 0; i < this.count; i++) {
      const o = i * 4;
      const inst = first + i;
      if (scene._highlight[inst]) {
        this._stateData[o] = HIGHLIGHT[0];
        this._stateData[o + 1] = HIGHLIGHT[1];
        this._stateData[o + 2] = HIGHLIGHT[2];
      } else if (scene.instanceColorOverride(inst, overrideColor)) {
        const hex = overrideColor.getHex(THREE.SRGBColorSpace);
        this._stateData[o] = (hex >> 16) & 255;
        this._stateData[o + 1] = (hex >> 8) & 255;
        this._stateData[o + 2] = hex & 255;
      } else if (whiteMode) {
        this._stateData[o] = WHITE[0];
        this._stateData[o + 1] = WHITE[1];
        this._stateData[o + 2] = WHITE[2];
      } else {
        const base = this._baseColors[i];
        this._stateData[o] = base[0];
        this._stateData[o + 1] = base[1];
        this._stateData[o + 2] = base[2];
      }
    }
    this._state.needsUpdate = true;
    const opacity = scene._opacity ?? 1;
    this._uniforms.opacity.value = opacity;
    const transparent = opacity < 1;
    // Global opacity only blends the source-opaque batch; it keeps writing depth so that nearer lines still hide farther ones.
    if (this._material.transparent !== transparent) {
      this._material.transparent = transparent;
      this._material.needsUpdate = true;
    }
  }

  setClipping(planes, intersection = false) {
    this.clippingPlanes = planes.length > 0 ? planes : null;
    this.clipIntersection = intersection;
    if (!this.count) return;
    for (const m of [this._material, this._blended]) {
      m.clippingPlanes = this.clippingPlanes;
      m.clipIntersection = intersection;
    }
  }

  // Draws the batches with pick materials that three.js sorts as the colour pass does: the source-opaque batch is
  // in the transparent list only while the global opacity is below 100 %, and blended batches are always sorted
  // there, so equal-depth hits resolve in the same order as on screen.
  withPickMaterial(material, draw) {
    const blended = this._blendedPickMaterial(material);
    for (const m of [material, blended]) {
      m.clippingPlanes = this.clippingPlanes;
      m.clipIntersection = this.clipIntersection;
      m.blending = THREE.NoBlending;
      if (m.uniforms?.lineState) m.uniforms.lineState.value = this._state;
    }
    material.transparent = this._material.transparent;
    blended.transparent = true;
    const pickMaterials = new Map([[this._material, material], [this._blended, blended]]);
    const original = this.root.children.map(object => object.material);
    this.root.children.forEach((object, i) => { object.material = pickMaterials.get(original[i]) ?? material; });
    try {
      draw();
    } finally {
      this.root.children.forEach((object, i) => { object.material = original[i]; });
    }
  }

  _blendedPickMaterial(material) {
    this._blendedPick ??= new WeakMap();
    let blended = this._blendedPick.get(material);
    if (!blended) {
      blended = material.clone();
      this._blendedPick.set(material, blended);
    }
    return blended;
  }
}
