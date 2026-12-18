import { H, L } from '../lib.mjs';
// Landkreis Verden: eight Abfallhöfe of the Landkreis.
const src = 'https://www.landkreis-verden.de/portal/seiten/abfallhoefe-901000185-20600.html';
const fees = [
  { item: 'Altmetall, Elektrokleingeräte, CDs/DVDs, Korken, Energiesparlampen (haushaltsübliche Mengen)', price: 'kostenlos' },
  { item: 'Bauabfälle, Restmüll und Sperrmüll', price: '€ 1,00 je angefangene 10 Liter' },
  { item: 'Gartenabfälle und Baumstubben (Kleinmengen)', price: '€ 1,00 je angefangene 100 Liter' },
  { item: 'Reine Laubabfälle bis 0,5 / 1,0 / 2,0 m³', price: '€ 1,50 / € 2,50 / € 5,00' },
  { item: 'Bauschutt (Beton, Ziegel, Gestein) bis 1.000 Liter', price: '€ 3,00 je angefangene 100 Liter' },
  { item: 'Altholz ohne Schadstoffe bis 1.000 Liter', price: '€ 6,00 je angefangene 100 Liter' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 4,00 / € 8,00 pro Stück' },
];
const common = {
  kreis: '03361', operator: 'Landkreis Verden, Abfallwirtschaft', appointment: 'none', fees, fees_source_url: src, source_url: src,
  limits: 'Mengen über 1 m³ nur auf dem Abfallhof Beppen.',
};
const n = (...x) => ['Kein Asbest (seit 01.12.2024).', ...x];
export default [
  L({ ...common, city: 'Verden (Aller)', site: 'abfallhof-weserstrasse', name: 'Abfallhof Verden', address: 'Weserstraße 11, 27283 Verden (Aller)',
    hours: H('mo,mi 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    notes: n('Auch Behälterglas, Papier, Elektrogroßgeräte (keine Kühlgeräte) und Leuchtstoffröhren.') }),
  L({ ...common, city: 'Achim', site: 'abfallhof-zeppelinstrasse', name: 'Abfallhof Achim', address: 'Zeppelinstraße 4, 28832 Achim', location_hint: 'Neben dem Bauhof der Stadt Achim.',
    hours: H('di,do,fr 08:30-12:00,13:00-16:30; sa 08:30-12:00'),
    notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Dörverden', district: 'Hülsen', site: 'abfallhof-huelsen', name: 'Abfallhof Dörverden-Hülsen', address: 'Hespenweg, 27313 Dörverden-Hülsen',
    hours: H('sa 08:00-12:00'), notes: n('Kein Glas/Papier und keine Elektrogroßgeräte.') }),
  L({ ...common, city: 'Kirchlinteln', site: 'abfallhof-bahnhofstrasse', name: 'Abfallhof Kirchlinteln', address: 'Bahnhofstraße 12b, 27308 Kirchlinteln',
    hours: H('di,do 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    notes: n('Auch Behälterglas, Papier, Elektrogroßgeräte (keine Kühlgeräte) und Leuchtstoffröhren.') }),
  L({ ...common, city: 'Langwedel', site: 'abfallhof-birkenallee', name: 'Abfallhof Langwedel', address: 'Birkenallee 40, 27299 Langwedel', location_hint: 'An der Müllumladestation.',
    hours: H('mi,fr 13:30-16:30; sa 08:30-12:00'), notes: n('Auch Behälterglas und Papier; keine Elektrogroßgeräte.') }),
  L({ ...common, city: 'Ottersberg', site: 'abfallhof-friedhofstrasse', name: 'Abfallhof Ottersberg', address: 'Friedhofstraße, 28870 Ottersberg',
    hours: H('di,do 08:00-12:00; sa 08:00-12:00'), notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Oyten', site: 'abfallhof-rudolf-diesel-strasse', name: 'Abfallhof Oyten', address: 'Rudolf-Diesel-Straße 31, 28876 Oyten',
    hours: H('mo,mi 08:30-12:00,13:00-16:30; sa 08:30-12:00'), notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Thedinghausen', district: 'Beppen', site: 'abfallhof-beppen', name: 'Abfallhof Thedinghausen-Beppen', address: 'Bürgerbruch 2, 27321 Thedinghausen', phone: '04204 7924',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'), limits: 'Auch Mengen über 1 m³ (dann nach Gewicht).',
    notes: n('Auch Behälterglas, Papier, alle Elektrogeräte inkl. Kühlgeräte, Leuchtstoffröhren; Mineralwolle nur hier (in Bigbags).', 'Früher Beppener Bruchweg 5.') }),
];
