import { H, L, X, A } from '../lib.mjs';
// Landkreis Goslar: KreisWirtschaftsBetriebe Goslar (KWB, Eigenbetrieb des Landkreises). Self-delivery points for households are the
// Abfallentsorgungsanlage "Im Heiligenholze" and the Müllumschlagstationen Clausthal-Zellerfeld and Bornhausen (price list has a PRIVAT column).
// Kompostwerk Upen (Grüngut only, separate company) not listed.
const base = 'https://www.kwb-goslar.de/Abfallwirtschaft/Dienstleistungen/Entsorgungsanlagen/index.php?object=tx,3344.1&ModID=9&NavID=3344.79&FID=';
const fees = 'https://www.kwb-goslar.de/media/custom/3344_60_1.PDF?1766392394';
const op = 'KreisWirtschaftsBetriebe Goslar';
// Round 8: Preisliste "gültig ab 01.01.2026" (private Haushalte). Its table text is jumbled in extraction, so only rows whose
// Annahmestelle and prices line up are used; holiday notice "Geänderte Öffnungszeiten während der Feiertage" (KWB, 2026/27).
const hol = 'https://www.kwb-goslar.de/index.php?object=tx,3344.5&ModID=7&FID=3344.751.1';
const r8 = { fees_year: 2026, exceptions_source_url: hol, accepts_source_url: fees, checked_at: '2026-12-18',
  verify: '[quelle] Preisliste 2026 (PDF) nur teilweise lesbar; weitere Abfallarten und Preise je Annahmestelle im Original prüfen.' };
const misch = { item: 'Baumischabfälle', price: '€ 233,10 pro Mg; unter 200 kg € 35,00; € 56,00 pro m³' };
const elektro = { item: 'Elektrogeräte (haushaltsübliche Mengen)', price: '€ 0,00' };
const feeNote = 'Selbstanlieferung kostenpflichtig nach der Preisliste der KWB für private Haushalte (Pauschalen für Kleinmengen).';
export default [
  L({ kreis: '03153', city: 'Bad Harzburg', district: 'Harlingerode', site: 'im-heiligenholze', name: 'Abfallentsorgungsanlage "Im Heiligenholze"',
    operator: op, address: 'Landstraße 88b, 38667 Bad Harzburg/Harlingerode', phone: '05321 3363-10',
    hours: H('mo-fr 07:30-16:00; sa 09:00-12:00'),
    hazardous: true, fees_source_url: fees, ...r8,
    fees: [misch, elektro, { item: 'Kabelschrott', price: '€ 0,00' }, { item: 'Schadstoffe aus privaten Haushalten (handelsübliche Mengen)', price: 'kostenfrei' }],
    accepts: A({ 'bouw-sloopafval': '€ 233,10 pro Mg, unter 200 kg € 35,00', elektrisch: 'kostenlos', kca: 'aus privaten Haushalten kostenfrei', metaal: 'Kabelschrott kostenlos' }),
    access: 'Private Haushalte; gewerbliche Sonderabfälle nur nach Terminabsprache.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), hours_note: 'Am 24.12., 31.12.2026 und 02.01.2027 nur 09:00-12:00.',
    none: ['payment', 'limits', 'holidays', 'appointment'],
    notes: [feeNote, 'Mit Zwischenlager für Sonderabfall-Kleinmengen.', 'Gewerbliche Anlieferung von Sonderabfällen nur nach Terminabsprache.'],
    lat: 51.905664, lng: 10.495766,
    source_url: base + '3344.257.1' }),
  L({ kreis: '03153', city: 'Clausthal-Zellerfeld', site: 'altenauer-strasse', name: 'Müllumschlagstation Clausthal-Zellerfeld',
    operator: op, address: 'Altenauer Straße 51, 38678 Clausthal-Zellerfeld', phone: '05323 2744',
    hours: H('di 08:00-12:00; mi 13:00-16:00; fr 12:00-16:00; sa 08:30-12:00'),
    fees_source_url: fees, notes: [feeNote], ...r8, fees: [elektro],
    accepts: A({ elektrisch: 'kostenlos' }), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    none: ['payment', 'limits', 'access', 'holidays', 'appointment'],
    lat: 51.8039445, lng: 10.3578061,
    source_url: base + '3344.481.1' }),
  L({ kreis: '03153', city: 'Seesen', district: 'Bornhausen', site: 'bornhausen', name: 'Müllumschlagstation Bornhausen',
    operator: op, address: 'Bundesstraße 243 / Sonderweg, 38723 Seesen/Bornhausen', phone: '05381 3172',
    hours: H('di,do 08:30-12:30,13:00-16:00; mi,fr 13:00-16:00; sa 09:00-12:00'),
    fees_source_url: fees, notes: [feeNote], ...r8, fees: [misch, elektro, { item: 'Kabelschrott', price: '€ 0,00' }],
    accepts: A({ 'bouw-sloopafval': '€ 233,10 pro Mg, unter 200 kg € 35,00', elektrisch: 'kostenlos', metaal: 'Kabelschrott kostenlos' }), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    none: ['payment', 'limits', 'access', 'holidays', 'appointment'],
    lat: 51.922651, lng: 10.149808,
    source_url: base + '3344.482.1' }),
];
