import { H, L, R } from '../lib.mjs';
// Landkreis Heidenheim (Kreisabfallwirtschaftsbetrieb): Entsorgungszentrum Mergelstetten + 14 Wertstoff-Zentren.
// Deponien (Bauschutt only) and Grüngut containers are out of scope. The 5 Wertstoff-Zentren not in the default listing
// were read through the page's Gemeinde filter (?jsf=jet-engine:standort_gemeinde_listing&tax=standort-gemeinde:<id>).
const SRC = 'https://www.abfall-hdh.de/abfuhr-und-entsorgung/standorte-zeiten/';
const F = (id) => `${SRC}?jsf=jet-engine:standort_gemeinde_listing&tax=standort-gemeinde:${id}`;
const common = { kreis: '08135', operator: 'Kreisabfallwirtschaftsbetrieb Heidenheim', appointment: 'none', phone: '07321 9505-0' };
const ACC = 'Angenommen: Bekleidung und Schuhe, Elektrogeräte, Holz, Kunststoffabfälle, Metall und Schrott, Papier und Pappe, Verpackungsabfall (Gelber Sack) und Sonstiges';
const wz = (city, site, name, address, hours, o = {}) => L({
  ...common, city, site, name, address, hours: H(hours),
  ...(o.sat2 ? { rules: [R('sa 08:00-11:30', { nth: [2] })], hours_note: 'Zusätzlich am 2. Samstag im Monat von 8:00 bis 11:30 Uhr geöffnet.' } : {}),
  notes: [`${ACC}${o.glas ? ', Glas' : ''}.`],
  source_url: o.src || SRC,
  ...(o.district ? { district: o.district } : {}),
});
export default [
  L({
    ...common, city: 'Heidenheim an der Brenz', district: 'Mergelstetten', site: 'mergelstetten',
    name: 'Entsorgungszentrum Mergelstetten',
    address: 'Zoeppritzstraße 100, 89522 Heidenheim',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:30'),
    alt_hours: [{ label: 'Winter (16.11.2026 bis 31.03.2027)', hours: H('mo-fr 08:00-17:00; sa 08:00-12:30'), period: { from: '11-16', to: '03-31' } }],
    hazardous: true,
    hours_note: 'Einlass bis 15 Minuten vor Schließung. Problemstoffsammelstelle nur Mo 8:00–12:00 und Do 13:00–16:45 Uhr.',
    notes: ['Annahme u. a. von Bauabfällen, Sperrmüll, Restmüll, Gartenabfällen, Bioabfall, Elektrogeräten, Holz, Metall, Papier, Glas und Kunststoff.'],
    source_url: SRC,
  }),
  wz('Heidenheim an der Brenz', 'griesstrasse', 'Wertstoff-Zentrum Heidenheim', 'Griesstraße 8, 89518 Heidenheim', 'mo,di,do,fr 09:00-12:00,14:00-17:00; mi 15:00-18:00; sa 09:00-12:30'),
  wz('Heidenheim an der Brenz', 'grosskuchen', 'Wertstoff-Zentrum Großkuchen', 'Im Bauhof, 89520 Heidenheim-Großkuchen', 'mo 14:00-18:00', { sat2: true, district: 'Großkuchen' }),
  wz('Giengen an der Brenz', 'im-ried', 'Wertstoff-Zentrum Giengen', 'Im Ried (bei der Kläranlage), 89537 Giengen', 'mo 09:00-13:00; mi 13:00-17:00; fr 13:00-18:00; sa 09:00-13:00'),
  wz('Giengen an der Brenz', 'burgberg', 'Wertstoff-Zentrum Burgberg', 'Bei der Kläranlage, 89537 Giengen-Burgberg', 'di 14:00-18:00', { sat2: true, glas: true, district: 'Burgberg' }),
  wz('Dettingen am Albuch', 'wertstoff-zentrum', 'Wertstoff-Zentrum Dettingen', 'Querstraße 11, 89547 Dettingen', 'do 13:00-17:00', { glas: true }),
  wz('Dischingen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Dischingen', 'Beim alten Bahnhof, 89561 Dischingen', 'di 16:00-18:00; sa 08:00-12:00', { glas: true }),
  wz('Gerstetten', 'wertstoff-zentrum', 'Wertstoff-Zentrum Gerstetten', 'Carl-Zeiss-Straße, Gerstetten', 'fr 13:30-17:30', { sat2: true }),
  wz('Herbrechtingen', 'im-saun', 'Wertstoff-Zentrum Herbrechtingen', 'Im Saun, 89542 Herbrechtingen', 'mi 13:00-17:00'),
  wz('Hermaringen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Hermaringen', 'Im Bauhof, 89568 Hermaringen', 'fr 15:00-17:00'),
  wz('Steinheim am Albuch', 'wertstoff-zentrum', 'Wertstoff-Zentrum Steinheim', 'Im Bauhof, 89555 Steinheim', 'do 13:00-17:00', { sat2: true, glas: true, src: F(33) }),
  wz('Steinheim am Albuch', 'soehnstetten', 'Wertstoff-Zentrum Söhnstetten', 'Am Bullenberg (Alte Kläranlage), 89555 Steinheim-Söhnstetten', 'di 14:00-18:00', { sat2: true, src: F(33), district: 'Söhnstetten' }),
  wz('Niederstotzingen', 'wertstoff-zentrum', 'Wertstoff-Zentrum Niederstotzingen', 'Raiffeisenstraße, 89168 Niederstotzingen', 'di 14:00-18:00', { sat2: true, src: F(34) }),
  wz('Nattheim', 'wertstoff-zentrum', 'Wertstoff-Zentrum Nattheim', 'Dieselstraße, 89564 Nattheim', 'do 14:00-18:00', { sat2: true, src: F(30) }),
  wz('Königsbronn', 'wertstoff-zentrum', 'Wertstoff-Zentrum Königsbronn', 'Wiesenstraße, 89551 Königsbronn', 'di 13:00-18:00', { sat2: true, src: F(29) }),
];
