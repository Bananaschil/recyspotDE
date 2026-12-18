import { A, H, L, X } from '../lib.mjs';
// Stadt Weimar: Wertstoffhof of the Kommunalservice Weimar (ks-weimar.de).
const src = 'https://ks-weimar.de/entsorgung/wertstoffhof/';
const faq = 'https://ks-weimar.de/entsorgung/haeufige-fragen/';
// Round 8: accepts from the FAQ table (kostenfrei / kostenpflichtig / not at the Wertstoffhof); Grünschnitt only until October 2026.
// Benutzungsordnung 2026 is a scanned PDF (no text layer), not read. Christmas closures from the news of 03.12.2026.
const XMAS = 'https://ks-weimar.de/unser-unternehmen/aktuelles-details/veraenderte-oeffnungszeiten-zu-weihnachten-und-zum-jahreswechsel/';
export default [
  L({
    accepts: A({ 'grof-restafval': 'kostenfrei für Weimarer Bürger', metaal: 'Haushaltsschrott, kostenfrei', elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei',
      'bouw-sloopafval': 'kostenpflichtig', restafval: 'kostenpflichtig', hout: 'sonstiges Altholz, Fenster, Türen, Zäune; kostenpflichtig',
      dakleer: 'kostenpflichtig', asbest: 'Asbestzement, kostenpflichtig', mineralwolle: 'kostenpflichtig' }),
    not_accepted: ['textiel', 'papier', 'pmd', 'glas', 'kca', 'tuinafval'],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: XMAS,
    none: ['limits', 'payment', 'holidays'],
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
