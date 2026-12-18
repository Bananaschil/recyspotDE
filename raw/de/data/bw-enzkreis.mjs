import { H, X, L, R, A } from '../lib.mjs';
// Enzkreis: Entsorgungszentrum/Recyclinghof Maulbronn (Deponie Hamberg) with weekly hours, plus 10 Recyclinghöfe whose
// opening days change every week: those carry `rules` with the dates listed on the official per-Hof dates pages
// (recyclinghoefe-details-zeiten-jahr.html?id=N, read 2026-12-16; dates up to Dec 2027, no extrapolation).
const SRC = 'https://www.abfallwirtschaft-enzkreis.de/entsorgung/recyclinghoefe-details/rec-005.html';
const FEES = 'https://www.abfallwirtschaft-enzkreis.de/gebuehren/recyclinghoefe.html';
const FEE_LIST = [
  { item: 'Die meisten Wertstoffe (Glas, Metall, Papier, Elektrogeräte, Leuchtmittel, Verpackungen u. a.)', price: 'gebührenfrei' },
  { item: 'Sperrmüll oder Altholz', price: '8,00 € bis 1 m³, 16,00 € bis 2 m³, 24,00 € bis 3 m³' },
  { item: 'Bauschutt', price: '40,00 € je angefangene 100 Liter' },
  { item: 'Fensterflügel', price: '6,50 € bis 1 m², 9,00 € über 1 m² (je Stück)' },
  { item: 'Baustyropor und Folien', price: '2,00 € je angefangene 0,25 m³' },
  { item: 'Fallobst (nur Maulbronn)', price: '6,50 € je angefangene 100 Liter' },
];
const OVERVIEW = 'https://www.abfallwirtschaft-enzkreis.de/entsorgung/recyclinghoefe.html';
const DEPONIE = 'https://www.abfallwirtschaft-enzkreis.de/gebuehren/deponie-maulbronn.html';
// Accepted on all 11 Recyclinghöfe (overview "Auf allen Recyclinghöfen werden angenommen" + fee page, Gebühren ab 2026).
const ACC_ALL = {
  'grof-restafval': 'Nur von Privathaushalten; 8,00 € bis 1 m³, 16,00 € bis 2 m³, 24,00 € bis 3 m³',
  matrassen: 'als Sperrmüll (nur Privathaushalte)',
  tapijt: 'Teppichboden als Sperrmüll (nur Privathaushalte)',
  hout: '8,00 € bis 1 m³, 16,00 € bis 2 m³, 24,00 € bis 3 m³',
  'c-hout': 'Fensterrahmen, Türen, Zäune, Bahnschwellen und druckimprägniertes Holz in Kleinmengen; 8,00 € bis 1 m³',
  puin: 'Kleinmengen bis 0,5 m³; 40,00 € je angefangene 100 Liter',
  gips: 'Gipsabfälle und Gipskartonplatten als nicht verwertbarer Bauschutt, Kleinmengen bis 0,5 m³; 40,00 € je angefangene 100 Liter',
  vlakglas: 'Fenster und Glastüren komplett mit Rahmen und Beschlägen; 6,50 € bis 1 m², 9,00 € über 1 m² je Stück',
  glas: 'gebührenfrei',
  papier: 'gebührenfrei; Kartonagen zusammengelegt',
  textiel: 'gebührenfrei, im verschlossenen Plastiksack; Schuhe paarweise gebündelt',
  metaal: 'gebührenfrei',
  elektrisch: 'Kleingeräte ohne Bildschirm (keine Kante über 50 cm) gebührenfrei',
  batterijen: 'Gerätebatterien gebührenfrei',
  cd: 'gebührenfrei',
  cartridges: 'gebührenfrei',
  kurk: 'gebührenfrei',
  folie: 'Folien von Verkaufsverpackungen gebührenfrei; andere Folien 2,00 € je angefangene 0,25 m³',
  piepschuim: 'Verpackungsstyropor gebührenfrei; Baustyropor 2,00 € je angefangene 0,25 m³',
  pmd: 'gebührenfrei',
  frituurvet: 'gebührenfrei',
};
// Only at Maulbronn (overview "Zusätzlich beim Entsorgungszentrum in Maulbronn" + Deponie fee page).
const ACC_MAULBRONN = {
  restafval: 'Kleinmengen aus Privathaushalten; 15,50 € je angefangene 0,25 m³',
  puin: 'Kleinmengen 40,00 € je angefangene 100 Liter; nicht verwertbarer Bauschutt bis 3 m³: 25,00 € je angefangene 0,25 m³',
  gips: 'Als nicht verwertbarer mineralischer Abfall bis 3 m³: 25,00 € je angefangene 0,25 m³',
  asbest: 'Nur dienstags und donnerstags, staubdicht in Big Bags; 25,00 € je angefangene 0,25 m³ (max. 3 m³)',
  mineralwolle: 'Nur dienstags und donnerstags, unverpresst in Big Bags; 25,00 € je angefangene 0,25 m³ (max. 3 m³)',
  dakleer: 'Kleinmengen 15,50 € je angefangene 0,25 m³; sonst 632,00 € je t',
  grond: 'Nur nicht verwertbarer, verunreinigter Erdaushub; 25,00 € je angefangene 0,25 m³ (max. 3 m³)',
  boomstronken: 'Wurzelballen über 15 cm Durchmesser; 556,00 € je t',
  elektrisch: 'Klein- und Großgeräte sowie Bildschirme gebührenfrei',
  'koel-vries': 'gebührenfrei',
  lampen: 'Energiesparlampen, Leuchtstoffröhren und LED gebührenfrei',
  batterijen: 'Gerätebatterien und Autobatterien gebührenfrei (kein Pfand)',
  banden: 'Pkw-Reifen 4,00 € ohne Felge, 12,00 € mit Felge; Lkw-Reifen 9,00 € bzw. 30,00 € je Stück',
  'c-hout': 'Kleinmengen 8,00 € bis 1 m³; Eisenbahnschwellen 600,00 € je t',
};
const NOT_SMALL = ['restafval', 'koel-vries', 'lampen', 'banden', 'asbest', 'mineralwolle', 'dakleer', 'boomstronken'];
const XMAS = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const DATES = (id) => `https://www.abfallwirtschaft-enzkreis.de/entsorgung/recyclinghoefe-details-zeiten-jahr.html?id=${id}`;
const d = (s) => s.split(' ').map((x) => '20' + x);
const ACCESS = 'Für Privatpersonen und Kleingewerbetreibende aus dem Enzkreis (PKW mit/ohne Anhänger, Kleintransporter). Sperrmüll nur von Privathaushalten.';
// The 10 smaller Recyclinghöfe (same conditions as Maulbronn, without the Maulbronn-only materials).
const hof = (id, r) => L({
  kreis: '08236', name: 'Recyclinghof ' + r.city, operator: 'Landratsamt Enzkreis, Amt für Abfallwirtschaft',
  hours: H(''), appointment: 'none', access: ACCESS,
  limits: 'Sperrmüll max. 3 m³, Altholz, Altmetall und Kartonagen max. 1 m³ je Anlieferer und Woche; Bauschutt nur Kleinmengen bis 0,5 m³; sonst haushaltsübliche Mengen.',
  fees: FEE_LIST, fees_year: 2026, fees_source_url: FEES,
  accepts: A(ACC_ALL), not_accepted: NOT_SMALL, accepts_source_url: OVERVIEW,
  payment: 'Gebühren nur in bar (Quittung).',
  exceptions: XMAS, // no openings on these days in the official date list
  none: ['holidays'],
  hours_note: `Keine festen Wochentage: Öffnungstage und -zeiten wechseln von Woche zu Woche (werktags 09:00–12:30 oder 14:00–17:30 Uhr, samstags 08:30–11:30 oder 13:00–16:00 Uhr). Alle Termine: ${DATES(id)}`,
  notes: ['Kein Restmüll.', 'Elektrogroßgeräte, Kühlgeräte, Bildschirme, Nachtspeicheröfen, Leuchtstoffröhren, Autobatterien, Altreifen und größere Mengen nicht verwertbarer Bauschutt nur im Entsorgungszentrum Maulbronn.'],
  checked_at: '2026-12-18',
  ...r,
  source_url: DATES(id),
  exceptions_source_url: DATES(id),
});
export default [
  L({
    kreis: '08236', city: 'Maulbronn', site: 'hamberg',
    name: 'Recyclinghof und Entsorgungszentrum Maulbronn (Deponie Hamberg)',
    operator: 'Landratsamt Enzkreis, Amt für Abfallwirtschaft',
    address: 'Hamberg 4, 75433 Maulbronn',
    phone: '07043 6960',
    hours: H('mo-fr 07:30-11:45,12:45-15:45; sa 08:00-12:15'),
    appointment: 'none',
    access: 'Für Privatpersonen und Kleingewerbetreibende aus dem Enzkreis (PKW mit/ohne Anhänger, Kleintransporter). Sperrmüll nur von Privathaushalten.',
    limits: 'Gebührenpflichtige Anlieferungen max. 3 m³ pro Woche und Anlieferer; nicht verwertbarer Bauschutt bis 3 m³.',
    fees: [
      ...FEE_LIST,
      { item: 'Restmüll-Kleinmengen aus Privathaushalten, Dachpappe (Kleinmengen)', price: '15,50 € je angefangene 0,25 m³' },
      { item: 'Nicht verwertbare mineralische Abfälle (Bauschutt, Asbest, Mineralwolle, Gips), max. 3 m³', price: '25,00 € je angefangene 0,25 m³ (bis 3 m³: 300,00 €)' },
      { item: 'Pkw-, Roller-, Motorradreifen ohne / mit Felge', price: '4,00 € / 12,00 € je Stück' },
      { item: 'Lkw- und Traktorreifen ohne / mit Felge', price: '9,00 € / 30,00 € je Stück (Übergröße 30,00 € / 50,00 €)' },
      { item: 'Wurzelballen über 15 cm Durchmesser', price: '556,00 € je t' },
      { item: 'Eisenbahnschwellen', price: '600,00 € je t' },
      { item: 'Bitumendachbahnen', price: '632,00 € je t' },
      { item: 'Sperrmüll über 3 m³, Baustellenabfälle, Isoliermaterial', price: '632,00 € je t' },
      { item: 'Steine aus Nachtspeichergeräten (Kleinmengen)', price: '40,00 € je angefangene 10 Liter' },
    ],
    fees_year: 2026,
    fees_source_url: DEPONIE,
    accepts: A({ ...ACC_ALL, ...ACC_MAULBRONN }),
    accepts_source_url: OVERVIEW,
    payment: 'Recyclinghof-Gebühren laut Gebührenseite in bar; auf der Deponie bar oder mit EC-Karte.',
    none: ['holidays'],
    checked_at: '2026-12-18',
    notes: [
      'Restmüll nur gegen Gebühr nach Deponie-Gebührenordnung.',
      'Nur hier: Elektrogroßgeräte, Kühlgeräte, Bildschirme, Nachtspeicheröfen, Leuchtstoffröhren, Autobatterien, Altreifen, Bitumendachbahnen, asbesthaltige Abfälle und Mineralwolle.',
      'Abfälle selbst in die Container sortieren.',
    ],
    // Closed days = Mo-Sa dates missing from the official date list (all 20 pages read 2026-12-18, up to 18.12.2027).
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0,
      '2027-03-26': 0, '2027-03-29': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0, '2027-05-27': 0, '2027-11-01': 0 }),
    exceptions_source_url: 'https://www.abfallwirtschaft-enzkreis.de/entsorgung/recyclinghoefe-details-zeiten-jahr.html?id=9',
    source_url: SRC,
  }),
  hof(4, { city: 'Birkenfeld', site: 'otterbusch', address: 'Otterbusch 3, 75217 Birkenfeld', phone: '07231 467245', location_hint: 'Nähe Umspannwerk.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-16 26-12-23 27-01-08 27-01-13 27-01-20 27-01-21 27-01-28 27-02-05 27-02-10 27-02-17 27-02-18 27-02-25 27-03-05 27-03-10 27-03-17 27-03-18 27-03-25 27-04-02 27-04-07 27-04-14 27-04-15 27-04-22 27-04-30 27-05-05 27-05-12 27-05-13 27-05-20 27-05-28 27-06-02 27-06-09 27-06-10 27-06-17 27-06-25 27-06-30 27-07-07 27-07-08 27-07-15 27-07-23 27-07-28 27-08-04 27-08-05 27-08-12 27-08-20 27-08-25 27-09-01 27-09-02 27-09-09 27-09-17 27-09-22 27-09-29 27-09-30 27-10-07 27-10-15 27-10-20 27-10-27 27-10-28 27-11-04 27-11-12 27-11-17 27-11-24 27-11-25 27-12-02 27-12-10 27-12-15`) }),
      R('14:00-17:30', { dates: d(`26-12-30 27-01-12 27-01-27 27-02-03 27-02-09 27-02-24 27-03-03 27-03-09 27-03-24 27-03-31 27-04-06 27-04-21 27-04-28 27-05-04 27-05-19 27-05-26 27-06-01 27-06-16 27-06-23 27-06-29 27-07-14 27-07-21 27-07-27 27-08-11 27-08-18 27-08-24 27-09-08 27-09-15 27-09-21 27-10-06 27-10-13 27-10-19 27-11-03 27-11-10 27-11-16 27-12-01 27-12-08 27-12-14`) }),
      R('08:30-11:30', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
      R('13:00-16:00', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
    ] }),
  hof(6, { city: 'Friolzheim', site: 'bruehlstrasse', address: 'Brühlstraße, 71292 Friolzheim', phone: '07044 44814', location_hint: 'Ende der Brühlstraße beim Steighof und der alten Kläranlage.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-17 26-12-30 27-01-14 27-01-27 27-01-29 27-02-11 27-02-24 27-02-26 27-03-11 27-03-24 27-04-08 27-04-21 27-04-23 27-05-19 27-05-21 27-06-03 27-06-16 27-06-18 27-07-01 27-07-14 27-07-16 27-07-29 27-08-11 27-08-13 27-08-26 27-09-08 27-09-10 27-09-23 27-10-06 27-10-08 27-10-21 27-11-03 27-11-05 27-11-18 27-12-01 27-12-03 27-12-16`) }),
      R('14:00-17:30', { dates: d(`26-12-23 27-01-05 27-01-07 27-01-20 27-01-22 27-02-02 27-02-04 27-02-17 27-02-19 27-03-02 27-03-04 27-03-17 27-03-19 27-03-30 27-04-01 27-04-14 27-04-16 27-04-27 27-04-29 27-05-12 27-05-14 27-05-25 27-06-09 27-06-11 27-06-22 27-06-24 27-07-07 27-07-09 27-07-20 27-07-22 27-08-04 27-08-06 27-08-17 27-08-19 27-09-01 27-09-03 27-09-14 27-09-16 27-09-29 27-10-01 27-10-12 27-10-14 27-10-27 27-10-29 27-11-09 27-11-11 27-11-24 27-11-26 27-12-07 27-12-09`) }),
      R('08:30-11:30', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
      R('13:00-16:00', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
    ] }),
  hof(7, { city: 'Ispringen', site: 'turnstrasse', address: 'Turnstraße, 75228 Ispringen', phone: '07231 80853', location_hint: 'Hinter der Feuerwehr.',
    rules: [
      R('09:00-12:30', { dates: d(`27-01-08 27-01-21 27-02-03 27-02-05 27-02-18 27-03-03 27-03-05 27-03-18 27-03-31 27-04-02 27-04-15 27-04-28 27-04-30 27-05-13 27-05-26 27-05-28 27-06-10 27-06-23 27-06-25 27-07-08 27-07-21 27-07-23 27-08-05 27-08-18 27-08-20 27-09-02 27-09-15 27-09-17 27-09-30 27-10-13 27-10-15 27-10-28 27-11-10 27-11-12 27-11-25 27-12-08 27-12-10`) }),
      R('14:00-17:30', { dates: d(`26-12-16 26-12-18 26-12-29 27-01-13 27-01-15 27-01-26 27-01-28 27-02-10 27-02-12 27-02-23 27-02-25 27-03-10 27-03-12 27-03-23 27-03-25 27-04-07 27-04-09 27-04-20 27-04-22 27-05-05 27-05-07 27-05-18 27-05-20 27-06-02 27-06-04 27-06-15 27-06-17 27-06-30 27-07-02 27-07-13 27-07-15 27-07-28 27-07-30 27-08-10 27-08-12 27-08-25 27-08-27 27-09-07 27-09-09 27-09-22 27-09-24 27-10-05 27-10-07 27-10-20 27-10-22 27-11-02 27-11-04 27-11-17 27-11-19 27-11-30 27-12-02 27-12-15`) }),
      R('08:30-11:30', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
      R('13:00-16:00', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
    ] }),
  hof(8, { city: 'Keltern', district: 'Ellmendingen', site: 'glauberstrasse', address: 'Glauberstraße 2, 75210 Keltern', phone: '07236 8091', location_hint: 'Neben der Kläranlage Ellmendingen.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-22 27-01-19 27-02-03 27-02-16 27-03-03 27-03-16 27-03-31 27-04-13 27-04-28 27-05-11 27-05-26 27-06-08 27-06-23 27-07-06 27-07-21 27-08-03 27-08-18 27-08-31 27-09-15 27-09-28 27-10-13 27-10-26 27-11-10 27-11-23 27-12-08`) }),
      R('14:00-17:30', { dates: d(`26-12-17 27-01-14 27-01-29 27-02-11 27-02-26 27-03-11 27-04-08 27-04-23 27-05-21 27-06-03 27-06-18 27-07-01 27-07-16 27-07-29 27-08-13 27-08-26 27-09-10 27-09-23 27-10-08 27-10-21 27-11-05 27-11-18 27-12-03 27-12-16`) }),
      R('08:30-11:30', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
      R('13:00-16:00', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
    ] }),
  hof(10, { city: 'Mühlacker', district: 'Lomersheim', site: 'illinger-strasse', address: 'Illinger Straße, 75417 Mühlacker', phone: '07041 84655', location_hint: 'Am Kreisverkehr Illinger-/Austraße, Ortsende von Lomersheim Richtung Mühlhausen.',
    rules: [
      R('09:00-12:30', { dates: d(`27-01-07 27-01-08 27-01-21 27-01-22 27-02-04 27-02-05 27-02-18 27-02-19 27-03-04 27-03-05 27-03-18 27-03-19 27-04-01 27-04-02 27-04-15 27-04-16 27-04-29 27-04-30 27-05-13 27-05-14 27-05-28 27-06-10 27-06-11 27-06-24 27-06-25 27-07-08 27-07-09 27-07-22 27-07-23 27-08-05 27-08-06 27-08-19 27-08-20 27-09-02 27-09-03 27-09-16 27-09-17 27-09-30 27-10-01 27-10-14 27-10-15 27-10-28 27-10-29 27-11-11 27-11-12 27-11-25 27-11-26 27-12-09 27-12-10`) }),
      R('14:00-17:30', { dates: d(`26-12-16 26-12-17 26-12-18 26-12-29 27-01-13 27-01-14 27-01-15 27-01-26 27-01-28 27-01-29 27-02-10 27-02-11 27-02-12 27-02-23 27-02-25 27-02-26 27-03-10 27-03-11 27-03-12 27-03-23 27-03-25 27-04-07 27-04-08 27-04-09 27-04-20 27-04-22 27-04-23 27-05-05 27-05-07 27-05-18 27-05-20 27-05-21 27-06-02 27-06-03 27-06-04 27-06-15 27-06-17 27-06-18 27-06-30 27-07-01 27-07-02 27-07-13 27-07-15 27-07-16 27-07-28 27-07-29 27-07-30 27-08-10 27-08-12 27-08-13 27-08-25 27-08-26 27-08-27 27-09-07 27-09-09 27-09-10 27-09-22 27-09-23 27-09-24 27-10-05 27-10-07 27-10-08 27-10-20 27-10-21 27-10-22 27-11-02 27-11-04 27-11-05 27-11-17 27-11-18 27-11-19 27-11-30 27-12-02 27-12-03 27-12-15 27-12-16`) }),
      R('08:30-11:30', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
      R('13:00-16:00', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
    ] }),
  hof(11, { city: 'Neulingen', district: 'Bauschlott', site: 'am-anger', address: 'Am Anger, 75245 Neulingen', phone: '07237 9866', location_hint: 'Ortsrand Bauschlott Richtung Stein, Hinten auf der Hub.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-18 27-01-15 27-02-12 27-03-12 27-04-09 27-05-07 27-06-04 27-07-02 27-07-30 27-08-27 27-09-24 27-10-22 27-11-19`) }),
      R('14:00-17:30', { dates: d(`27-01-08 27-01-21 27-02-05 27-02-18 27-03-05 27-03-18 27-04-02 27-04-15 27-04-30 27-05-13 27-05-28 27-06-10 27-06-25 27-07-08 27-07-23 27-08-05 27-08-20 27-09-02 27-09-17 27-09-30 27-10-15 27-10-28 27-11-12 27-11-25 27-12-10`) }),
      R('08:30-11:30', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
      R('13:00-16:00', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
    ] }),
  hof(12, { city: 'Niefern-Öschelbronn', district: 'Niefern', site: 'enzberger-weg', address: 'Enzberger Weg, 75223 Niefern-Öschelbronn', phone: '07233 3326', location_hint: 'Neben der Kläranlage Niefern.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-16 26-12-17 26-12-18 26-12-30 27-01-13 27-01-14 27-01-15 27-01-27 27-01-28 27-01-29 27-02-10 27-02-11 27-02-12 27-02-24 27-02-25 27-02-26 27-03-10 27-03-11 27-03-12 27-03-24 27-03-25 27-04-07 27-04-08 27-04-09 27-04-21 27-04-22 27-04-23 27-05-05 27-05-07 27-05-19 27-05-20 27-05-21 27-06-02 27-06-03 27-06-04 27-06-16 27-06-17 27-06-18 27-06-30 27-07-01 27-07-02 27-07-14 27-07-15 27-07-16 27-07-28 27-07-29 27-07-30 27-08-11 27-08-12 27-08-13 27-08-25 27-08-26 27-08-27 27-09-08 27-09-09 27-09-10 27-09-22 27-09-23 27-09-24 27-10-06 27-10-07 27-10-08 27-10-20 27-10-21 27-10-22 27-11-03 27-11-04 27-11-05 27-11-17 27-11-18 27-11-19 27-12-01 27-12-02 27-12-03 27-12-15 27-12-16`) }),
      R('14:00-17:30', { dates: d(`26-12-22 26-12-23 27-01-05 27-01-07 27-01-08 27-01-19 27-01-20 27-01-21 27-01-22 27-02-02 27-02-03 27-02-04 27-02-05 27-02-16 27-02-17 27-02-18 27-02-19 27-03-02 27-03-03 27-03-04 27-03-05 27-03-16 27-03-17 27-03-18 27-03-19 27-03-30 27-03-31 27-04-01 27-04-02 27-04-13 27-04-14 27-04-15 27-04-16 27-04-27 27-04-28 27-04-29 27-04-30 27-05-11 27-05-12 27-05-13 27-05-14 27-05-25 27-05-26 27-05-28 27-06-08 27-06-09 27-06-10 27-06-11 27-06-22 27-06-23 27-06-24 27-06-25 27-07-06 27-07-07 27-07-08 27-07-09 27-07-20 27-07-21 27-07-22 27-07-23 27-08-03 27-08-04 27-08-05 27-08-06 27-08-17 27-08-18 27-08-19 27-08-20 27-08-31 27-09-01 27-09-02 27-09-03 27-09-14 27-09-15 27-09-16 27-09-17 27-09-28 27-09-29 27-09-30 27-10-01 27-10-12 27-10-13 27-10-14 27-10-15 27-10-26 27-10-27 27-10-28 27-10-29 27-11-09 27-11-10 27-11-11 27-11-12 27-11-23 27-11-24 27-11-25 27-11-26 27-12-07 27-12-08 27-12-09 27-12-10`) }),
      R('08:30-11:30', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
      R('13:00-16:00', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
    ] }),
  hof(13, { city: 'Königsbach-Stein', district: 'Königsbach', site: 'remchinger-strasse', address: 'Remchinger Straße, 75203 Königsbach-Stein', phone: '07232 78343', location_hint: 'Gewerbegebiet Allmendwiesen, vor der Kläranlage.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-16 26-12-17 26-12-18 26-12-30 27-01-13 27-01-14 27-01-15 27-01-27 27-01-28 27-01-29 27-02-10 27-02-11 27-02-12 27-02-24 27-02-25 27-02-26 27-03-10 27-03-11 27-03-12 27-03-24 27-03-25 27-04-07 27-04-08 27-04-09 27-04-21 27-04-22 27-04-23 27-05-05 27-05-07 27-05-19 27-05-20 27-05-21 27-06-02 27-06-03 27-06-04 27-06-16 27-06-17 27-06-18 27-06-30 27-07-01 27-07-02 27-07-14 27-07-15 27-07-16 27-07-28 27-07-29 27-07-30 27-08-11 27-08-12 27-08-13 27-08-25 27-08-26 27-08-27 27-09-08 27-09-09 27-09-10 27-09-22 27-09-23 27-09-24 27-10-06 27-10-07 27-10-08 27-10-20 27-10-21 27-10-22 27-11-03 27-11-04 27-11-05 27-11-17 27-11-18 27-11-19 27-12-01 27-12-02 27-12-03 27-12-15 27-12-16`) }),
      R('14:00-17:30', { dates: d(`26-12-22 26-12-23 27-01-05 27-01-07 27-01-08 27-01-19 27-01-20 27-01-21 27-01-22 27-02-02 27-02-03 27-02-04 27-02-05 27-02-16 27-02-17 27-02-18 27-02-19 27-03-02 27-03-03 27-03-04 27-03-05 27-03-16 27-03-17 27-03-18 27-03-19 27-03-30 27-03-31 27-04-01 27-04-02 27-04-13 27-04-14 27-04-15 27-04-16 27-04-27 27-04-28 27-04-29 27-04-30 27-05-11 27-05-12 27-05-13 27-05-14 27-05-25 27-05-26 27-05-28 27-06-08 27-06-09 27-06-10 27-06-11 27-06-22 27-06-23 27-06-24 27-06-25 27-07-06 27-07-07 27-07-08 27-07-09 27-07-20 27-07-21 27-07-22 27-07-23 27-08-03 27-08-04 27-08-05 27-08-06 27-08-17 27-08-18 27-08-19 27-08-20 27-08-31 27-09-01 27-09-02 27-09-03 27-09-14 27-09-15 27-09-16 27-09-17 27-09-28 27-09-29 27-09-30 27-10-01 27-10-12 27-10-13 27-10-14 27-10-15 27-10-26 27-10-27 27-10-28 27-10-29 27-11-09 27-11-10 27-11-11 27-11-12 27-11-23 27-11-24 27-11-25 27-11-26 27-12-07 27-12-08 27-12-09 27-12-10`) }),
      R('08:30-11:30', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
      R('13:00-16:00', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
    ] }),
  hof(14, { city: 'Straubenhardt', district: 'Conweiler', site: 'steinbeisstrasse', address: 'Steinbeisstraße 6, 75334 Straubenhardt', phone: '07082 40281', location_hint: 'Gegenüber dem Bauhof in Conweiler.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-23 27-01-07 27-01-20 27-01-22 27-02-03 27-02-04 27-02-17 27-02-19 27-03-03 27-03-04 27-03-17 27-03-19 27-03-31 27-04-01 27-04-14 27-04-16 27-04-28 27-04-29 27-05-12 27-05-14 27-05-26 27-06-09 27-06-11 27-06-23 27-06-24 27-07-07 27-07-09 27-07-21 27-07-22 27-08-04 27-08-06 27-08-18 27-08-19 27-09-01 27-09-03 27-09-15 27-09-16 27-09-29 27-10-01 27-10-13 27-10-14 27-10-27 27-10-29 27-11-10 27-11-11 27-11-24 27-11-26 27-12-08 27-12-09`) }),
      R('14:00-17:30', { dates: d(`26-12-16 26-12-18 26-12-22 26-12-29 26-12-30 27-01-12 27-01-13 27-01-15 27-01-19 27-01-26 27-01-27 27-01-28 27-02-09 27-02-10 27-02-12 27-02-16 27-02-23 27-02-24 27-02-25 27-03-09 27-03-10 27-03-12 27-03-16 27-03-23 27-03-24 27-03-25 27-04-06 27-04-07 27-04-09 27-04-13 27-04-20 27-04-21 27-04-22 27-05-04 27-05-05 27-05-07 27-05-11 27-05-18 27-05-19 27-05-20 27-06-01 27-06-02 27-06-04 27-06-08 27-06-15 27-06-16 27-06-17 27-06-29 27-06-30 27-07-02 27-07-06 27-07-13 27-07-14 27-07-15 27-07-27 27-07-28 27-07-30 27-08-03 27-08-10 27-08-11 27-08-12 27-08-24 27-08-25 27-08-27 27-08-31 27-09-07 27-09-08 27-09-09 27-09-21 27-09-22 27-09-24 27-09-28 27-10-05 27-10-06 27-10-07 27-10-19 27-10-20 27-10-22 27-10-26 27-11-02 27-11-03 27-11-04 27-11-16 27-11-17 27-11-19 27-11-23 27-11-30 27-12-01 27-12-02 27-12-14 27-12-15`) }),
      R('08:30-11:30', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
      R('13:00-16:00', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
    ] }),
  hof(15, { city: 'Wurmberg', site: 'oeschelbronner-strasse', address: 'Öschelbronner Straße 62, 75449 Wurmberg', phone: '07044 44628', location_hint: 'Ortsrand Richtung Öschelbronn.',
    rules: [
      R('09:00-12:30', { dates: d(`26-12-23 27-01-07 27-01-20 27-01-22 27-02-04 27-02-17 27-02-19 27-03-04 27-03-17 27-03-19 27-04-01 27-04-14 27-04-16 27-04-29 27-05-12 27-05-14 27-06-09 27-06-11 27-06-24 27-07-07 27-07-09 27-07-22 27-08-04 27-08-06 27-08-19 27-09-01 27-09-03 27-09-16 27-09-29 27-10-01 27-10-14 27-10-27 27-10-29 27-11-11 27-11-24 27-11-26 27-12-09`) }),
      R('14:00-17:30', { dates: d(`26-12-17 26-12-30 27-01-12 27-01-14 27-01-27 27-01-29 27-02-09 27-02-11 27-02-24 27-02-26 27-03-09 27-03-11 27-03-24 27-04-06 27-04-08 27-04-21 27-04-23 27-05-04 27-05-19 27-05-21 27-06-01 27-06-03 27-06-16 27-06-18 27-06-29 27-07-01 27-07-14 27-07-16 27-07-27 27-07-29 27-08-11 27-08-13 27-08-24 27-08-26 27-09-08 27-09-10 27-09-21 27-09-23 27-10-06 27-10-08 27-10-19 27-10-21 27-11-03 27-11-05 27-11-16 27-11-18 27-12-01 27-12-03 27-12-14 27-12-16`) }),
      R('08:30-11:30', { dates: d(`27-01-09 27-01-23 27-02-06 27-02-20 27-03-06 27-03-20 27-04-03 27-04-17 27-05-15 27-05-29 27-06-12 27-06-26 27-07-10 27-07-24 27-08-07 27-08-21 27-09-04 27-09-18 27-10-02 27-10-16 27-10-30 27-11-13 27-11-27 27-12-11`) }),
      R('13:00-16:00', { dates: d(`26-12-19 27-01-16 27-01-30 27-02-13 27-02-27 27-03-13 27-03-27 27-04-10 27-04-24 27-05-08 27-05-22 27-06-05 27-06-19 27-07-03 27-07-17 27-07-31 27-08-14 27-08-28 27-09-11 27-09-25 27-10-09 27-10-23 27-11-06 27-11-20 27-12-04`) }),
    ] }),
];
