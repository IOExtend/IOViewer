import * as THREE from 'three';
import { t } from '../i18n.js';
import { el, iconButton } from '../ui/dom.js';
import { icons } from '../ui/icons.js';
import { isClick } from './math.js';

const Z = new THREE.Vector3(0, 0, 1);
// Face normals of the cube = view directions from the target to the camera (Z up; "front" looks along +Y).
const FACES = {
  right: new THREE.Vector3(1, 0, 0),
  left: new THREE.Vector3(-1, 0, 0),
  back: new THREE.Vector3(0, 1, 0),
  front: new THREE.Vector3(0, -1, 0),
  top: new THREE.Vector3(0, 0, 1),
  bottom: new THREE.Vector3(0, 0, -1),
};
// Upright direction of each label: side faces read with +Z up, top and bottom as seen from the front.
const LABEL_UP = { right: Z, left: Z, back: Z, front: Z, top: FACES.back, bottom: FACES.front };
const INNER = 0.6; // a hit farther than this from the centre along an axis also takes that axis' face (edge/corner)
const ALIGNED = THREE.MathUtils.degToRad(1);
const POLE_TILT = 0.01; // radians off a pole, as NavigationControls.animateTo keeps it
const SIZE = 120; // CSS px of the cube canvas
const DRAG_SPEED = 0.02; // radians per pixel of a drag on the cube
const STEP = Math.PI / 4; // arrows from a view between faces stop at multiples of this
const HALF = 1.75; // half size of the cube camera's view; the cube's half diagonal is sqrt(3)

// Direction from the target to the camera for a region: a face ('front'), an edge ('front-right') or a corner
// ('top-front-right'); edges and corners are the normalized sum of their faces.
export function viewDirection(region) {
  const names = region.split('-');
  const sum = new THREE.Vector3();
  for (const name of names) {
    if (!Object.hasOwn(FACES, name)) throw new RangeError(`Unknown view cube region: ${region}`);
    sum.add(FACES[name]);
  }
  if (new Set(names).size !== names.length || sum.lengthSq() !== names.length) {
    throw new RangeError(`Unknown view cube region: ${region}`);
  }
  return sum.normalize();
}

// Region under a point of the cube surface (cube spans -1..1): faces in the order vertical, front/back, left/right.
export function regionAt(point) {
  const parts = [];
  if (Math.abs(point.z) >= INNER) parts.push(point.z > 0 ? 'top' : 'bottom');
  if (Math.abs(point.y) >= INNER) parts.push(point.y > 0 ? 'back' : 'front');
  if (Math.abs(point.x) >= INNER) parts.push(point.x > 0 ? 'right' : 'left');
  return parts.join('-');
}

// The face the view (target to camera) looks from, within about one degree; null when between faces.
export function alignedFace(offset, tolerance = ALIGNED) {
  const direction = offset.clone().normalize();
  const limit = Math.cos(tolerance);
  return Object.keys(FACES).find((name) => direction.dot(FACES[name]) >= limit) ?? null;
}

// Side face a view is turned towards: the one nearest to the horizontal part of `offset` (target to camera).
// Ties (a 45 degree heading, or none at all) go to the first of front, right, back, left, so float noise
// cannot flip the choice.
export function headingSide(offset) {
  const flat = new THREE.Vector3(offset.x, offset.y, 0);
  if (flat.lengthSq() < 1e-24) return 'front';
  flat.normalize();
  const sides = ['front', 'right', 'back', 'left'];
  const best = Math.max(...sides.map((name) => flat.dot(FACES[name])));
  return sides.find((name) => flat.dot(FACES[name]) >= best - 1e-9);
}

// View direction for 'top' or 'bottom' from the current `offset`: tilted POLE_TILT towards the heading side,
// so the heading is a face centre (arrows then lead to whole faces) and the camera up (+Z) never degenerates.
export function poleView(pole, offset) {
  const side = FACES[headingSide(offset)];
  return side.clone().multiplyScalar(Math.sin(POLE_TILT)).addScaledVector(FACES[pole], Math.cos(POLE_TILT));
}

