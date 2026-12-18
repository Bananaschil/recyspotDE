import { H, L } from '../lib.mjs';
// Stadt Brandenburg an der Havel: one Kommunaler Wertstoffhof, run on behalf of the Stadt by the Märkische Entsorgungsgesellschaft Brandenburg (MEBRA).
const page = 'https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10123/show';
const fees = 'https://www.stadt-brandenburg.de/fileadmin/pdf/31/Entsorgung/Abfallgebuehrensatzung_2026.pdf';
export default [
  L({ kreis: '12051', city: 'Brandenburg an der Havel', site: 'august-sonntag-strasse', name: 'Kommunaler Wertstoffhof',
    operator: 'Märkische Entsorgungsgesellschaft Brandenburg (MEBRA) im Auftrag der Stadt Brandenburg an der Havel',
    address: 'August-Sonntag-Straße 3, 14770 Brandenburg an der Havel',
    hours: H('mo-fr 08:00-18:00; sa 08:00-14:00'), appointment: 'unknown',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll in haushaltsüblichen Mengen, 2-mal pro Jahr', price: 'kostenlos' },
      { item: 'Gefährliche Abfälle bis 50 kg, 2-mal pro Jahr', price: 'kostenlos' },
      { item: 'Sonstige Abfälle', price: 'nach Abfallart und Gewicht; unter 100 kg Pauschale je Anlieferung' },
    ],
    fees_source_url: fees,
    limits: 'Keine Anlieferung mit Fahrzeugen über 7,5 t Gesamtgewicht oder über 9 m Länge.',
    notes: ['Tauschmarkt-Container am Eingang zur Waage: gut erhaltene Gegenstände abgeben oder kostenlos mitnehmen.'],
    source_url: page }),
];
