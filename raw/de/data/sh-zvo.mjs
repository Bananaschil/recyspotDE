import { H, X, L, R, A } from '../lib.mjs';
// ZVO Zweckverband Ostholstein: 3 Recyclinghöfe on one page, read 2026-12-08, re-checked 2026-12-18.
const src = 'https://www.zvo.com/abfall-privatkunden';
const feePdf = 'https://www.zvo.com/files/downloads/abfall/Geb%C3%BChren%C3%BCbersicht%20Selbstanlieferung%20Recyclingh%C3%B6fe%202026.pdf';
const common = {
  kreis: '01055', operator: 'ZVO Zweckverband Ostholstein', appointment: 'none',
  access: 'Kostenlose Sperrmüllanlieferung nur für Kunden mit Restabfallbehälter in der Regelabfuhr; Abgaben durch Dritte (Containerdienste, Verwandte, Nachbarn, Entrümpler) sind kostenpflichtig.',
  fees: [
    { item: 'Sperrmüll (Kunden mit Restabfallbehälter)', price: 'kostenlos' },
    { item: 'Wertstoffe, Elektro- und Elektronikgeräte, Kühlgeräte, Batterien, Lampen (haushaltsübliche Menge)', price: 'kostenlos' },
    { item: 'Schadstoffe aus Privathaushalten (max. 20 kg/20 l)', price: 'kostenlos' },
    { item: 'Grün- und Strauchschnitt, sauber', price: '€ 15,00 je m³ (mind. 0,5 m³); ab 200 kg € 60,00 je t' },
    { item: 'Grün- und Strauchschnitt, verunreinigt', price: '€ 159,00 je t' },
    { item: 'Grünschnitt, sauber (100-l-Sack)', price: '€ 1,50 je Sack' },
    { item: 'Baumstümpfe (Stubben)', price: '€ 19,50 je m³' },
    { item: 'Dämmmaterial (Mineral-, Glas-, Steinwolle, in durchsichtigen Säcken)', price: '€ 123,00 je angef. m³; € 12,30 je 100-l-Sack' },
    { item: 'Mineralische Abfälle (z. B. verunreinigter Bauschutt)', price: '€ 117,70 pro t; € 21,00 je angef. m³; Kleinstmenge (max. 0,5 m³) € 10,50 pauschal' },
    { item: 'Asbest und Asbestzementabfälle', price: '€ 131,70 pro t; Kleinstmenge € 2,40 pauschal' },
    { item: 'Gipsabfälle, Gas- und Porenbeton', price: '€ 155,00 pro t; € 29,00 pro m³; Kleinstmenge (max. 100 l) € 2,90 pauschal' },
    { item: 'Sonstige Abfälle zur Beseitigung', price: '€ 185,20 pro t; € 20,80 je angef. m³; 120-l-Sack € 5,50' },
    { item: 'Sperrmüll (gewerblich / nicht anspruchsberechtigt)', price: '€ 40,70 je angef. m³' },
    { item: 'Big Bag (z. B. für Asbest)', price: '€ 26,00 pro Stück' },
  ],
  fees_year: 2026, fees_source_url: feePdf,
  accepts: A({
    'grof-restafval': 'kostenlos für Kunden mit Restabfallbehälter (1 bis 3 m³); sonst € 40,70 je angef. m³',
    restafval: 'sonstige Abfälle zur Beseitigung: € 185,20 pro t, € 20,80 je angef. m³, 120-l-Sack € 5,50',
    puin: 'verunreinigter Bauschutt: € 117,70 pro t, € 21,00 je angef. m³, bis 0,5 m³ € 10,50',
    asbest: '€ 131,70 pro t; Kleinstmenge € 2,40', mineralwolle: '€ 123,00 je angef. m³; € 12,30 je 100-l-Sack, in durchsichtigen Säcken',
    gips: '€ 155,00 pro t; € 29,00 pro m³; bis 100 l € 2,90',
    tuinafval: 'sauber € 15,00 je m³ (ab 200 kg € 60,00 je t); verunreinigt € 159,00 je t', boomstronken: '€ 19,50 je m³',
    papier: 'kostenlos', textiel: 'kostenlos', 'harde-kunststof': 'verwertbare Altkunststoffe, kostenlos', metaal: 'kostenlos', cd: 'kostenlos',
    kca: 'kostenlos (max. 20 kg/20 l)', 'koel-vries': 'kostenlos', elektrisch: 'kostenlos', batterijen: 'kostenlos, auch Pkw-/Lkw-Bleibatterien', lampen: 'kostenlos',
  }),
  accepts_source_url: feePdf,
  limits: 'Sperrmüll mind. 1 m³, höchstens 3 m³ pro Anlieferung; Einzelstücke max. 2,00 × 1,50 × 0,75 m und 75 kg; Schadstoffe max. 20 kg/20 l.',
  phone: '04561 399-600', hazardous: true,
  none: ['payment', 'holidays'],
  hours_note: 'Letzte Verwiegung 10 Minuten vor Schließung.',
  exceptions: X({ '2026-12-11': '16:00', '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: src,
  source_url: src, checked_at: '2026-12-18',
};
const nov = 'November bis Februar samstags nur am letzten Samstag im Monat geöffnet (8:00–13:00 Uhr).';
const seasonalSat = {
  hours: H('mo-do 07:30-16:00; fr 07:30-18:00'),
  alt_hours: [{ label: 'März bis Oktober (jeden Samstag)', hours: H('mo-do 07:30-16:00; fr 07:30-18:00; sa 08:00-13:00'), period: { from: '03-01', to: '10-31' } }],
  rules: [R('sa 08:00-13:00', { nth: [-1], period: { from: '11-01', to: '02-29' } })],
};
export default [
  L({ ...common, ...seasonalSat, city: 'Neuratjensdorf', site: 'recyclinghof-nord', name: 'Recyclinghof Nord, Neuratjensdorf', address: 'Meeschendorfer Weg, 23758 Neuratjensdorf',
    accepts: [...common.accepts, ...A({ zonnepanelen: 'kostenlos' })],
    hours_note: common.hours_note + ' ' + nov, notes: ['PV-Module werden nur hier angenommen.'] }),
  L({ ...common, ...seasonalSat, city: 'Neustadt in Holstein', site: 'recyclinghof-mitte', name: 'Recyclinghof Mitte, Neustadt', address: 'Einfahrt Industrieweg, 23730 Neustadt',
    hours_note: common.hours_note + ' ' + nov }),
  L({ ...common, city: 'Bad Schwartau', site: 'recyclinghof-sued', name: 'Recyclinghof Süd, Bad Schwartau', address: 'Loog 13, 23611 Bad Schwartau',
    hours: H('mo-do 07:30-16:00; fr 07:30-18:00; sa 08:00-13:00') }),
];
