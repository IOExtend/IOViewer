import * as THREE from 'three';
import { gridPoints } from '../data.js';
import { MAX_PITCH, isClick, orbit, wheelZoomFactor, zoomTravel, boxSelectMode, interpolateView, poleCrossing } from './math.js';

const ORBIT_SPEED = 0.005; // radians per pixel
const DEFAULT_DIRECTION = new THREE.Vector3(1, -1, 0.8).normalize();
const NEAR_MIN = 0.01; // metres
const MAX_VIEW_RADII = 20; // farthest zoom out: the model is still a visible part of the view
// Shortest working distance, zoom step per notch and fitted radius, in metres; less in models smaller than a room.
const MIN_DEPTH = 1;
const MIN_ZOOM_STEP = 0.05;
const MIN_FIT_RADIUS = 0.25;
const SEARCH = [17, 9]; // columns and rows of the picks that look for what is in view without a `near`; odd, to try its centre
const MIN_SHARE = 0.02; // of the view that must still show something behind a surface for a zoom to go through it
const ZOOM_BURST = 500; // ms: notches closer together than this zoom towards one point
const DOUBLE_CLICK = 400; // ms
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

// Navisworks-style camera: left drag orbits (or pans), middle/right drag pans, Shift+middle drag orbits, a double middle
// click fits the model, wheel zooms to the cursor. On a touch screen one finger acts as the left button, two pan and zoom.
// Pointer coordinates in events and in `pick(x, y)` are client pixels; `pick` returns a Vector3 or null.
// `near(x, y, share)` gives the point in view nearest to a client point, or null when nothing, or less than that share of the
// view, shows something; without it, picks look for one.
// `visibleBox()` gives the box of what is shown; it drives the orbit pivot fallback and near/far.
// `selectionBox()`, set by the owner of the selection, gives the box of what is selected, or null.
// setExtraBounds(key, box) adds overlay boxes (grids, a measurement) that near/far must also cover.
export class NavigationControls extends EventTarget {
  constructor(camera, dom, { pick = () => null, near = null, visibleBox = () => new THREE.Box3() } = {}) {
    super();
    this.dom = dom;
    this.pick = pick;
    this.near = near;
    this.visibleBox = visibleBox;
    this.selectionBox = () => null;
    this.target = new THREE.Vector3();
    this.leftButtonMode = 'orbit';
    this.is2D = false;
    this._saved3D = null;
    this._perspective = camera;
    this._defaultFov = camera.fov;
    this._orthographic = new THREE.OrthographicCamera(-1, 1, 1, -1);
    this.camera = camera;
    this._drag = null;
    this._touches = new Map(); // pointerId -> client point of the fingers down
    this._zoom = null; // the running zoom burst: { x, y, time, eye, anchor, limit }
    this._middleClick = null; // { point, time } of the last middle click
    this._leftClick = null; // { point, time } of the last left click: a second one in place is a double click
    this._destination = null; // where the running animation ends: { position, target }
    this._animation = 0;
    this._overlay = null;
    this._bounds = null;
    this._extraBounds = new Map(); // key -> Box3
    this._unsizedFit = null; // Box3 fitted while the canvas had no size
    dom.style.touchAction = 'none';
    dom.addEventListener('pointerdown', (e) => this._down(e));
    dom.addEventListener('pointermove', (e) => this._move(e));
    dom.addEventListener('pointerup', (e) => this._up(e));
    dom.addEventListener('pointercancel', (e) => (this._touches.delete(e.pointerId), this._forgetClicks(), this._startPinch()));
    dom.addEventListener('lostpointercapture', (e) => this._lostCapture(e));
    window.addEventListener('blur', () => (this._touches.clear(), this._forgetClicks(), this._end()));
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
    this.endZoomBurst(); // the two projections keep different things in place
    next.position.copy(previous.position);
    if (previous.isOrthographicCamera && previous.zoom !== 1) {
      // Zoomed meanwhile: match the apparent scale of what the view shows. Otherwise the camera stays where it is.
      const offset = previous.position.clone().sub(this.target).divideScalar(previous.zoom);
      if (!this.is2D) this.target.copy(this._viewPoint());
      next.position.copy(this.target).add(offset);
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

  // Call when the visible set changes: the box is cached because computing it walks every instance. A zoom burst ends
  // with it: its anchor may be hidden now.
  invalidateBounds() {
    this._bounds = null;
    this.endZoomBurst();
  }

  // Call when the section planes change: a burst's anchor may be cut away now, so the next notch picks afresh.
  endZoomBurst() {
    this._zoom = null;
  }

  _visibleBounds() {
    if (!this._bounds) {
      const box = this.visibleBox();
      this._bounds = { box, sphere: box.isEmpty() ? null : box.getBoundingSphere(new THREE.Sphere()) };
    }
    return this._bounds.sphere && this._bounds;
  }

  // A length for the model at hand: `metres`, or `share` of the radius of what is shown when that is less.
  _scaled(metres, share) {
    return Math.min(metres, Math.max((this._visibleBounds()?.sphere.radius ?? Infinity) * share, 1e-6));
  }

  _viewDepth(point) {
    return point.clone().sub(this.camera.position).dot(this.camera.getWorldDirection(new THREE.Vector3()));
  }

  // The point seen at a client point or, over empty space, the one in view nearest to it; null when nothing is in view.
  // `hit` is what a pick there gave, when it is already known.
  _seenNear(x, y, hit = this.pick(x, y)) {
    if (hit || this.near) return hit ?? this.near(x, y);
    const { left, top, width, height } = this.dom.getBoundingClientRect();
    const [columns, rows] = SEARCH;
    const points = Array.from({ length: columns * rows }, (_, i) =>
      [left + (((i % columns) + 0.5) * width) / columns, top + ((Math.floor(i / columns) + 0.5) * height) / rows]);
    points.sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y));
    for (const point of points) {
      const seen = this.pick(...point);
      if (seen) return seen;
    }
    return null;
  }

