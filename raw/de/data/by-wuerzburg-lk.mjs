import { H, X, L } from '../lib.mjs';
// Wertstoffhof Zell a. Main (Nördliches Maintal, Fahrmannstraße) closes on 30.12.2026 per team orange; left out on purpose.
const src = 'https://www.team-orange.info/wertstoffhoefe/index.html';
const BIG = 'di 09:00-18:00; mi 07:00-12:00; do-fr 09:00-18:00; sa 09:00-14:00';
const common = {
  kreis: '09679', operator: 'team orange – Kommunalunternehmen des Landkreises Würzburg', appointment: 'none',
  access: 'Nur für Bürgerinnen und Bürger des Landkreises Würzburg, unabhängig vom Wohnort an jedem Hof. Nachweis (Personalausweis oder Abfallgebührenbescheid) kann verlangt werden.',
  limits: 'Haushaltsübliche Mengen. Freimengen: Altholz je 1 m³, Altpapier 500 l, Bauschutt 100 l, sonstige Baustellenabfälle 100 l, Kunststoffe 2 m³, Sperrmüll 2 m³, Grüngut 1 bzw. 5 m³ (je nach Hof); Altmetall und Elektrogeräte unbegrenzt. Übermengen kostenpflichtig. Teile max. 2 m × 1 m.',
  hours_note: 'Am 15. August, 24. und 31. Dezember sowie an Sonn- und Feiertagen geschlossen.',
  notes: ['Problemmüll nur zu den Standzeiten des Schadstoffmobils.', 'Abfälle vorsortiert und zerlegt anliefern; Zerlegen auf dem Hof nicht erlaubt.'],
  phone: '0931 6156 400',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: src,
  source_url: src,
};
const w = (city, site, title, address, hours, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${title}`, address, hours: H(hours), ...extra });
export default [
  w('Eibelstadt', 'suedliches-maintal', 'Südliches Maintal', 'Mainparkring 1, 97246 Eibelstadt', 'di 14:00-18:00; do 14:00-18:00; sa 09:00-14:00'),
  w('Gelchsheim', 'gaubahn', 'Gaubahn', 'Bahnhofstr. 4, 97255 Gelchsheim', 'di 14:00-18:00; sa 09:00-14:00'),
  w('Höchberg', 'matzenhecke', 'Matzenhecke', 'Otto-Hahn-Str. 7, 97204 Höchberg', BIG),
  w('Kürnach', 'wachtelberg', 'Wachtelberg', 'Industriepark 4, 97273 Kürnach', BIG),
  w('Ochsenfurt', 'baerental', 'Bärental', 'Am Ladehof 21, 97199 Ochsenfurt', BIG),
  w('Reichenberg', 'klingholz', 'Klingholz', 'Rudolf-Diesel-Str. 1, 97234 Reichenberg', BIG),
  w('Rimpar', 'scheuerberg', 'Scheuerberg', 'Ketteler Str. 74, 97222 Rimpar', 'mi 14:00-18:00; fr 09:00-18:00'),
  w('Röttingen', 'taubertal', 'Taubertal', 'Neubronner Str., 97285 Röttingen', 'mi 14:00-18:00; fr 09:00-18:00'),
  w('Rottendorf', 'woellrieder-hof', 'Wöllrieder Hof', 'Gut Wöllried 17, 97228 Rottendorf', BIG),
  w('Uettingen', 'aalbachtal', 'Aalbachtal', 'Mittlere Stämmig 7, 97292 Uettingen', BIG),
  w('Veitshöchheim', 'schleehof', 'Schleehof', 'Robert-Bosch-Str. 3, 97209 Veitshöchheim', BIG),
  w('Waldbüttelbrunn', 'kiesaecker', 'Kiesäcker', 'Industriestr. 9, 97297 Waldbüttelbrunn', BIG),
];
