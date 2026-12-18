import { A, H, L, R, X } from '../lib.mjs';
// Landkreis Straubing-Bogen: Wertstoffhöfe des Zweckverbands Abfallwirtschaft Straubing Stadt und Land (ZAW-SR).
// One station page per Hof on zaw-sr.de/uebersichtskarte/<slug> (address, hours, Sonderöffnungszeiten, accepted
// waste groups with prices, Sondermüllmobil dates). Landkreis residents can also use the Entsorgungszentrum
// Straubing (in by-straubing-stadt.mjs, serves 09278).
// Round 8: accepted groups read per station page (2026-12-18). Shared base set below; per-Hof extras/missing via opts.
// phone = ZAW-SR Abfallberatung, named on zaw-sr.de/kontakt as contact for Wertstoffhöfe (the Höfe have no own number).
const op = 'Zweckverband Abfallwirtschaft Straubing Stadt und Land (ZAW-SR)';
const base = 'https://www.zaw-sr.de/uebersichtskarte/wertstoffhof-';
const xmas = { '2026-12-24': 0, '2026-12-31': 0 };
// Base set on (almost) every Hof page; prices/conditions as the station pages state them.
const ACC = {
  glas: '', textiel: '', papier: '',
  puin: 'bis 0,5 m³ pro Monat kostenlos',
  cd: '', pmd: 'kostenlos (Dosen und Verkaufsverpackungen)', cartridges: '', elektrisch: '',
  lampen: '', tuinafval: 'bis 5 m³ pro Monat kostenlos', batterijen: '', metaal: '', frituurvet: '',
};
const FEES = [
  { item: 'Wertstoffe (Papier, Glas, Verpackungen, Metall, Elektrogeräte u. a.)', price: 'kostenlos' },
  { item: 'Bauschutt bis 0,5 m³ pro Monat', price: 'kostenlos' },
  { item: 'Grüngut bis 5 m³ pro Monat', price: 'kostenlos' },
];
const common = {
  operator: op, kreis: '09278', appointment: 'none', checked_at: '2026-12-18',
  phone: '09421 9902-19',
  access: 'Wertstoffe aus privaten Haushalten in haushaltsüblichen Mengen; Abgabe nur während der Öffnungszeiten.',
  limits: 'Bauschutt bis 0,5 m³ pro Monat und Grüngut bis 5 m³ pro Monat kostenlos; größere Mengen an Entsorgungszentrum, Bauschuttdeponie bzw. Kompostwerk.',
  fees_source_url: 'https://www.zaw-sr.de/wertstoffhoefe',
};
// o: minus = groups missing on the page; neon0 = no Neonröhren listed; hart/kuehl/tausch = extra groups; smm = Sondermüllmobil dates.
const w = (city, slug, address, hours, closures = null, extra = {}, o = {}) => {
  const acc = { ...ACC };
  for (const k of o.minus || []) delete acc[k];
  if (o.neon0) acc.lampen = 'nur Energiesparlampen';
  if (o.hart) acc['harde-kunststof'] = 'bis 50 kg pro Monat kostenlos (nur PP, PS, PVC, PE)';
  if (o.kuehl) acc['koel-vries'] = '';
  if (o.tausch) acc.kringloop = 'Tauschregal';
  const notes = ['Außerdem PU-Schaumdosen.'];
  if (o.smm) notes.push(`Sondermüllmobil am Wertstoffhof: ${o.smm}.`);
  const fees = FEES.filter((f) => !(o.minus || []).includes('puin') || !f.item.startsWith('Bauschutt'));
  if (o.hart) fees.push({ item: 'Hartkunststoffe bis 50 kg pro Monat', price: 'kostenlos' });
  return L({
    ...common, city, site: slug, name: `Wertstoffhof ${city}`,
    address, hours: H(hours), source_url: base + slug, accepts: A(acc), fees,
    ...(closures ? { exceptions: X(closures), exceptions_source_url: base + slug, none: ['payment', 'holidays'] } : { none: ['payment', 'holidays', 'exceptions'] }),
    notes, ...extra,
  });
};
export default [
  w("Aiterhofen", "aiterhofen", "Kirchmattingerstr. 60, 94330 Aiterhofen", "fr 13:00-16:00; sa 10:00-12:00", xmas),
  w("Ascha", "ascha", "Fassbinderstr. 6 (Industriegebiet), 94347 Ascha", "mi 15:00-17:00; fr 15:00-17:00; sa 10:00-12:00", null, {}, { hart: 1, kuehl: 1, tausch: 1, smm: '05.06.2027, 11:00–12:00 Uhr' }),
  w("Atting", "atting", "Kirchweg 2, 94348 Atting", "di 15:00-17:00; fr 14:00-17:00; sa 10:00-13:00", null, {}, { hart: 1 }),
  w("Haibach", "elisabethszell", "Pürgler Str. (Kläranlage), 94353 Elisabethszell", "di 15:00-17:00; sa 09:00-11:00", null,
    { district: "Elisabethszell", name: "Wertstoffhof Elisabethszell", verify: '[saison] Seite nennt eine Sommerzeit (01.05. bis 30.09.), zeigt aber nur eine Öffnungszeit; Sommerzeiten im Frühjahr prüfen' },
    { minus: ['puin', 'elektrisch'], neon0: 1 }),
  w("Falkenfels", "falkenfels", "Waldweg 1 A (beim Sportplatz), 94350 Falkenfels", "mi 13:00-15:30; sa 09:00-11:30"),
  w("Feldkirchen", "feldkirchen", "Opperkofen 15, 94351 Feldkirchen", "di 15:00-17:00; fr 14:00-17:00; sa 10:00-12:00", null, { district: "Opperkofen" }),
  w("Geiselhöring", "geiselhoering", "Hadersbacher Str. 19 A, 94333 Geiselhöring", "mo 09:00-12:00; mi 13:00-16:00; fr 13:00-17:00; sa 09:00-13:00", null, {}, { hart: 1, kuehl: 1, tausch: 1, smm: '15.05.2027, 12:00–14:00 Uhr und 11.09.2027, 11:30–14:00 Uhr' }),
  w("Haibach", "haibach", "Bachwies 4 (Industriegebiet), 94353 Haibach", "di 14:00-17:00; do 14:00-17:00; sa 10:00-12:00", null, {}, { hart: 1, smm: '25.09.2027, 10:30–12:00 Uhr' }),
  w("Haselbach", "haselbach", "Bahnhofstr. 10 (Bauhof), 94354 Haselbach", "mi 16:00-18:00; fr 16:00-18:00; sa 09:00-11:00", null, {}, { smm: '16.10.2027, 09:00–10:00 Uhr' }),
  w("Hunderdorf", "hunderdorf", "Am Bauhof 2, 94336 Hunderdorf", "mi 13:00-15:30; sa 08:00-12:00", null, {}, { smm: '12.06.2027, 08:00–10:00 Uhr' }),
  w("Irlbach", "irlbach", "Straßkirchner Straße 19 (Feuerwehr), 94342 Irlbach", "fr 15:00-17:00; sa 10:00-12:00", null, {}, { neon0: 1 }),
  w("Kirchroth", "kirchroth", "St.-Vitus-Str. 4 (Nähe FFW), 94356 Kirchroth", "mi 14:00-16:00; fr 14:00-16:00; sa 09:00-12:00", null, {}, { hart: 1, tausch: 1, smm: '05.06.2027, 09:00–10:30 Uhr' }),
  w("Konzell", "konzell", "Gossersdorf 38A (ehem. Bauschuttdeponie), 94357 Konzell", "di 14:00-16:00; fr 14:00-16:00; sa 09:00-12:00", null,
    { verify: '[saison] Seite nennt eine Sommerzeit (01.04. bis 30.09.), zeigt aber nur eine Öffnungszeit; Sommerzeiten im Frühjahr prüfen' },
    { smm: '09.10.2027, 09:00–10:00 Uhr' }),
  // Laberweinting: extra openings Mi 23.12. and Mi 30.12.2026 (Sonderöffnungszeiten). ZAW-SR plans a Neubau of this Hof in 2027.
  w("Laberweinting", "laberweinting", "Bahnhofstr. 21 (Hinter Bahnhof), 84082 Laberweinting", "fr 14:00-17:00; sa 09:00-11:00", null,
    { rules: [R('15:00-17:30', { dates: ['2026-12-23', '2026-12-30'], label: 'Sonderöffnung' })],
      hours_note: 'Zusätzlich geöffnet am Mittwoch, 23.12. und 30.12.2026, jeweils 15:00–17:30 Uhr.',
      verify: '[neu] ZAW-SR plant 2027 den Neubau des Wertstoffhofs Laberweinting (zaw-sr.de/aktuelles); Öffnung während der Bauzeit prüfen' },
    { smm: '19.06.2027, 09:00–10:00 Uhr' }),
  w("Leiblfing", "leiblfing", "Aitrachweg 8 (Bauhof), 94339 Leiblfing", "di 11:00-13:00; fr 15:00-17:00; sa 09:00-12:00", null, {}, { hart: 1, tausch: 1, smm: '17.04.2027, 10:30–12:00 Uhr' }),
  w("Mallersdorf-Pfaffenberg", "mallersdorf-pfaffenberg", "Lindharter Weg 11, 84066 Mallersdorf-Pfbg.", "mo 14:00-16:00; mi 09:00-12:00; fr 13:00-17:00; sa 09:00-12:00", null, {}, { hart: 1, kuehl: 1, smm: '10.04.2027 und 04.09.2027, jeweils 09:00–12:00 Uhr' }),
  w("Mariaposching", "mariaposching-loham", "Bernhard-Plenck-Str. (Bauhof), 94553 Mariaposching, Loham", "fr 14:00-17:00; sa 09:00-11:00", null, { district: "Loham", name: "Wertstoffhof Mariaposching, Loham" }, { neon0: 1 }),
  w("Mitterfels", "mitterfels", "Unterholzener Str. 11 a, 94360 Mitterfels", "di 15:00-17:00; fr 15:00-17:00; sa 09:00-12:00", null, {}, { smm: '02.10.2027, 10:30–12:00 Uhr' }),
  w("Neukirchen", "neukirchen", "Bogener Str. 6 (Bauhof), 94362 Neukirchen", "di 16:00-17:00; fr 14:00-16:00; sa 10:00-12:00", null, {}, { smm: '09.10.2027, 10:30–12:00 Uhr' }),
  w("Niederwinkling", "niederwinkling", "Handwerkerstr. 4, 94559 Niederwinkling", "di 15:30-18:00; fr 13:30-17:00; sa 08:30-12:30", null, {}, { smm: '12.06.2027, 10:30–12:30 Uhr' }),
  w("Oberschneiding", "oberschneiding", "Bergstr. 2, 94363 Oberschneiding", "mo 15:00-17:00; fr 14:00-16:00; sa 09:00-12:00", null, {}, { tausch: 1, smm: '22.05.2027, 09:00–10:30 Uhr' }),
  w("Parkstetten", "parkstetten", "Haidstr. 1, 94365 Parkstetten", "di 14:00-16:00; fr 14:00-17:00; sa 09:00-12:00"),
  w("Perkam", "perkam", "Sandfeld 4, 94368 Perkam", "di 14:00-16:00; fr 14:00-16:00; sa 10:00-12:00", null, {}, { smm: '19.06.2027, 10:30–12:00 Uhr' }),
  w("Rain", "rain", "Im Gewerbepark 36, 94369 Rain", "mi 15:00-17:00; fr 14:00-17:00; sa 09:00-12:00", null, {}, { smm: '11.09.2027, 09:00–11:00 Uhr' }),
  w("Rattenberg", "rattenberg", "Renften 7, 94371 Rattenberg", "mi 15:00-16:00; fr 14:00-16:00; sa 09:00-12:00"),
  w("Rattiszell", "rattiszell", "Eiermühle 2 (Kläranlage), 94372 Rattiszell", "di 15:00-17:00; fr 15:00-17:00; sa 09:00-11:00"),
  w("Salching", "salching", "Am Sportplatz 31 (Kläranlage), 94330 Salching", "di 16:00-18:00; fr 14:00-17:00; sa 10:00-12:00", xmas, {}, { tausch: 1, smm: '15.05.2027, 10:00–11:30 Uhr' }),
  w("Schwarzach", "schwarzach", "Straubinger Str. 4 (Volksfestplatz), 94374 Schwarzach", "mo 16:00-18:00; fr 14:00-17:00; sa 09:00-13:00", null, {}, { hart: 1, smm: '16.10.2027, 10:30–12:00 Uhr' }),
  w("Stallwang", "stallwang", "Haidhof-Au 2 (Bauhof), 94375 Stallwang", "di 14:00-16:00; fr 14:00-16:00; sa 09:00-11:00", null, {}, { minus: ['textiel'], tausch: 1, smm: '02.10.2027, 09:00–10:00 Uhr' }),
  w("Steinach", "steinach", "Am Sportzentrum 6 (Bauhof), 94377 Steinach", "di 14:30-17:00; fr 13:30-16:00; sa 09:30-12:00", null, {}, { smm: '22.05.2027, 11:00–12:00 Uhr' }),
  w("Sankt Englmar", "st-englmar", "Meinstorfer Straße 1 (Sportanlage), 94379 St. Englmar", "mo 09:00-11:00; fr 14:00-16:00; sa 09:00-11:00", null, { name: "Wertstoffhof St. Englmar" }, { smm: '24.04.2027, 08:00–10:00 Uhr' }),
  w("Straßkirchen", "strasskirchen", "Plattenweg 62, 94342 Straßkirchen", "mi 16:00-18:00; fr 14:00-17:00; sa 10:00-12:00", null, {}, { hart: 1, smm: '18.09.2027, 09:00–10:00 Uhr' }),
  w("Wiesenfelden", "wiesenfelden", "Birkenweiherfeld 6, 94344 Wiesenfelden", "di 15:00-17:00; fr 15:00-17:00; sa 08:00-12:00", xmas, {}, { hart: 1, tausch: 1, smm: '25.09.2027, 08:00–10:00 Uhr' }),
  w("Windberg", "windberg", "Am Prügelfalter 1, 94336 Windberg", "mi 14:00-16:00; sa 08:30-11:30"),
];
