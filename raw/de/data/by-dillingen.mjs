import { H, X, L, R } from '../lib.mjs';
// Landkreis Dillingen a.d.Donau: Recyclinghöfe des AWV Nordschwaben (Zweckverband der Landkreise Donau-Ries und Dillingen).
// Hours + coordinates from the AWV AWIDO portal (Detailansicht je Recyclinghof), embedded on awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html.
const src = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const WINTER = { from: '12-01', to: '02-29' };
const WD = '08:30-12:00,13:00-17:00';
const r = (city, site, street, hours, lat, lng, extra = {}) => L({
  kreis: '09773', city, site, name: `Recyclinghof ${city}`, operator: 'AWV Nordschwaben',
  address: `${street}, ${city}`, hours: H(hours),
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: src,
  notes: ['An gesetzlichen Feiertagen, Faschingsdienstag (nachmittags), 15.08., 24.12. und 31.12. geschlossen.'],
  lat, lng, source_url: src, ...extra,
});
export default [
  r('Bachhagel', 'sankt-georg-strasse', 'Sankt-Georg-Straße', 'sa 09:00-13:00', 48.62712, 10.33223,
    { checked_at: '2026-12-18' }),
  r('Bissingen', 'thalheim', 'Verbindungsstraße nach Thalheim', 'mi 14:00-17:00; sa 09:00-13:00', 48.726, 10.55675),
  r('Buttenwiesen', 'frauenstetten', 'Frauenstetten, Kirchenstraße', 'sa 09:00-13:00', 48.58224, 10.72658, { district: 'Frauenstetten' }),
  r('Dillingen a.d. Donau', 'nachtweide', 'Nachtweide 14 (Betriebsgelände Fa. Fisel)', `di-fr ${WD}; sa 09:00-14:00`, 48.5704, 10.50796, { name: 'Recyclinghof Dillingen' }),
  r('Glött', 'klaeranlage', 'An der Kläranlage', 'sa 09:00-12:00', 48.51177, 10.48097, {
    hours_note: 'März bis November jeden Samstag; Dezember bis Februar nur am 1. und 3. Samstag im Monat.',
    alt_hours: [{ label: 'Dezember bis Februar (nur 1. und 3. Samstag im Monat)', hours: H(''), period: WINTER }],
    rules: [R('sa 09:00-11:00', { nth: [1, 3], period: WINTER, label: 'Dezember bis Februar' })],
  }),
  r('Gundelfingen a.d. Donau', 'lauinger-strasse', 'Lauinger Str. 89', `di-fr ${WD}; sa 09:00-14:00`, 48.56388, 10.39667,
    { name: 'Recyclinghof Gundelfingen/Lauingen' }),
  r('Höchstädt a.d. Donau', 'bruckwoerthweg', 'Bruckwörthweg', 'mi,fr 14:00-17:00; sa 09:00-13:00', 48.61355, 10.58082, { name: 'Recyclinghof Höchstädt' }),
  r('Holzheim', 'ziegelbergstrasse', 'Ziegelbergstraße 50', 'sa 10:00-12:00', 48.51178, 10.56014),
  r('Villenbach', 'rischgauer-strasse', 'Rischgauer Straße 14', '', 48.50711, 10.61561, { rules: [R('sa 13:00-15:00', { nth: [1, 3] })], hours_note: 'Nur am 1. und 3. Samstag im Monat geöffnet.' }),
  r('Wertingen', 'hettlinger-strasse', 'Hettlinger Straße', `di-fr ${WD}; sa 09:00-14:00`, 48.54175, 10.67831),
  r('Wittislingen', 'papiermuehlweg', 'Papiermühlweg 2', 'sa 09:00-12:00', 48.61463, 10.4329, {
    alt_hours: [{ label: 'März bis November', hours: H('fr 15:00-17:00; sa 09:00-12:00'), period: { from: '03-01', to: '11-30' } }],
  }),
  // Bächingen / Haunsheim: hours only in the AWV map layer (https://portal.awido.de/Customer/awv-nordschwaben/Sammelstellen.txt, Stand 14.04.2026);
  // the live portal tile shows both as "Vorübergehend geschlossen".
  r('Bächingen', 'seehofstrasse', 'Seehofstraße 10', '', 48.544509, 10.311624, {
    rules: [R('sa 12:00-14:00', { nth: [1, 3] })],
    name: 'Recyclinghof Bächingen', operator: 'AWV Nordschwaben / Gemeinde Bächingen',
    hours_note: 'Nur am 1. und 3. Samstag im Monat. Ab 21.11.2026 vorübergehend (voraussichtlich ca. 3 Monate) personell bedingt geschlossen.',
    exceptions: X({ '2026-12-05': 0, '2026-12-19': 0, '2027-01-02': 0, '2027-01-16': 0, '2027-02-06': 0, '2027-02-20': 0 }),
    exceptions_source_url: 'https://baechingen.de/recyclinghof/',
    source_url: 'https://portal.awido.de/Customer/awv-nordschwaben/Sammelstellen.txt',
    checked_at: '2026-12-18',
    verify: '[neu] Laut baechingen.de ab 21.11.2026 für ca. 3 Monate personell bedingt geschlossen, Wiedereröffnung ohne Datum (AWV-Portal: „Vorübergehend geschlossen“); Zeiten nur aus der AWV-Kartenebene vom 14.04.2026.',
  }),
  r('Haunsheim', 'juraweg', 'Juraweg 3A', '', 48.604725, 10.367328, {
    rules: [R('sa 09:00-11:00', { nth: [1, 3] })],
    hours_note: 'Nur am 1. und 3. Samstag im Monat. Laut AWV-Portal derzeit vorübergehend geschlossen (Stand 16.12.2026).',
    source_url: 'https://portal.awido.de/Customer/awv-nordschwaben/Sammelstellen.txt',
    checked_at: '2026-12-18',
    verify: '[neu] AWV-Portal zeigt am 18.12.2026 „Vorübergehend geschlossen“ ohne Datum; Zeiten nur aus der AWV-Kartenebene vom 14.04.2026; haunsheim.de hat keine Seite zum Recyclinghof.',
  }),
];
