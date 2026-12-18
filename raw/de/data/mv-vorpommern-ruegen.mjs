import { H, X, L, R } from '../lib.mjs';
// Landkreis Vorpommern-Rügen, Eigenbetrieb Abfallwirtschaft: 7 Wertstoffhöfe on one page, read 2026-12-08.
// Hours updated 2026-12-16 to the "Neue Öffnungszeiten 2027" PDF linked from that page (valid from 1.1.2027).
const pdf27 = 'https://www.lk-vr.de/media/custom/3034_9159_1.PDF?1796915164';
const src = 'https://www.lk-vr.de/Kreisverwaltung/Abfallwirtschaft/Entsorgung/Wertstoffh%C3%B6fe/';
const feesUrl = 'https://www.lk-vr.de/Kreisverwaltung/Abfallwirtschaft/Geb%C3%BChren/';
const common = {
  kreis: '13073', operator: 'Landkreis Vorpommern-Rügen, Eigenbetrieb Abfallwirtschaft', appointment: 'none',
  access: 'Gebührenfreie Abgabe (und Grünabfall-Anlieferung) nur, wenn das Grundstück des Anlieferers an die Abfallentsorgung des Landkreises Vorpommern-Rügen angeschlossen ist.',
  fees: [
    { item: 'Sperrmüll, Papier/Pappe, Haushaltsschrott, Verkaufsverpackungen, Elektronikschrott, Leuchtstoffröhren, Batterien', price: 'kostenlos' },
    { item: 'Abfall zur Beseitigung', price: '€ 7,72 bis Kofferraum; € 24,11 bis Pkw-Anhänger (einachsig)' },
    { item: 'Grüngut (max. 2 m Kantenlänge)', price: '€ 1,98 bis Kofferraum; € 6,20 bis Pkw-Anhänger (einachsig)' },
  ],
  fees_source_url: feesUrl,
  limits: 'Nur haushaltsübliche Mengen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: src, source_url: pdf27,
};
const sat = (n) => `Öffnungszeiten ab 1.1.2027. Samstags nur am ${n} Samstag des Monats geöffnet: Januar–März und Oktober–Dezember 9:00–13:00 Uhr, April–September 8:00–12:00 Uhr.`;
const satRules = (n) => [R('sa 09:00-13:00', { nth: [n], period: { from: '10-01', to: '03-31' } }), R('sa 08:00-12:00', { nth: [n], period: { from: '04-01', to: '09-30' } })];
const new27 = 'Öffnungszeiten ab 1.1.2027 (neu: jeden Samstag geöffnet).';
const dec19 = X({ '2026-12-19': 0, '2026-12-24': 0, '2026-12-31': 0 }); // 2026 schedule: in December only the 1st Saturday
const samtensNote = 'Asbestzementplatten, teerhaltige Abfälle und Dämmmaterial (gebührenpflichtig) nur in Samtens und Stralsund.';
export default [
  L({ ...common, city: 'Barth', site: 'wertstoffhof', name: 'Wertstoffhof Barth', address: 'Gewerbegebiet am Betonwerk 4, 18356 Barth', phone: '038231 452219',
    hours: H('mo,mi 09:30-12:00,13:00-17:00; di,do 10:30-12:00,13:00-18:00; fr 09:30-12:00,13:00-16:00'), rules: satRules(3), hours_note: sat('3.') }),
  L({ ...common, city: 'Camitz', site: 'wertstoffhof', name: 'Wertstoffhof Camitz', address: 'Grueler Straße 6, 18334 Camitz', phone: '038222 285',
    hours: H('mo,mi 09:00-12:00,13:00-17:00; di,do 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-16:00'), rules: satRules(2), hours_note: sat('2.') }),
  L({ ...common, city: 'Grimmen', site: 'wertstoffhof', name: 'Wertstoffhof Grimmen', address: 'Kaschower Damm 28, 18507 Grimmen', phone: '038326 66325',
    hours: H('mo,mi 09:00-12:00,13:00-17:00; di,do 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-17:00; sa 08:00-14:00'),
    hours_note: new27, exceptions: dec19 }),
  L({ ...common, city: 'Ribnitz-Damgarten', district: 'Damgarten', site: 'wertstoffhof', name: 'Wertstoffhof Ribnitz-Damgarten', address: 'An der Mühle 13, 18311 Ribnitz-Damgarten', phone: '03821 7091852',
    hours: H('mo,mi 09:30-12:00,13:00-17:00; di,do 10:30-12:00,13:00-18:00; fr 09:30-12:00,13:00-16:00'), rules: satRules(4), hours_note: sat('4.') }),
  L({ ...common, city: 'Samtens', site: 'wertstoffhof', name: 'Wertstoffhof Samtens', address: 'Industriestraße 4, 18573 Samtens', phone: '038306 20810',
    hours: H('mo,mi 09:00-12:00,13:00-17:00; di,do 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-16:00'), rules: satRules(2), hours_note: sat('2.'), notes: [samtensNote] }),
  L({ ...common, city: 'Stralsund', site: 'wertstoffhof', name: 'Wertstoffhof Stralsund', address: 'Koppelstraße 1 (Zufahrt Wertstoffhof), Stralsund', phone: '03831 28485-17',
    hours: H('mo,mi 09:00-12:00,13:00-17:00; di,do 09:00-12:00,13:00-18:00; fr 09:00-12:00,13:00-17:00; sa 08:00-14:00'),
    alt_hours: [{ label: 'Mai bis Oktober', hours: H('mo-fr 09:00-12:00,13:00-18:00; sa 08:00-14:00'), period: { from: '05-01', to: '10-31' } }],
    hours_note: new27, exceptions: dec19,
    notes: [samtensNote, 'Auf dem Gelände der Nehlsen MV GmbH & Co. KG.'] }),
  L({ ...common, city: 'Sagard', site: 'wertstoffhof', name: 'Wertstoffhof Sagard', address: 'Sassnitzer Straße 12, 18551 Sagard', phone: '038302 569980',
    hours: H('di,do 09:30-12:00,12:45-15:30; mi 10:30-12:00,12:45-17:00'),
    fees: common.fees.map((f) => f.item.startsWith('Sperrmüll') ? { ...f, item: 'Sperrmüll, Papier/Pappe, Haushaltsschrott, Verkaufsverpackungen, Leuchtstoffröhren, Batterien' } : f),
    notes: ['Kein Elektronikschrott.'],
    exceptions: X(Object.fromEntries([...Array(18)].map((_, i) => { const d = new Date(Date.UTC(2026, 11, 18 + i)); return [d.toISOString().slice(0, 10), 0]; }))) }),
];
