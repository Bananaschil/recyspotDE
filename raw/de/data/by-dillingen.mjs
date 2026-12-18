import { A, H, X, L, R } from '../lib.mjs';
// Landkreis Dillingen a.d.Donau: Recyclinghöfe des AWV Nordschwaben (Zweckverband der Landkreise Donau-Ries und Dillingen).
// Hours + coordinates from the AWV AWIDO portal (Detailansicht je Recyclinghof), embedded on awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html.
const src = 'https://www.awv-nordschwaben.de/sammelstellen/oeffnungszeiten.html';
const WINTER = { from: '12-01', to: '02-29' };
const WD = '08:30-12:00,13:00-17:00';
// Round 8: AWV Nordschwaben Abfall-ABC (AWIDO, getAbcDetails) names which Recyclinghöfe take which streams; fees from Gebührensatzung 2026
// (https://www.awv-nordschwaben.de/der-awv/satzungen.html). No 2027 Satzung online yet.
const ABC = 'https://awido.cubefour.de/Customer/awv-nordschwaben/v3/ABC.aspx';
const FEES_SRC = 'https://www.awv-nordschwaben.de/files/awv/Dokumente/Satzung/Gebuehrensatzung-2026.pdf';
const BIG = ['Bachhagel', 'Bissingen', 'Dillingen', 'Binsberg', 'Glockenfeldweg', 'Gundelfingen', 'Höchstädt', 'Monheim', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const A4 = [...BIG, 'Buttenwiesen', 'Fremdingen', 'Harburg', 'Tapfheim'];
const KMF = BIG.filter((k) => k !== 'Monheim');
const FLACH = ['Bachhagel', 'Dillingen', 'Binsberg', 'Gundelfingen', 'Höchstädt', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const FENSTER = ['Dillingen', 'Glockenfeldweg', 'Binsberg', 'Gundelfingen', 'Monheim', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Wertingen'];
const EBIKE = ['Binsberg', 'Dillingen', 'Gundelfingen', 'Nördlingen', 'Rain', 'Wertingen'];
const LOESCH = ['Binsberg', 'Glockenfeldweg', 'Nördlingen', 'Oettingen', 'Rain', 'Wemding', 'Gundelfingen', 'Dillingen', 'Wertingen'];
const awv = (k) => {
  const has = (l) => l.includes(k);
  const fees = [
    { item: 'Sperrmüll', price: '€ 4,50 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' },
    { item: 'Altholz A I–A III (sortenrein, haushaltsübliche Menge)', price: '€ 3,50 je angefangene 250 l' },
    { item: 'Bauschutt sortenrein', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' },
    { item: 'Baustellenabfälle', price: '€ 15,00 je angefangene 250 l; Kleinmenge bis 50 l € 3,00' },
    { item: 'Schrott, Elektrogeräte, Gelbe Säcke, Papier', price: 'kostenlos' },
    { item: 'Hausmüllähnlicher Gewerbemüll', price: '€ 10,00 je angefangene 250 l' },
    { item: 'KMF-Sack (Verkauf)', price: '€ 2,00 (groß) / € 3,50 (XXL) pro Sack' },
    ...(has(A4) ? [{ item: 'Altholz A IV aus Privathaushalt', price: '€ 9,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(FENSTER) ? [{ item: 'Altfenster (A IV) aus Privathaushalt', price: '€ 9,00 je angefangene 250 l' }] : []),
    ...(has(FLACH) ? [{ item: 'Flachglas', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(BIG) ? [{ item: 'Gipskarton', price: '€ 10,00 je angefangene 250 l; Kleinmenge bis 50 l € 2,00' }] : []),
    ...(has(KMF) ? [{ item: 'Künstliche Mineralfasern (nur in KMF-Säcken)', price: '€ 15,00 je angefangene 250 l; Kleinmenge bis 50 l € 3,00' }] : []),
    ...(has(LOESCH) ? [{ item: 'Feuerlöscher 1–6 kg / 7–12 kg', price: '€ 12,00 / € 20,00 pro Stück' }] : []),
  ];
  return {
    phone: '0906 7803-0', appointment: 'none',
    accepts: A({
      'grof-restafval': '€ 4,50 je angefangene 250 l; bis 50 l € 2,00', matrassen: '', tapijt: '',
      hout: 'A I–A III, € 3,50 je angefangene 250 l',
      ...(has(A4) ? { 'c-hout': '€ 9,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      puin: 'sortenrein, € 10,00 je angefangene 250 l; bis 50 l € 2,00', 'bouw-sloopafval': '€ 15,00 je angefangene 250 l; bis 50 l € 3,00',
      metaal: 'kostenlos', papier: 'kostenlos', pmd: 'Gelbe Säcke, kostenlos', 'harde-kunststof': '', piepschuim: 'sauberes weißes Styropor, kostenlos', kurk: '',
      ...(has(BIG) ? { elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: '', cartridges: '', gips: '€ 10,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      ...(has(KMF) ? { mineralwolle: 'nur in zugelassenen KMF-Säcken, € 15,00 je angefangene 250 l; bis 50 l € 3,00' } : {}),
      ...(has(FLACH) ? { vlakglas: '€ 10,00 je angefangene 250 l; bis 50 l € 2,00' } : {}),
      ...(has(EBIKE) ? { batterijen: 'E-Bike-Akkus kostenlos' } : {}),
    }),
    not_accepted: ['banden', 'zonnepanelen', 'gasflessen', 'asbest', 'kca', ...(has(BIG) ? [] : ['elektrisch', 'koel-vries', 'lampen', 'gips'])],
    accepts_source_url: ABC,
    fees, fees_year: 2026, fees_source_url: FEES_SRC,
    limits: 'Haushaltsübliche Menge, max. 5 m³; Bauschutt und Baustellenabfälle max. 2.500 Liter pro Tag (selbst abladen).',
    hazardous: false,
    holidays: 'closed',
    none: ['access', 'payment'],
    checked_at: '2026-12-18',
  };
};
const keyOf = (city, site) => (site === 'binsberg' ? 'Binsberg' : site === 'glockenfeldweg' ? 'Glockenfeldweg' : city.split(/[ .]/)[0]);
const r = (city, site, street, hours, lat, lng, extra = {}) => L({
  kreis: '09773', city, site, name: `Recyclinghof ${city}`, operator: 'AWV Nordschwaben',
  address: `${street}, ${city}`, hours: H(hours),
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': '12:00' }),
  exceptions_source_url: src,
  notes: ['An gesetzlichen Feiertagen, Faschingsdienstag (nachmittags), 15.08., 24.12. und 31.12. geschlossen.'],
  lat, lng, source_url: src, ...awv(keyOf(city, site)), ...extra,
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
