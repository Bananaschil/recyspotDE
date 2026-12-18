import { H, L } from '../lib.mjs';
// Stadtkreis Heilbronn: 7 Recyclinghöfe der Abfallwirtschaft der Stadt Heilbronn (Entsorgungsbetriebe).
const SRC = 'https://abfallwirtschaft.heilbronn.de/abfallentsorgung/abfallannahme/recyclinghoefe';
const base = (o) => L({
  kreis: '08121', city: 'Heilbronn',
  operator: 'Stadt Heilbronn, Entsorgungsbetriebe (Abfallwirtschaft)',
  appointment: 'none',
  access: 'Annahme nur aus dem Stadtgebiet Heilbronn; verwertbare Abfälle in haushaltsüblichen Mengen kostenfrei.',
  fees: [{ item: 'Verwertbare Abfälle in haushaltsüblichen Mengen', price: 'kostenlos' }],
  fees_source_url: SRC,
  limits: 'Grünabfälle max. 2 m³; Altholz max. 1,20 m lang (kein Holz aus dem Außenbereich).',
  hours_note: 'Das Gelände muss zur Schließzeit verlassen sein.',
  notes: ['Abfälle vor der Anlieferung sortieren.', 'Elektrogroßgeräte, Kühlgeräte, Bildschirme, Sperrmüll, Bauschutt und Restmüll nur auf dem Recyclinghof Plus.'],
  source_url: SRC,
  ...o,
});
export default [
  base({
    site: 'recyclinghof-plus', name: 'Recyclinghof Plus (Entsorgungszentrum Heilbronn)',
    address: 'Vogelsangklinge 1, 74076 Heilbronn',
    hours: H('mo-fr 08:00-12:00,13:00-16:30; sa 08:00-16:00'),
    fees: [
      { item: 'Verwertbare Abfälle in haushaltsüblichen Mengen, Elektrogroßgeräte, Kühlgeräte, Bildschirme', price: 'kostenlos' },
      { item: 'Sperrmüll mit gültiger Abrufkarte bis 3 m³', price: 'kostenlos' },
      { item: 'Sperrmüll ohne Abrufkarte, Restmüll, Altholz aus dem Außenbereich bis 0,5 m³', price: '15 € pauschal' },
      { item: 'Sperrmüll, Restmüll, Altholz Außenbereich über 0,5 m³ (Sperrmüll mit Karte: über 3 m³)', price: '30 € pro m³' },
      { item: 'Bauschutt (max. 0,5 m³)', price: '20 €' },
      { item: 'Grünabfälle bis 2 m³', price: 'kostenlos' },
      { item: 'Grünabfälle über 2 m³', price: '15 € pro m³' },
    ],
    limits: 'Restmüll max. 1 m³; Bauschutt max. 0,5 m³.',
    notes: ['Abfälle vor der Anlieferung sortieren.', 'Zusätzlich: Elektrogroßgeräte, Kühlgeräte, Bildschirme, Fahrräder sowie kostenpflichtig Sperrmüll, Restmüll, Bauschutt und Altholz aus dem Außenbereich.'],
  }),
  base({ district: 'Böckingen', site: 'boeckingen', name: 'Recyclinghof Böckingen', address: 'Viehweide 4, 74080 Heilbronn', hours: H('di 08:00-12:00,14:00-18:00; do,fr 14:00-18:00; sa 08:00-16:00'), hours_note: 'Neuer Standort seit 17.04.2026 (Übergangslösung für max. fünf Jahre). Das Gelände muss zur Schließzeit verlassen sein.' }),
  base({ district: 'Frankenbach', site: 'frankenbach', name: 'Recyclinghof Frankenbach', address: 'Würzburger Str. 47, 74078 Heilbronn', hours: H('mo 14:00-18:00; mi 08:00-12:00,14:00-18:00; fr 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Ost', site: 'ost', name: 'Recyclinghof HN-Ost', address: 'Im Wannental 2, 74074 Heilbronn', hours: H('mi 14:00-18:00; do 08:00-12:00; fr 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Süd', site: 'sued', name: 'Recyclinghof HN-Süd', address: 'Lise-Meitner-Str. 18, 74074 Heilbronn', hours: H('mo 08:00-12:00,14:00-18:00; mi 14:00-18:00; fr 08:00-12:00,14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Horkheim', site: 'horkheim', name: 'Recyclinghof Horkheim', address: 'Untere Kanalstr. 17, 74081 Heilbronn', hours: H('mi 14:00-18:00; sa 08:00-16:00') }),
  base({ district: 'Kirchhausen', site: 'kirchhausen', name: 'Recyclinghof Kirchhausen', address: 'Ernst-Abbe-Str. 23, 74078 Heilbronn', hours: H('di,do 14:00-18:00; sa 08:00-16:00') }),
];