  // The view depth to work at where nothing is seen: that of the target, kept between a length that still gets one somewhere
  // in a model of this size and the far side of the model.
  _emptyDepth() {
    const sphere = this._visibleBounds()?.sphere;
    const farthest = sphere ? sphere.center.distanceTo(this.camera.position) + sphere.radius : Infinity;
    return Math.max(Math.min(this.camera.position.distanceTo(this.target), farthest),
      this._scaled(MIN_DEPTH, 1 / 20), (sphere?.radius ?? 0) / 100);
  }

  // The point on the axis of the view at the depth of what its centre shows; without `look`, where nothing is seen.
  _viewPoint(look = true) {
    const cam = this.camera;
    const rect = this.dom.getBoundingClientRect();
    const seen = look ? this._seenNear(rect.left + rect.width / 2, rect.top + rect.height / 2) : null;
    const depth = seen ? this._viewDepth(seen) : 0;
    return cam.position.clone().addScaledVector(cam.getWorldDirection(new THREE.Vector3()), depth > 0 ? depth : this._emptyDepth());
  }

  // What an orbit turns about, the first that applies: the centre of the selection, the point under the client point `at`,
  // the centre of the model in view, what is seen near `at`, the centre of the model ahead, the view point. A centre counts
  // while the camera is outside it, and the model's while it is seen from some distance: turning about it from inside would
  // turn the camera, not the object, and from the edge of a large site it would sweep the camera away.
  _pivot(at) {
    const eye = this.camera.position;
    this.camera.updateMatrixWorld();
    const inView = (p) => {
      const ndc = p.clone().project(this.camera);
      return Math.abs(ndc.x) <= 1 && Math.abs(ndc.y) <= 1 && Math.abs(ndc.z) <= 1;
    };
    const selected = this.selectionBox();
    if (selected && !selected.isEmpty() && !selected.containsPoint(eye)) {
      const centre = selected.getCenter(new THREE.Vector3());
      if (inView(centre)) return centre;
    }
    const hit = at && this.pick(at.x, at.y);
    if (hit) return hit;
    const sphere = this._visibleBounds()?.sphere;
    const centre = sphere && eye.distanceTo(sphere.center) > 1.5 * sphere.radius && this._viewDepth(sphere.center) > 0 ? sphere.center.clone() : null;
    if (centre && inView(centre)) return centre;
    return (at && this._seenNear(at.x, at.y, null)) ?? centre ?? this._viewPoint(!at);
  }

