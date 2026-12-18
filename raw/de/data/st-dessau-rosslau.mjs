import { H, X, L } from '../lib.mjs';
// Dessau-Roßlau: Eigenbetrieb Stadtpflege, Abfallentsorgungsanlage "Kochstedter Kreisstraße" (only Hof in the city; small-delivery area).
const src = 'https://stadtpflege.dessau-rosslau.de/deponie/abfallentsorgungsanlage-kontakt/';
export default [
  L({ kreis: '15001', city: 'Dessau-Roßlau', site: 'polysiusstrasse', name: 'Abfallentsorgungsanlage „Kochstedter Kreisstraße“',
    operator: 'Eigenbetrieb Stadtpflege Dessau-Roßlau', appointment: 'none',
    address: 'Polysiusstraße 2, 06847 Dessau-Roßlau',
    hours: H('mo-fr 07:15-15:45; sa 07:00-12:30'),
    hours_note: 'Asbest, mineralisches Dämmmaterial und Dachpappe nur mittwochs 08:00-15:30. Schadstoffe aus Haushalten nur am 1. und 3. Samstag im Monat 07:00-12:00 (nicht an Samstagen mit mobiler Schadstoffsammlung, siehe Abfallkalender).',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll (Selbstanlieferung)', price: 'gebührenpflichtig' },
      { item: 'Größere Mengen Papier, Pappe, Kartons', price: 'kostenfrei' },
    ],
    fees_source_url: 'https://stadtpflege.dessau-rosslau.de/cms/wp-content/uploads/2025/12/DE-RO_AK-2026_251125_XS_verlinkt.pdf',
    limits: 'Schadstoffe aus Haushalten max. 20 kg bzw. 20 l pro Anlieferung, Gebinde max. 20 l.',
    notes: [
      'Angenommen werden Hausmüll, Sperrmüll, Polystyrol, Papier/Pappe, Elektroaltgeräte, Bauschutt, Altholz, Altreifen, Schrott sowie Garten- und Parkabfälle.',
      'Verkauf von gütegesichertem Kompost.',
      'Gewerbliche Schadstoffe nur kostenpflichtig und nach Voranmeldung.',
    ],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: src,
    source_url: src,
    checked_at: '2026-12-08' }),
];
