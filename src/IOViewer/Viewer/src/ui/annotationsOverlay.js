import * as THREE from 'three';

const FONT = 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif';
const MEASURE_SIZE = 100;
const LINE_STEP = 1.25;
const HORIZONTAL_ALIGN = ['left', 'center', 'right'];
const VERTICAL_ALIGN = ['top', 'middle', 'bottom'];

function wrapText(text, width, ctx) {
  const paragraphs = text.split('\n');
  if (!(width > 0)) return paragraphs;
  const lines = [];
  for (const paragraph of paragraphs) {
    let line = '';
    for (let word of paragraph.match(/\s*\S+|\s+$/gu) ?? []) {
      const next = line + word;
      if (ctx.measureText(next).width <= width) {
        line = next;
        continue;
      }
      if (line) {
        lines.push(line);
        word = word.trimStart();
      }
      line = word;
      if (ctx.measureText(word).width <= width) continue;
      line = '';
      for (const character of word) {
        if (line && ctx.measureText(line + character).width > width) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }
    lines.push(line);
  }
  return lines;
}

function layoutAnnotation(a, ctx) {
  const width = a.width / a.height * MEASURE_SIZE;
  const lines = wrapText(a.text, width, ctx);
  const attachment = THREE.MathUtils.clamp(Math.trunc(a.attachment || 1), 1, 9) - 1;
  const hAlign = attachment % 3;
  const vAlign = Math.floor(attachment / 3);
  let span = 0;
  for (const line of lines) span = Math.max(span, ctx.measureText(line).width / MEASURE_SIZE * a.height);
  const height = lines.length * LINE_STEP * a.height;
  const left = -span * hAlign / 2;
  const top = height * vAlign / 2;
  const box = new THREE.Box3();
  const corner = new THREE.Vector3();
  const cos = Math.cos(a.rotation), sin = Math.sin(a.rotation);
  for (const x of [left, left + span]) {
    for (const y of [top - height, top]) {
      corner.set(a.position[0] + x * cos - y * sin, a.position[1] + x * sin + y * cos, a.position[2]);
      box.expandByPoint(corner);
    }
  }
  return { lines, box, hAlign, vAlign };
}

/**
 * HiDPI Canvas2D overlay drawing crisp CAD text annotations (`META.annotations`) synchronized with the camera.
 * Respects element visibility, active sheet filtering, rotation, attachment and adaptive light/dark contrast.
 */
export class AnnotationsOverlay {
  constructor(container, data) {
    this.annotations = data.meta.annotations ?? [];
    this.lightBackground = false;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'ioviewer-annotations';
    this.canvas.setAttribute('aria-hidden', 'true');
    if (this.annotations.length === 0) this.canvas.hidden = true;
    container.append(this.canvas);
    this._ctx = this.canvas.getContext('2d');
    if (this._ctx) this._ctx.font = `${MEASURE_SIZE}px ${FONT}`;
    this.layouts = this._ctx ? this.annotations.map((a) => layoutAnnotation(a, this._ctx)) : [];
    this._p = new THREE.Vector3();
    this._x = new THREE.Vector3();
  }

  setLightBackground(light) {
    this.lightBackground = !!light;
  }

  update(camera, rect, scene) {
    if (!this.annotations.length || !this._ctx || rect.width < 1 || rect.height < 1) return;
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    const ctx = this._ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const viewProj = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const viewInv = camera.matrixWorldInverse;
    const orthoPxPerUnit = camera.isOrthographicCamera
      ? rect.height * camera.zoom / Math.max(camera.top - camera.bottom, 1e-9)
      : 0;
    const tanHalfFov = camera.isPerspectiveCamera ? Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) : 0;

    for (let index = 0; index < this.layouts.length; index++) {
      if (!scene.isAnnotationVisible(index)) continue;
      const a = this.annotations[index];
      const { lines, hAlign, vAlign } = this.layouts[index];

      this._p.set(a.position[0], a.position[1], a.position[2]);
      const viewPos = this._p.clone().applyMatrix4(viewInv);
      if (camera.isPerspectiveCamera && viewPos.z >= -camera.near) continue;

      const pxPerUnit = orthoPxPerUnit || (rect.height / (2 * Math.max(-viewPos.z, 1e-6) * tanHalfFov));
      const fontPx = a.height * pxPerUnit;
      if (!Number.isFinite(fontPx) || fontPx < 1.5) continue;

      const ndc = this._p.clone().applyMatrix4(viewProj);
      if (ndc.z < -1 || ndc.z > 1) continue;
      const sx = (ndc.x * 0.5 + 0.5) * rect.width;
      const sy = (-ndc.y * 0.5 + 0.5) * rect.height;
      if (sx < -400 || sx > rect.width + 400 || sy < -400 || sy > rect.height + 400) continue;

      // Project direction vector to follow view rotation smoothly.
      this._x.set(
        a.position[0] + Math.cos(a.rotation),
        a.position[1] + Math.sin(a.rotation),
        a.position[2],
      ).applyMatrix4(viewProj);
      const sx2 = (this._x.x * 0.5 + 0.5) * rect.width;
      const sy2 = (-this._x.y * 0.5 + 0.5) * rect.height;
      const angle = Math.atan2(sy2 - sy, sx2 - sx);

      let [r, g, b] = a.color
        ? [Math.round(a.color[0] * 255), Math.round(a.color[1] * 255), Math.round(a.color[2] * 255)]
        : this.lightBackground ? [17, 24, 39] : [229, 231, 235];
      if (this.lightBackground && r > 230 && g > 230 && b > 230) [r, g, b] = [17, 24, 39];
      else if (!this.lightBackground && r < 20 && g < 20 && b < 20) [r, g, b] = [241, 245, 249];

      ctx.save();
      ctx.translate(sx, sy);
      if (Math.abs(angle) > 1e-4) ctx.rotate(angle);
      ctx.font = `${fontPx.toFixed(2)}px ${FONT}`;
      ctx.fillStyle = `rgb(${r},${g},${b})`;

      ctx.textAlign = HORIZONTAL_ALIGN[hAlign];
      ctx.textBaseline = VERTICAL_ALIGN[vAlign];

      const lineStep = fontPx * LINE_STEP;
      const yOffset = -(lines.length - 1) * lineStep * vAlign / 2;
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], 0, yOffset + i * lineStep);
      }
      ctx.restore();
    }
  }
}
