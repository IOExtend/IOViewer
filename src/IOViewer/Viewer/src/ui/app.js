import { t } from '../i18n.js';
import { icons } from './icons.js';
import { createShell } from './shell.js';
import { createToolbar, toolbarGroups } from './toolbar.js';
import { mountTree } from './tree.js';
import { createContextMenu } from './contextMenu.js';
import { hotkeyAction } from './hotkeys.js';
import { mountStatusBar, mountModelBanner, showToast } from './statusBar.js';
import { mountProperties } from './properties.js';
import { mountElementTable } from './elementTable.js';

// Copies text; the async clipboard API is missing or refused on some file:// pages, so it falls back to execCommand.
async function copyText(text) {
  if (await navigator.clipboard?.writeText(text).then(() => true, () => false)) return true;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.className = 'ioviewer-offscreen';
  document.body.append(area);
  area.select();
  try {
    return document.execCommand('copy');
  } finally {
    area.remove();
  }
}

/**
 * Builds the viewer UI inside `root` (#ioviewer-ui) and wires it to the model.
 * Returns { shell, toolbar, contextMenu, onEscape, propertiesPanel } so features can register panels, enable tools
 * and menu items and note what the properties describe;
 * onEscape(handler) adds a handler that Esc tries, in order, after closing the context menu and before clearing the
 * selection: it returns true when it used the key.
 */
