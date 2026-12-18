import { H, L } from '../lib.mjs';
// Kreis Herford: SWK Wertstoffhof in Herford (Stadt Herford company); also listed by Stadt Enger for its residents.
// Kreis runs only the Schadstoffzwischenlager (Bünde) and Boden-/Bauschuttdeponie Reesberg (out of scope).
const k = '05758';
const swk = 'https://swk.herford.de/Wertstoffhof/';
const enger = 'https://www.enger.de/Leben-in-Enger/Planen-Bauen-Wohnen/Abfall-Stra%C3%9Fenreinigung/weitere-Sortierung/index.php?La=1&object=tx%2C1470.648.1&kuo=1&sub=0&NavID=1470.493';
export default [
  L({ kreis: k, city: 'Herford', site: 'kiebitzstrasse', name: 'SWK Wertstoffhof Herford', operator: 'SWK Servicegesellschaft für Wirtschaft und Kommunen mbH (Herford)',
    address: 'Kiebitzstraße 33, 32051 Herford', appointment: 'none', checked_at: '2026-12-16',
    hours: H('mo-fr 08:00-17:15; sa 08:00-13:30'),
    phone: '05221 189 974',
    payment: 'Kartenzahlung mit Girocard möglich.',
    fees: [
      { item: 'Papier, Pappe, Kartonagen, Schrott und Metall, Leichtverpackungen, Altglas', price: 'kostenlos' },
      { item: 'Weiße Ware, Kühl- und Gefriergeräte', price: 'kostenlos nur aus Herford, Enger und Spenge' },
      { item: 'Grünabfälle und Rückschnitt', price: '€ 3,00 pro Sack; € 12,00 pro m³' },
      { item: 'Altreifen ohne / mit Felge', price: '€ 4,00 / € 6,00 pro Stück' },
      { item: 'Sperrmüll (Parkett, Türen, Fenster, Möbel usw.)', price: '€ 12,00 pro m³' },
      { item: 'Gips, Rigips, Flachglas', price: '€ 75,00 pro m³' },
      { item: 'Bauschutt', price: '€ 3,00 pro Eimer; € 75,00 pro m³' },
    ],
    fees_source_url: enger,
    notes: ['Ab 2026 steht das Schadstoffsammelmobil des Kreises einmal im Monat auf dem Wertstoffhof.', 'Recyclingbörse (Elektro-Altgeräte, Gebrauchtwaren) am gleichen Standort.'],
    source_url: swk }),
];
