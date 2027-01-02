import * as THREE from 'three';
import { SLOT_DECODE, SLOT_PARS } from './slotShader.js';

// Pick pass: the chunks' own slot decoding places every vertex, three's clipping chunks cut it like the visible
// material and hidden slots leave the clip volume; the output is the interpolated RTC surface point and slot + 1
// (0 = nothing). vSlot carries the slot in two exact halves (a non-flat varying, constant over a triangle).
const VERTEX = /* glsl */ `
#include <common>
#ifdef IO_PICK_POINTS
uniform uint pointIndex;
uniform float pointSize;
flat varying uint vPoint;
flat varying uint vVertex;
#elif defined( IO_PICK_LINES )
attribute float lineSlot;
uniform sampler2D lineState;
varying float vLine;
#else
${SLOT_PARS}
varying vec2 vSlot;
#endif
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec3 vPos;
#if defined( IO_PICK_DEPTH ) && !defined( IO_PICK_POINTS )
varying float vViewDepth;
#endif
void main() {
  #ifdef IO_PICK_POINTS
  vec3 transformed = position;
  gl_PointSize = pointSize;
  vPoint = pointIndex;
  vVertex = uint( gl_VertexID );
  #elif defined( IO_PICK_LINES )
  int lSlot = int( lineSlot + 0.5 );
  vec4 lState = texelFetch( lineState, ivec2( lSlot & 2047, lSlot >> 11 ), 0 );
  vec3 transformed = position;
  vLine = float( lSlot );
  #else
  ${SLOT_DECODE}
  vec3 transformed = slotPosition;
  #endif
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  #if defined( IO_PICK_DEPTH ) && !defined( IO_PICK_POINTS )
  vViewDepth = -mvPosition.z;
  #endif
  vec4 wp = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  #endif
  vPos = ( modelMatrix * wp ).xyz;
  #ifdef IO_PICK_POINTS
  if ( pointSize <= 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #elif defined( IO_PICK_LINES )
  if ( lState.a == 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #else
  vSlot = vec2( float( slot >> 12 ), float( slot & 4095 ) );
  if ( state.a < 0.5 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #endif
}`;

