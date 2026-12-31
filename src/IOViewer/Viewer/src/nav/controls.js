import * as THREE from 'three';
import { gridPoints } from '../data.js';
import { isClick, orbit, zoomTowards, wheelZoomFactor, boxSelectMode, interpolateView, poleCrossing } from './math.js';

const ORBIT_SPEED = 0.005; // radians per pixel
const DEFAULT_DIRECTION = new THREE.Vector3(1, -1, 0.8).normalize();
const NEAR_MIN = 0.01; // metres
const MIN_VIEW_DISTANCE = 1e-6;
const MAX_VIEW_RADII = 64;
const FAR_MARGIN = 1.05;
const LINEAR_DEPTH_RATIO = 5000;

const detail = (type, d) => new CustomEvent(type, { detail: d });

export function needsLogarithmicDepth({ bbox, grids }) {
  const finitePoint = (p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
  if (!finitePoint(bbox?.min) || !finitePoint(bbox?.max)) return true;
  const bounds = new THREE.Box3(new THREE.Vector3(...bbox.min), new THREE.Vector3(...bbox.max));
  if (bounds.isEmpty()) return true;
  const point = new THREE.Vector3();
  for (const grid of grids ?? []) {
    for (const p of gridPoints(grid)) {
      if (!finitePoint(p)) return true;
      bounds.expandByPoint(point.fromArray(p));
    }
  }
  // Inside the bounding sphere, its diameter bounds far. Keep early depth testing when this fits the linear range.
  return bounds.getSize(point).length() * FAR_MARGIN > NEAR_MIN * LINEAR_DEPTH_RATIO;
}

// Navisworks-style camera: left drag orbits (or pans), middle/right drag pans, wheel zooms to the cursor.
// Pointer coordinates in events and in `pick(x, y)` are client pixels; `pick` returns a Vector3 or null.
// `visibleBox()` gives the box of what is shown; it drives the orbit pivot fallback and near/far.
// setExtraBounds(key, box) adds overlay boxes (grids, a measurement) that near/far must also cover.
export class NavigationControls extends EventTarget {
  constructor(camera, dom, { pick = () => null, visibleBox = () => new THREE.Box3() } = {}) {
    super();
    this.dom = dom;
    this.pick = pick;
    this.visibleBox = visibleBox;
    this.target = new THREE.Vector3();
    this.leftButtonMode = 'orbit';
    this.is2D = false;
    this._saved3D = null;
    this._perspective = camera;
    this._defaultFov = camera.fov;
    this._orthographic = new THREE.OrthographicCamera(-1, 1, 1, -1);
    this.camera = camera;
    this._drag = null;
    this._wheelPick = null; // { point } picked for the wheel notches of the current animation frame
    this._animation = 0;
    this._overlay = null;
    this._bounds = null;
    this._extraBounds = new Map(); // key -> Box3
    this._unsizedFit = null; // Box3 fitted while the canvas had no size
    dom.style.touchAction = 'none';
    dom.addEventListener('pointerdown', (e) => this._down(e));
    dom.addEventListener('pointermove', (e) => this._move(e));
    dom.addEventListener('pointerup', (e) => this._up(e));
    dom.addEventListener('pointercancel', () => this._end());
    dom.addEventListener('lostpointercapture', (e) => this._lostCapture(e));
    window.addEventListener('blur', () => this._end());
    dom.addEventListener('wheel', (e) => this._wheel(e), { passive: false });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  setLeftButtonMode(mode) {
    if (mode !== 'orbit' && mode !== 'pan') throw new RangeError(`Unknown left button mode: ${mode}`);
    this.leftButtonMode = mode;
  }

  setProjection(kind) {
    if (kind !== 'perspective' && kind !== 'orthographic') throw new RangeError(`Unknown projection: ${kind}`);
    const next = kind === 'perspective' ? this._perspective : this._orthographic;
    const previous = this.camera;
    if (next === previous) return;
    this._stopAnimation();
    next.position.copy(previous.position);
    if (previous.isOrthographicCamera) {
      // Match the apparent scale at the target when going back to a perspective camera.
      next.position.sub(this.target).divideScalar(previous.zoom).add(this.target);
    }
    next.zoom = 1;
    next.quaternion.copy(previous.quaternion);
    next.up.copy(previous.up);
    previous.parent?.add(next);
    previous.parent?.remove(previous);
    for (const child of [...previous.children]) next.add(child); // headlight
    this.camera = next;
    this.resize();
  }

  // True while a fit made without a canvas size waits for the first size; 'sizedfit' follows when it is made.
  get awaitingSize() {
    return this._unsizedFit !== null || !!this._saved3D?.unsizedFit;
  }

  // The 3D view: where the camera is, or in 2D mode where leaving it returns to.
  get view3D() {
    const { position, target } = this._saved3D ?? { position: this.camera.position, target: this.target };
    return { position: position.clone(), target: target.clone() };
  }

  // A frame that is not laid out yet has no size. A fit made then takes a square and is made again at the first size.
  _hasSize() {
    return this.dom.clientWidth > 0 && this.dom.clientHeight > 0;
  }

  _aspect() {
    return this._hasSize() ? this.dom.clientWidth / this.dom.clientHeight : 1;
  }

  // Re-derives aspect, the orthographic frustum and near/far from the current camera and canvas size.
  resize() {
    if (this.awaitingSize && this._hasSize()) {
      const fit = this._unsizedFit;
      const saved = this._saved3D;
      this._unsizedFit = null;
      if (saved?.unsizedFit) {
        saved.position = this._fitPosition(saved.unsizedFit, saved.position.clone().sub(saved.target));
        saved.unsizedFit = null;
      }
      if (fit) this.fitBox(fit, false);
      else this.resize();
      this.dispatchEvent(new Event('sizedfit'));
      return;
    }
    const cam = this.camera;
    const aspect = this._aspect();
    const distance = Math.max(cam.position.distanceTo(this.target), 1e-6);
    if (cam.isPerspectiveCamera) {
      cam.aspect = aspect;
    } else {
      // Same visible size at the target as the perspective view, so switching projection does not jump.
      const half = distance * Math.tan(THREE.MathUtils.degToRad(this._perspective.fov / 2));
      Object.assign(cam, { top: half, bottom: -half, left: -half * aspect, right: half * aspect });
    }
    const sphere = this._rangeSphere();
    if (sphere) {
      const toCentre = sphere.center.clone().sub(cam.position);
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
      cam.far = Math.max(1e-6, (toCentre.length() + sphere.radius) * FAR_MARGIN);
      const nearest = toCentre.dot(forward) - sphere.radius;
      cam.near = Math.max(nearest * 0.95, Math.min(NEAR_MIN, cam.far / 2));
    }
    cam.updateProjectionMatrix();
    this.dispatchEvent(new Event('change'));
  }

  // Box (or null to remove it) that near/far keep in range besides the model; it never moves the orbit pivot or a fit.
  setExtraBounds(key, box) {
    if (box && !box.isEmpty()) this._extraBounds.set(key, box.clone());
    else this._extraBounds.delete(key);
    this.resize();
  }

  // Sphere around what is shown plus the extra bounds, or null when all are empty.
  _rangeSphere() {
    const sphere = this._visibleBounds()?.sphere ?? null;
    if (this._extraBounds.size === 0) return sphere;
    const box = sphere ? this._bounds.box.clone() : new THREE.Box3();
    for (const extra of this._extraBounds.values()) box.union(extra);
    return box.getBoundingSphere(new THREE.Sphere());
  }

  // Call when the visible set changes: the box is cached because computing it walks every instance.
  invalidateBounds() {
    this._bounds = null;
  }

  _visibleBounds() {
    if (!this._bounds) {
      const box = this.visibleBox();
      this._bounds = { box, sphere: box.isEmpty() ? null : box.getBoundingSphere(new THREE.Sphere()) };
    }
    return this._bounds.sphere && this._bounds;
  }

  // Where the perspective camera stands to show the whole box, on the side of its centre that `direction` points to.
  _fitPosition(box, direction) {
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, 1e-3);
    const halfFov = THREE.MathUtils.degToRad(this._perspective.fov / 2);
    const distance = radius / Math.sin(Math.min(halfFov, Math.atan(Math.tan(halfFov) * this._aspect())));
    if (direction.lengthSq() < 1e-12) direction.copy(DEFAULT_DIRECTION);
    return direction.normalize().multiplyScalar(distance).add(sphere.center);
  }

  fitBox(box, animate = true) {
    if (box.isEmpty()) return;
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    if (this.is2D) {
      this.setProjection('orthographic');
      this.camera.up.set(0, 1, 0);
      const size = box.getSize(new THREE.Vector3());
      const span = Math.max(size.x, size.y, sphere.radius * 2, 1e-2);
      const center = box.getCenter(new THREE.Vector3());
      const position = new THREE.Vector3(center.x, center.y, box.max.z + span * 2);
      this._set(position, center);
      const aspect = Math.max(this._aspect(), 1e-3);
      const camHalf = Math.max(this.camera.top, 1e-6);
      const needHalf = Math.max(size.y / 2, size.x / (2 * aspect), 1e-4) * 1.06;
      this.camera.zoom = camHalf / needHalf;
      this.resize();
      if (!this._hasSize()) this._unsizedFit = box.clone();
      return;
    }
    const position = this._fitPosition(box, this.camera.position.clone().sub(this.target));
    if (animate) this.animateTo({ position, target: sphere.center });
    else {
      this.camera.zoom = 1;
      this._set(position, sphere.center);
      if (!this._hasSize()) this._unsizedFit = box.clone();
    }
  }

  set2DMode(enabled, box = null, animate = false) {
    const next = !!enabled;
    if (next === this.is2D) {
      if (next && box && !box.isEmpty()) this.fitBox(box, animate);
      return;
    }
    this._stopAnimation();
    if (next) {
      this._saved3D = {
        projection: this.camera.isOrthographicCamera ? 'orthographic' : 'perspective',
        position: this.camera.position.clone(),
        target: this.target.clone(),
        zoom: this.camera.zoom,
        leftButtonMode: this.leftButtonMode,
        unsizedFit: this._unsizedFit, // a 3D fit that waits for a size goes on waiting behind the 2D view
      };
      this.is2D = true;
      this.setProjection('orthographic');
      this.leftButtonMode = 'pan';
      const targetBox = box && !box.isEmpty() ? box : this.visibleBox();
      this.fitBox(targetBox, false);
    } else {
      this.is2D = false;
      this.camera.up.set(0, 0, 1);
      const saved = this._saved3D;
      this._saved3D = null;
      if (saved) {
        this.setProjection(saved.projection);
        this.leftButtonMode = saved.leftButtonMode;
        this.camera.zoom = saved.zoom;
        this._set(saved.position, saved.target);
        this._unsizedFit = saved.unsizedFit; // left 2D before the first size: the 3D fit still waits for it
      } else {
        this.setProjection('perspective');
        this.leftButtonMode = 'orbit';
        const targetBox = box && !box.isEmpty() ? box : this.visibleBox();
        if (!targetBox.isEmpty()) {
          const center = targetBox.getCenter(new THREE.Vector3());
          const radius = Math.max(targetBox.getBoundingSphere(new THREE.Sphere()).radius, 1);
          this._set(center.clone().addScaledVector(DEFAULT_DIRECTION, radius * 2.5), center);
          this.fitBox(targetBox, false);
        }
      }
    }
    this.dispatchEvent(detail('mode2d', { enabled: this.is2D }));
  }

  zoomToBox(box) {
    this.fitBox(box, true);
  }

  resetCameraStyle() {
    this._perspective.fov = this._defaultFov;
    this.camera.up.set(0, 0, 1);
  }

  restoreViewCamera({ position, target, up, fov, orthographicHeight }) {
    const eye = new THREE.Vector3(...position);
    const aim = new THREE.Vector3(...target);
    this.resetCameraStyle();
    if (!up) {
      this.animateTo({ position: eye, target: aim });
      return;
    }
    this._stopAnimation();
    this.camera.up.fromArray(up);
    this._perspective.fov = fov ?? this._defaultFov;
    const distance = Math.max(eye.distanceTo(aim), 1e-6);
    this.camera.zoom = orthographicHeight == null ? 1
      : 2 * distance * Math.tan(THREE.MathUtils.degToRad(this._perspective.fov / 2)) / orthographicHeight;
    this._set(eye, aim);
  }

  // Swings the camera round the target (see interpolateView).
  animateTo({ position, target, zoom = 1, overPole = false }, ms = 400) {
    this._stopAnimation();
    const from = { position: this.camera.position.clone(), target: this.target.clone() };
    const to = { position: position ?? from.position, target: target ?? from.target };
    const fromZoom = this.camera.zoom;
    const interpolate = overPole
      ? poleCrossing(from, to, new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion), this.camera.up)
      : (k) => interpolateView(from, to, k);
    const start = performance.now();
    const step = (now) => {
      const k = Math.min((now - start) / ms, 1);
      const eased = k * k * (3 - 2 * k);
      const r = interpolate(eased);
      if (this.camera.isOrthographicCamera) this.camera.zoom = THREE.MathUtils.lerp(fromZoom, zoom, eased);
      this._set(r.position, r.target, r.up);
      this._animation = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this._animation = requestAnimationFrame(step);
  }

  // True while an animateTo is running.
  get animating() {
    return this._animation !== 0;
  }

  _stopAnimation() {
    cancelAnimationFrame(this._animation);
    this._animation = 0;
  }

  _set(position, target, screenUp) {
    this._unsizedFit = null; // a later camera position replaces the fit
    this.camera.position.copy(position);
    this.target.copy(target);
    if (screenUp) {
      const up = this.camera.up.clone();
      this.camera.up.copy(screenUp);
      this.camera.lookAt(target);
      this.camera.up.copy(up);
    } else this.camera.lookAt(target);
    this.resize();
  }

  _down(e) {
    this._end(); // a release can be lost (focus change, capture stolen); never stay stuck
    this._stopAnimation();
    this.dom.setPointerCapture(e.pointerId);
    e.preventDefault(); // middle button autoscroll
    const mode = e.button === 0 && e.shiftKey ? 'box'
      : e.button === 0 && !this.is2D && this.leftButtonMode === 'orbit' ? 'orbit' : 'pan';
    const point = { x: e.clientX, y: e.clientY };
    let pivot = null;
    if (mode === 'orbit') {
      pivot = this.pick(point.x, point.y);
      if (!pivot) {
        pivot = this._visibleBounds()?.sphere.center.clone() ?? this.target.clone();
      }
    }
    this._drag = { id: e.pointerId, button: e.button, mode, pivot, down: point, last: point, moved: false };
  }

  _anchor(x, y) {
    const point = this.pick(x, y);
    if (point) return point;
    const rect = this.dom.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    return x === cx && y === cy ? null : this.pick(cx, cy);
  }

  _gestureDepth(point, forward) {
    const cam = this.camera;
    const hitDepth = point ? point.clone().sub(cam.position).dot(forward) : 0;
    return Math.max(MIN_VIEW_DISTANCE, cam.position.distanceTo(this.target), hitDepth);
  }

  _move(e) {
    const d = this._drag;
    if (!d || e.pointerId !== d.id) return;
    if (e.buttons === 0) return this._end();
    const point = { x: e.clientX, y: e.clientY };
    if (!d.moved && isClick(d.down, point)) return;
    d.moved = true;
    const dx = point.x - d.last.x;
    const dy = point.y - d.last.y;
    d.last = point;
    if (d.mode === 'box') this._drawRect(d.down, point);
    else if (d.mode === 'orbit') {
      const r = orbit(this.camera.position, this.target, d.pivot, dx, dy, ORBIT_SPEED);
      this._set(r.position, r.target);
    } else this._pan(dx, dy);
  }

  _pan(dx, dy) {
    const cam = this.camera;
    const height = Math.max(this.dom.clientHeight, 1);
    if (cam.isPerspectiveCamera && this._drag.depth === undefined) {
      const { x, y } = this._drag.down;
      this._drag.depth = this._gestureDepth(this._anchor(x, y), cam.getWorldDirection(new THREE.Vector3()));
    }
    const worldPerPixel = cam.isPerspectiveCamera
      ? (2 * this._drag.depth * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) / (height * cam.zoom)
      : (cam.top - cam.bottom) / cam.zoom / height;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    // The model follows the hand, so the camera moves the other way.
    const shift = right.multiplyScalar(-dx * worldPerPixel).addScaledVector(up, dy * worldPerPixel);
    this._set(cam.position.clone().add(shift), this.target.clone().add(shift));
  }

  _up(e) {
    const d = this._drag;
    if (!d || e.pointerId !== d.id || e.button !== d.button) return;
    const point = { x: e.clientX, y: e.clientY };
    this._end();
    if (d.mode === 'box' && d.moved) {
      const rect = {
        x: Math.min(d.down.x, point.x), y: Math.min(d.down.y, point.y),
        width: Math.abs(point.x - d.down.x), height: Math.abs(point.y - d.down.y),
      };
      const mode = boxSelectMode(d.down.x, point.x);
      this.dispatchEvent(detail('boxselect', { rect, mode, ctrl: e.ctrlKey, shift: e.shiftKey }));
    } else if (!d.moved && d.button === 0) {
      this.dispatchEvent(detail('click', { x: point.x, y: point.y, button: 0, ctrl: e.ctrlKey, shift: e.shiftKey }));
    } else if (!d.moved && d.button === 2) {
      this.dispatchEvent(detail('contextmenu', { x: point.x, y: point.y }));
    }
  }

  // Chromium drops the capture when a second button is released mid-drag while the first is still held: keep going.
  _lostCapture(e) {
    if (this._drag && e.buttons) this.dom.setPointerCapture(this._drag.id);
    else this._end();
  }

  _end() {
    this._drag = null;
    this._overlay?.remove();
    this._overlay = null;
  }

  _drawRect(a, b) {
    if (!this._overlay) {
      this._overlay = document.createElement('div');
      Object.assign(this._overlay.style, {
        position: 'fixed', pointerEvents: 'none', border: '1px solid #2563eb', background: 'rgba(37,99,235,0.12)',
      });
      (this.dom.parentElement ?? document.body).appendChild(this._overlay);
    }
    // Solid border for window (left to right), dashed for crossing.
    Object.assign(this._overlay.style, {
      borderStyle: boxSelectMode(a.x, b.x) === 'window' ? 'solid' : 'dashed',
      left: `${Math.min(a.x, b.x)}px`, top: `${Math.min(a.y, b.y)}px`,
      width: `${Math.abs(b.x - a.x)}px`, height: `${Math.abs(b.y - a.y)}px`,
    });
  }

  _wheel(e) {
    e.preventDefault();
    if (e.deltaY === 0) return; // a horizontal swipe or Shift+wheel does not zoom
    this._stopAnimation();
    const factor = wheelZoomFactor(e.deltaY, e.deltaMode, this.dom.clientHeight);
    const cam = this.camera;
    const distance = cam.position.distanceTo(this.target);
    // Beyond this scale the model is only a few pixels wide and pan/zoom stop being useful.
    const radius = this._visibleBounds()?.sphere.radius ?? 0;
    const maxDistance = MAX_VIEW_RADII * Math.max(radius, 1e-3);
    if (cam.isOrthographicCamera) {
      const { left, top, width, height } = this.dom.getBoundingClientRect();
      if (!width || !height) return;
      const zoom = THREE.MathUtils.clamp(cam.zoom / factor, Math.max(1e-6, Math.min(cam.zoom, distance / maxDistance)), 1e6);
      if (zoom === cam.zoom) return;
      // Translate in the view plane by the change in the cursor offset. Depth and the pivot distance stay fixed.
      const shift = new THREE.Vector3(
        (2 * (e.clientX - left) / width - 1) * cam.right,
        (1 - 2 * (e.clientY - top) / height) * cam.top,
        0,
      ).multiplyScalar(1 / cam.zoom - 1 / zoom).applyQuaternion(cam.quaternion);
      cam.zoom = zoom;
      this._set(cam.position.clone().add(shift), this.target.clone().add(shift));
      return;
    }
    // One pick per animation frame: notches arriving within a frame zoom towards the same point.
    if (!this._wheelPick) {
      this._wheelPick = { point: this._anchor(e.clientX, e.clientY) };
      requestAnimationFrame(() => (this._wheelPick = null));
    }
    const forward = cam.getWorldDirection(new THREE.Vector3());
    const depth = this._gestureDepth(this._wheelPick.point, forward);
    if (!Number.isFinite(depth)) return;
    const minimum = Math.min(NEAR_MIN, Math.max(MIN_VIEW_DISTANCE, radius));
    const boundedFactor = THREE.MathUtils.clamp(depth * factor, minimum, Math.max(depth, maxDistance)) / depth;
    if (boundedFactor === 1) return;
    // Keep the cursor anchor while moving a stale target back to the depth of the model.
    const target = cam.position.clone().addScaledVector(forward, depth);
    const point = this._wheelPick.point;
    const anchor = point && point.clone().sub(cam.position).dot(forward) >= minimum ? point : target;
    const r = zoomTowards(cam.position, target, anchor, boundedFactor);
    this._set(r.position, r.target);
  }
}
