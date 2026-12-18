import { H, X, L } from '../lib.mjs';
// Landeshauptstadt Kiel: Abfallwirtschaftsbetrieb Kiel (ABK), 2 Höfe.
const hoursUrl = 'https://www.abki.de/oeffnungszeiten.html';
const feesUrl = 'https://www.abki.de/dienste/wertstoffhof.html';
const common = {
  kreis: '01002', city: 'Kiel', operator: 'Abfallwirtschaftsbetrieb Kiel (ABK)', appointment: 'none',
  phone: '0431 / 58 54 - 0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: hoursUrl,
  fees: [
    { item: 'Sperrgut bis 2 m³ (Kiel)', price: 'kostenlos; jeder weitere m³ € 42,00 (Gebühr)' },
    { item: 'Elektrogeräte, Metallschrott, Papier/Pappe, Glas, Alttextilien', price: 'kostenlos' },
    { item: 'Grünabfall', price: '€ 3,00 pauschal bis 0,25 m³; € 12,00 pro m³ (Gebühr)' },
    { item: 'Altholz A I-A III', price: '€ 33,00 pro m³ (Gebühr)' },
    { item: 'Altholz A IV (Fenster, Türen, Zäune)', price: '€ 74,00 pro m³ (Gebühr)' },
    { item: 'Bauschutt verwertbar', price: '€ 15,00 pauschal bis 0,25 m³; € 80,00 pro m³ (Gebühr)' },
    { item: 'Pkw-Reifen', price: '€ 5,00 ohne Felge, € 7,00 mit Felge (Gebühr)' },
    { item: 'Sperrgut aus anderen Kreisen', price: '€ 42,00 pro m³' },
  ],
  fees_source_url: feesUrl,
  notes: ['Für Anlieferungen aus anderen Kreisen wird eine Pauschale von € 7,14 erhoben.', 'Lithium-Akkus nur mit abgeklebten Polen abgeben.'],
};
export default [
  L({ ...common, district: 'Wellsee', site: 'wellsee', name: 'Wert- und Schadstoffzentrum Kiel',
    address: 'Clara-Immerwahr-Straße 6, 24145 Kiel-Wellsee', hours: H('mo-fr 09:00-17:00; sa 09:00-14:30'),
    hazardous: true,
    access: 'Schadstoffe nur von Kieler Privathaushalten (kostenlos); keine gewerblichen Schadstoffe.',
    notes: [...common.notes, 'Asbest und Nachtspeicheröfen werden nur hier angenommen (Asbest und Dämmstoffe luftdicht verpackt).', 'Flohmarktverkauf jeden ersten Donnerstag im Monat.'],
    source_url: 'https://www.abki.de/dienste/entsorgung-und-recycling/abgabestellen/wert-und-schadstoffzentrum.html' }),
  L({ ...common, site: 'daimlerstrasse', name: 'Wertstoffhof Daimlerstraße',
    address: 'Daimlerstraße 2, 24109 Kiel', hours: H('mo-fr 08:00-16:00'),
    notes: [...common.notes, 'Flohmarktverkauf jeden ersten Mittwoch im Monat.'],
    source_url: hoursUrl }),
];
