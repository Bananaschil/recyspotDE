import { H, X, L, R } from '../lib.mjs';
// ZVO Zweckverband Ostholstein: 3 Recyclinghöfe on one page, read 2026-12-08.
const src = 'https://www.zvo.com/abfall-privatkunden';
const common = {
  kreis: '01055', operator: 'ZVO Zweckverband Ostholstein', appointment: 'none',
  access: 'Kostenlose Sperrmüllanlieferung nur für Kunden mit Restabfallbehälter in der Regelabfuhr; Abgaben durch Dritte (Containerdienste, Verwandte, Nachbarn, Entrümpler) sind kostenpflichtig.',
  fees: [
    { item: 'Sperrmüll (Kunden mit Restabfallbehälter)', price: 'kostenlos' },
    { item: 'Elektro- und Elektronikgeräte', price: 'kostenlos' },
    { item: 'Schadstoffe aus Privathaushalten (max. 20 kg/20 l)', price: 'kostenlos' },
  ],
  fees_source_url: src,
  limits: 'Sperrmüll mind. 1 m³, höchstens 3 m³ pro Anlieferung; Schadstoffe max. 20 kg/20 l.',
  phone: '04561 399-600', hazardous: true,
  hours_note: 'Letzte Verwiegung 10 Minuten vor Schließung.',
  exceptions: X({ '2026-12-11': '16:00' }),
  exceptions_source_url: src,
  source_url: src,
};
const nov = 'November bis Februar samstags nur am letzten Samstag im Monat geöffnet (8:00–13:00 Uhr).';
const seasonalSat = {
  hours: H('mo-do 07:30-16:00; fr 07:30-18:00'),
  alt_hours: [{ label: 'März bis Oktober (jeden Samstag)', hours: H('mo-do 07:30-16:00; fr 07:30-18:00; sa 08:00-13:00'), period: { from: '03-01', to: '10-31' } }],
  rules: [R('sa 08:00-13:00', { nth: [-1], period: { from: '11-01', to: '02-29' } })],
};
export default [
  L({ ...common, ...seasonalSat, city: 'Neuratjensdorf', site: 'recyclinghof-nord', name: 'Recyclinghof Nord, Neuratjensdorf', address: 'Meeschendorfer Weg, 23758 Neuratjensdorf',
    hours_note: common.hours_note + ' ' + nov, notes: ['PV-Module werden nur hier angenommen.'] }),
  L({ ...common, ...seasonalSat, city: 'Neustadt in Holstein', site: 'recyclinghof-mitte', name: 'Recyclinghof Mitte, Neustadt', address: 'Einfahrt Industrieweg, 23730 Neustadt',
    hours_note: common.hours_note + ' ' + nov }),
  L({ ...common, city: 'Bad Schwartau', site: 'recyclinghof-sued', name: 'Recyclinghof Süd, Bad Schwartau', address: 'Loog 13, 23611 Bad Schwartau',
    hours: H('mo-do 07:30-16:00; fr 07:30-18:00; sa 08:00-13:00') }),
];
