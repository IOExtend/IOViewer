import { t } from '../i18n.js';
import { icons } from './icons.js';
import { el } from './dom.js';

// The refusal codes with a text of their own; any other code is shown as it is.
const REASONS = ['not-computed', 'unsupported-construct', 'unrecognized-reference', 'unverified-anchor',
  'underdetermined', 'inconsistent', 'saved-state-mismatch', 'degenerate-geometry', 'too-large'];

// Places the instances of one family type: those of the other types are not part of the model.
export function showFamilyType(scene, familyTypes, index) {
  scene.setFamilyInstances(familyTypes.types.flatMap((type) => type.instances), familyTypes.types[index].instances);
}

/**
 * The «Типоразмер» panel of a family with two or more types (`familyTypes` is META.familyTypes): a list of the types
 * with the saved one chosen, and the parameters of the chosen one. Choosing a type places its instances, ends a
 * measurement taken on the previous geometry and calls onChange(index). Text goes in via textContent only.
 */
export function mountFamilyTypes({ shell, familyTypes, scene, measure, onChange }) {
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

  const describe = (index) => {
    const { parameters, refusal } = types[index];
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

  select.addEventListener('change', () => {
    const index = Number(select.value);
    showFamilyType(scene, familyTypes, index);
    measure.clear();
    describe(index);
    onChange(index);
  });
  describe(saved);

  shell.registerPanel('familyType', {
    icon: icons.familyType,
    title: t('familyType.title'),
    render: (body) => body.append(select, state, table),
  });
  shell.openPanel('familyType');
}
