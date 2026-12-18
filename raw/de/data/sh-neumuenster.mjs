import { H, L } from '../lib.mjs';
// Stadt Neumünster, Technisches Betriebszentrum (TBZ): Recyclinghof Niebüller Straße + 7 Sammelplätze (samstags), read 2026-12-08.
const src = 'https://www.neumuenster.de/verkehr-umwelt/technisches-betriebszentrum/abfallentsorgung/sammelplaetze';
const fees = [
  { item: 'Bioabfälle (je Pkw-Kofferraum bis 300 Liter)', price: '€ 5,00 (Laub vom 15.09. bis 15.03. gebührenfrei)' },
  { item: 'Restabfälle (je Kofferraum bis 300 Liter)', price: '€ 9,00' },
  { item: 'Papier/Pappe, Metalle, Leichtverpackungen', price: 'kostenlos' },
];
const common = {
  kreis: '01004', city: 'Neumünster', operator: 'Stadt Neumünster – Technisches Betriebszentrum', appointment: 'none',
  fees_source_url: src, limits: 'Nur haushaltsübliche Mengen.', source_url: src,
};
const platz = (site, district, address) => L({
  ...common, site: `sammelplatz-${site}`, district, name: `Sammelplatz ${district}`, address, hours: H('sa 08:00-12:00'), fees,
  notes: ['Annahme: Gartenabfälle, Papier/Pappe, Metalle, Leichtverpackungen, Restabfälle. Kein Sperrmüll, keine Elektrogeräte, keine Schadstoffe.', 'Anhängermengen nur am TBZ, Niebüller Straße 90.'],
});
export default [
  L({ ...common, site: 'recyclinghof-tbz', district: 'Faldera', name: 'Recyclinghof im Technischen Betriebszentrum', address: 'Niebüller Straße 90, 24537 Neumünster',
    hours: H('mo-do 07:00-15:00; fr 07:00-13:00; sa 08:00-12:00'), phone: '04321 942 2900', hazardous: true,
    fees: [...fees,
      { item: 'Unbelasteter Bauschutt aus Privathaushalten (je Kofferraum bis 300 Liter)', price: '€ 12,00' },
      { item: 'Baumischabfall aus Privathaushalten (je Kofferraum bis 300 Liter)', price: '€ 9,00' },
      { item: 'Altholz, Pkw-Altreifen', price: 'gebührenpflichtig' }],
    notes: ['Sperrmüll, Elektroschrott, Kühlgeräte, Batterien, Feuerlöscher, Altreifen und Schadstoffe nur hier.', 'Schadstoffe bis auf Weiteres nur Montag bis Freitag, nicht samstags.'] }),
  platz('boecklersiedlung', 'Böcklersiedlung', 'Hansaring an der KSV-Halle, Neumünster'),
  platz('gartenstadt', 'Gartenstadt', 'Carlstraße gegenüber Osterhofpark, Neumünster'),
  platz('einfeld', 'Einfeld', 'Kreuzkamp, Neumünster'),
  platz('tungendorf', 'Tungendorf', 'Oberjörn am Sportplatz, Neumünster'),
  platz('gadeland', 'Gadeland', 'Krogredder, Neumünster'),
  platz('wittorf', 'Wittorf', 'Mühlenstraße, Neumünster'),
  platz('brachenfeld-ruthenberg', 'Brachenfeld-Ruthenberg', 'Waldwiesenweg, Neumünster'),
];
