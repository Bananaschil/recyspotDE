import { H, X, L } from '../lib.mjs';
const base = 'https://www.awb-landkreis-rastatt.de/de/Annahmestellen/';
const ex = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 });
const fees = [
  { item: 'Elektrogeräte, Metallschrott, Altkleider, Altpapier', price: 'gebührenfrei' },
  { item: 'Altholz A I–A III bis 0,5 m³', price: '10,00 Euro pauschal' },
  { item: 'Altholz A IV bis 0,5 m³', price: '20,00 Euro pauschal' },
  { item: 'PKW-Reifen (max. 10 Stück)', price: '5,00 Euro je Stück' },
  { item: 'Sperrmüllkleinmengen bis 0,5 / 1 / 2 m³', price: '18,00 / 30,00 / 45,00 Euro pauschal' },
  { item: 'Sperrmüll ab 2 m³', price: '280,00 Euro je Tonne (unter 200 kg 45,00 Euro pauschal)' },
];
const common = {
  kreis: '08216', operator: 'Abfallwirtschaftsbetrieb des Landkreises Rastatt (AWB)', appointment: 'none',
  hours_note: 'Abladezeit einplanen: Die Anlage soll noch innerhalb der Öffnungszeiten verlassen werden.',
  exceptions: ex,
};
export default [
  L({
    ...common, city: 'Gaggenau', district: 'Oberweier', site: 'hintere-dollert', name: 'Entsorgungsanlage Hintere Dollert',
    address: 'Hintere Dollert, 76571 Gaggenau-Oberweier', phone: '07222 48424',
    hours: H('mo-fr 08:00-12:30,13:00-16:00; sa 08:00-14:00'),
    payment: 'Bar, EC-Karte oder Kreditkarte',
    fees: [...fees, { item: 'Grünabfälle und Wurzelstöcke bis 2 m³ aus Privathaushalten', price: 'gebührenfrei' }],
    fees_source_url: base + 'Entsorgungsanlage-Hintere-Dollert',
    notes: ['Zentrale Annahmestelle für Wertstoffe und Abfälle im Landkreis Rastatt.', 'Dienstag und Mittwoch 13:30–15:30 Uhr Hilfe beim Abladen von Nachtspeicherheizgeräten und Asbestplatten (Radlader).'],
    lat: 48.856206, lng: 8.305843,
    source_url: base + 'Entsorgungsanlage-Hintere-Dollert', exceptions_source_url: base + 'Entsorgungsanlage-Hintere-Dollert',
  }),
  L({
    ...common, city: 'Bühl', district: 'Vimbuch', site: 'vimbuch', name: 'Wertstoffhof Bühl-Vimbuch',
    address: 'Hurststraße 20, 77815 Bühl-Vimbuch', phone: '07223 8012769',
    hours: H('mo 08:00-12:00; di-fr 08:00-12:30,13:00-16:00; sa 08:00-13:00'),
    access: 'Für private Haushalte und Kleinanlieferungen.',
    payment: 'Bar oder EC-Karte, keine Kreditkarte',
    fees: [...fees, { item: 'Verpackungsglas', price: 'gebührenfrei' }],
    fees_source_url: base + 'Wertstoffhof-Buehl-Vimbuch',
    source_url: base + 'Wertstoffhof-Buehl-Vimbuch', exceptions_source_url: base + 'Wertstoffhof-Buehl-Vimbuch',
  }),
];
