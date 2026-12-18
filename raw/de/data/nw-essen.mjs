import { H, X, L, R, A } from '../lib.mjs';
// Entsorgungsbetriebe Essen (EBE). Recyclinghof Altenessen (Lierfeldstraße 49) is closed for rebuilding until approx. mid-2027; Grünannahmestellen are green waste only (not included).
const src = 'https://www.ebe-essen.de/recyclingstandorte/';
const feeUrl = 'https://media.essen.de/media/wwwessende/aemter/15/SR714bneu.pdf';
const common = {
  kreis: '05113', city: 'Essen', operator: 'Entsorgungsbetriebe Essen GmbH (EBE)', appointment: 'none',
  exceptions_source_url: src, source_url: src, accepts_source_url: src, holidays: 'closed', checked_at: '2026-12-18', phone: '0201 854-2222',
  access: 'Gebührenfreie Annahme für Abfälle aus Essener Privathaushalten (außer den in der Gebührensatzung genannten Abfällen).',
  fees_source_url: feeUrl,
  fees: [
    { item: 'Abfälle aus Essener Privathaushalten (soweit nicht unten genannt)', price: 'kostenlos' },
    { item: 'Kleinmengen Baumischabfälle, Bauschutt, Restabfall, Wurzeln/Stammholz', price: '1 Eimer (max. 6) € 1,00; 1 Abfallsack (max. 3) € 5,00; bis 0,5 m³ € 10,00; bis 1 m³ € 20,00' },
    { item: 'Baumischabfälle / Bauschutt / Restabfall / Wurzeln und Stammholz', price: '€ 150,00 / € 45,00 / € 75,00 / € 71,50 pro t' },
    { item: 'Behandelte Hölzer', price: '€ 125,00 pro t' },
    { item: 'Asbestzement/Eternit (verpackt)', price: '€ 145,00 pro t' },
    { item: 'Autoreifen', price: '€ 2,50 ohne Felge, € 3,00 mit Felge' },
    { item: 'Lösemittelgemische/Altöl', price: '€ 1,00 pro kg' },
  ],
  verify: '[quelle] Annahmeliste je Standort nicht als Text veröffentlicht (Abfall-ABC nur per Skript); accepts nur aus den allgemeinen Hinweisen der EBE-Seiten.',
};
const xmas = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const xmasMitte = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const xmasLong = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0 });
const accStation = (o = {}) => A({ metaal: 'kostenlos', tuinafval: 'kostenlos (Äste max. 5 cm, keine Wurzeln)', papier: 'kostenlos', 'harde-kunststof': 'kostenlos', ...o });
const note = 'Sonntags und an gesetzlichen Feiertagen geschlossen. Je nach Auslastung kann die Zufahrt bis 45 Minuten vor Schließung begrenzt werden.';
const maex = (t) => `Self-Service mit der MAEX-App (Zeitfenster buchen, nur für Essener): ${t}.`;
const station = { hours: H('mo-mi,fr 07:30-15:00; do 07:30-18:00; sa 08:00-13:00'), hours_note: note, limits: 'Keine Anlieferung mit Anhänger.' };
export default [
  L({ ...common, site: 'werden', district: 'Werden', name: 'Recyclinghof Werden', address: 'Laupendahler Landstraße 150, 45239 Essen',
    hours: H('mo-mi,fr 08:00-15:00; do 09:00-18:00'), rules: [R('08:00-14:00', { dates: ['2026-12-19'], label: 'Samstag' })], payment: 'Nur Barzahlung', exceptions: xmas, none: ['limits'],
    accepts: A({ metaal: 'kostenlos', tuinafval: 'kostenlos (Äste max. 5 cm)' }),
    hours_note: 'Samstags nur in der Regel am letzten Samstag im Monat 08:00-14:00 Uhr (2026: 29.08., 26.09., 31.10., 28.11., 19.12.). ' + note }),
  L({ ...common, site: 'recyclingzentrum-nord', name: 'Provisorisches Recyclingzentrum Nord', address: 'Stauderstraße 219, 45327 Essen',
    hours: H('mo-fr 14:00-18:00; sa 07:30-13:00'), payment: 'Nur Barzahlung', exceptions: xmas, none: ['limits'],
    accepts: A({ metaal: 'kostenlos', tuinafval: 'kostenlos (Äste max. 5 cm)' }),
    hours_note: 'Geöffnet ab 16.11.2026. Vormittags nur für Gewerbetreibende. ' + note,
    notes: ['Provisorium während des Umbaus des Recyclinghofs Altenessen (Wiedereröffnung voraussichtlich Mitte 2027).'] }),
  L({ ...common, ...station, site: 'mitte', name: 'Recyclingstation Mitte', address: 'Pferdebahnstraße 32, 45141 Essen', exceptions: xmasMitte, none: ['payment'], accepts: accStation(),
    notes: [maex('Mo, Di, Mi, Fr 15:30-22:00, Do 18:30-22:00, Sa 13:30-19:00')] }),
  L({ ...common, ...station, site: 'ost', name: 'Recyclingstation Ost', address: 'Elisenstraße 76, 45139 Essen', exceptions: xmasLong, none: ['payment'], accepts: A({ metaal: 'kostenlos', tuinafval: 'kostenlos (Äste max. 5 cm)' }),
    hours_note: 'Betriebsferien: geschlossen vom 24.12.2026 bis 1.1.2027, wieder geöffnet ab Samstag 2.1.2027. ' + note }),
  L({ ...common, ...station, site: 'sued-ost', name: 'Recyclingstation Süd/Ost', address: 'Langenberger Str. 564, 45277 Essen', exceptions: xmasLong, none: ['payment'], accepts: accStation({ elektrisch: 'donnerstags nur bis 15:00 Uhr' }),
    hours_note: 'Betriebsferien: geschlossen vom 24.12.2026 bis 1.1.2027, wieder geöffnet ab Samstag 2.1.2027. ' + note,
    notes: ['Elektrogeräte donnerstags nur bis 15:00 Uhr.', maex('Mo, Di, Mi, Fr 15:10-22:00, Do 18:10-22:00, Sa 13:10-19:00')] }),
];
