import { H, X, L, R } from '../lib.mjs';
// Barnimer Dienstleistungsgesellschaft mbH (BDG, Kreiswerke Barnim): 2 Recyclinghöfe + 7 Wertstoffhöfe im Landkreis Barnim.
// Fee list (annahmeliste-bdg-hoefe-gebuehren.pdf) is an image-only PDF: fees not transcribed.
const src = 'https://kreiswerke-barnim.de/abfallentsorgung/service/oeffnungszeiten-hoefe';
const xmas = 'https://kreiswerke-barnim.de/bdg-aktuelles/neuerung-bei-schadstoffabgabe-ab-2027';
const common = {
  kreis: '12060',
  operator: 'Barnimer Dienstleistungsgesellschaft mbH (BDG) / Kreiswerke Barnim',
  appointment: 'none',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
  exceptions_source_url: xmas,
  source_url: src,
};
const freeRc = { item: 'Elektroschrott, Altpapier, Flaschen/Gläser, Metallschrott, Fahrzeugbatterien, Altkleider, Schadstoffe, CDs, Druckerpatronen, Sperrmüll mit Sperrmüllkarte', price: 'kostenlos' };
const freeWh = { item: 'Elektroschrott, Altpapier, Flaschen/Gläser, Metallschrott, Fahrzeugbatterien, Altkleider, CDs, Druckerpatronen, Sperrmüll mit Sperrmüllkarte', price: 'kostenlos' };
const rc = {
  ...common,
  hazardous: true,
  access: 'Abfälle aus dem Landkreis Barnim.',
  fees: [freeRc, { item: 'Reifen, Grünabfälle, Holz/Fenster/Türen, Asbest, Dämmmaterial, Bauschutt, Dachpappe, Restabfälle, Sperrmüll ohne Karte, Kunststoffe', price: 'kostenpflichtig (Gebührenliste)' }],
  fees_source_url: src,
  payment: 'Kartenzahlung möglich (bis 20,00 € nur girogo, ab 20,00 € Karte mit PIN)',
};
const wh = {
  ...common,
  access: 'Nur für Bürger und Gewerbetreibende des Landkreises Barnim; Kleinmengen bis 2 m³ vom Abfallerzeuger.',
  fees: [freeWh, { item: 'Restabfall, Sperrmüll ohne Karte, Grünabfälle, unbelastetes Altholz, Kunststoffe, Bauschutt, Beton, Ziegel, Pkw-Reifen', price: 'kostenpflichtig (Abfallgebührensatzung)' }],
  fees_source_url: src,
  limits: 'Kleinmengen bis 2 m³.',
  notes: ['Keine Selbstanlieferung von Hausmüll.', 'Keine Schadstoffe, Dachpappe, Dämmmaterial, Asbest oder belastetes Holz (nur Recyclinghöfe Eberswalde und Bernau).'],
};
const wd = '08:30-12:00,12:30-16:00';
const sat13 = 'Zusätzlich jeden 1. und 3. Samstag im Monat 08:00-13:00 geöffnet.';
const sat24 = 'Zusätzlich jeden 2. und 4. Samstag im Monat 08:30-13:00 geöffnet.';
export default [
  L({ ...rc, city: 'Eberswalde', site: 'recyclinghof', name: 'Recyclinghof Eberswalde', address: 'Ostender Höhen 70, 16225 Eberswalde',
    hours: H('mo,fr 08:00-12:00,13:00-16:00; di,do 08:00-12:00,13:00-18:00; sa 08:00-13:00'),
    notes: ['Schadstoffannahme nur Mo und Do zu den Öffnungszeiten; ab 01.01.2027 zusätzlich Sa 08:00-12:00.'] }),
  L({ ...rc, city: 'Bernau bei Berlin', site: 'recyclinghof', name: 'Recyclinghof Bernau bei Berlin', address: 'Marie-Curie-Straße 9, 16321 Bernau bei Berlin',
    location_hint: 'Gewerbegebiet Albertshofer Chaussee.',
    hours: H('di,do 08:00-12:00,13:00-18:00; mi,fr 08:00-12:00,13:00-16:00; sa 08:00-13:00'),
    notes: ['Schadstoffannahme nur Di, Mi und Fr zu den Öffnungszeiten; ab 01.01.2027 zusätzlich Sa 08:00-12:00.'] }),
  L({ ...wh, city: 'Ahrensfelde', district: 'Blumberg', site: 'wertstoffhof-blumberg', name: 'Wertstoffhof Ahrensfelde', address: 'Möbel-Hübner-Straße 2, 16356 Ahrensfelde OT Blumberg',
    hours: H(`mi ${wd}`), rules: [R('sa 08:00-13:00', { nth: [1, 3] })], hours_note: sat13 }),
  L({ ...wh, city: 'Althüttendorf', site: 'wertstoffhof', name: 'Wertstoffhof Althüttendorf', address: 'Angermünder Straße 11 h, 16247 Althüttendorf',
    location_hint: 'Einfahrt gegenüber dem Blumenladen.', hours: H(`di,do ${wd}`), rules: [R('sa 08:00-13:00', { nth: [1, 3] })], hours_note: sat13 }),
  L({ ...wh, city: 'Biesenthal', site: 'wertstoffhof', name: 'Wertstoffhof Biesenthal', address: 'Bahnhofstraße 81 a, 16359 Biesenthal',
    hours: H(`mi ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Oderberg', site: 'wertstoffhof', name: 'Wertstoffhof Oderberg', address: 'Silvia-Ulonska-Weg 2, 16248 Oderberg',
    location_hint: 'Zufahrt über Schwedter Straße 70.', hours: H(`do ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Panketal', district: 'Schwanebeck', site: 'wertstoffhof-schwanebeck', name: 'Wertstoffhof Schwanebeck', address: 'Rostocker Straße 11 a, 16341 Panketal OT Schwanebeck',
    hours: H(`di,do ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Wandlitz', site: 'wertstoffhof', name: 'Wertstoffhof Wandlitz', address: 'Basdorfer Weg, 16348 Wandlitz',
    location_hint: 'Über die B 109 Richtung Basdorf, rechts in den Basdorfer Weg.', hours: H(`mi,fr ${wd}`), rules: [R('sa 08:30-13:00', { nth: [1, 3] })], hours_note: 'Zusätzlich jeden 1. und 3. Samstag im Monat 08:30-13:00 geöffnet.' }),
  L({ ...wh, city: 'Werneuchen', site: 'wertstoffhof', name: 'Wertstoffhof Werneuchen', address: 'Mühlenstraße 1 b, 16356 Werneuchen',
    hours: H(`di,fr ${wd}`) }),
];
