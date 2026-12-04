import { ModelTooLargeError } from '../engine/modelScene.js';
import { t } from '../i18n.js';
import { icons } from './icons.js';
import { el } from './dom.js';

// The refusal codes with a text of their own; any other code is shown as it is.
const REASONS = ['not-computed', 'unsupported-construct', 'unrecognized-reference', 'unverified-anchor',
  'underdetermined', 'inconsistent', 'saved-state-mismatch', 'degenerate-geometry', 'too-large', 'failed'];

/**
 * Shows one family type and returns why it has no geometry, or null. A page without a program holds the meshes of all
 * types: those of the others are not part of the model. A page with one (`computed`, see computedTypes) holds the saved
 * type and computes the others.
 */
export function showFamilyType(scene, familyTypes, index, computed) {
  const { saved, types } = familyTypes;
  let refusal = types[index].refusal ?? null;
  if (computed) {
    const result = index === saved || refusal ? {} : computed.build(index);
    refusal ??= result.refusal ?? null;
    if (result.data) {
      try {
        scene.setData(result.data);
        return null;
      } catch (error) {
        if (!(error instanceof ModelTooLargeError)) throw error;
        refusal = { code: 'too-large', detail: error.message };
      }
    }
    scene.setData(computed.base);
  }
  scene.setFamilyInstances(types.flatMap((type) => type.instances), refusal ? [] : types[index].instances);
  return refusal;
}

/**
 * The «Типоразмер» panel of a family with two or more types (`familyTypes` is META.familyTypes): a list of the types
 * with the saved one chosen, and the parameters of the chosen one. Choosing a type shows it (see showFamilyType), ends a
 * measurement taken on the previous geometry and calls onChange(index, refusal). Text goes in via textContent only.
 */
export function mountFamilyTypes({ shell, familyTypes, scene, computed, measure, onChange }) {
  const { saved, types } = familyTypes;
  if (types.length < 2) return;

  const select = el('select', 'ioviewer-family-type');
  select.setAttribute('aria-label', t('familyType.title'));
  types.forEach(({ name }, i) => {
    const label = [name, i === saved ? t('familyType.saved') : ''].filter(Boolean).join(' · ');
    select.add(new Option(label || '—', String(i)));
  });
  select.value = String(saved);

  const state = el('div', 'ioviewer-family-state');
  state.setAttribute('role', 'status');
  const table = el('table', 'ioviewer-family-parameters');

  const describe = (index, refusal) => {
    const { parameters } = types[index];
    state.replaceChildren();
    if (refusal) {
      const reason = REASONS.includes(refusal.code) ? t(`familyType.reason.${refusal.code}`) : refusal.code;
      state.append(el('strong', '', t('familyType.unavailable')),
        el('p', '', refusal.detail ? `${reason}: ${refusal.detail}` : reason));
    } else if (index !== saved) state.append(el('p', '', t('familyType.computed')));
    table.replaceChildren();
    for (const [name, text] of parameters) {
      table.insertRow().append(el('th', '', name), el('td', '', text ?? '—'));
    }
  };

  // Shows what is chosen by then: the program of a page may take a while to start.
  const choose = () => {
    const index = Number(select.value);
    const refusal = showFamilyType(scene, familyTypes, index, computed);
    measure.clear();
    describe(index, refusal);
    onChange(index, refusal);
  };
  select.addEventListener('change', () => {
    if (!computed) return choose();
    state.setAttribute('aria-busy', 'true');
    computed.start().then(() => {
      state.removeAttribute('aria-busy');
      choose();
    });
  });
  describe(saved, null);

  shell.registerPanel('familyType', {
    icon: icons.familyType,
    title: t('familyType.title'),
    render: (body) => body.append(select, state, table),
  });
  shell.openPanel('familyType');
}