export function mountUI({ root, data, scene, controls, picker, selection, sections, measure }) {
  const { meta } = data;
  const fitAll = () => controls.fitBox(scene.visibleBox());
  const boxOf = (elements) => {
    if (!elements.length) return null;
    const [first, ...rest] = elements;
    const box = scene.elementBox(first);
    for (const i of rest) box.union(scene.elementBox(i));
    return box;
  };
  // Elements hidden or cut away stay selected, but the view cube and an orbit must not lead to what cannot be seen.
  controls.selectionBox = () => {
    const clip = sections.clipping();
    return boxOf([...selection.values()].filter((i) => scene.isVisible(i) && !sections.isCut(scene.elementBox(i), clip)));
  };
  const actions = {
    hide: scene.setVisible && (() => selection.size && scene.setVisible([...selection.values()], false)),
    isolate: scene.isolate && (() => selection.size && scene.isolate([...selection.values()])),
    showAll: scene.showAll && (() => scene.showAll()),
    // Nothing selected fits everything shown.
    zoomTo: () => controls.zoomToBox(boxOf([...selection.values()]) ?? scene.visibleBox()),
    fitAll,
  };

  const shell = createShell(root);
  shell.registerPanel('model', {
    icon: icons.model,
    title: t('panel.model'),
    visible: meta.elements.length > 0 || !!scene.setVisible,
    render: (body) =>
      mountTree(body, {
        elements: meta.elements,
        models: meta.models ?? [],
        selection,
        scene,
        openContextMenu,
        zoomToElement: (i) => controls.zoomToBox(scene.elementBox(i)),
      }),
  });
  if (meta.elementCsv) {
    shell.registerPanel('elements', {
      icon: icons.elements,
      title: t('panel.elements'),
      render: (body) => mountElementTable(body, meta.elements, selection, meta.glbUniqueIds),
    });
  }
  const properties = document.createElement('aside');
  properties.id = 'ioviewer-properties';
  properties.className = 'ioviewer-floating';
  root.append(properties);
  const propertiesPanel = mountProperties(properties, selection, data);

  const toolbar = createToolbar(root, toolbarGroups);
  const setLeftMode = (mode) => {
    if (controls.is2D && mode === 'orbit') return;
    controls.setLeftButtonMode(mode);
    toolbar.setActive('orbit', mode === 'orbit');
    toolbar.setActive('pan', mode === 'pan');
  };
  toolbar.setHandler('orbit', () => setLeftMode('orbit'));
  toolbar.setHandler('pan', () => setLeftMode('pan'));
  setLeftMode(controls.leftButtonMode);
  toolbar.setHandler('fit', fitAll);
  toolbar.setHandler('projection', () => {
    if (controls.is2D) return;
    const orthographic = !controls.camera.isOrthographicCamera;
    controls.setProjection(orthographic ? 'orthographic' : 'perspective');
    toolbar.setActive('projection', orthographic);
  });
  toolbar.setActive('projection', false);
  const sync2DState = () => {
    const is2D = !!controls.is2D;
    toolbar.setActive('mode2d', is2D);
    toolbar.setEnabled('orbit', !is2D);
    toolbar.setEnabled('projection', !is2D);
    toolbar.setActive('projection', is2D || !!controls.camera.isOrthographicCamera);
    toolbar.setActive('orbit', !is2D && controls.leftButtonMode === 'orbit');
    toolbar.setActive('pan', is2D || controls.leftButtonMode === 'pan');
  };
  toolbar.setHandler('mode2d', () => {
    controls.set2DMode(!controls.is2D, scene.visibleBox(), false);
    sync2DState();
  });
  sync2DState();
  if (document.fullscreenEnabled) {
    toolbar.setHandler('fullscreen', () => {
      const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
      request.catch(() => {
        toolbar.setActive('fullscreen', !!document.fullscreenElement);
        showToast(root, t('fullscreenUnavailable'));
      });
    });
    document.addEventListener('fullscreenchange', () => toolbar.setActive('fullscreen', !!document.fullscreenElement));
  }

  const contextMenu = createContextMenu(root);
  function openContextMenu(x, y, target, restoreFocus) {
    contextMenu.open(target === null ? 'empty' : 'element', x, y, target, restoreFocus);
  }
  function openKeyboardMenu(anchor) {
    if (contextMenu.isOpen) return;
    const fromCanvas = anchor === document.body;
    const rect = (fromCanvas ? controls.dom : anchor).getBoundingClientRect();
    const x = fromCanvas ? rect.left + rect.width / 2 : rect.left;
    const y = fromCanvas ? rect.top + rect.height / 2 : rect.bottom;
    openContextMenu(x, y, selection.values().next().value ?? null, () => anchor.focus({ preventScroll: true }));
  }
  contextMenu.setItem('properties', { handler: (i) => selection.set([i]) });
  for (const id of ['hide', 'isolate', 'showAll', 'zoomTo', 'fitAll']) contextMenu.setItem(id, { handler: actions[id] });
  contextMenu.setItem('copyId', {
    handler: (i) =>
      copyText(String(meta.elements[i].id)).then(
        (copied) => showToast(root, t(copied ? 'idCopied' : 'copyFailed')),
        () => showToast(root, t('copyFailed')),
      ),
  });
  // Right click on an element that is not selected selects it first, as in Navisworks. With the distance tool on the
  // selection stays: the menu is for the current selection, wherever the click was.
  controls.addEventListener('contextmenu', async (e) => {
    const { x, y } = e.detail;
    if (measure?.active) {
      return openContextMenu(x, y, selection.values().next().value ?? null);
    }
    const pick = picker.pick(x, y);
    const hit = pick?.then ? await pick : pick;
    if (hit === undefined) return; // an asynchronous pick was superseded
    if (!hit || hit.element < 0) return openContextMenu(x, y, null);
    if (!selection.has(hit.element)) selection.set([hit.element]);
    openContextMenu(x, y, hit.element);
  });

  const escapeHandlers = [];
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented) return;
    const action = hotkeyAction(e);
    if (!action) return;
    e.preventDefault();
    if (action === 'contextMenu') return openKeyboardMenu(document.activeElement ?? document.body);
    if (action === 'escape' && !contextMenu.isOpen) {
      if (!escapeHandlers.some((handle) => handle())) selection.clear();
      return;
    }
    contextMenu.close();
    if (action !== 'escape') actions[action]?.();
  });
  mountStatusBar(document.getElementById('ioviewer-status'), selection, scene.elementCount);
  mountModelBanner(root, meta);

  return { shell, toolbar, contextMenu, sync2DState, onEscape: (handler) => escapeHandlers.push(handler), propertiesPanel };
}
