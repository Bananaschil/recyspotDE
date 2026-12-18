import { H, L } from '../lib.mjs';
const src = 'https://www.entsorgung-herne.de/wertstoffhof-herne/';
export default [
  L({
    kreis: '05916', city: 'Herne', site: 'meesmannstrasse', name: 'Wertstoffhof Herne', operator: 'Entsorgung Herne',
    address: 'Meesmannstraße 2, 44625 Herne', hours: H('mo 08:00-17:00; di 08:00-16:00; mi 08:00-13:00; do 08:00-16:00; fr 08:00-17:00; sa 08:00-14:00'), appointment: 'none',
    access: 'Für Herner Bürgerinnen und Bürger mit Abfällen aus privaten Haushalten.',
    fees: [
      { item: 'Papier, Wertstoffe, Hartkunststoffe, Altmetall (je bis 2 m³), Altglas, Textilien, Elektrogeräte, Schadstoffe, Batterien, Dispersionsfarben', price: 'kostenlos' },
      { item: 'Sperrige Abfälle', price: '6,00 € bis 1 m³; 12,00 € bis 2 m³' },
      { item: 'Grünabfall, Holz ohne Schadstoffe', price: '2,50 € bis 1 m³; 5,00 € bis 2 m³' },
      { item: 'Pkw-Altreifen (max. 4)', price: '3,00 € pro Reifen' },
      { item: 'Bauschutt (max. 0,5 m³)', price: '0,50 € je 10-l-Eimer' },
    ],
    fees_source_url: src,
    limits: 'Haushaltsübliche Mengen, meist bis 2 m³ je Abfallart; bis 10 Elektrogroßgeräte.',
    hazardous: true,
    notes: ['Schadstoffannahme montags und freitags, vom 1. März bis 31. August zusätzlich mittwochs.', 'Nachtspeicheröfen kostenlos, nur vollständig verpackt auf Europalette.'],
    source_url: src,
  }),
];