// Next multiple of STEP after `angle` in the direction `sign`; an angle within ALIGNED of one counts as on it.
const nextStep = (angle, sign) => (sign > 0 ? Math.floor((angle + ALIGNED) / STEP) + 1 : Math.ceil((angle - ALIGNED) / STEP) - 1) * STEP;

// Next view direction for an arrow.
// - From a face it leads to the face on that side of the screen. The top and bottom keep the heading they are reached with:
//   its side is at the bottom of the screen in a top view and at the top in a bottom view.
// - From a view between faces left/right turn it about +Z and up/down tilt it, to the next multiple of 45 degrees.
export function arrowView(offset, arrow) {
  if (!['left', 'right', 'up', 'down'].includes(arrow)) throw new RangeError(`Unknown arrow: ${arrow}`);
  const face = alignedFace(offset);
  const sideways = arrow === 'left' || arrow === 'right';
  const sign = arrow === 'right' || arrow === 'up' ? 1 : -1;
  if (face) {
    const pole = face === 'top' || face === 'bottom';
    const side = FACES[headingSide(offset)].clone();
    if (sideways) return side.applyAxisAngle(Z, (sign * Math.PI) / 2).round(); // exactly a face normal
    if (!pole) return poleView(arrow === 'up' ? 'top' : 'bottom', offset);
    return (arrow === 'up') === (face === 'top') ? side.negate() : side;
  }
  let azimuth = Math.atan2(offset.y, offset.x);
  let elevation = Math.atan2(offset.z, Math.hypot(offset.x, offset.y));
  if (sideways) azimuth = nextStep(azimuth, sign);
  else elevation = nextStep(elevation, sign);
  if (Math.abs(elevation) >= Math.PI / 2 - ALIGNED) return poleView(elevation > 0 ? 'top' : 'bottom', offset);
  return new THREE.Vector3(Math.cos(elevation) * Math.cos(azimuth), Math.cos(elevation) * Math.sin(azimuth), Math.sin(elevation));
}

// Top or bottom view with its picture turned 90 degrees clockwise or counterclockwise; null from any other view, which
// would lose the upright camera.
export function rollView(offset, clockwise) {
  const face = alignedFace(offset);
  if (face !== 'top' && face !== 'bottom') return null;
  return poleView(face, offset).applyAxisAngle(Z, clockwise === (face === 'top') ? Math.PI / 2 : -Math.PI / 2);
}

function labelTexture(text, fontFamily) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const g = canvas.getContext('2d');
  g.scale(2, 2);
  g.fillStyle = '#3b4453';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#f1f5f9';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 26px ${fontFamily}`;
  const width = g.measureText(text).width;
  if (width > 112) g.font = `600 ${Math.floor((26 * 112) / width)}px ${fontFamily}`;
  g.fillText(text, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8; // labels stay readable on faces seen at an angle
  return texture;
}

/**
 * View cube in the top-right corner: its own small renderer, scene and camera, turned like the main camera.
 * A click on a face, edge or corner (hover highlights them) or on an arrow shows the selection, or else the whole visible
 * model, from there; a drag orbits. Two more buttons turn the picture of a top or bottom view. "Home" returns to the view
 * at construction. `controls.camera` is followed, so projection swaps work.
 * Call `update()` after every main frame. The cube is an aid: when its WebGL context cannot be created or is lost,
 * it hides itself, keeps the reason in `error` and never throws into the main render loop.
 */
