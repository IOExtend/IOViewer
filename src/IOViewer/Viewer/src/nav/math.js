import * as THREE from 'three';

const Z = new THREE.Vector3(0, 0, 1);
export const MAX_PITCH = Math.PI / 2 - 0.01;

export function isClick(down, up, threshold = 4) {
  return Math.hypot(up.x - down.x, up.y - down.y) <= threshold;
}

// Dragging right turns the camera clockwise seen from above (the model follows the hand); dragging down raises it.
export function orbit(position, target, pivot, dx, dy, speed) {
  const offset = position.clone().sub(pivot);
  const toTarget = target.clone().sub(pivot);
  const rotate = (q) => (offset.applyQuaternion(q), toTarget.applyQuaternion(q));
  rotate(new THREE.Quaternion().setFromAxisAngle(Z, -dx * speed));
  const forward = toTarget.clone().sub(offset).normalize();
  const right = forward.clone().cross(Z);
  if (right.lengthSq() > 1e-12) {
    const pitch = Math.asin(THREE.MathUtils.clamp(forward.z, -1, 1)); // view elevation; moving the camera up lowers it
    const dphi = THREE.MathUtils.clamp(dy * speed, pitch - MAX_PITCH, pitch + MAX_PITCH);
    rotate(new THREE.Quaternion().setFromAxisAngle(right.normalize(), -dphi));
  }
  return { position: offset.add(pivot), target: toTarget.add(pivot) };
}

const WHEEL_STEP = 0.85; // zoom factor per 100 px of wheel delta, a mouse notch in Chromium
const LINE_PIXELS = 100 / 3; // Firefox scrolls 3 lines per notch

// Zoom factor (distance multiplier) for a wheel event's deltaY in its deltaMode (0 pixels, 1 lines, 2 pages of
// `pageHeight` px): a notch zooms by WHEEL_STEP, a trackpad's small deltas proportionally less; at most 2x per event.
// A trackpad pinch arrives with ctrlKey and a deltaY of -100 ln(scale): the zoom then follows the fingers. The clamp keeps
// Ctrl + a mouse notch, which looks the same, close to a plain notch.
export function wheelZoomFactor(deltaY, deltaMode, pageHeight, pinch = false) {
  const pixels = deltaY * (deltaMode === 1 ? LINE_PIXELS : deltaMode === 2 ? pageHeight : 1);
  if (pinch) return THREE.MathUtils.clamp(Math.exp(pixels / 100), 0.8, 1.25);
  return THREE.MathUtils.clamp(WHEEL_STEP ** (-pixels / 100), 0.5, 2);
}

// How far to move towards (negative: away from) a point at `distance` for a zoom factor: the share of the distance, but at
// least `floor` per notch, so that the camera passes a surface instead of slowing down in front of it for ever.
export function zoomTravel(distance, factor, floor) {
  const notches = Math.abs(Math.log(factor) / Math.log(WHEEL_STEP));
  return Math.sign(1 - factor) * Math.max(distance * Math.abs(1 - factor), floor * notches);
}

export const boxSelectMode = (startX, endX) => (endX >= startX ? 'window' : 'crossing');

// Camera pose between two views, seen from the (lerped) target: distance, azimuth (shortest way round +Z) and
// elevation are interpolated, so opposite views swing round the target instead of passing through it.
// Elevation stays 0.01 rad off the poles, so a top/bottom view can still be orbited; a pole view takes its
// azimuth from the other end. The camera `up` is always +Z and plays no part.
export function interpolateView(a, b, k) {
  const ofA = polar(a.position, a.target);
  const ofB = polar(b.position, b.target);
  const azA = ofA.azimuth ?? ofB.azimuth ?? 0;
  const azB = ofB.azimuth ?? azA;
  const turn = THREE.MathUtils.euclideanModulo(azB - azA + Math.PI, 2 * Math.PI) - Math.PI;
  const lerp = (x, y) => x + (y - x) * k;
  const azimuth = azA + turn * k;
  const elevation = THREE.MathUtils.clamp(lerp(ofA.elevation, ofB.elevation), -MAX_PITCH, MAX_PITCH);
  const distance = lerp(ofA.distance, ofB.distance);
  const target = a.target.clone().lerp(b.target, k);
  const flat = Math.cos(elevation) * distance;
  const position = target.clone().add(new THREE.Vector3(flat * Math.cos(azimuth), flat * Math.sin(azimuth), Math.sin(elevation) * distance));
  return { position, target };
}

// For a cube arrow over the far edge of a pole view, take the direct arc and spread the change in roll
// across the transition. World-up lookAt at the pole itself would flip the image in a single frame.
export function poleCrossing(from, to, startUp, worldUp) {
  const start = from.position.clone().sub(from.target);
  const end = to.position.clone().sub(to.target);
  const startDistance = start.length();
  const endDistance = end.length();
  start.normalize();
  end.normalize();
  const turn = new THREE.Quaternion().setFromUnitVectors(start, end);
  const carriedUp = startUp.clone().applyQuaternion(turn);
  const endUp = new THREE.Vector3().setFromMatrixColumn(new THREE.Matrix4().lookAt(to.position, to.target, worldUp), 1);
  const sine = end.dot(new THREE.Vector3().crossVectors(carriedUp, endUp));
  const roll = Math.atan2(Math.abs(sine) < 1e-9 ? 0 : sine, carriedUp.dot(endUp));
  const rotation = new THREE.Quaternion();
  return (k) => {
    rotation.identity().slerp(turn, k);
    const direction = start.clone().applyQuaternion(rotation);
    const target = from.target.clone().lerp(to.target, k);
    const position = direction.clone().multiplyScalar(THREE.MathUtils.lerp(startDistance, endDistance, k)).add(target);
    const up = startUp.clone().applyQuaternion(rotation).applyAxisAngle(direction, roll * k);
    return { position, target, up };
  };
}

function polar(position, target) {
  const o = position.clone().sub(target);
  const distance = o.length();
  const flat = Math.hypot(o.x, o.y);
  return {
    distance,
    elevation: distance > 1e-12 ? Math.asin(THREE.MathUtils.clamp(o.z / distance, -1, 1)) : 0,
    azimuth: flat > 1e-9 * Math.max(distance, 1e-12) ? Math.atan2(o.y, o.x) : null,
  };
}
