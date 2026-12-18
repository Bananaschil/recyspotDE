import { A, H, L, X } from '../lib.mjs';
// Landkreis Hildburghausen: five Wertstoffhöfe run by contractors/Bauhof on behalf of the Landkreis.
// Source: Abfallfibel 2027 (PDF linked from the Landkreis news item of 10.12.2026), section 3 "Wertstoffhöfe", read 2026-12-16.
const src = 'https://www.landkreis-hildburghausen.de/media/custom/2902_8274_1.PDF';
// Round 8: per-Hof table (Abfallfibel 2027 p. 13/14), Gebührensätze 2027 (p. 12; columns aligned by Bemessungsgrundlage),
// Feiertage page of the Abfallwirtschaft (closed 24.12., 31.12. and on gesetzliche Feiertage; special days around New Year).
const XMAS = 'https://www.abfallwirtschaft-hildburghausen.de/aktuelle-informationen/oeffnungszeiten-ueber-die-feiertage';
const KK = 'nur mit Kundenkarte';
const FEES = [
  { item: 'Sperrmüll über dem Freivolumen (1 m³ pro Person und Jahr)', price: '14,35 € pro 0,5 m³' },
  { item: 'Altholzfenster/-türen', price: '27,34 € pro 0,25 m³' },
  { item: 'Altholz A IV', price: '49,75 € pro 0,25 m³' },
  { item: 'Grünschnitt', price: '1,50 € pro 0,25 m³' },
  { item: 'Pkw-Altreifen ohne Felgen', price: '2,85 € pro Stück' },
  { item: 'Dach-/Teerpappe (nur WSH Hildburghausen)', price: '742,40 € pro t (Mindestgebühr 14,84 € bis 20 kg)' },
  { item: 'Asbest (nur WSH Hildburghausen)', price: '251,32 € pro t (Mindestgebühr 5,02 € bis 20 kg)' },
  { item: 'Mineralwolle (nur WSH Hildburghausen)', price: '543,67 € pro t (Mindestgebühr 10,87 € bis 20 kg)' },
  { item: 'Baustyropor (nur WSH Hildburghausen)', price: '1.994,14 € pro t (Mindestgebühr 39,88 € bis 20 kg)' },
];
const BASE = {
  'c-hout': 'Altholz aus dem Außenbereich und Altholzfenster/-außentüren, ' + KK, banden: 'Pkw-Reifen, ' + KK, tuinafval: KK, 'grof-restafval': KK,
  elektrisch: '', glas: 'Behälterglas', papier: 'auch Pappe und Kartonagen', pmd: 'Leichtverpackungen', metaal: 'Schrott', batterijen: 'Gerätebatterien',
};
const XBASE = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 };
const h = (acc, no, x = {}) => ({
  accepts: A(Object.fromEntries(Object.entries({ ...BASE, ...acc }).filter(([, v]) => v !== undefined))), not_accepted: no,
  fees: FEES, fees_source_url: src, fees_year: 2027,
  payment: 'Keine Zahlung vor Ort: die Mengen werden über die Kundenkarte erfasst und mit dem Jahresgebührenbescheid abgerechnet.',
  limits: 'Sperrmüll-Freivolumen 1 m³ pro gemeldeter Person und Jahr (Gewerbe 5 m³ pro Anschluss); darüber gebührenpflichtig.',
  holidays: 'closed', exceptions: X({ ...XBASE, ...x }), exceptions_source_url: XMAS, checked_at: '2026-12-18',
});
const common = {
  checked_at: '2026-12-16', kreis: '16069', appointment: 'none',
  access: 'Haushaltsbezogene Kundenkarte der Abfallwirtschaft erforderlich; Sperrmüll, Grünschnitt, Altholz aus dem Außenbereich, Altholzfenster/-außentüren und Pkw-Reifen werden nur mit Kundenkarte angenommen.',
  hours_note: 'Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.',
  notes: ['PV-Module nur nach vorheriger telefonischer Anmeldung.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Hildburghausen', site: 'kirchwiesen', name: 'Wertstoffhof Hildburghausen (Recyclinghof Koob)', operator: 'Recyclinghof Koob (im Auftrag des Landkreises Hildburghausen)',
    address: 'Kirchwiesen 3, 98646 Hildburghausen', phone: '03685 702711',
    ...h({ asbest: 'nur mit Übernahmeschein des Landratsamts, Mo–Fr', mineralwolle: 'nur mit Übernahmeschein, Mo–Fr', piepschuim: 'Baustyropor nur mit Übernahmeschein, Mo–Fr', dakleer: 'Teerpappe nur mit Übernahmeschein, Mo–Fr', zonnepanelen: 'nach vorheriger telefonischer Anmeldung' }, ['lampen']),
    hours_note: 'Am 22.12. und 29.12.2026 abweichend 14:00–18:00 Uhr. Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.',
    hours: H('di,do 13:00-17:00; fr 14:00-18:00; sa 08:30-12:00'),
    notes: ['PV-Module nur nach vorheriger telefonischer Anmeldung.',
      'Asbest, Mineralwolle, Baustyropor und Teerpappe nur hier und nur mit Übernahmeschein des Landratsamts; Anlieferung nur Montag bis Freitag zu den Öffnungszeiten der Waage, samstags nicht.'] }),
  L({ ...common, city: 'Themar', site: 'tachbacher-strasse', name: 'Wertstoffhof Themar', operator: 'PreZero Service Mitte-West GmbH & Co. KG (im Auftrag des Landkreises Hildburghausen)',
    address: 'Tachbacher Straße 5, 98660 Themar', phone: '0800 8866666',
    ...h({ lampen: 'Leuchtstoffröhren' }, ['asbest', 'mineralwolle', 'dakleer', 'zonnepanelen'], { '2027-01-02': 0 }),
    hours: H('fr 12:00-17:00; sa 08:00-12:00') }),
  L({ ...common, city: 'Schleusingen', site: 'ladestrasse', name: 'Wertstoffhof Schleusingen', operator: 'Kleider & Co. Recycling GmbH (im Auftrag des Landkreises Hildburghausen)',
    address: 'Ladestraße 6, 98553 Schleusingen', phone: '0151 55147204',
    ...h({}, ['asbest', 'mineralwolle', 'dakleer', 'lampen', 'zonnepanelen']),
    hours: H('di,do 14:00-18:00; fr 13:00-17:00; sa 09:00-11:30'),
    hours_note: 'Telefonisch nur während der Öffnungszeiten erreichbar. Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.' }),
  L({ ...common, city: 'Eisfeld', site: 'zur-sandgrube', name: 'Wertstoffhof Eisfeld', operator: 'Heidemann Recycling Thüringen GmbH & Co. KG (im Auftrag des Landkreises Hildburghausen)',
    address: 'Zur Sandgrube 35, 98673 Eisfeld', phone: '03686 39100',
    ...h({ tuinafval: undefined, metaal: undefined }, ['asbest', 'mineralwolle', 'dakleer', 'lampen', 'zonnepanelen', 'tuinafval', 'metaal']),
    hours: H('fr 13:00-17:00; sa 08:00-12:00') }),
  L({ ...common, city: 'Bad Colberg-Heldburg', district: 'Heldburg', site: 'heldburg', name: 'Wertstoffhof Heldburg (Bauhof)', operator: 'Bauhof Stadt Heldburg (im Auftrag des Landkreises Hildburghausen)',
    address: 'Einöder Straße 401, 98663 Heldburg', phone: '036871 21485',
    ...h({ elektrisch: undefined, lampen: 'Leuchtstoffröhren' }, ['asbest', 'mineralwolle', 'dakleer', 'zonnepanelen', 'elektrisch'], { '2027-01-02': 0 }),
    hours: H('mi 14:00-16:30; sa 08:00-12:00'),
    alt_hours: [{ label: 'November bis März', hours: H('sa 08:00-12:00'), period: { from: '11-01', to: '03-31' } }],
    hours_note: 'Samstag ganzjährig, Mittwoch nur April bis Oktober. Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.' }),
];
