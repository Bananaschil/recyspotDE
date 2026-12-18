import { H, L } from '../lib.mjs';
// Kreis Plön, ARWKP AöR / AWKP mbH: one Wertstoffhof in Plön (Kompostplätze are green waste only, not included), read 2026-12-08.
const src = 'https://www.kreis-ploen.de/Abfallwirtschaft/';
const feesPdf = 'https://www.kreis-ploen.de/output/download.php?fid=2158.2222.1.PDF';
export default [
  L({
    kreis: '01057', city: 'Plön', site: 'wertstoffhof', name: 'Wertstoffhof Plön', operator: 'ARWKP AöR / AWKP mbH (Abfallwirtschaft Kreis Plön)',
    address: 'Behler Weg 21a, 24306 Plön',
    hours: H('mo 08:30-12:30,13:00-15:00; di 08:30-12:30,13:00-17:00; mi-fr 08:30-12:30'),
    appointment: 'none',
    fees: [
      { item: 'Restabfälle', price: '€ 10,00 bis 0,25 m³; € 20,00 je angef. 0,5 m³' },
      { item: 'Sperrige Abfälle', price: '€ 11,00 bis 0,25 m³; € 22,00 je angef. 0,5 m³' },
      { item: 'Baumischabfälle', price: '€ 26,00 bis 0,25 m³; € 52,00 je angef. 0,5 m³' },
      { item: 'Bau- und Abbruchholz', price: '€ 12,00 bis 0,25 m³; € 24,00 je angef. 0,5 m³' },
      { item: 'Papier, Pappe, Kartonage', price: '€ 2,00 bis 0,25 m³; € 4,00 je angef. 0,5 m³' },
    ],
    fees_source_url: feesPdf,
    payment: 'Vorherige Bar- oder Kartenzahlung',
    notes: ['Selbst entladen.'],
    phone: '04522 7474 74',
    source_url: src,
  }),
];
