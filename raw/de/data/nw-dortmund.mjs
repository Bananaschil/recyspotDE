import { H, L } from '../lib.mjs';
const src = 'https://www.edg.de/de/entsorgungsdienstleistungen/dahin-damit/recyclinghoefe.htm';
const common = {
  kreis: '05913', city: 'Dortmund', operator: 'EDG Entsorgung Dortmund GmbH', appointment: 'none',
  hours: H('di 08:30-17:00; mi-fr 09:00-17:00; sa 08:00-13:30'),
  access: 'Für Privathaushalte; Wertstoffe, Elektrogeräte und Schadstoffe in haushaltsüblicher Menge gebührenfrei.',
  fees: [
    { item: 'Wertstoffe, Elektrogeräte (max. 5 Großgeräte), Metall, Hartplastik, Schadstoffe aus Haushalten', price: 'kostenlos' },
    { item: 'Sperrmüll/Holz, Bauschutt, Grünschnitt (pro Nutzung)', price: 'max. 0,5 m³ € 5; 1 m³ € 10; 2 m³ € 20; 3 m³ € 30; 4 m³ € 40' },
    { item: 'Autoreifen (bis 5 Stück)', price: 'gebührenpflichtig' },
  ],
  fees_source_url: src,
  limits: 'Höchstens 4,0 m³ pro Anlieferung; Fahrzeuge bis 3,5 t zulässiges Gesamtgewicht. Altöl bis 5 Liter.',
  payment: 'Bar oder EC-Karte',
  phone: '0231 9111-111',
  hazardous: true,
  notes: ['Kein Restabfall; graue Restabfallsäcke sind am Hof erhältlich.', 'Bis zu 2 Säcke Kompost kostenlos.'],
  source_url: src,
};
const long = { hours: H('mo-fr 07:00-12:00,13:00-19:00; sa 07:00-15:00') };
export default [
  L({ ...common, site: 'aplerbeck', district: 'Aplerbeck', name: 'Recyclinghof Aplerbeck', address: 'Wittbräucker Str. 46, 44287 Dortmund' }),
  L({ ...common, site: 'grevel', district: 'Grevel', name: 'Recyclinghof Grevel', address: 'Rote Fuhr 68, 44329 Dortmund' }),
  L({ ...common, site: 'huckarde', district: 'Huckarde', name: 'Recyclinghof Huckarde', address: 'Lindberghstr. 51, 44369 Dortmund',
    notes: [...common.notes, 'Dachpappe in verschlossenen Säcken (max. 0,5 m³) nur hier, pauschal 60 Euro.'] }),
  L({ ...common, site: 'marten', district: 'Marten', name: 'Recyclinghof Marten', address: 'Germaniastr. 47, 44379 Dortmund',
    notes: [...common.notes, 'Ebenerdiges Abladen möglich.'] }),
  L({ ...common, ...long, site: 'wambel', district: 'Wambel', name: 'Recyclinghof Wambel', address: 'Oberste-Wilms-Str. 13, 44309 Dortmund',
    notes: [...common.notes, 'Ebenerdiges Abladen möglich.', 'Größere Mengen Kompost als lose Ware erhältlich.'] }),
  L({ ...common, ...long, site: 'hacheney', district: 'Hacheney', name: 'Recyclinghof Hacheney', address: 'Zeche Crone 12, 44265 Dortmund',
    notes: [...common.notes, 'Ebenerdiges Abladen möglich.'] }),
];
