import { H, X, L, A } from '../lib.mjs';
const freeAcc = { metaal: 'frei', elektrisch: 'frei', 'koel-vries': 'frei', tuinafval: 'privat frei', papier: 'frei', kca: 'privat frei (haushaltsübliche Menge)', glas: 'frei (Behälterglas)', pmd: 'frei, max. 100 l pro Tag',
  hout: '151 € pro t; unter 200 kg 30 €', puin: '75 € pro t; unter 200 kg 15 €', banden: 'ab 4,50 € pro Stück' };
const fullAcc = A({ ...freeAcc, restafval: '286 € pro t; unter 200 kg 46,28 €', 'bouw-sloopafval': '286 € pro t; unter 200 kg 46,28 €', 'grof-restafval': 'privat mit Wertscheck 2x pro Jahr frei', asbest: '380 € pro t; unter 200 kg 75 €',
  'c-hout': '151 € pro t; unter 200 kg 30 €', mineralwolle: '950 € pro t; unter 200 kg 190 €' });
// AWB Ahrweiler AöR: AWZ Niederzissen, WSZ Remagen-Kripp, UWZ Leimbach.
const B = 'https://www.meinawb.de/';
const EXC = 'https://www.meinawb.de/weihnachten-und-neujahr-geänderte-abfuhrtermine-und-öffnungszeiten';
const FEES = 'https://www.meinawb.de/storage/media/general/Download-Entsorgungsgebu%CC%88hren-2023.pdf';
const common = [
  { item: 'Altmetall, Elektroschrott, Kühlgeräte, Altpapier', price: 'kostenlos' },
  { item: 'Grünabfall privat', price: 'kostenlos' },
  { item: 'Verwertbares Holz', price: '€ 151 pro t; Kleinmenge unter 200 kg € 30' },
  { item: 'Bauschutt unbelastet', price: '€ 75 pro t; Kleinmenge unter 200 kg € 15' },
  { item: 'KFZ-Reifen', price: 'ab € 4,50 pro Stück' },
];
const full = [
  { item: 'Sperrmüll privat mit Wertscheck (bis 250 kg / 3 m³)', price: '2x pro Jahr kostenlos' },
  { item: 'Abfall zur Beseitigung (Restmüll, Baumischabfall, Sperrmüll gewerblich/ohne Anlieferungsschein)', price: '€ 286 pro t; Kleinmenge unter 200 kg € 46,28' },
  { item: 'Asbest', price: '€ 380 pro t; Kleinmenge unter 200 kg € 75' },
  ...common,
];
const hof = (city, site, name, address, page, hours, extra = {}) => L({
  kreis: '07131', city, site, name, operator: 'AWB Ahrweiler AöR', address, hours,
  hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung. Änderungen aufgrund von Feiertagen möglich.',
  fees_source_url: B + page, hazardous: true,
  limits: 'Verkaufsverpackungen max. 100 l (0,1 m³) pro Tag.',
  exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0 }),
  exceptions_source_url: EXC, appointment: 'none', accepts: fullAcc, accepts_source_url: B + page, checked_at: '2026-12-18',
  source_url: B + page, ...extra,
});
const SPLIT = H('mo-fr 08:00-12:00,13:00-16:00; sa 08:30-13:00');
export default [
  hof('Niederzissen', 'awz', 'Abfallwirtschaftszentrum Niederzissen "Auf dem Scheid"', 'Industriegebiet Scheid 39, 56651 Niederzissen', 'awz-niederzissen',
    H('mo-fr 08:00-16:00; sa 08:30-13:00'), {
      fees: full,
      notes: ['Problemabfälle aus Privathaushalten (haushaltsübliche Mengen, z. B. Farben, Medikamente, Altöl) kostenlos.', 'Auch Asbest, Mineralfasern (KMF) und belastetes Holz gegen Gebühr.'],
    }),
  hof('Remagen', 'kripp', 'Wertstoffzentrum Remagen-Kripp', 'Ringofenstraße, 53424 Remagen', 'wsz-remagen-kripp', SPLIT, {
    district: 'Kripp',
    fees: [...common, { item: 'Erdaushub unbelastet', price: '€ 46 pro t; Kleinmenge unter 200 kg € 9' }],
    accepts: A({ ...freeAcc, kca: 'privat frei, nur mittwochs', hout: '151 € pro t; unter 200 kg 30 €; Kofferraum 15 €', grond: '46 € pro t; unter 200 kg 9 €' }),
    fees_source_url: FEES,
    notes: ['Hinter Beton-Union.', 'Problemabfälle privat nur mittwochs 10-12 und 13-15 Uhr.'],
  }),
  hof('Leimbach', 'uwz', 'Umschlag- und Wertstoffzentrum Adenau-Leimbach', 'An der B257, 53518 Leimbach', 'uwz-leimbach', SPLIT, {
    fees: full,
    notes: ['Problemabfälle privat nur freitags 10-12 und 13-15 Uhr.', 'Auch Asbest, Mineralfasern (KMF) und belastetes Holz gegen Gebühr.'],
  }),
];