  // Where the perspective camera stands to show the whole box, on the side of its centre that `direction` points to.
  _fitPosition(box, direction) {
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, this._scaled(MIN_FIT_RADIUS, 1), 1e-3);
    const halfFov = THREE.MathUtils.degToRad(this._perspective.fov / 2);
    const distance = radius / Math.sin(Math.min(halfFov, Math.atan(Math.tan(halfFov) * this._aspect())));
    if (direction.lengthSq() < 1e-12) direction.copy(DEFAULT_DIRECTION);
    return direction.normalize().multiplyScalar(distance).add(sphere.center);
  }

  // View of the whole box from `direction` (from the box to the camera), for animateTo.
  fitView(box, direction) {
    return { position: this._fitPosition(box, direction.clone()), target: box.getBoundingSphere(new THREE.Sphere()).center };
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
      // Above everything shown, not just above the box: what is higher must not fall behind the camera.
      const top = Math.max(box.max.z, this._visibleBounds()?.box.max.z ?? -Infinity);
      const position = new THREE.Vector3(center.x, center.y, top + span * 2);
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
      this.camera.up.set(0, 0, 1);
      const saved = this._saved3D;
      this._saved3D = null;
      if (saved) this.setProjection(saved.projection); // still in 2D: what the plan shows is not what the saved view is about
      this.is2D = false;
      if (saved) {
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

  // Swings the camera round the target (see interpolateView). A picture that is rolled at the start, by a saved view or by a
  // turn over a pole that this one replaces, becomes upright on the way.
  animateTo({ position, target, zoom = 1, overPole = false }, ms = 400) {
    cancelAnimationFrame(this._animation);
    const from = { position: this.camera.position.clone(), target: this.target.clone() };
    const to = { position: position ?? from.position, target: target ?? from.target };
    const fromZoom = this.camera.zoom;
    const interpolate = overPole
      ? poleCrossing(from, to, new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion), this.camera.up)
      : (k) => interpolateView(from, to, k);
    const roll = overPole ? 0 : this._rollFrom(interpolate(0));
    this._destination = { position: to.position.clone(), target: to.target.clone(), zoom };
    const start = performance.now();
    const step = (now) => {
      const k = Math.min((now - start) / ms, 1);
      const eased = k * k * (3 - 2 * k);
      const r = interpolate(eased);
      if (this.camera.isOrthographicCamera) this.camera.zoom = THREE.MathUtils.lerp(fromZoom, zoom, eased);
      this._set(r.position, r.target, r.up, roll * (1 - eased));
      this._animation = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this._land = overPole || roll ? () => step(Infinity) : null;
    this._animation = requestAnimationFrame(step);
  }

  // Angle by which the picture is turned about the view axis against the upright one at `pose`.
  _rollFrom({ position, target }) {
    const upright = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(position, target, this.camera.up));
    const { z, w } = upright.invert().multiply(this.camera.quaternion);
    const roll = 2 * Math.atan2(w < 0 ? -z : z, Math.abs(w));
    return Math.abs(roll) < 1e-6 ? 0 : roll;
  }

  // True while an animateTo is running.
  get animating() {
    return this._animation !== 0;
  }

  // The current view, or the one a running animation ends with.
  get destination() {
    return this.animating ? this._destination : { position: this.camera.position, target: this.target, zoom: this.camera.zoom };
  }

  // Stops a running animation where it is, or at its end when the picture is rolled on the way: it would jump upright.
  _stopAnimation() {
    const running = this.animating;
    cancelAnimationFrame(this._animation);
    this._animation = 0;
    if (running) this._land?.();
  }

  _set(position, target, screenUp, roll = 0) {
    this._unsizedFit = null; // a later camera position replaces the fit
    this.camera.position.copy(position);
    this.target.copy(target);
    if (screenUp) {
      const up = this.camera.up.clone();
      this.camera.up.copy(screenUp);
      this.camera.lookAt(target);
      this.camera.up.copy(up);
    } else this.camera.lookAt(target);
    if (roll) this.camera.rotateZ(roll);
    this.resize();
  }

  // A pan or a zoom: moves the eye and the target together, or along the view axis, and leaves the picture turned as it is.
  _shift(position, target) {
    this._unsizedFit = null; // a later camera position replaces the fit
    this.camera.position.copy(position);
    this.target.copy(target);
    this.resize();
  }

  // Turns the picture about the view axis by `angle` radians, counterclockwise seen from the camera, over `ms`: eye,
  // target and zoom stay, so what is seen keeps its place in depth. Ends the running animation first.
  animateRoll(angle, ms = 400) {
    this._stopAnimation();
    this.endZoomBurst(); // the same pixel sees a different part of the model after the turn
    const cam = this.camera;
    const eye = cam.position.clone();
    const target = this.target.clone();
    const axis = eye.clone().sub(target).normalize(); // towards the camera
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); // the picture's up
    this._destination = { position: eye, target, zoom: cam.zoom };
    const start = performance.now();
    const step = (now) => {
      const k = Math.min((now - start) / ms, 1);
      const eased = k * k * (3 - 2 * k);
      this._set(eye, target, up.clone().applyAxisAngle(axis, angle * eased));
      this._animation = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this._land = () => step(Infinity); // what comes next keeps the turn, so it must not stop part way
    this._animation = requestAnimationFrame(step);
  }

  // Puts the camera back upright (+Z up) before an orbit: a saved view may be rolled or look straight down, where turning
  // about +Z has no pitch axis. The heading on the screen stays.
  level() {
    const cam = this.camera;
    const forward = cam.getWorldDirection(new THREE.Vector3());
    const vertical = Math.abs(forward.z) > Math.sin(MAX_PITCH) + 1e-9;
    if (!vertical && cam.up.x === 0 && cam.up.y === 0 && cam.up.z > 0) return;
    const position = cam.position.clone();
    if (vertical) {
      const pole = Math.sign(forward.z);
      const side = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion).multiplyScalar(pole).setZ(0).normalize();
      const distance = position.distanceTo(this.target);
      position.copy(this.target).addScaledVector(side, distance * Math.cos(MAX_PITCH));
      position.z -= pole * distance * Math.sin(MAX_PITCH);
    }
    cam.up.set(0, 0, 1);
    this._set(position, this.target.clone());
  }

  // Gets ready for an orbit by orbitBy and returns its pivot, for a press at the client point `at` when it is given.
  beginOrbit(at = null) {
    this._stopAnimation();
    this.level();
    const pivot = this._pivot(at); // picked on the picture that was pressed
    this._set(this.camera.position.clone(), this.target.clone()); // a turned picture is upright before the pivot is marked
    return pivot;
  }

  // Turns the view about `pivot` by a drag of (dx, dy) pixels; also used by the view cube.
  orbitBy(dx, dy, pivot, speed = ORBIT_SPEED) {
    const r = orbit(this.camera.position, this.target, pivot, dx, dy, speed);
    this._set(r.position, r.target);
  }

  _down(e) {
    const point = { x: e.clientX, y: e.clientY };
    if (e.pointerType === 'touch') {
      if (e.isPrimary) this._touches.clear(); // the first finger: a lost release must not count as a second one
      this._touches.set(e.pointerId, point);
    }
    this._stopAnimation();
    this.dom.setPointerCapture(e.pointerId);
    e.preventDefault(); // middle button autoscroll
    if (this._startPinch()) return;
    const mode = e.button === 0 && e.shiftKey ? 'box'
      : !this.is2D && (e.button === 0 ? this.leftButtonMode === 'orbit' : e.button === 1 && e.shiftKey) ? 'orbit' : 'pan';
    this._drag = { id: e.pointerId, button: e.button, mode, pivot: null, down: point, last: point, moved: false };
  }

  _move(e) {
    const d = this._drag;
    const point = { x: e.clientX, y: e.clientY };
    if (this._touches.has(e.pointerId)) this._touches.set(e.pointerId, point);
    if (d?.mode === 'pinch') return this._movePinch(d);
    if (!d || e.pointerId !== d.id) return;
    if (e.buttons === 0) return this._end();
    if (!d.moved && isClick(d.down, point)) return;
    if (!d.moved) this._forgetClicks(); // a drag is no click: it cancels a pending pair (double click, middle fit)
    d.moved = true;
    const dx = point.x - d.last.x;
    const dy = point.y - d.last.y;
    const from = d.last;
    d.last = point;
    if (d.mode === 'box') this._drawRect(d.down, point);
    else if (d.mode === 'orbit') {
      if (!d.pivot) {
        d.pivot = this.beginOrbit(d.down);
        this._markPivot(d.pivot);
      }
      this.orbitBy(dx, dy, d.pivot);
    } else {
      d.depth ??= this._depthAt(from.x, from.y);
      this._pan(dx, dy, d.depth);
    }
  }

  // View depth of what is seen at a client point or near it.
  _depthAt(x, y) {
    if (this.camera.isOrthographicCamera) return 0; // its scale does not depend on depth
    const seen = this._seenNear(x, y);
    const depth = seen ? this._viewDepth(seen) : NaN;
    // A picked point's depth is used as it is, however close: the floor only stands in for a missing or unusable one.
    if (depth > 0 && Number.isFinite(depth)) return depth;
    return Math.max(this._emptyDepth(), this._scaled(MIN_ZOOM_STEP, 1 / 200));
  }

  // Ends what was going on (a release can be lost to a focus change or a stolen capture: never stay stuck) and, while two or
  // more fingers are down, goes on with the first two.
  _startPinch() {
    this._end();
    if (this._touches.size < 2) return false;
    this._forgetClicks(); // two fingers between two taps make them no double tap
    this._drag = { mode: 'pinch', ...this._pinch() };
    return true;
  }

  _pinch() {
    const [a, b] = this._touches.values();
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, spread: Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1) };
  }

  // Two fingers: the model follows their midpoint and scales with their spread about what the wheel would zoom to.
  _movePinch(d) {
    const { x, y, spread } = this._pinch();
    const floor = this._scaled(MIN_ZOOM_STEP, 1 / 200);
    if (this.camera.isPerspectiveCamera && !(d.anchor && this._viewDepth(d.anchor) > floor)) d.anchor = this._zoomAnchor(d.x, d.y);
    // Orthographic: zoom about what is nearest the previous midpoint; the pan then brings it under the new one.
    else if (this.camera.isOrthographicCamera) d.anchor = this._seenNear(d.x, d.y); // see _zoomAt
    this._pan(x - d.x, y - d.y, d.anchor && this.camera.isPerspectiveCamera ? Math.max(this._viewDepth(d.anchor), floor) : 0);
    this._zoomAt(x, y, d.spread / spread, d.anchor);
    Object.assign(d, { x, y, spread });
  }

  // Moves the view so that the model at view depth `depth` follows the hand.
  _pan(dx, dy, depth) {
    const cam = this.camera;
    const height = Math.max(this.dom.clientHeight, 1);
    const worldPerPixel = cam.isPerspectiveCamera
      ? (2 * depth * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) / (height * cam.zoom)
      : (cam.top - cam.bottom) / cam.zoom / height;
    // The model follows the hand, so the camera moves the other way.
    const across = new THREE.Vector3(-dx * worldPerPixel, 0, 0).applyQuaternion(cam.quaternion);
    const along = new THREE.Vector3(0, dy * worldPerPixel, 0).applyQuaternion(cam.quaternion);
    const shift = [across.clone().add(along), across, along].find((s) => s.lengthSq() > 0 && !this._losesModel(s));
    if (shift) this._shift(cam.position.clone().add(shift), this.target.clone().add(shift));
  }

  // True when moving the camera by `shift` takes the model out of the view, or out of the view without a margin of a tenth
  // on each side, so that what stays is enough to see.
  _losesModel(shift) {
    const bounds = this._visibleBounds();
    if (!bounds) return false;
    const cam = this.camera;
    cam.updateMatrixWorld();
    const moved = bounds.box.clone().translate(shift.clone().negate());
    return [0.8, 1].some((share) => {
      const frustum = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().makeScale(1 / share, 1 / share, 1)
        .multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse));
      return frustum.intersectsBox(bounds.box) && !frustum.intersectsBox(moved);
    });
  }

  // A dot where the orbit turns about; the pivot keeps its place on the screen during the drag.
  _markPivot(pivot) {
    this._overlay?.remove();
    this._overlay = null;
    this.camera.updateMatrixWorld();
    const ndc = pivot.clone().project(this.camera);
    if (Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1 || Math.abs(ndc.z) > 1) return;
    const { left, top, width, height } = this.dom.getBoundingClientRect();
    this._overlay = document.createElement('div');
    Object.assign(this._overlay.style, {
      position: 'fixed', pointerEvents: 'none', width: '8px', height: '8px', margin: '-6px', borderRadius: '50%',
      border: '2px solid #fff', background: '#2563eb', boxShadow: '0 0 3px #000',
      left: `${left + ((ndc.x + 1) / 2) * width}px`, top: `${top + ((1 - ndc.y) / 2) * height}px`,
    });
    (this.dom.parentElement ?? document.body).appendChild(this._overlay);
  }

  _up(e) {
    const d = this._drag;
    if (this._touches.delete(e.pointerId) && d?.mode === 'pinch') return this._startPinch(); // a finger left alone does nothing more
    if (!d || e.pointerId !== d.id || e.button !== d.button) return;
    const point = { x: e.clientX, y: e.clientY };
    this._end();
    // A double click and a middle fit are two clicks in a row: a click of another button starts them over.
    if (!d.moved && d.button !== 0) this._leftClick = null;
    if (!d.moved && d.button !== 1) this._middleClick = null;
    if (d.mode === 'box' && d.moved) {
      const rect = {
        x: Math.min(d.down.x, point.x), y: Math.min(d.down.y, point.y),
        width: Math.abs(point.x - d.down.x), height: Math.abs(point.y - d.down.y),
      };
      const mode = boxSelectMode(d.down.x, point.x);
      this.dispatchEvent(detail('boxselect', { rect, mode, ctrl: e.ctrlKey, shift: e.shiftKey }));
    } else if (!d.moved && d.button === 0) {
      this.dispatchEvent(detail('click', { x: point.x, y: point.y, button: 0, ctrl: e.ctrlKey, shift: e.shiftKey }));
      const last = this._leftClick;
      const again = last && isClick(last.point, point) && e.timeStamp - last.time < DOUBLE_CLICK;
      this._leftClick = again ? null : { point, time: e.timeStamp };
      if (again) this.dispatchEvent(detail('dblclick', { x: point.x, y: point.y }));
    } else if (!d.moved && d.button === 2) {
      this.dispatchEvent(detail('contextmenu', { x: point.x, y: point.y }));
    } else if (!d.moved && d.button === 1) {
      const last = this._middleClick;
      const again = last && isClick(last.point, point) && e.timeStamp - last.time < DOUBLE_CLICK;
      this._middleClick = again ? null : { point, time: e.timeStamp };
      if (again) this.fitBox(this.visibleBox());
    }
  }

  // Chromium drops the capture when a second button is released mid-drag while the first is still held: keep going.
  _lostCapture(e) {
    if (this._drag?.mode === 'pinch' && this._touches.size > 1) return; // the capture of a finger lifted earlier
    if (this._drag && this._drag.id !== undefined && e.buttons) this.dom.setPointerCapture(this._drag.id);
    else this._end();
  }

  _end() {
    this._drag = null;
    this._overlay?.remove();
    this._overlay = null;
  }

  // A drag or an interrupted gesture is no click: a pending double click or middle fit starts over.
  _forgetClicks() {
    this._leftClick = null;
    this._middleClick = null;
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
    const { deltaMode } = e; // before deltaY: Firefox reports lines only to a page that asks for the mode first
    if (e.deltaY === 0) return; // a horizontal swipe or Shift+wheel does not zoom
    this._stopAnimation();
    this._forgetClicks(); // the next click starts afresh, or it would undo the zoom with a double click
    this._zoomAt(e.clientX, e.clientY, wheelZoomFactor(e.deltaY, deltaMode, this.dom.clientHeight, e.ctrlKey));
    const d = this._drag;
    if (d?.mode === 'pan') d.depth = undefined; // the rest of a pan follows what is now under the cursor
    if (d?.mode === 'orbit' && d.pivot) this._markPivot(d.pivot);
  }

  // Point at view depth `depth` under a client point of the perspective view.
  _cursorPoint(x, y, depth) {
    const cam = this.camera;
    const { left, top, width, height } = this.dom.getBoundingClientRect();
    const slope = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / cam.zoom;
    return new THREE.Vector3(((2 * (x - left)) / width - 1) * slope * cam.aspect, (1 - (2 * (y - top)) / height) * slope, -1)
      .multiplyScalar(depth).applyQuaternion(cam.quaternion).add(cam.position);
  }

  // What a zoom at a client point moves towards: the point there or, over empty space, the point in view nearest to it. It
  // keeps its place on the screen, so the zoom cannot end with nothing in view. With nothing in view it is the model's centre.
  _zoomAnchor(x, y) {
    const seen = this._seenNear(x, y);
    if (seen && this._viewDepth(seen) > 0) return seen;
    const sphere = this._visibleBounds()?.sphere;
    const depth = this._emptyDepth();
    const nearest = sphere?.containsPoint(this.camera.position) ? depth : 0; // around the camera the centre may be at its feet
    return sphere && this._viewDepth(sphere.center) > nearest ? sphere.center.clone() : this._cursorPoint(x, y, depth);
  }

  // What is seen near a client point just behind a surface passed in the direction `way`, or null when there is hardly
  // anything to see there or behind the next metre of surfaces: the far side of a slab is no reason to go into the slab.
  _beyond(x, y, way) {
    const seen = this.near(x, y, MIN_SHARE);
    const cam = this.camera;
    const [eye, target] = [cam.position.clone(), this.target.clone()];
    const { left, top, width, height } = this.dom.getBoundingClientRect();
    let something = seen;
    for (let ahead = this._scaled(MIN_DEPTH, 1 / 20), i = 0; something && i < 8; i++) {
      cam.updateMatrixWorld();
      const ndc = cam.position.clone().add(way).project(cam);
      const hit = this.pick(left + ((ndc.x + 1) / 2) * width, top + ((1 - ndc.y) / 2) * height);
      const step = hit ? hit.distanceTo(cam.position) + 2 * cam.near : Infinity;
      if (step > ahead) break;
      ahead -= step;
      this._shift(cam.position.clone().addScaledVector(way, step), this.target.clone().addScaledVector(way, step));
      something = this.near(x, y, MIN_SHARE);
    }
    if (!cam.position.equals(eye)) this._shift(eye, target);
    return something && seen;
  }

  // Scales the view by 1 / `factor` at a client point. In perspective the camera moves towards `anchor`, by default what is
  // there. Notches in quick succession keep their anchor: it stays under the cursor, so a thin object cannot be lost to
  // the background half way, and the model is picked once.
  _zoomAt(x, y, factor, anchor = null) {
    const cam = this.camera;
    const sphere = this._visibleBounds()?.sphere;
    const maxDistance = MAX_VIEW_RADII * Math.max(sphere?.radius ?? 0, 1e-3);
    if (cam.isOrthographicCamera) {
      const { left, top, width, height } = this.dom.getBoundingClientRect();
      if (!width || !height) return;
      const distance = cam.position.distanceTo(this.target);
      const zoom = THREE.MathUtils.clamp(cam.zoom / factor, Math.max(1e-6, Math.min(cam.zoom, distance / maxDistance)), 1e6);
      if (zoom === cam.zoom) return;
      // The anchor keeps its place on the screen, so the zoom cannot leave the view empty. A pinch brings one. For the
      // wheel it is what is in view nearest to the cursor over empty space, and otherwise the cursor's own place. Notches
      // in quick succession keep it, so the view is searched once.
      const now = performance.now();
      let burst = this._zoom;
      if (!anchor && !(burst && now - burst.time < ZOOM_BURST && isClick(burst, { x, y }) && burst.eye.equals(cam.position))) {
        burst = { x, y, anchor: this.pick(x, y) ? null : this._seenNear(x, y, null) };
      }
      const held = anchor ?? burst.anchor;
      let at = { x, y };
      if (held) {
        cam.updateMatrixWorld();
        const ndc = held.clone().project(cam);
        at = { x: left + ((ndc.x + 1) / 2) * width, y: top + ((1 - ndc.y) / 2) * height };
      }
      // Translate in the view plane by the change in the cursor offset. Depth and the pivot distance stay fixed.
      const shift = new THREE.Vector3(
        (2 * (at.x - left) / width - 1) * cam.right,
        (1 - 2 * (at.y - top) / height) * cam.top,
        0,
      ).multiplyScalar(1 / cam.zoom - 1 / zoom).applyQuaternion(cam.quaternion);
      cam.zoom = zoom;
      this._shift(cam.position.clone().add(shift), this.target.clone().add(shift));
      if (!anchor) this._zoom = { ...burst, time: now, eye: cam.position.clone() };
      return;
    }
    if (factor === 1) return;
    const now = performance.now();
    let burst = this._zoom;
    if (burst?.last && factor < 1 && now - burst.time < ZOOM_BURST && isClick(burst, { x, y }) && burst.eye.equals(cam.position)) {
      burst.time = now;
      return;
    }
    const running = burst && !burst.last && now - burst.time < ZOOM_BURST && isClick(burst, { x, y }) && burst.eye.equals(cam.position);
    if (anchor) burst = { x, y, anchor, limit: Infinity };
    else if (!running) burst = { x, y, anchor: this._zoomAnchor(x, y), limit: Infinity };
    else if (!burst.anchor) {
      // Past a surface the next one may be the horizon: the same turn of the wheel gathers speed towards it, not at once.
      burst = { x, y, anchor: this._zoomAnchor(x, y), limit: 10 * this._scaled(MIN_DEPTH, 1 / 20) };
    }
    const way = burst.anchor.clone().sub(cam.position);
    const distance = way.length();
    if (!(distance > 0) || !Number.isFinite(distance)) return;
    let travel = zoomTravel(Math.min(distance, burst.limit), factor, this._scaled(MIN_ZOOM_STEP, 1 / 200));
    way.divideScalar(distance);
    const start = { position: cam.position.clone(), target: this.target.clone() };
    const position = cam.position.clone().addScaledVector(way, travel);
    if (sphere) {
      const from = cam.position.distanceTo(sphere.center);
      const to = position.distanceTo(sphere.center);
      const limit = Math.max(maxDistance, from);
      if (to > limit) {
        travel *= (limit - from) / (to - from);
        position.copy(cam.position).addScaledVector(way, travel);
      }
    }
    // The target follows to the depth of the anchor, straight ahead: what the view is about is what was zoomed to.
    const forward = cam.getWorldDirection(new THREE.Vector3());
    const depth = Math.max(burst.anchor.clone().sub(position).dot(forward), this._scaled(MIN_DEPTH, 1 / 20));
    this._shift(position, position.clone().addScaledVector(forward, depth));
    if (this._viewDepth(burst.anchor) <= cam.near) { // passed, or so close that it is cut away
      const next = this.near ? this._beyond(x, y, way) : this._seenNear(x, y);
      // Behind the last surface the view would be all but empty: stay in front of it. Only `near` can tell, picks miss things.
      if (this.near && !next && factor < 1) {
        this._shift(start.position, start.target);
        this._zoom = { ...burst, last: true, time: now, eye: start.position };
        return;
      }
      burst.anchor = null; // passed it: the view is about what comes next
      if (next) this._shift(position, position.clone().addScaledVector(forward, Math.max(this._viewDepth(next), this._scaled(MIN_DEPTH, 1 / 20))));
    }
    this._zoom = { ...burst, last: false, limit: burst.limit * Math.max(factor, 1 / factor), time: now, eye: position };
  }
}
