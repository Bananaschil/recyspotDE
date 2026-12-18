import { H, X, L } from '../lib.mjs';
const src = 'https://www.duesseldorf.de/umweltamt/umwelt-und-verbraucherthemen-von-a-z/abfall/recyclinghoefe';
const kfz = [{ item: 'Rest-/Sperrmüll, gemischte Bauabfälle: Kofferraumladung Pkw (max. 300 l)', price: '15 Euro' }, { item: 'Rest-/Sperrmüll, gemischte Bauabfälle: Kofferraumladung Kombi/Variant (max. 500 l)', price: '25 Euro' }];
const common = {
  kreis: '05111', city: 'Düsseldorf', operator: 'Landeshauptstadt Düsseldorf', appointment: 'none',
  hours: H('mo-sa 08:00-18:00'), hours_note: 'Letzter Einlass 17:45 Uhr. An Heiligabend, Silvester und Rosenmontag geschlossen.',
  access: 'Nur Abfälle aus privaten Düsseldorfer Haushalten; Ausweis als Wohnortnachweis mitbringen.',
  limits: 'Grünabfälle max. 1 m³ pro Tag (Äste max. 10 cm dick, 1 m lang); Autobatterien max. 2 Stück.',
  payment: 'Kartenzahlung mit EC-Karte möglich.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-08': 0 }), exceptions_source_url: src,
  source_url: src,
};
const free = { item: 'Wertstoffe, Elektrokleingeräte, Grünabfälle, Holz, Schadstoffe u. a.', price: 'kostenlos' };
export default [
  L({ ...common, site: 'flingern', district: 'Flingern', name: 'Recyclinghof Flingern', address: 'Flinger Broich 15, Düsseldorf', hazardous: true,
    fees: [free, ...kfz],
    notes: ['Nur hier: Rest- und Sperrmüll, Bauabfälle (kostenpflichtig), Elektrogroßgeräte, Unterhaltungselektronik, Altreifen (max. 4) und Speisefette.'] }),
  L({ ...common, site: 'garath', district: 'Garath', name: 'Recyclinghof Garath', address: 'Frankfurter Straße 253, Düsseldorf', hazardous: true,
    fees: [free], notes: ['Kein Rest- und Sperrmüll, keine Bauabfälle und keine Elektrogroßgeräte (nur in Flingern).'] }),
  L({ ...common, site: 'lohausen', district: 'Lohausen', name: 'Recyclinghof Lohausen', address: 'Niederrheinstraße 229, Düsseldorf', hazardous: true,
    fees: [free], notes: ['Schadstoffe nur freitags und am 3. Samstag im Monat.', 'Kein Rest- und Sperrmüll, keine Bauabfälle und keine Elektrogroßgeräte (nur in Flingern).'] }),
  L({ kreis: '05111', city: 'Düsseldorf', district: 'Hubbelrath', site: 'zentraldeponie', name: 'Sammelstelle Zentraldeponie Hubbelrath', operator: 'Landeshauptstadt Düsseldorf',
    address: 'Erkrather Landstraße 81, Düsseldorf', appointment: 'none', hours: H('mo-do 07:00-16:00; fr 07:00-15:00'),
    access: 'Nur Abfälle aus Privathaushalten.',
    fees: [{ item: 'Altglas, Altpapier, Schrott, unbehandeltes Holz, verpackter Asbestzement und Mineralwolle (max. 300 l)', price: 'kostenlos' }, ...kfz,
      { item: 'Bauschutt, Gips, Rest-/Sperrmüll: bis 1.000 l', price: '50 Euro' }, { item: 'Bauschutt, Gips, Rest-/Sperrmüll: bis 2.000 l', price: '100 Euro' }],
    notes: ['Keine Schadstoffe, kein Grünschnitt, keine Elektrogeräte.'], source_url: src }),
];
