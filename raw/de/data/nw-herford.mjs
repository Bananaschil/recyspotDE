import { H, L, A } from '../lib.mjs';
// Kreis Herford: SWK Wertstoffhof in Herford (Stadt Herford company); also listed by Stadt Enger for its residents.
// Kreis runs only the Schadstoffzwischenlager (Bünde) and Boden-/Bauschuttdeponie Reesberg (out of scope).
const k = '05758';
const swk = 'https://swk.herford.de/Wertstoffhof/';
const enger = 'https://www.enger.de/Leben-in-Enger/Planen-Bauen-Wohnen/Abfall-Stra%C3%9Fenreinigung/weitere-Sortierung/index.php?La=1&object=tx%2C1470.648.1&kuo=1&sub=0&NavID=1470.493';
export default [
  L({ kreis: k, city: 'Herford', site: 'kiebitzstrasse', name: 'SWK Wertstoffhof Herford', operator: 'SWK Servicegesellschaft für Wirtschaft und Kommunen mbH (Herford)',
    address: 'Kiebitzstraße 33, 32051 Herford', appointment: 'none', checked_at: '2026-12-18', hazardous: false,
    hours: H('mo-fr 08:00-17:15; sa 08:00-13:30'),
    phone: '05221 189 974',
    payment: 'Kartenzahlung mit Girocard möglich.',
    fees: [
      { item: 'Papier, Pappe, Kartonagen, Metalle, Leichtverpackungen, Altglas', price: 'kostenlos' },
      { item: 'Elektrogroßgeräte und Kühlgeräte aus Herford, Enger und Spenge', price: 'kostenlos (von außerhalb € 10,00 pro Stück)' },
      { item: 'Sperrgut, Restabfall, Kunststofffensterrahmen, Holz A I–A III', price: '€ 3,00 je Sack bis 100 l; € 9,00 bis 0,5 m³; € 18,00 bis 1 m³; jeder weitere m³ € 18,00' },
      { item: 'Grünabfälle, Baum-/Astschnitt', price: '€ 2,50 je Sack bis 80 l; € 6,00 je 0,5 m³; € 12,00 je m³; Baumwurzeln € 5,00 je 20 cm Ø' },
      { item: 'Altreifen Pkw ohne / mit Felge', price: '€ 4,00 / € 6,00 pro Stück' },
      { item: 'Gips, Rigips, Flachglas', price: '€ 75,00 pro m³' },
      { item: 'Bauschutt', price: '€ 3,00 je 10-l-Eimer; € 75,00 pro m³' },
    ],
    fees_source_url: 'https://swk.herford.de/media/custom/3241_203_1.PDF?1720526516',
    accepts: A({ papier: 'kostenlos', metaal: 'kostenlos', pmd: 'kostenlos', glas: 'kostenlos', 'koel-vries': 'kostenlos aus Herford, Enger, Spenge', elektrisch: 'Großgeräte am Wertstoffhof, Kleingeräte bei der RecyclingBörse nebenan',
      'grof-restafval': '€ 18,00 pro m³', restafval: '€ 3,00 je Sack bis 100 l', hout: 'A I–A III, € 18,00 pro m³', tuinafval: '€ 2,50 je Sack; € 12,00 pro m³', boomstronken: '€ 5,00 je 20 cm Ø', banden: 'nur Pkw, € 4,00 / € 6,00', gips: '€ 75,00 pro m³', vlakglas: '€ 75,00 pro m³', puin: '€ 3,00 je Eimer; € 75,00 pro m³' }),
    not_accepted: ['c-hout'],
    limits: 'Haushaltsübliche Mengen; Wurzel- und Stammholz bis 20 cm Durchmesser.',
    none: ['access', 'exceptions', 'holidays'], accepts_source_url: swk,
    notes: ['Preise laut Flyer der SWK (Stand 7/2024).', 'Ab 2026 steht das Schadstoffsammelmobil des Kreises einmal im Monat auf dem Wertstoffhof.', 'Recyclingbörse (Elektro-Altgeräte, Gebrauchtwaren) am gleichen Standort.'],
    source_url: swk }),
];
