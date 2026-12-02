import * as THREE from 'three';

/**
 * HiDPI Canvas2D overlay drawing crisp CAD text annotations (`META.annotations`) synchronized with the camera.
 * Respects element visibility, active sheet filtering, rotation, attachment and adaptive light/dark contrast.
 */
export class AnnotationsOverlay {
  constructor(container, data, scene) {
    this.annotations = data.meta.annotations ?? [];
    this.scene = scene;
    this.activeSheet = null;
    this.lightBackground = false;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'ioviewer-annotations';
    this.canvas.setAttribute('aria-hidden', 'true');
    if (this.annotations.length === 0) this.canvas.hidden = true;
    container.append(this.canvas);
    this._ctx = this.canvas.getContext('2d');
    this._p = new THREE.Vector3();
    this._x = new THREE.Vector3();
  }

  setSheet(sheetKey) {
    this.activeSheet = sheetKey ?? null;
  }

  setLightBackground(light) {
    this.lightBackground = !!light;
  }

  update(camera, rect) {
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

    for (const a of this.annotations) {
      if (this.activeSheet != null && a.sheet != null && a.sheet !== this.activeSheet) continue;
      if (a.element >= 0 && this.scene.instancesOf(a.element).length > 0 && !this.scene.isVisible(a.element)) continue;

      this._p.set(a.position[0], a.position[1], a.position[2]);
      const viewPos = this._p.clone().applyMatrix4(viewInv);
      if (camera.isPerspectiveCamera && viewPos.z >= -camera.near) continue;

      const pxPerUnit = orthoPxPerUnit || (rect.height / (2 * Math.max(-viewPos.z, 1e-6) * tanHalfFov));
      const fontPx = a.height * pxPerUnit;
      if (!Number.isFinite(fontPx) || fontPx < 1.5 || fontPx > 800) continue;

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
      ctx.font = `${fontPx.toFixed(2)}px system-ui, -apple-system, "Segoe UI", Arial, sans-serif`;
      ctx.fillStyle = `rgb(${r},${g},${b})`;

      const att = a.attachment || 1;
      const hMod = (att - 1) % 3; // 0=left, 1=center, 2=right
      const vRow = Math.floor((att - 1) / 3); // 0=top, 1=middle, 2=bottom
      ctx.textAlign = hMod === 1 ? 'center' : hMod === 2 ? 'right' : 'left';
      ctx.textBaseline = vRow === 1 ? 'middle' : vRow >= 2 ? 'bottom' : 'top';

      const lines = a.text.split('\n');
      const lineStep = fontPx * 1.25;
      const yOffset = vRow === 1 ? -((lines.length - 1) * lineStep) / 2
        : vRow >= 2 ? -(lines.length - 1) * lineStep : 0;
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], 0, yOffset + i * lineStep);
      }
      ctx.restore();
    }
  }
}
