import { H, X, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): vereinfachte Gebührentabelle ab 2025 (stadtpflege.dessau-rosslau.de/abfallgebuehren/); Feiertagsregel auf der Kontaktseite der Anlage.
const k = (a, b, c, d) => `0,5-1 m³ ${a} / 0,25-0,5 m³ ${b} / 0,12-0,25 m³ ${c} / 120-l-Sack ${d} EUR`;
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
      { item: 'Gemischte Siedlungsabfälle, Sperrmüll', price: k('33,00', '16,50', '8,25', '3,90') + '; 217,38 EUR/t' },
      { item: 'Altholz A I-A III', price: k('17,00', '8,50', '4,25', '2,00') },
      { item: 'Baum- und Strauchschnitt', price: k('23,00', '11,50', '5,75', '2,70') },
      { item: 'Ziegel, Fliesen, Keramik', price: k('119,00', '59,50', '29,75', '14,30') },
      { item: 'Altholz A IV', price: k('40,00', '20,00', '10,00', '4,70') },
      { item: 'Asbest', price: '393,00 EUR/t' },
      { item: 'Dachpappe asbest- und teerfrei / teerhaltig', price: k('284,00', '142,00', '71,00', '34,00') + ' bzw. ' + k('349,00', '174,50', '87,25', '41,80') },
      { item: 'Dämmmaterial KMF', price: k('70,00', '35,00', '17,50', '8,40') },
      { item: 'Pkw-Reifen ohne/mit Felge', price: '5,00 / 8,00 EUR pro Stück' },
      { item: 'Größere Mengen Papier, Pappe, Kartons', price: 'kostenfrei' },
    ],
    fees_source_url: 'https://stadtpflege.dessau-rosslau.de/wp-content/uploads/2024/12/vereinfachte-Gebuehrentabelle-ab-2025.pdf',
    accepts: A({ restafval: k('33,00', '16,50', '8,25', '3,90'), 'grof-restafval': k('33,00', '16,50', '8,25', '3,90'), piepschuim: 'Polystyrol; HBCD-arm ' + k('33,00', '16,50', '8,25', '3,90'),
      papier: 'kostenfrei', elektrisch: '', puin: 'Ziegel, Fliesen, Keramik: ' + k('119,00', '59,50', '29,75', '14,30'), hout: 'A I-A III: ' + k('17,00', '8,50', '4,25', '2,00'),
      'c-hout': 'A IV: ' + k('40,00', '20,00', '10,00', '4,70'), banden: 'Pkw 5,00 EUR ohne / 8,00 EUR mit Felge', metaal: 'Schrott', tuinafval: k('23,00', '11,50', '5,75', '2,70'),
      asbest: 'nur mittwochs 08:00-15:30, 393,00 EUR/t; Asbestsäcke erhältlich', mineralwolle: 'nur mittwochs, ' + k('70,00', '35,00', '17,50', '8,40'),
      dakleer: 'nur mittwochs; asbest- und teerfrei ' + k('284,00', '142,00', '71,00', '34,00'),
      kca: 'nur am 1. und 3. Samstag im Monat 07:00-12:00, max. 20 kg bzw. 20 l', altolie: 'Schadstoffannahme (1./3. Samstag)' }),
    phone: '0340 204-1572 (Stadtpflege Dessau-Roßlau)',
    holidays: 'closed',
    none: ['payment', 'access'],
    limits: 'Schadstoffe aus Haushalten max. 20 kg bzw. 20 l pro Anlieferung, Gebinde max. 20 l.',
    notes: [
      'Angenommen werden Hausmüll, Sperrmüll, Polystyrol, Papier/Pappe, Elektroaltgeräte, Bauschutt, Altholz, Altreifen, Schrott sowie Garten- und Parkabfälle.',
      'Verkauf von gütegesichertem Kompost.',
      'Gewerbliche Schadstoffe nur kostenpflichtig und nach Voranmeldung.',
    ],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: src,
    source_url: src,
    checked_at: '2026-12-18' }),
];
