import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.awbkoeln.de/wertstoff-center';
const common = {
  kreis: '05315', city: 'Köln', operator: 'AWB Abfallwirtschaftsbetriebe Köln', appointment: 'none',
  hours: H('mo-fr 08:00-20:00; sa 08:00-16:00'), hours_note: 'An Feiertagen geschlossen.',
  access: 'Nur für Abfälle von Kölner Grundstücken. Kölner Einwohner bringen den Personalausweis mit; Grundstückseigentümer aus dem Umland zusätzlich den Gebührenbescheid; Beauftragte zusätzlich eine Vollmacht. Keine gewerblichen Anlieferungen.',
  fees: [{ item: 'Abfälle in haushaltsüblichen Mengen', price: 'kostenlos' }],
  limits: 'Fahrzeuge max. 3,5 t Gesamtgewicht und 2,8 m Durchfahrtshöhe. Sperrmüll bis 3 m³, Grünschnitt max. 1 m³, max. zwei Photovoltaik-Module pro Tag.',
  hazardous: true, holidays: 'closed', checked_at: '2026-12-18', none: ['payment', 'phone'],
  accepts: A({ textiel: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos, auch Vapes/E-Zigaretten', tuinafval: 'max. 1 m³, kostenlos', pmd: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', kca: 'kostenlos', 'grof-restafval': 'bis 3 m³, kostenlos', puin: 'Kleinmengen, kostenpflichtig', zonnepanelen: 'max. 2 Module pro Tag' }),
  not_accepted: ['asbest', 'mineralwolle', 'c-hout', 'dakleer', 'gasflessen', 'banden', 'altolie'],
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  source_url: src,
};
export default [
  L({ ...common, site: 'ossendorf', district: 'Ossendorf', name: 'Wertstoff-Center Ossendorf', address: 'Butzweilerstr. 50, 50829 Köln', lat: 50.9826535, lng: 6.9016699 }),
  L({ ...common, site: 'gremberghoven', district: 'Gremberghoven', name: 'Wertstoff-Center Gremberghoven', address: 'August-Horch-Str. 3, 51149 Köln', lat: 50.9093891, lng: 7.0488507,
    accepts: A({ textiel: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos, auch Vapes/E-Zigaretten', tuinafval: 'max. 1 m³, kostenlos', pmd: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', kca: 'kostenlos', 'grof-restafval': 'bis 3 m³, kostenlos', puin: 'Kleinmengen, kostenpflichtig', zonnepanelen: 'max. 2 Module pro Tag', frituurvet: 'Pilotprojekt, in Kunststoffbehältern, haushaltsübliche Mengen' }),
    notes: ['Nachtspeicher-Heizgeräte nur hier und nur mit Nachweis der Asbestfreiheit oder fachgerecht verpackt.', 'Pilotprojekt Sammlung von Altfetten.'] }),
];
