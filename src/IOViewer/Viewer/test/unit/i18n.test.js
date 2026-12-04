import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dictionaries, t } from '../../src/i18n.js';
import { locales, matchLocale, preferredLocale } from '../../src/locale.js';

test('chooses a supported preference, including the Chinese writing system', () => {
  assert.equal(preferredLocale(['nl-NL', 'fr-CA', 'en-GB']), 'fr');
  assert.equal(preferredLocale(['invalid_tag', 'ru-RU']), 'ru');
  assert.equal(preferredLocale(['nl-NL']), 'en');
  assert.equal(matchLocale('zh-CN'), 'zh-Hans');
  assert.equal(matchLocale('zh-TW'), 'zh-Hant');
  assert.equal(matchLocale('zh-Hant-CN'), 'zh-Hant');
  assert.equal(matchLocale('es-419'), 'es');
});

test('every viewer string resolves in each language and keeps its placeholders', () => {
  const keys = Object.keys(dictionaries.en).sort();
  const placeholders = value => [...value.matchAll(/\{\w+\}/g)].map(([token]) => token).sort();
  assert.deepEqual(Object.keys(dictionaries.ru).sort(), keys);
  for (const locale of locales) {
    for (const key of Object.keys(dictionaries[locale])) assert(Object.hasOwn(dictionaries.en, key), `${locale} ${key}`);
    for (const key of keys) {
      const text = t(key, locale);
      assert(text.trim(), `${locale} ${key}`);
      assert.deepEqual(placeholders(text), placeholders(dictionaries.en[key]), `${locale} ${key}`);
    }
  }
  assert.throws(() => t('unknown.viewer.string', 'de'), /Missing UI string/);
});