export class ViewCube {
  constructor(container, camera, controls) {
    this.controls = controls;
    this.home = controls.view3D;
    // A load fit made before the frame had a size is replaced by the sized one: Home follows it.
    if (controls.awaitingSize) {
      controls.addEventListener('sizedfit', () => (this.home = controls.view3D), { once: true });
    }
    this.element = el('div', 'ioviewer-viewcube');
    this.canvas = el('canvas', 'ioviewer-viewcube-canvas');
    this.canvas.title = t('cube.title');
    this.canvas.setAttribute('aria-label', t('cube.title'));
    this.element.append(this.canvas);
    this.error = null;
    this.renderer = this._createRenderer();
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-HALF, HALF, HALF, -HALF, 0.1, 10);
    this.faces = new THREE.Group();
    const fontFamily = getComputedStyle(container).fontFamily;
    for (const [name, normal] of Object.entries(FACES)) {
      const label = t(`face.${name}`);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: labelTexture(label, fontFamily) }));
      const up = LABEL_UP[name];
      face.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(up.clone().cross(normal), up, normal));
      face.position.copy(normal);
      face.name = name;
      face.userData.label = label;
      this.faces.add(face);
    }
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)),
      new THREE.LineBasicMaterial({ color: '#94a3b8' }),
    );
    this.highlight = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: '#2563eb', transparent: true, opacity: 0.6 }),
    );
    this.highlight.visible = false;
    this.scene.add(this.faces, edges, this.highlight);
    this._raycaster = new THREE.Raycaster();
    this.hovered = null;
    this._pointer = null;

    this.element.addEventListener('contextmenu', (e) => e.preventDefault());
    let drag = null; // { down, last, pivot }: a press on the cube, an orbit once it has a pivot
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      const point = { x: e.clientX, y: e.clientY };
      this.canvas.setPointerCapture(e.pointerId);
      drag = { down: point, last: point, pivot: null };
    });
    const hoverAtPointer = (e) => {
      const point = { x: e.clientX, y: e.clientY };
      if (drag && e.isPrimary && (drag.pivot || !isClick(drag.down, point))) {
        if (!drag.pivot) {
          this._pointer = null;
          this._hover(null);
          drag.pivot = controls.beginOrbit();
        }
        controls.orbitBy(point.x - drag.last.x, point.y - drag.last.y, drag.pivot, DRAG_SPEED);
        drag.last = point;
        return;
      }
      this._pointer = [e.clientX, e.clientY];
      if (this._hover(this.regionAtClient(...this._pointer))) this._render();
    };
    this.canvas.addEventListener('pointerenter', hoverAtPointer);
    this.canvas.addEventListener('pointermove', hoverAtPointer);
    this.canvas.addEventListener('pointerleave', () => {
      this._pointer = null;
      if (this._hover(null)) this._render();
    });
    this.canvas.addEventListener('pointerup', (e) => {
      if (!drag || !e.isPrimary || e.button !== 0) return;
      const clicked = !drag.pivot;
      drag = null;
      const region = clicked && this.regionAtClient(e.clientX, e.clientY);
      if (!region) return;
      const pole = region === 'top' || region === 'bottom';
      this._look(pole ? poleView(region, this._uprightOffset()) : viewDirection(region));
    });
    // Released by Chromium with a second button while the first is still held: keep going, as NavigationControls does.
    this.canvas.addEventListener('lostpointercapture', (e) => {
      if (drag && e.buttons) this.canvas.setPointerCapture(e.pointerId);
      else drag = null;
    });
    // Over the cube the wheel zooms as it does beside it.
    this.element.addEventListener('wheel', (e) => {
      e.preventDefault();
      controls.dom.dispatchEvent(new WheelEvent('wheel', e));
    }, { passive: false });

    const button = (className, icon, label, run) => {
      const b = iconButton(className, icon, t(label));
      b.addEventListener('click', (e) => {
        if (e.detail) b.blur();
        run();
      });
      return b;
    };
    this.arrows = ['up', 'down', 'left', 'right'].map((arrow) => {
      const b = button('ioviewer-viewcube-arrow', icons.chevron, `cube.${arrow}`, () => this._arrow(arrow));
      b.dataset.arrow = arrow;
      return b;
    });
    this.rolls = [false, true].map((clockwise) => {
      const b = button('ioviewer-viewcube-roll', icons.orbit, clockwise ? 'cube.clockwise' : 'cube.counterclockwise', () => {
        const offset = this._uprightOffset();
        const direction = rollView(offset, clockwise);
        if (!direction) return;
        const { target, zoom } = controls.destination; // turns what is shown: no fit
        controls.animateTo({ position: direction.multiplyScalar(offset.length()).add(target), target: target.clone(), zoom });
      });
      b.dataset.roll = clockwise ? 'cw' : 'ccw';
      return b;
    });
    const home = button('ioviewer-viewcube-home', icons.home, 'cube.home', () => {
      controls.resetCameraStyle();
      controls.animateTo({ position: this.home.position.clone(), target: this.home.target.clone() });
    });
    this.element.append(...this.arrows, ...this.rolls, home);
    container.append(this.element);
    this.update();
  }

  _createRenderer() {
    // Runs before three's own listener, which would log; a lost cube is not restored, it stays hidden.
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.stopImmediatePropagation();
      this._fail(new Error('The view cube lost its WebGL context.'));
    });
    // Asked for here, not by three, so a missing context hides the cube instead of logging an error.
    const context = this.canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return this._fail(new Error('WebGL 2 is not available for the view cube.'));
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, context, alpha: true, antialias: true });
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.setSize(SIZE, SIZE);
      return renderer;
    } catch (error) {
      return this._fail(error);
    }
  }

  _fail(error) {
    this.error = error;
    this.renderer = null;
    this.element.hidden = true;
    return null;
  }

  _render() {
    if (!this.renderer) return;
    try {
      this.renderer.render(this.scene, this.camera);
    } catch (error) {
      this._fail(error);
    }
  }

  set2D(enabled) {
    this.element.classList.toggle('ioviewer-viewcube-2d', !!enabled);
    this.element.inert = !!enabled; // a tilted view has no place in 2D
  }

  update() {
    if (!this.renderer) return;
    const main = this.controls.camera;
    const turned = !this.camera.quaternion.equals(main.quaternion);
    this.camera.quaternion.copy(main.quaternion);
    this.camera.position.set(0, 0, 5).applyQuaternion(main.quaternion);
    this.camera.updateMatrixWorld();
    const rollable = rollView(this._offset(), true) !== null;
    for (const button of this.rolls) button.hidden = !rollable;
    if (turned && this._pointer) this._hover(this.regionAtClient(...this._pointer));
    this._render();
  }

  // Region of the cube under a client point, or null.
  regionAtClient(x, y) {
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2);
    this._raycaster.setFromCamera(ndc, this.camera);
    const hit = this._raycaster.intersectObjects(this.faces.children)[0];
    return hit ? regionAt(hit.point) : null;
  }

  _hover(region) {
    if (region === this.hovered) return false;
    this.hovered = region;
    this.highlight.visible = !!region;
    if (region) {
      // A slab just over the region: across the face for a free axis, from INNER to the surface for a face's axis.
      const signs = region.split('-').reduce((sum, name) => sum.add(FACES[name]), new THREE.Vector3());
      const range = (s) => (s === 0 ? [-INNER, INNER] : s > 0 ? [INNER, 1.02] : [-1.02, -INNER]);
      const [x, y, z] = signs.toArray().map(range);
      this.highlight.scale.set(x[1] - x[0], y[1] - y[0], z[1] - z[0]);
      this.highlight.position.set((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2);
    }
    return true;
  }

  // Target to camera, at the end of a running animation: clicks in quick succession add up.
  _offset() {
    const { position, target } = this.controls.destination;
    return position.clone().sub(target);
  }

  // The same with the camera upright: straight above, only then does the offset tell the heading on the screen.
  _uprightOffset() {
    if (!this.controls.animating) this.controls.level();
    return this._offset();
  }

  _arrow(arrow) {
    const offset = this._uprightOffset();
    const face = alignedFace(offset);
    const overPole = !this.controls.animating && ((face === 'top' && arrow === 'up') || (face === 'bottom' && arrow === 'down'));
    this._look(arrowView(offset, arrow), overPole);
  }

  // Shows the selection, or else what is visible, from `direction`. The cube's view thus never depends on where the camera
  // or its target were left.
  _look(direction, overPole = false) {
    const { controls } = this;
    const selected = controls.selectionBox();
    const box = selected && !selected.isEmpty() ? selected : controls.visibleBox();
    if (!controls.animating) controls.level();
    controls.animateTo({
      ...(box.isEmpty()
        ? { position: direction.clone().multiplyScalar(this._offset().length()).add(controls.target), target: controls.target.clone() }
        : controls.fitView(box, direction)),
      overPole,
    });
  }
}
