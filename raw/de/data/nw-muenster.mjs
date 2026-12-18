import { H, X, L } from '../lib.mjs';
const src = 'https://awm.stadt-muenster.de/verwertung-entsorgung/sammlung-services/recyclinghoefe';
const common = {
  kreis: '05515', city: 'Münster', operator: 'Abfallwirtschaftsbetriebe Münster (awm)', appointment: 'none',
  access: 'Für haushaltsübliche Mengen aus Privathaushalten. Anhänger, Fahrzeuge über 2 m Höhe oder 3,5 t sowie Gewerbe nur am Recyclinghof Coerde.',
  fees: [
    { item: 'Wertstoffe, Elektrogeräte, Sperrgut, Problemabfälle, Gartenabfälle (bis 1 t pro Jahr), Möbelholz', price: 'kostenlos' },
    { item: 'Restabfall, Autoreifen, Altöl ab dem 11. Liter', price: 'kostenpflichtig' },
  ],
  fees_source_url: src,
  payment: 'Nur bargeldlos (EC-/Debitkarte, Google Pay, Apple Pay)',
  hazardous: true,
  hours_note: 'An Heiligabend, Silvester, Rosenmontag und gesetzlichen Feiertagen geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  source_url: src,
};
const fortnight = 'Zusätzlich 14-täglich freitags 12-19 Uhr; Termine in der Suchmaske der awm-Seite.';
export default [
  L({ ...common, site: 'eulerstrasse', name: 'Recyclinghof Eulerstraße', address: 'Eulerstraße 8, 48155 Münster', hours: H('mo-fr 08:30-19:00; sa 09:30-19:00'),
    notes: ['Bauschutt und A4-Holz (je eine Pkw-Kofferraumladung) kostenpflichtig; Flachglas und Datenschutzpapier.'] }),
  L({ ...common, site: 'coerde', district: 'Coerde', name: 'Recyclinghof Coerde (REZ)', address: 'Zum Heidehof 80, 48157 Münster', hours: H('mo-fr 08:00-19:00; sa 09:30-19:00'),
    access: 'Privathaushalte und Gewerbe; auch Anlieferung mit Anhänger und größeren Fahrzeugen.',
    notes: ['Bauschutt, Bau- und Renovierungsabfälle, A4-Holz, Mineralwolle, Asbest und Nachtspeicheröfen kostenpflichtig nur hier.', 'Große Mengen Gartenabfälle, Stammholz und Baumwurzeln nur hier.'] }),
  L({ ...common, site: 'st-mauritz', district: 'St. Mauritz', name: 'Recyclinghof St. Mauritz', address: 'Pleistermühlenweg 118, 48157 Münster', hours: H('mo 12:00-19:00') }),
  L({ ...common, site: 'hiltrup', district: 'Hiltrup', name: 'Recyclinghof Hiltrup', address: 'Glasuritstraße 1a, 48165 Münster', hours: H('mo 12:00-19:00; mi 08:30-13:00; fr 12:00-19:00'),
    notes: ['Bauschutt (eine Pkw-Kofferraumladung) kostenpflichtig.'] }),
  L({ ...common, site: 'roxel', district: 'Roxel', name: 'Recyclinghof Roxel', address: 'Nottulner Landweg 66, 48161 Münster', hours: H('mo,do 12:00-19:00') }),
  L({ ...common, site: 'kinderhaus', district: 'Kinderhaus', name: 'Recyclinghof Kinderhaus', address: 'von-Humboldt-Straße 50, 48159 Münster', hours: H('di 12:00-19:00; do 08:30-13:00'), hazardous: false,
    notes: ['Keine Annahme von Problemabfällen, Elektrogeräten, Leuchtstoffröhren und Speiseöl.'] }),
  L({ ...common, site: 'gievenbeck', district: 'Gievenbeck', name: 'Recyclinghof Gievenbeck', address: 'Bernings Kotten 9, 48161 Münster', hours: H('di,do 12:00-19:00') }),
  L({ ...common, site: 'handorf', district: 'Handorf', name: 'Recyclinghof Handorf', address: 'Lützowstraße 120, 48157 Münster', hours: H('di 12:00-19:00'), notes: [fortnight] }),
  L({ ...common, site: 'wolbeck', district: 'Wolbeck', name: 'Recyclinghof Wolbeck', address: 'Eschstraße 79, 48167 Münster', hours: H('di 12:00-19:00; do 08:30-13:00') }),
  L({ ...common, site: 'nienberge', district: 'Nienberge', name: 'Recyclinghof Nienberge', address: 'Waltruper Weg 3a, 48161 Münster', hours: H('mi 08:30-13:00; fr 12:00-19:00') }),
  L({ ...common, site: 'mecklenbeck', district: 'Mecklenbeck', name: 'Recyclinghof Mecklenbeck', address: 'An der Hansalinie 21, 48163 Münster', hours: H('mi 12:00-19:00'), notes: [fortnight] }),
];
