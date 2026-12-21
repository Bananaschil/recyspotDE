// English layer for German free text (fees, conditions, notes) on /en/ pages.
// src/data/translations-en.json maps the exact German string to an English translation; the German data itself
// is never changed. scripts/check-en.mjs verifies that every number, amount and date survives translation.
import TR from '../data/translations-en.json';

// Returns what to render: English text plus the German original (for the "show original" toggle),
// or the German text marked lang="de" when no translation exists yet.
export function tr(s, lang) {
  if (!s || lang !== 'en') return { text: s, lang: undefined, de: undefined };
  const en = TR[s];
  return en ? { text: en, lang: undefined, de: s } : { text: s, lang: 'de', de: undefined };
}
export const trText = (s, lang) => (lang === 'en' && s && TR[s]) || s;
