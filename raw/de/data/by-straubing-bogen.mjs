import { H, L, X } from '../lib.mjs';
// Landkreis Straubing-Bogen: Wertstoffhöfe des Zweckverbands Abfallwirtschaft Straubing Stadt und Land (ZAW-SR).
// One station page per Hof on zaw-sr.de/uebersichtskarte/<slug> (address, hours, Sonderöffnungszeiten).
// Landkreis residents can also use the Entsorgungszentrum Straubing (in by-straubing-stadt.mjs, serves 09278).
const op = 'Zweckverband Abfallwirtschaft Straubing Stadt und Land (ZAW-SR)';
const base = 'https://www.zaw-sr.de/uebersichtskarte/wertstoffhof-';
const xmas = { '2026-12-24': 0, '2026-12-31': 0 };
const w = (city, slug, address, hours, closures = null, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09278', city, site: slug, name: `Wertstoffhof ${city}`, operator: op,
  address, hours: H(hours), appointment: 'none', source_url: base + slug,
  ...(closures ? { exceptions: X(closures), exceptions_source_url: base + slug } : {}),
  ...extra,
});
export default [
  w("Aiterhofen", "aiterhofen", "Kirchmattingerstr. 60, 94330 Aiterhofen", "fr 13:00-16:00; sa 10:00-12:00", xmas),
  w("Ascha", "ascha", "Fassbinderstr. 6 (Industriegebiet), 94347 Ascha", "mi 15:00-17:00; fr 15:00-17:00; sa 10:00-12:00"),
  w("Atting", "atting", "Kirchweg 2, 94348 Atting", "di 15:00-17:00; fr 14:00-17:00; sa 10:00-13:00"),
  w("Haibach", "elisabethszell", "Pürgler Str. (Kläranlage), 94353 Elisabethszell", "di 15:00-17:00; sa 09:00-11:00", null, { district: "Elisabethszell", name: "Wertstoffhof Elisabethszell" }),
  w("Falkenfels", "falkenfels", "Waldweg 1 A (beim Sportplatz), 94350 Falkenfels", "mi 13:00-15:30; sa 09:00-11:30"),
  w("Feldkirchen", "feldkirchen", "Opperkofen 15, 94351 Feldkirchen", "di 15:00-17:00; fr 14:00-17:00; sa 10:00-12:00", null, { district: "Opperkofen" }),
  w("Geiselhöring", "geiselhoering", "Hadersbacher Str. 19 A, 94333 Geiselhöring", "mo 09:00-12:00; mi 13:00-16:00; fr 13:00-17:00; sa 09:00-13:00"),
  w("Haibach", "haibach", "Bachwies 4 (Industriegebiet), 94353 Haibach", "di 14:00-17:00; do 14:00-17:00; sa 10:00-12:00"),
  w("Haselbach", "haselbach", "Bahnhofstr. 10 (Bauhof), 94354 Haselbach", "mi 16:00-18:00; fr 16:00-18:00; sa 09:00-11:00"),
  w("Hunderdorf", "hunderdorf", "Am Bauhof 2, 94336 Hunderdorf", "mi 13:00-15:30; sa 08:00-12:00"),
  w("Irlbach", "irlbach", "Straßkirchner Straße 19 (Feuerwehr), 94342 Irlbach", "fr 15:00-17:00; sa 10:00-12:00"),
  w("Kirchroth", "kirchroth", "St.-Vitus-Str. 4 (Nähe FFW), 94356 Kirchroth", "mi 14:00-16:00; fr 14:00-16:00; sa 09:00-12:00"),
  w("Konzell", "konzell", "Gossersdorf 38A (ehem. Bauschuttdeponie), 94357 Konzell", "di 14:00-16:00; fr 14:00-16:00; sa 09:00-12:00"),
  w("Laberweinting", "laberweinting", "Bahnhofstr. 21 (Hinter Bahnhof), 84082 Laberweinting", "fr 14:00-17:00; sa 09:00-11:00"),
  w("Leiblfing", "leiblfing", "Aitrachweg 8 (Bauhof), 94339 Leiblfing", "di 11:00-13:00; fr 15:00-17:00; sa 09:00-12:00"),
  w("Mallersdorf-Pfaffenberg", "mallersdorf-pfaffenberg", "Lindharter Weg 11, 84066 Mallersdorf-Pfbg.", "mo 14:00-16:00; mi 09:00-12:00; fr 13:00-17:00; sa 09:00-12:00"),
  w("Mariaposching", "mariaposching-loham", "Bernhard-Plenck-Str. (Bauhof), 94553 Mariaposching, Loham", "fr 14:00-17:00; sa 09:00-11:00", null, { district: "Loham", name: "Wertstoffhof Mariaposching, Loham" }),
  w("Mitterfels", "mitterfels", "Unterholzener Str. 11 a, 94360 Mitterfels", "di 15:00-17:00; fr 15:00-17:00; sa 09:00-12:00"),
  w("Neukirchen", "neukirchen", "Bogener Str. 6 (Bauhof), 94362 Neukirchen", "di 16:00-17:00; fr 14:00-16:00; sa 10:00-12:00"),
  w("Niederwinkling", "niederwinkling", "Handwerkerstr. 4, 94559 Niederwinkling", "di 15:30-18:00; fr 13:30-17:00; sa 08:30-12:30"),
  w("Oberschneiding", "oberschneiding", "Bergstr. 2, 94363 Oberschneiding", "mo 15:00-17:00; fr 14:00-16:00; sa 09:00-12:00"),
  w("Parkstetten", "parkstetten", "Haidstr. 1, 94365 Parkstetten", "di 14:00-16:00; fr 14:00-17:00; sa 09:00-12:00"),
  w("Perkam", "perkam", "Sandfeld 4, 94368 Perkam", "di 14:00-16:00; fr 14:00-16:00; sa 10:00-12:00"),
  w("Rain", "rain", "Im Gewerbepark 36, 94369 Rain", "mi 15:00-17:00; fr 14:00-17:00; sa 09:00-12:00"),
  w("Rattenberg", "rattenberg", "Renften 7, 94371 Rattenberg", "mi 15:00-16:00; fr 14:00-16:00; sa 09:00-12:00"),
  w("Rattiszell", "rattiszell", "Eiermühle 2 (Kläranlage), 94372 Rattiszell", "di 15:00-17:00; fr 15:00-17:00; sa 09:00-11:00"),
  w("Salching", "salching", "Am Sportplatz 31 (Kläranlage), 94330 Salching", "di 16:00-18:00; fr 14:00-17:00; sa 10:00-12:00", xmas),
  w("Schwarzach", "schwarzach", "Straubinger Str. 4 (Volksfestplatz), 94374 Schwarzach", "mo 16:00-18:00; fr 14:00-17:00; sa 09:00-13:00"),
  w("Stallwang", "stallwang", "Haidhof-Au 2 (Bauhof), 94375 Stallwang", "di 14:00-16:00; fr 14:00-16:00; sa 09:00-11:00"),
  w("Steinach", "steinach", "Am Sportzentrum 6 (Bauhof), 94377 Steinach", "di 14:30-17:00; fr 13:30-16:00; sa 09:30-12:00"),
  w("Sankt Englmar", "st-englmar", "Meinstorfer Straße 1 (Sportanlage), 94379 St. Englmar", "mo 09:00-11:00; fr 14:00-16:00; sa 09:00-11:00", null, { name: "Wertstoffhof St. Englmar" }),
  w("Straßkirchen", "strasskirchen", "Plattenweg 62, 94342 Straßkirchen", "mi 16:00-18:00; fr 14:00-17:00; sa 10:00-12:00"),
  w("Wiesenfelden", "wiesenfelden", "Birkenweiherfeld 6, 94344 Wiesenfelden", "di 15:00-17:00; fr 15:00-17:00; sa 08:00-12:00", xmas),
  w("Windberg", "windberg", "Am Prügelfalter 1, 94336 Windberg", "mi 14:00-16:00; sa 08:30-11:30"),
];
