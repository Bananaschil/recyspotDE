import { H, X, L, A } from '../lib.mjs';
const xmas = 'https://www.entsorgung-herne.de/abfuhrtermine_weihnachten_neujahr_2026_2027/';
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
      { item: 'Pkw-Altreifen mit oder ohne Felge (max. 4)', price: '3,00 € pro Reifen' },
      { item: 'Bauschutt (max. 0,5 m³)', price: '0,50 € je 10-l-Eimer' },
    ],
    fees_source_url: src,
    limits: 'Haushaltsübliche Mengen, meist bis 2 m³ je Abfallart; bis 10 Elektrogroßgeräte.',
    hazardous: true, phone: '02323 / 16-1670', checked_at: '2026-12-18', accepts_source_url: src,
    accepts: A({ 'grof-restafval': '€ 6,00 bis 1 m³; € 12,00 bis 2 m³', tuinafval: '€ 2,50 bis 1 m³; € 5,00 bis 2 m³', hout: 'ohne Schadstoffe, € 2,50 bis 1 m³', banden: 'Pkw, max. 4, € 3,00 pro Reifen', puin: 'Kleinmengen bis 0,5 m³, € 0,50 je 10-l-Eimer',
      papier: 'bis 2 m³', pmd: 'bis 2 m³', piepschuim: 'Verpackungen bis 2 m³', 'harde-kunststof': 'bis 2 m³', metaal: 'bis 2 m³', glas: '2 Umzugskartons', textiel: '5 Säcke', frituurvet: 'bis 20 l, in Kunststoffverpackung', cd: '2 Umzugskartons', kurk: '1 Umzugskarton',
      elektrisch: 'bis 10 Großgeräte, 4 Kartons Kleingeräte', 'koel-vries': 'kostenlos', lampen: 'Leuchtstoffröhren bis 50 Stück', kca: 'Mo und Fr, 1. März bis 31. August auch Mi; 2 Umzugskartons', cartridges: '1 Umzugskarton', batterijen: 'Haushaltsbatterien 10-l-Eimer, Bleibatterien 3 Stück' }),
    exceptions: X({ '2026-12-24': 0, '2026-12-30': '17:00', '2026-12-31': 0 }), exceptions_source_url: xmas,
    none: ['payment', 'holidays'],
    notes: ['Schadstoffannahme montags und freitags, vom 1. März bis 31. August zusätzlich mittwochs.', 'Nachtspeicheröfen kostenlos, nur vollständig verpackt auf Europalette.'],
    source_url: src,
  }),
];
