import { H, L, A } from '../lib.mjs';
// Stadt Neumünster, Technisches Betriebszentrum (TBZ): Recyclinghof Niebüller Straße + 7 Sammelplätze (samstags), read 2026-12-08, re-checked 2026-12-18.
const src = 'https://www.neumuenster.de/verkehr-umwelt/technisches-betriebszentrum/abfallentsorgung/sammelplaetze';
const fees = [
  { item: 'Bioabfälle (je Pkw-Kofferraum bis 300 Liter)', price: '€ 5,00 (Laub vom 15.09. bis 15.03. gebührenfrei)' },
  { item: 'Restabfälle (je Kofferraum bis 300 Liter)', price: '€ 9,00' },
  { item: 'Papier/Pappe, Metalle, Leichtverpackungen', price: 'kostenlos' },
];
const base = {
  tuinafval: '€ 5,00 je Kofferraum bis 300 Liter (Laub vom 15.09. bis 15.03. gebührenfrei)', papier: '', metaal: '', pmd: '',
  restafval: '€ 9,00 je Kofferraum bis 300 Liter',
};
const common = {
  kreis: '01004', city: 'Neumünster', operator: 'Stadt Neumünster – Technisches Betriebszentrum', appointment: 'none',
  fees_source_url: src, limits: 'Nur haushaltsübliche Mengen.', source_url: src, accepts_source_url: src,
  phone: '04321 942 2900',
  none: ['access', 'payment', 'exceptions', 'holidays'], checked_at: '2026-12-18',
};
const platz = (site, district, address) => L({
  ...common, site: `sammelplatz-${site}`, district, name: `Sammelplatz ${district}`, address, hours: H('sa 08:00-12:00'), fees,
  accepts: A(base), not_accepted: ['grof-restafval', 'elektrisch', 'kca'], hazardous: false,
  limits: 'Nur haushaltsübliche Mengen; Anhängermengen nur am TBZ, Niebüller Straße 90.',
  notes: ['Annahme: Gartenabfälle, Papier/Pappe, Metalle, Leichtverpackungen, Restabfälle. Kein Sperrmüll, keine Elektrogeräte, keine Schadstoffe.', 'Anhängermengen nur am TBZ, Niebüller Straße 90.'],
});
export default [
  L({ ...common, site: 'recyclinghof-tbz', district: 'Faldera', name: 'Recyclinghof im Technischen Betriebszentrum', address: 'Niebüller Straße 90, 24537 Neumünster',
    hours: H('mo-do 07:00-15:00; fr 07:00-13:00; sa 08:00-12:00'), hazardous: true,
    fees: [...fees,
      { item: 'Unbelasteter Bauschutt aus Privathaushalten (je Kofferraum bis 300 Liter)', price: '€ 12,00' },
      { item: 'Baumischabfall aus Privathaushalten (je Kofferraum bis 300 Liter)', price: '€ 9,00' },
      { item: 'Altholz, Pkw-Altreifen', price: 'gebührenpflichtig' }],
    accepts: A({ ...base, hout: 'gegen Gebühr', puin: 'unbelastet, aus Privathaushalten: € 12,00 je Kofferraum bis 300 Liter', 'bouw-sloopafval': 'aus Privathaushalten: € 9,00 je Kofferraum bis 300 Liter',
      'grof-restafval': '', elektrisch: '', 'koel-vries': '', batterijen: '', lampen: 'Leuchtstoffröhren', banden: 'Pkw-Altreifen, auch mit Felgen, gegen Gebühr', kca: 'nur Montag bis Freitag' }),
    notes: ['Sperrmüll, Elektroschrott, Kühlgeräte, Batterien, Feuerlöscher, Altreifen und Schadstoffe nur hier.', 'Schadstoffe bis auf Weiteres nur Montag bis Freitag, nicht samstags.', 'Anhängermengen werden nur hier angenommen.'] }),
  platz('boecklersiedlung', 'Böcklersiedlung', 'Hansaring an der KSV-Halle, Neumünster'),
  platz('gartenstadt', 'Gartenstadt', 'Carlstraße gegenüber Osterhofpark, Neumünster'),
  platz('einfeld', 'Einfeld', 'Kreuzkamp, Neumünster'),
  platz('tungendorf', 'Tungendorf', 'Oberjörn am Sportplatz, Neumünster'),
  platz('gadeland', 'Gadeland', 'Krogredder, Neumünster'),
  platz('wittorf', 'Wittorf', 'Mühlenstraße, Neumünster'),
  platz('brachenfeld-ruthenberg', 'Brachenfeld-Ruthenberg', 'Waldwiesenweg, Neumünster'),
];
