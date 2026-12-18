import { H, X, L, R } from '../lib.mjs';
// Entsorgungsbetriebe Essen (EBE). Recyclinghof Altenessen (Lierfeldstraße 49) is closed for rebuilding until approx. mid-2027; Grünannahmestellen are green waste only (not included).
const src = 'https://www.ebe-essen.de/recyclingstandorte/';
const common = {
  kreis: '05113', city: 'Essen', operator: 'Entsorgungsbetriebe Essen GmbH (EBE)', appointment: 'none',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: src, source_url: src,
};
const note = 'Sonntags und an gesetzlichen Feiertagen geschlossen. Je nach Auslastung kann die Zufahrt bis 45 Minuten vor Schließung begrenzt werden.';
const maex = (t) => `Self-Service mit der MAEX-App (Zeitfenster buchen, nur für Essener): ${t}.`;
const station = { hours: H('mo-mi,fr 07:30-15:00; do 07:30-18:00; sa 08:00-13:00'), hours_note: note, limits: 'Keine Anlieferung mit Anhänger.' };
export default [
  L({ ...common, site: 'werden', district: 'Werden', name: 'Recyclinghof Werden', address: 'Laupendahler Landstraße 150, 45239 Essen',
    hours: H('mo-mi,fr 08:00-15:00; do 09:00-18:00'), rules: [R('08:00-14:00', { dates: ['2026-12-19'], label: 'Samstag' })], payment: 'Nur Barzahlung',
    hours_note: 'Samstags nur in der Regel am letzten Samstag im Monat 08:00-14:00 Uhr (2026: 29.08., 26.09., 31.10., 28.11., 19.12.). ' + note }),
  L({ ...common, site: 'recyclingzentrum-nord', name: 'Provisorisches Recyclingzentrum Nord', address: 'Stauderstraße 219, 45327 Essen',
    hours: H('mo-fr 14:00-18:00; sa 07:30-13:00'), payment: 'Nur Barzahlung',
    hours_note: 'Geöffnet ab 16.11.2026. Vormittags nur für Gewerbetreibende. ' + note,
    notes: ['Provisorium während des Umbaus des Recyclinghofs Altenessen (Wiedereröffnung voraussichtlich Mitte 2027).'] }),
  L({ ...common, ...station, site: 'mitte', name: 'Recyclingstation Mitte', address: 'Pferdebahnstraße 32, 45141 Essen',
    notes: [maex('Mo, Di, Mi, Fr 15:30-22:00, Do 18:30-22:00, Sa 13:30-19:00')] }),
  L({ ...common, ...station, site: 'ost', name: 'Recyclingstation Ost', address: 'Elisenstraße 76, 45139 Essen' }),
  L({ ...common, ...station, site: 'sued-ost', name: 'Recyclingstation Süd/Ost', address: 'Langenberger Str. 564, 45277 Essen',
    notes: ['Elektrogeräte donnerstags nur bis 15:00 Uhr.', maex('Mo, Di, Mi, Fr 15:10-22:00, Do 18:10-22:00, Sa 13:10-19:00')] }),
];
