import { H, X, L, R, A } from '../lib.mjs';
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
    { item: 'Abfall zur Beseitigung', price: '€ 7,72 Kofferraum; € 24,11 Pkw-Anhänger einachsig; € 57,87 Kleintransporter/zweiachsiger Anhänger; darüber € 192,90 je t' },
    { item: 'Grüngut (max. 2 m Kantenlänge)', price: '€ 1,98 Kofferraum; € 6,20 Pkw-Anhänger einachsig; € 14,88 Kleintransporter/zweiachsiger Anhänger; darüber € 49,59 je t' },
    { item: 'Teerhaltige Abfälle (nur Samtens, Stralsund)', price: '€ 30,59 Kofferraum; € 95,59 Anhänger einachsig; € 229,41 Kleintransporter; über 400 kg € 764,71 je t' },
    { item: 'Dämmmaterial ohne Asbest (nur Samtens, Stralsund)', price: '€ 5,88 Kofferraum; € 18,38 Anhänger einachsig; € 44,10 Kleintransporter; über 400 kg € 147,00 je t' },
    { item: 'Asbesthaltige Baustoffe (nur Samtens, Stralsund)', price: 'gebrochen € 3,91 Kofferraum / € 12,21 Anhänger / € 29,30 Kleintransporter; ungebrochene Platte € 2,93 je Stück; über 400 kg € 97,66 je t' },
  ],
  fees_source_url: feesUrl,
  limits: 'Nur haushaltsübliche Mengen. Grünabfälle max. 2 m Kantenlänge, keine Baumwurzeln und -stämme. Abrechnung nach Gewicht über 400 kg (in Barth, Camitz, Ribnitz-Damgarten und Sagard schon über 200 kg).',
  accepts_source_url: src,
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
  exceptions_source_url: src, source_url: pdf27,
};
const sat = (n) => `Öffnungszeiten ab 1.1.2027. Samstags nur am ${n} Samstag des Monats geöffnet: Januar–März und Oktober–Dezember 9:00–13:00 Uhr, April–September 8:00–12:00 Uhr.`;
const satRules = (n) => [R('sa 09:00-13:00', { nth: [n], period: { from: '10-01', to: '03-31' } }), R('sa 08:00-12:00', { nth: [n], period: { from: '04-01', to: '09-30' } })];
const new27 = 'Öffnungszeiten ab 1.1.2027 (neu: jeden Samstag geöffnet).';
const dec19 = X({ '2026-12-19': 0, '2026-12-24': 0, '2026-12-31': 0 }); // 2026 schedule: in December only the 1st Saturday
const samtensNote = 'Asbestzementplatten, teerhaltige Abfälle und Dämmmaterial (gebührenpflichtig) nur in Samtens und Stralsund.';
// Round 8: Annahmeliste der Wertstoffhof-Seite und Gebührenseite (gelesen 2026-12-18).
const baseAcc = {
  papier: 'kostenlos', 'grof-restafval': 'kostenlos', restafval: 'Abfall zur Beseitigung (z. B. Wohnungsauflösung): ab € 7,72', tuinafval: 'ab € 1,98; max. 2 m Kantenlänge',
  elektrisch: 'kostenlos', metaal: 'Haushaltsschrott kostenlos', pmd: 'Verkaufsverpackungen kostenlos', lampen: 'Leuchtstoffröhren und Energiesparlampen kostenlos', batterijen: 'kostenlos, keine Autobatterien',
};
const OVVD = ['Samtens', 'Stralsund'];
const post = (r) => {
  const big = OVVD.includes(r.city);
  const acc = { ...baseAcc, ...(big ? { asbest: 'Asbestzementplatten, ab € 3,91 (gebrochen) bzw. € 2,93 je Platte', dakleer: 'Teerpappe, ab € 30,59', mineralwolle: 'Dämmmaterial ohne Asbest, ab € 5,88' } : {}) };
  if (r.city === 'Sagard') delete acc.elektrisch;
  return { ...r, accepts: A(acc), not_accepted: ['boomstronken', ...(big ? [] : ['asbest', 'dakleer', 'mineralwolle']), ...(r.city === 'Sagard' ? ['elektrisch'] : [])] };
};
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
].map(post);
