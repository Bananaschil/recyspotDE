import { H, L } from '../lib.mjs';
// Stadt Weimar: Wertstoffhof of the Kommunalservice Weimar (ks-weimar.de).
const src = 'https://ks-weimar.de/entsorgung/wertstoffhof/';
const faq = 'https://ks-weimar.de/entsorgung/haeufige-fragen/';
export default [
  L({
    checked_at: '2026-12-18', kreis: '16055', city: 'Weimar', site: 'industriestrasse', name: 'Wertstoffhof Weimar',
    operator: 'Kommunalservice Weimar', address: 'Industriestraße 14, 99427 Weimar', phone: '03643 4341-593', appointment: 'none',
    hours: H('mo 09:00-12:00,13:00-18:00; di 09:00-12:00,13:00-17:00; mi 09:00-13:00; do-fr 09:00-12:00,13:00-17:00; sa 09:00-13:00'),
    hours_note: 'Sperrmüll-Anlieferung laut Sperrmüllseite nur samstags 09:00-13:00 Uhr.',
    access: 'Sperrmüll aus Privathaushalten von Weimarer Bürgern kostenfrei; Gewerbetreibende und Ortsfremde gegen Gebühr.',
    fees: [
      { item: 'Sperrmüll (Weimarer Privathaushalte)', price: 'kostenlos' },
      { item: 'Haushaltsschrott, Elektro- und Kühlgeräte', price: 'kostenlos' },
      { item: 'Öfen, Bauabfälle, Gartenabfälle, Restmüll', price: 'kostenpflichtig' },
    ],
    fees_source_url: faq,
    notes: ['Grünschnitt ab November 2026 nur noch an der Kompostanlage Umpferstedt (für Weimarer kostenfrei).'],
    source_url: src,
  }),
];
