import { H, L } from '../lib.mjs';
// Abfallbehandlungsgesellschaft Havelland mbH (abh): 3 Wertstoffhöfe des Landkreises Havelland.
// Fee PDF (Anliefergebuehren_Wertstoffhoefe_2026.pdf) has misaligned price columns in text form: per-tonne fees not transcribed.
const page = (p) => `https://www.abfall-havelland.de/${p}`;
const common = {
  kreis: '12063',
  operator: 'Abfallbehandlungsgesellschaft Havelland mbH',
  appointment: 'none',
  hazardous: true,
  fees: [
    { item: 'Sperrmüll, Schrott, Papier/Pappe, Elektroaltgeräte, Leuchtstoffröhren/Energiesparlampen, Schadstoffe (aus privaten Haushalten)', price: 'kostenlos' },
    { item: 'Übrige Abfallarten (Gebührensatzung), u. a. Altholz, Bauabfälle, Asbest, KMF, Grünabfälle', price: 'kostenpflichtig nach Gewicht' },
    { item: 'Landkreis-Müllsack', price: '5,50 €' },
    { item: 'Big-Bag / KMF-Big-Bag / Plattenbag', price: '9,00 € / 6,00 € / 11,00 €' },
  ],
  fees_source_url: page('UserFiles/Files/Anliefergebuehren_Wertstoffhoefe_2026.pdf'),
  payment: 'Kartenzahlung möglich; Säcke und Bags nur bar',
  phone: '03321 748946',
  notes: ['Keine Gasflaschen und Druckbehälter.', 'Keine gefüllten Gelben Säcke.'],
};
export default [
  L({ ...common, city: 'Nauen', district: 'Schwanebeck', site: 'schwanebeck', name: 'Wertstoffhof Schwanebeck', address: 'Schwanebecker Weg 25, 14641 Nauen',
    hours: H('mo,mi-fr 09:00-17:00; di 09:00-18:00; sa 08:00-13:00'), source_url: page('index.php?page_id=532') }),
  L({ ...common, city: 'Rathenow', district: 'Bölkershof', site: 'boelkershof', name: 'Wertstoffhof Bölkershof', address: 'Bölkershof 8, 14712 Rathenow',
    hours: H('mo 09:00-18:00; di-fr 09:00-17:00; sa 08:00-13:00'), source_url: page('boelkershof') }),
  L({ ...common, city: 'Falkensee', site: 'wertstoffhof', name: 'Wertstoffhof Falkensee', address: 'Nauener Straße 97, 14612 Falkensee',
    hours: H('mo 09:00-18:00; di-fr 09:00-17:00; sa 08:00-13:00'), access: 'Kostenfreie Annahme für private Haushalte aus dem Landkreis Havelland; haushaltsübliche Mengen.',
    source_url: page('index.php?page_id=544') }),
];
