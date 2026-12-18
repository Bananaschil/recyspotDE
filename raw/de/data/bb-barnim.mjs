import { H, X, L, R, A } from '../lib.mjs';
// Barnimer Dienstleistungsgesellschaft mbH (BDG, Kreiswerke Barnim): 2 Recyclinghöfe + 7 Wertstoffhöfe im Landkreis Barnim.
// Fee list (annahmeliste-bdg-hoefe-gebuehren.pdf) is image-only; round 8 fees from the 2027 Hof flyers (Stand Dezember 2026, neue Preise ab 01.01.2027).
const fly = (f) => `https://kreiswerke-barnim.de/images/06-assets/downloads/flyer/2027/${f}_2027.pdf`;
const src = 'https://kreiswerke-barnim.de/abfallentsorgung/service/oeffnungszeiten-hoefe';
const xmas = 'https://kreiswerke-barnim.de/bdg-aktuelles/neuerung-bei-schadstoffabgabe-ab-2027';
const common = {
  kreis: '12060',
  operator: 'Barnimer Dienstleistungsgesellschaft mbH (BDG) / Kreiswerke Barnim',
  appointment: 'none',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
  exceptions_source_url: xmas,
  source_url: src,
  phone: '03334 52620-0 (BDG)', fees_year: 2027, none: ['holidays'], checked_at: '2026-12-18',
};
const paid = [
  { item: 'Restabfall (Kantenlänge bis 50 cm)', price: '44,00 € je m³; 3,60 € je 80-l-Sack' },
  { item: 'Sperrmüll (Kantenlänge ab 51 cm) ohne Sperrmüllkarte', price: '52,00 € je m³' },
  { item: 'Biologisch abbaubare Abfälle', price: '36,00 € je m³; 2,90 € je 80-l-Sack' },
  { item: 'Unbelastetes Altholz (< 5 % Störstoffe)', price: '58,00 € je m³' },
  { item: 'Kunststoffe', price: '44,00 € je m³' },
  { item: 'Bauschuttgemisch / Beton / Ziegel', price: '88,00 / 38,00 / 68,00 € je m³' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '3,00 / 6,00 € je Stück' },
];
const accBase = {
  'grof-restafval': 'mit Sperrmüllkarte frei, sonst 52,00 € je m³', elektrisch: 'entgeltfrei', 'koel-vries': 'entgeltfrei', lampen: 'Leuchtstoffröhren entgeltfrei',
  cartridges: 'entgeltfrei', metaal: 'entgeltfrei', papier: 'entgeltfrei', glas: 'Flaschen und Gläser entgeltfrei', frituurvet: 'entgeltfrei',
  batterijen: 'Fahrzeugbatterien entgeltfrei', textiel: 'entgeltfrei', cd: 'entgeltfrei',
  restafval: 'Kantenlänge bis 50 cm, keine Hausmüll-Selbstanlieferung; 44,00 € je m³', tuinafval: '36,00 € je m³ (Sträucher max. 10 cm Stamm)',
  hout: 'unbelastet, < 5 % Störstoffe: 58,00 € je m³', 'harde-kunststof': 'Kunststoffe 44,00 € je m³', banden: 'Pkw ohne Felge 3,00 €, mit Felge 6,00 €',
};
const puinAll = 'Bauschuttgemisch 88,00 €, Beton 38,00 €, Ziegel 68,00 € je m³';
const freeRc = { item: 'Elektroschrott, Altpapier, Flaschen/Gläser, Metallschrott, Fahrzeugbatterien, Altkleider, Schadstoffe, CDs, Druckerpatronen, Sperrmüll mit Sperrmüllkarte', price: 'kostenlos' };
const freeWh = { item: 'Elektroschrott, Altpapier, Flaschen/Gläser, Metallschrott, Fahrzeugbatterien, Altkleider, CDs, Druckerpatronen, Sperrmüll mit Sperrmüllkarte', price: 'kostenlos' };
const rc = {
  ...common,
  hazardous: true,
  access: 'Abfälle aus dem Landkreis Barnim.',
  fees: [freeRc, ...paid,
    { item: 'Fenster und Türen', price: '186,00 € je t' }, { item: 'Dämmmaterial (in verschlossenen Säcken)', price: '6,40 € je 80-l-Sack' },
    { item: 'Teerhaltige Dachpappe mit karzinogenen Fasern', price: '1.700,00 € je t (faserfrei nachgewiesen: 430,00 bzw. 530,00 € je t)' },
    { item: 'Feuerlöscher', price: '6,50 € je kg' }],
  limits: 'Abfälle aus Haushaltungen in Kleinmengen bis 2 m³ vom Abfallerzeuger; keine Selbstanlieferung von Hausmüll.',
  accepts: A({ ...accBase, puin: puinAll + ' (auch Gips, Boden und Steine)', kca: 'Schadstoffe entgeltfrei, nur zu den Schadstoffannahmezeiten',
    'c-hout': 'Holz, Fenster, Türen: Fenster/Türen 186,00 € je t', mineralwolle: 'Dämmmaterial in verschlossenen Kunststoffsäcken, 6,40 € je 80-l-Sack',
    dakleer: 'teerhaltig 1.700,00 € je t; mit Faserfreiheitsnachweis 430,00–530,00 € je t', asbest: 'asbesthaltige Baustoffe, entgeltpflichtig' }),
  fees_source_url: fly('recyclinghof_eberswalde'),
  payment: 'Kartenzahlung möglich (bis 20,00 € nur girogo, ab 20,00 € Karte mit PIN)',
};
const wh = {
  ...common,
  access: 'Nur für Bürger und Gewerbetreibende des Landkreises Barnim; Kleinmengen bis 2 m³ vom Abfallerzeuger.',
  fees: [freeWh, ...paid],
  fees_source_url: fly('wertstoffhof_ahrensfelde'),
  accepts: A({ ...accBase, puin: puinAll }),
  not_accepted: ['kca', 'dakleer', 'mineralwolle', 'asbest', 'c-hout'],
  none: ['holidays', 'payment'],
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
  L({ ...wh, city: 'Althüttendorf', site: 'wertstoffhof', accepts: A({ ...accBase, puin: 'nur Bauschuttgemisch, 88,00 € je m³' }), name: 'Wertstoffhof Althüttendorf', address: 'Angermünder Straße 11 h, 16247 Althüttendorf',
    location_hint: 'Einfahrt gegenüber dem Blumenladen.', hours: H(`di,do ${wd}`), rules: [R('sa 08:00-13:00', { nth: [1, 3] })], hours_note: sat13 }),
  L({ ...wh, city: 'Biesenthal', site: 'wertstoffhof', name: 'Wertstoffhof Biesenthal', address: 'Bahnhofstraße 81 a, 16359 Biesenthal',
    hours: H(`mi ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Oderberg', site: 'wertstoffhof', accepts: A({ ...accBase, puin: 'nur Bauschuttgemisch, 88,00 € je m³' }), name: 'Wertstoffhof Oderberg', address: 'Silvia-Ulonska-Weg 2, 16248 Oderberg',
    location_hint: 'Zufahrt über Schwedter Straße 70.', hours: H(`do ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Panketal', district: 'Schwanebeck', site: 'wertstoffhof-schwanebeck', name: 'Wertstoffhof Schwanebeck', address: 'Rostocker Straße 11 a, 16341 Panketal OT Schwanebeck',
    hours: H(`di,do ${wd}`), rules: [R('sa 08:30-13:00', { nth: [2, 4] })], hours_note: sat24 }),
  L({ ...wh, city: 'Wandlitz', site: 'wertstoffhof', name: 'Wertstoffhof Wandlitz', address: 'Basdorfer Weg, 16348 Wandlitz',
    location_hint: 'Über die B 109 Richtung Basdorf, rechts in den Basdorfer Weg.', hours: H(`mi,fr ${wd}`), rules: [R('sa 08:30-13:00', { nth: [1, 3] })], hours_note: 'Zusätzlich jeden 1. und 3. Samstag im Monat 08:30-13:00 geöffnet.' }),
  L({ ...wh, city: 'Werneuchen', site: 'wertstoffhof', accepts: A({ ...accBase, puin: 'nur Bauschuttgemisch, 88,00 € je m³' }), name: 'Wertstoffhof Werneuchen', address: 'Mühlenstraße 1 b, 16356 Werneuchen',
    hours: H(`di,fr ${wd}`) }),
];
