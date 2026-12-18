import { H, L } from '../lib.mjs';
// Stadt Ingolstadt: Wertstoffhöfe der Ingolstädter Kommunalbetriebe (INKB).
const base = 'https://www.in-kb.de/Abfall/Abfallsammelstellen/';
const flyer = 'https://www.in-kb.de/loadDocument.phtml?FID=3855.172.1&Ext=PDF';
const fees = [
  { item: 'Bauschutt (sortenrein: Putz, Rigips, Ytong, Fliesenkleber), Erdaushub, Stein-/Glaswolle', price: 'bis 10 Liter kostenlos, sonst € 10,00 pauschal je Anlieferung' },
  { item: 'Restmüll', price: '€ 3,00 je 50 Liter' },
  { item: 'Grüngut und Wurzelstöcke (nur gewerblich)', price: '€ 12,00 je angefangenem m³' },
  { item: 'Sperrmüll, Möbelholz, Elektroschrott, Metall, Papier, Glas, Verpackungen', price: 'kostenlos' },
];
const common = {
  kreis: '09161', city: 'Ingolstadt', operator: 'Ingolstädter Kommunalbetriebe (INKB)', appointment: 'none',
  access: 'Für Ingolstädter Haushalte. Gewerbliche Anlieferungen sind kostenpflichtig; Anlieferung durch Dritte (z. B. Hausmeisterservice) nur mit ausgefüllter Herkunftsbestätigung kostenlos.',
  limits: 'Bauschutt und Erdaushub max. 0,2 m³ pro Tag; Grüngut in haushaltsüblichen Mengen. Lieferwagen/Transporter bitte Mo–Do 9:00–15:30 Uhr.',
  payment: 'Bar oder mit Karte',
  phone: '0841 305-3721',
  hours_note: 'Annahme bis 15 Minuten vor Schließung. Faschingsdienstag nur 9:00–12:00 Uhr; Sonderschließungen z. B. an Brückentagen möglich.',
  fees, fees_source_url: base + 'Wertstoffhof-Fort-Hartmann/',
};
export default [
  L({
    ...common, site: 'sued', name: 'Wertstoffhof Süd', address: 'Am Hochfeldweg 10, 85051 Ingolstadt',
    hours: H('mo-fr 09:00-17:00; sa 09:00-14:00'),
    alt_hours: [{ label: 'Sommer (März bis Oktober)', hours: H('mo-fr 09:00-18:00; sa 09:00-14:00'), period: { from: '03-01', to: '10-31' } }],
    notes: ['Mit Gebrauchtwarenannahme der Caritas (am Karsamstag geschlossen).'],
    source_url: base + 'Wertstoffhof-S%C3%BCd/',
  }),
  L({
    ...common, site: 'fort-hartmann', name: 'Wertstoffhof Fort Hartmann', address: 'Ochsenmühlstraße 38, 85049 Ingolstadt',
    hours: H('mo-fr 09:00-17:00'),
    alt_hours: [{ label: 'Sommer (März bis Oktober)', hours: H('mo,di,do,fr 09:00-18:00; sa 09:00-13:00'), period: { from: '03-01', to: '10-31' } }],
    notes: ['Im Sommer mittwochs geschlossen, im Winter samstags geschlossen.', 'Elektroschrott steht nicht in der Annahmeliste dieses Hofs.'],
    source_url: base + 'Wertstoffhof-Fort-Hartmann/',
  }),
  L({
    ...common, kreis: '09176', city: 'Gaimersheim', serves: ['09161'], site: 'caritas-markt', name: 'Wertstoffhof beim Caritas-Markt',
    address: 'Carl-Benz-Ring 16-18, 85080 Gaimersheim',
    hours: H('mo-fr 09:00-18:00; sa 09:00-14:00'),
    hours_note: 'Annahme bis ca. 20 Minuten vor Schließung (laut Faltblatt Mo–Fr bis 17:45, Sa bis 13:45 Uhr). Am Karsamstag geschlossen.',
    limits: undefined, access: 'Für Ingolstädter Bürgerinnen und Bürger; Abgabe kostenlos.',
    fees: [{ item: 'Gebrauchtwaren, Sperrmüll, Möbelholz, Teppiche, Elektroschrott, Altkleider, Metall, Papier', price: 'kostenlos' }],
    notes: ['Gemeinsamer Wertstoffhof von INKB und Caritas für Ingolstädter Bürger; nebenan Caritas-Gebrauchtwarenmarkt. Nur die genannten Abfälle, kein Bauschutt oder Grüngut.'],
    source_url: base + 'Wertstoffhof-Caritas-Markt/', fees_source_url: base + 'Wertstoffhof-Caritas-Markt/',
  }),
];