// Point IDs use high bit 0x80000000 in RGBA8, Line IDs use 0x40000000 in RGBA8;
// in float targets, points use -1..-N and lines use -(N + 1)..-(N + M).
const FRAGMENT = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec3 vPos;
#ifdef IO_PICK_POINTS
flat varying uint vPoint;
flat varying uint vVertex;
#elif defined( IO_PICK_LINES )
uniform float pointCount;
varying float vLine;
#else
varying vec2 vSlot;
#ifdef IO_PICK_DEPTH
varying float vViewDepth;
#endif
#endif
#if defined( IO_PICK_LINES ) && defined( IO_PICK_DEPTH )
varying float vViewDepth;
#endif
void main() {
  #include <clipping_planes_fragment>
  #include <logdepthbuf_fragment>
  #ifdef IO_PICK_POINTS
  uint id = 0x80000000u | vPoint;
  float sampleId = -float( vPoint + 1u );
  #elif defined( IO_PICK_LINES )
  uint lineIdx = uint( vLine + 0.5 );
  uint id = 0x40000000u | lineIdx;
  float sampleId = -( pointCount + float( lineIdx ) + 1.0 );
  #else
  float sampleId = floor( vSlot.x + 0.5 ) * 4096.0 + floor( vSlot.y + 0.5 ) + 1.0;
  uint id = uint( sampleId );
  #endif
  #if defined( IO_PICK_DEPTH )
  #ifdef IO_PICK_POINTS
  uint bits = vVertex;
  #else
  uint bits = floatBitsToUint( vViewDepth );
  #endif
  #elif defined( IO_PICK_RGBA8 )
  uint bits = id;
  #else
  gl_FragColor = vec4( vPos, sampleId );
  #endif
  #if defined( IO_PICK_DEPTH ) || defined( IO_PICK_RGBA8 )
  uvec4 bytes = ( uvec4( bits ) >> uvec4( 0u, 8u, 16u, 24u ) ) & 255u;
  gl_FragColor = vec4( bytes ) / 255.0;
  #endif
}`;

const TILE_RADIUS = 64; // px around a point where `near` looks at full size

const copy = (hit) => hit && { element: hit.element, point: hit.point.clone() };

function pickMaterial(uniforms, define, mode = null) {
  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms,
    defines: define ? { [define]: '' } : {},
    side: THREE.DoubleSide,
    clipping: true,
  });
  if (mode === 'points') material.defines.IO_PICK_POINTS = '';
  else if (mode === 'lines') material.defines.IO_PICK_LINES = '';
  else material.index0AttributeName = 'q';
  return material;
}

/**
 * GPU picking draws shown, unclipped triangles and points into a small target, with shared depth for both.
 * Float targets return a hit's position and ID. RGBA8 uses a second pass to recover depth or the cloud vertex index.
 * `camera` is public: set it when the active camera changes.
 */
export class Picker {
  constructor(renderer, modelScene, camera, options = {}) {
    this.renderer = renderer;
    this.scene = modelScene;
    this.points = options.points?.count ? options.points : null;
    this.lines = options.lines?.count ? options.lines : null;
    this.camera = camera;
    // The model's buffers are not restored with a restored context: after a loss nothing is picked any more.
    this._lost = false;
    renderer.domElement.addEventListener('webglcontextlost', () => (this._lost = true));
    // The last pick and what it depends on: the pixel, the canvas size, the camera and what is shown and cut away
    // (picks come on every wheel notch and pointer press, and each draws the model; colours do not matter).
    this._last = null;
    this._lastTile = null;
    this._key = new Float64Array(37);
    modelScene.root.addEventListener('change', (e) => {
      if (e.detail.kind !== 'appearance') this._last = this._lastTile = null;
    });
    const uniforms = modelScene.slotUniforms;
    const pointUniforms = { pointIndex: { value: 0 }, pointSize: { value: 0 } };
    const lineUniforms = { lineState: { value: null }, pointCount: { value: this.points?.count ?? 0 } };
    this._float = options.pickFloat !== false && renderer.extensions.has('EXT_color_buffer_float');
    // Hairline segments and point sprites use a small neighborhood so clicks do not miss by 1-2 px.
    const side = this.lines ? 5 : this.points ? 3 : 1;
    if (this._float) {
      this._material = pickMaterial(uniforms, null);
      this._target = new THREE.WebGLRenderTarget(side, side, { type: THREE.FloatType });
      this._pixel = new Float32Array(side * side * 4);
      if (this.points) this._pointMaterial = pickMaterial(pointUniforms, null, 'points');
      if (this.lines) this._lineMaterial = pickMaterial(lineUniforms, null, 'lines');
    } else {
      this._material = pickMaterial(uniforms, 'IO_PICK_RGBA8');
      this._depthMaterial = pickMaterial(uniforms, 'IO_PICK_DEPTH');
      this._target = new THREE.WebGLRenderTarget(side, side);
      this._pixel = new Uint8Array(side * side * 4);
      if (this.points) {
        this._pointMaterial = pickMaterial(pointUniforms, 'IO_PICK_RGBA8', 'points');
        this._pointDepthMaterial = pickMaterial(pointUniforms, 'IO_PICK_DEPTH', 'points');
      }
      if (this.lines) {
        this._lineMaterial = pickMaterial(lineUniforms, 'IO_PICK_RGBA8', 'lines');
        this._lineDepthMaterial = pickMaterial(lineUniforms, 'IO_PICK_DEPTH', 'lines');
      }
    }
  }

  // { element, point } under the client pixel, or null for the background; element is -1 on a mesh without an
  // element (navigation and measuring use its point, selection ignores it).
  pick(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const x = Math.floor(clientX - rect.left);
    const y = Math.floor(clientY - rect.top);
    if (this._lost || !(x >= 0 && y >= 0 && x < rect.width && y < rect.height)) return null;
    const key = this._sampleKey(x, y, rect);
    const camera = this.camera;
    const last = this._last;
    if (last && last.camera === camera && last.key.every((v, k) => v === key[k])) return copy(last.hit);
    const hit = this._pick(x, y, rect);
    this._last = { camera, key: key.slice(), hit };
    return copy(hit);
  }

  // The point in view nearest to a client point, or null when no more than `share` of the view shows something. Thin things
  // beside the point are found in a tile at full size; farther away, the whole view is drawn once at a quarter of its size.
  near(clientX, clientY, share = 0) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (this._lost || !(rect.width > 0 && rect.height > 0)) return null;
    const [x, y] = [clientX - rect.left, clientY - rect.top];
    if (!share) {
      const seen = this._nearest('_tile', rect, Math.floor(x) - TILE_RADIUS, Math.floor(y) - TILE_RADIUS, 2 * TILE_RADIUS + 1, 2 * TILE_RADIUS + 1, x, y, TILE_RADIUS);
      if (seen) return seen;
    }
    const size = { width: Math.ceil(rect.width / 4), height: Math.ceil(rect.height / 4) };
    return this._nearest('_view', size, 0, 0, size.width, size.height, (x / rect.width) * size.width, (y / rect.height) * size.height, Infinity, share);
  }

  // The point nearest to (x, y), at most `radius` away, in a part of the view drawn at `size`: the `width` x `height` pixels from
  // (left, top), in the buffers kept in `field`. Null when it shows none, or things on no more than `share` of its pixels.
  _nearest(field, size, left, top, width, height, x, y, radius, share = 0) {
    const count = width * height;
    if (this[field]?.target.width !== width || this[field].target.height !== height) {
      this[field]?.target.dispose();
      this[field] = {
        target: new THREE.WebGLRenderTarget(width, height, this._float ? { type: THREE.FloatType } : {}),
        ids: this._float ? new Float32Array(count * 4) : new Uint8Array(count * 4),
        depths: this._float ? null : new Uint8Array(count * 4),
      };
    }
    const { target, ids, depths } = this[field];
    this._render(this._material, left, top, size, target, ids);
    const slotIds = this._float ? ids : new Uint32Array(ids.buffer);
    let best = -1;
    let nearest = radius ** 2;
    let filled = 0;
    for (let i = 0; i < count; i++) {
      if (this._slotAt(slotIds, i) < 0) continue;
      const px = left + (i % width);
      const py = top + height - 1 - Math.floor(i / width);
      if (px < 0 || py < 0 || px >= size.width || py >= size.height) continue;
      filled++;
      const distance = (px + 0.5 - x) ** 2 + (py + 0.5 - y) ** 2;
      if (distance < nearest) [nearest, best] = [distance, i];
    }
    if (best < 0 || filled <= share * count) return null;
    if (depths) this._render(this._depthMaterial, left, top, size, target, depths);
    const encoded = depths && new DataView(depths.buffer);
    return this._vertexAt(this._slotAt(slotIds, best), ids, encoded, best)
      ?? this._depthPoint(left + (best % width), top + height - 1 - Math.floor(best / width), size, encoded.getFloat32(best * 4, true));
  }

  _sampleKey(x, y, rect) {
    this.camera.updateMatrixWorld();
    const key = this._key;
    key.set([x, y, rect.width, rect.height]);
    key.set(this.camera.matrixWorld.elements, 4);
    key.set(this.camera.projectionMatrix.elements, 20);
    // At full opacity the opaque line batch leaves the transparent sort, changing coplanar hits.
    key[36] = this.lines?.count && this.scene.opacity < 1 ? 1 : 0;
    return key;
  }

  // One small region replaces per-candidate GPU passes. The returned samples are used synchronously, before
  // another region is read. Sample coordinates are CSS pixels relative to the canvas.
  measureTile(clientX, clientY, radius) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const x = Math.floor(clientX - rect.left);
    const y = Math.floor(clientY - rect.top);
    if (this._lost || !(x >= 0 && y >= 0 && x < rect.width && y < rect.height)) return null;
    const key = this._sampleKey(x, y, rect);
    const camera = this.camera;
    const last = this._lastTile;
    if (last && last.camera === camera && last.radius === radius && last.key.every((v, k) => v === key[k]))
      return last.tile;
    const side = radius * 2 + 1;
    if (!this._measure || this._measure.target.width !== side) {
      this._measure?.target.dispose();
      this._measure = {
        target: new THREE.WebGLRenderTarget(side, side, this._float ? { type: THREE.FloatType } : {}),
        ids: this._float ? new Float32Array(side * side * 4) : new Uint8Array(side * side * 4),
        depths: this._float ? null : new Uint8Array(side * side * 4),
      };
    }
    const { target, ids, depths } = this._measure;
    const left = x - radius;
    const top = y - radius;
    this._render(this._material, left, top, rect, target, ids);
    const index = (px, py) => {
      const col = Math.floor(px) - left;
      const row = Math.floor(py) - top;
      return col >= 0 && col < side && row >= 0 && row < side ? (side - 1 - row) * side + col : -1;
    };
    const slotIds = this._float ? ids : new Uint32Array(ids.buffer);
    const slotAtIndex = (i) => this._slotAt(slotIds, i);
    const center = index(x, y);
    const slot = slotAtIndex(center);
    let sample = center;
    if (slot < 0 && (this.points || this.lines)) {
      // Snap through the sparse gaps between measured points or hairline segments, using only depth-tested samples.
      let nearest = (radius + 1) ** 2;
      for (let j = 0; j < side * side; j++) {
        const s = slotAtIndex(j);
        if (!this._isPoint(s) && !this._isLine(s)) continue;
        const distance = (j % side - radius) ** 2 + (Math.floor(j / side) - radius) ** 2;
        if (distance > nearest) continue;
        nearest = distance;
        sample = j;
      }
    }
    let tile = null;
    const sampleSlot = slotAtIndex(sample);
    if (sampleSlot >= 0) {
      if (depths) this._render(this._depthMaterial, left, top, rect, target, depths);
      const encodedDepth = depths && new DataView(depths.buffer);
      const m = camera.matrixWorldInverse.elements.slice();
      const scratch = new THREE.Vector3();
      const depth = (i) => {
        const point = this._vertexAt(slotAtIndex(i), ids, encodedDepth, i, scratch);
        return point ? -(m[2] * point.x + m[6] * point.y + m[10] * point.z + m[14])
          : encodedDepth.getFloat32(i * 4, true);
      };
      const point = this._vertexAt(sampleSlot, ids, encodedDepth, sample) ?? this._depthPoint(x, y, rect, depth(sample));
      const pointSample = this._isPoint(sampleSlot);
      const lineSample = this._isLine(sampleSlot) ? sampleSlot - this.scene.slotCount - (this.points?.count ?? 0) : -1;
      const lineInstances = new Set();
      const element = this._elementAt(sampleSlot);
      const slots = new Set(pointSample || lineSample >= 0 ? [] : [sampleSlot]);
      if (lineSample >= 0) lineInstances.add(lineSample);
      if (!pointSample) {
        for (let j = 0; j < side * side; j++) {
          const nearby = slotAtIndex(j);
          if (nearby >= 0 && !this._isPoint(nearby)) {
            if (this._isLine(nearby)) lineInstances.add(nearby - this.scene.slotCount - (this.points?.count ?? 0));
            else if (element >= 0 && !slots.has(nearby) && this.scene.slotElement(nearby) === element) slots.add(nearby);
          }
        }
      }
      const perspective = camera.isPerspectiveCamera;
      tile = { rect, point, element, slots, lineInstances, pointSample, depthAt(px, py, candidateSlot) {
        const j = index(px, py);
        const front = j < 0 ? -1 : slotAtIndex(j);
        if (front < 0) return Infinity;
        if (front !== candidateSlot) return depth(j);
        // Depth (reciprocal depth in perspective) is linear on a face. Correct for the distance
        // between the exact projected target and the centres of the GPU pixels on its slot.
        const linear = (k) => perspective ? 1 / depth(k) : depth(k);
        const center = linear(j);
        function correction(dx, dy, fraction) {
          const direction = Math.sign(fraction);
          const next = index(px + direction * dx, py + direction * dy);
          if (next >= 0 && slotAtIndex(next) === front) return (linear(next) - center) * Math.abs(fraction);
          const previous = index(px - direction * dx, py - direction * dy);
          return previous >= 0 && slotAtIndex(previous) === front ? (center - linear(previous)) * Math.abs(fraction) : 0;
        }
        const sample = center + correction(1, 0, px - Math.floor(px) - 0.5)
          + correction(0, 1, py - Math.floor(py) - 0.5);
        return sample > 0 ? (perspective ? 1 / sample : sample) : depth(j);
      } };
    }
    this._lastTile = { camera, key: key.slice(), radius, tile };
    this._last = { camera, key: this._lastTile.key, hit: slot >= 0 ? tile : null };
    return tile;
  }

  _pick(x, y, rect) {
    const side = this._target.width;
    const radius = (side - 1) / 2;
    const center = (side ** 2 - 1) / 2;
    const pixel = this._render(this._material, x - radius, y - radius, rect);
    const slotIds = this._float ? pixel : new Uint32Array(pixel.buffer);
    let pickCell = center;
    let slot = this._slotAt(slotIds, center);
    if (slot < 0 && side > 1) {
      let bestDist = Infinity;
      for (let j = 0; j < side * side; j++) {
        const s = this._slotAt(slotIds, j);
        if (s < 0) continue;
        const d = (j % side - radius) ** 2 + (Math.floor(j / side) - radius) ** 2;
        if (d < bestDist) {
          bestDist = d;
          slot = s;
          pickCell = j;
        }
      }
    }
    if (slot < 0) return null;
    const element = this._elementAt(slot);
    const bytes = this._float ? null : this._render(this._depthMaterial, x - radius, y - radius, rect);
    const encoded = bytes && new DataView(bytes.buffer);
    const px = x - radius + (pickCell % side);
    const py = y - radius + (side - 1 - Math.floor(pickCell / side));
    const point = this._vertexAt(slot, pixel, encoded, pickCell) ?? this._depthPoint(px, py, rect, encoded.getFloat32(pickCell * 4, true));
    return { element, point };
  }

  _slotAt(pixels, i) {
    const id = this._float ? Math.round(pixels[i * 4 + 3]) : pixels[i];
    if (id < 0) return this.scene.slotCount - id - 1;
    if (!this._float && (id & 0x80000000) !== 0) return this.scene.slotCount + (id & 0x3fffffff);
    if (!this._float && (id & 0x40000000) !== 0) return this.scene.slotCount + (this.points?.count ?? 0) + (id & 0x3fffffff);
    return id - 1;
  }

  _isPoint(slot) {
    return slot >= this.scene.slotCount && slot < this.scene.slotCount + (this.points?.count ?? 0);
  }

  _isLine(slot) {
    return slot >= this.scene.slotCount + (this.points?.count ?? 0);
  }

  _elementAt(slot) {
    if (this._isPoint(slot)) {
      const pointOffset = this.scene.pointOffset ?? (this.scene.instanceCount - this.points.count - (this.lines?.count ?? 0));
      return this.scene.instance(pointOffset + slot - this.scene.slotCount).element;
    }
    if (this._isLine(slot)) {
      const lineOffset = this.scene.lineOffset ?? (this.scene.instanceCount - this.lines.count);
      return this.scene.instance(lineOffset + slot - this.scene.slotCount - (this.points?.count ?? 0)).element;
    }
    return this.scene.slotElement(slot);
  }

  _vertexAt(slot, ids, depths, i, target = new THREE.Vector3()) {
    if (this._float) return target.fromArray(ids, i * 4);
    if (!this._isPoint(slot)) return null;
    return this.points.position(slot - this.scene.slotCount, depths.getUint32(i * 4, true), target);
  }

  _depthPoint(x, y, rect, depth) {
    // Recover the world point from view-space depth, independent of the depth buffer mapping.
    const camera = this.camera;
    const point = new THREE.Vector3(((x + 0.5) / rect.width) * 2 - 1, 1 - ((y + 0.5) / rect.height) * 2, -1)
      .applyMatrix4(camera.projectionMatrixInverse);
    if (camera.isPerspectiveCamera) point.multiplyScalar(-depth / point.z);
    else point.z = -depth;
    return point.applyMatrix4(camera.matrixWorld);
  }

  // Draws the model with `material` into the requested tile at pixel (x, y) and reads it back.
  _render(material, x, y, rect, target = this._target, pixels = this._pixel) {
    const { renderer, camera } = this;
    const previous = { target: renderer.getRenderTarget(), color: renderer.getClearColor(new THREE.Color()),
      alpha: renderer.getClearAlpha(), autoClear: renderer.autoClear };
    const source = this.scene._buckets[0]?.material; // setClipping gives every bucket the same planes
    material.clippingPlanes = source?.clippingPlanes ?? null;
    material.clipIntersection = source?.clipIntersection ?? false;
    camera.updateMatrixWorld();
    camera.setViewOffset(rect.width, rect.height, x, y, target.width, target.height);
    try {
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      this.scene.withMaterial(material, () => renderer.render(this.scene.root, camera), { pickCamera: camera });
      if (this.points) {
        renderer.autoClear = false; // keep the triangles' depth for the point pass
        const pointMaterial = material === this._depthMaterial ? this._pointDepthMaterial : this._pointMaterial;
        this.points.withPickMaterial(pointMaterial, () => renderer.render(this.points.root, camera));
      }
      if (this.lines) {
        renderer.autoClear = false; // keep triangles/points depth for the line pass
        const lineMaterial = material === this._depthMaterial ? this._lineDepthMaterial : this._lineMaterial;
        this.lines.withPickMaterial(lineMaterial, () => renderer.render(this.lines.root, camera));
      }
      renderer.readRenderTargetPixels(target, 0, 0, target.width, target.height, pixels);
    } finally {
      renderer.setRenderTarget(previous.target);
      renderer.setClearColor(previous.color, previous.alpha);
      renderer.autoClear = previous.autoClear;
      camera.clearViewOffset();
    }
    return pixels;
  }
}
