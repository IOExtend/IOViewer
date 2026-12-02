import * as THREE from 'three';
import { el } from './dom.js';
import { t } from '../i18n.js';

/**
 * Sheet / Model Space switcher rendered at the bottom-left when `META.sheets` defines multiple layouts.
 * Isolates elements & annotations of the active space, draws paper extents when given, and syncs 2D mode/background.
 */
export function mountSheetsBar({
  root,
  world,
  meta,
  scene,
  apply2DMode,
  setBackground,
  requestRender,
}) {
  const sheets = meta.sheets ?? [];
  if (!sheets.length) return { active: null, setSheet: () => {} };

  const allIndices = new Set(sheets.flatMap((s) => s.elements));
  const bar = el('div', 'ioviewer-sheets ioviewer-floating');
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', t('sheets.label'));

  const paperFrame = new THREE.LineLoop(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: '#94a3b8', transparent: true, opacity: 0.55 }),
  );
  paperFrame.visible = false;
  world.add(paperFrame);

  let current = null;
  const buttons = new Map();

  function selectSheet(key, initial = false) {
    const sheet = sheets.find((s) => s.key === key) ?? sheets[0];
    if (!sheet) return;
    current = sheet;
    for (const [k, btn] of buttons) {
      const selected = k === sheet.key;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-selected', String(selected));
    }

    const keep = new Set(sheet.elements);
    const hide = [];
    for (const i of allIndices) {
      if (!keep.has(i)) hide.push(i);
    }
    scene.setAnnotationSheet(sheet.key);
    scene.replaceLayerHidden('sheet', hide);

    if (!sheet.isModel && sheet.paperBounds) {
      const { min, max } = sheet.paperBounds;
      const z = min[2];
      paperFrame.geometry.setFromPoints([
        new THREE.Vector3(min[0], min[1], z),
        new THREE.Vector3(max[0], min[1], z),
        new THREE.Vector3(max[0], max[1], z),
        new THREE.Vector3(min[0], max[1], z),
      ]);
      paperFrame.visible = true;
    } else {
      paperFrame.visible = false;
    }

    if (sheet.background) setBackground(sheet.background, !initial);
    const box = scene.visibleBox();
    if (!sheet.isModel && sheet.paperBounds) {
      box.expandByPoint(new THREE.Vector3(...sheet.paperBounds.min));
      box.expandByPoint(new THREE.Vector3(...sheet.paperBounds.max));
    }
    apply2DMode(!!sheet.is2D, box, false);
    requestRender();
  }

  for (const sheet of sheets) {
    const btn = el('button', 'ioviewer-sheet-tab', sheet.name);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.sheet = sheet.key;
    btn.addEventListener('click', () => selectSheet(sheet.key, false));
    buttons.set(sheet.key, btn);
    bar.append(btn);
  }
  if (sheets.length > 1) root.append(bar);

  const initialKey = meta.options?.initialSheet ?? sheets[0].key;
  selectSheet(initialKey, true);
  return { get active() { return current; }, setSheet: (k) => selectSheet(k, false) };
}
