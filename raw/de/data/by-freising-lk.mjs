import { H, L, A } from '../lib.mjs';
// Source: Landratsamt Freising, "Adressen und Öffnungszeiten der Wertstoffhöfe im Landkreis Freising" (Stand 02/2025),
// linked as "Öffnungszeiten der Wertstoffhöfe" on the Abfallberatung page.
const src = 'https://www.kreis-freising.de/fileadmin/user_upload/Aktuelles_News/2024/Abfall/250305_WSH_OEffnungszeiten_2025.pdf';
const N = {
  batt: 'Annahme von Kfz-Batterien.',
  kuehl: 'Annahme von Kühlschränken (EAG Gruppe 1).',
  flach: 'Annahme von Flachglas.',
  pv: 'Annahme von Photovoltaikmodulen.',
};
// Round 8 (2026-12-18): accepts from the Landkreis Abfall-ABC (Stand 11/2021), Sperrmüll fee from the Gebührensatzung ab 01.01.2026 (§ 4 Abs. 8).
const ABC = 'https://www.kreis-freising.de/fileadmin/user_upload/Aemter/Amt_fuer_Umweltschutz_und_Abfall/Abfallberatung/LRA_Freising_Abfall-ABC_22-11.pdf';
const SATZUNG = 'https://www.kreis-freising.de/fileadmin/user_upload/Aktuelles_News/2023/Abfall/Abfallgeb%C3%BChrensatzung_LK_Freising_ab_01.01.26_A.pdf';
const BASE = { 'grof-restafval': 'haushaltsübliche Mengen, € 7,00 je angefangene 1/4 m³', elektrisch: 'kostenlos', lampen: 'Energiesparlampen und Leuchtstoffröhren', cd: '', cartridges: '',
  frituurvet: 'Speiseöle und -fette im Fass', batterijen: 'beim Personal abgeben', 'harde-kunststof': 'nur PE und PP (kein PVC)', papier: '', metaal: 'Schrottcontainer' };
const EXTRA = { batt: { batterijen: 'beim Personal abgeben, auch Kfz-Batterien' }, kuehl: { 'koel-vries': '' }, flach: { vlakglas: '' }, pv: { zonnepanelen: 'Kleinmengen' } };
const hof = (city, street, hours, phone, notes = [], extra = {}) => L({
  accepts: A(Object.assign({}, BASE, ...notes.map((n) => EXTRA[n]))), not_accepted: ['kca'], hazardous: false, accepts_source_url: ABC,
  fees: [{ item: 'Sperrmüll', price: '€ 7,00 je angefangene 1/4 m³' }, { item: 'Elektro- und Elektronikschrott', price: 'kostenlos' }], fees_source_url: SATZUNG, fees_year: 2026,
  limits: 'Sperrmüll nur in haushaltsüblichen Mengen.', none: ['payment', 'access', 'exceptions', 'holidays'], checked_at: '2026-12-18',
  kreis: '09178', city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`, operator: 'Landkreis Freising (Landratsamt, Abfallwirtschaft)',
  address: `${street}, ${city}`, hours: H(hours), phone, appointment: 'none',
  hours_note: 'Montags sind alle Wertstoffhöfe geschlossen. Problemmüll wird nicht an den Wertstoffhöfen, sondern zu eigenen Sammelterminen angenommen.',
  notes: notes.map((n) => N[n]),
  source_url: src, ...extra,
});
export default [
  hof('Allershausen', 'Friedhofstraße 1', 'di,fr 14:00-18:00; sa 09:00-13:00', '0172 / 2532165', ['kuehl', 'flach']),
  hof('Attenkirchen', 'Hochstraße 99', 'mi,fr 15:00-18:00; sa 09:00-13:00', '0172 / 2522372'),
  hof('Au i.d.Hallertau', 'Hochfeldstraße 51', 'di 15:00-18:00; fr 14:00-18:00; sa 09:00-13:00', '0172 / 2509250', ['kuehl'], { name: 'Wertstoffhof Au' }),
  hof('Eching', 'Dietersheimer Str. 19', 'di,mi 15:00-18:30; fr 13:00-18:30; sa 09:00-14:00', '0172 / 2517154', ['batt', 'kuehl']),
  hof('Fahrenzhausen', 'Ingolstädter Str. 23', 'di,fr 15:00-18:00; sa 09:00-12:00', '0172 / 2519717', ['batt', 'kuehl']),
  hof('Freising', 'Parkstr. 19 (Unter der Isarbrücke)', 'di 13:00-19:00; mi,do 13:00-18:00; fr 09:00-12:00,13:00-18:00; sa 08:00-13:00', '0172 / 2539356', ['batt', 'kuehl', 'pv', 'flach']),
  hof('Gammelsdorf', 'Hauptstr. 38', 'fr 15:00-17:00; sa 09:00-12:00', '0172 / 2500807'),
  hof('Haag a.d.Amper', 'In der Stockwiese 64', 'mi,fr 16:00-18:00; sa 09:00-12:00', '0172 / 2501409', [], { name: 'Wertstoffhof Haag' }),
  hof('Hallbergmoos', 'Am Ludwigskanal 4', 'mi 15:00-19:00; fr 14:00-18:00; sa 09:00-13:00', '0172 / 2501677', ['batt', 'kuehl', 'flach']),
  hof('Hörgertshausen', 'Am Klärwerk 3', 'fr 14:00-17:00; sa 09:00-12:00', '0172 / 2540798'),
  hof('Hohenkammer', 'Am Sportplatz 1', 'mi,fr 16:00-18:00; sa 09:00-12:00', '0172 / 2545562', ['kuehl']),
  hof('Kirchdorf a.d.Amper', 'Amperstr. (neben der Kläranlage)', 'fr 13:00-17:00; sa 09:00-13:00', '0172 / 2541078', [], { name: 'Wertstoffhof Kirchdorf' }),
  hof('Kranzberg', 'Am Herzog 3', 'di,fr 15:00-18:00; sa 09:00-13:00', '0172 / 2543814'),
  hof('Langenbach', 'Oftlfinger Str. 11', 'di 15:00-18:00; fr 14:00-18:00; sa 09:00-12:00', '0172 / 2465262'),
  hof('Marzling', 'An der Straßenmeisterei 6', 'di 16:00-19:00; fr 15:00-18:00; sa 09:00-13:00', '0172 / 2465265'),
  hof('Mauern', 'Schulstraße', 'di,fr 15:00-18:00; sa 09:00-13:00', '0172 / 2469465', ['batt', 'kuehl', 'flach']),
  hof('Moosburg a.d.Isar', 'Gewerbegebiet Degernpoint H 3', 'di 14:00-18:00; mi 09:00-12:00; do,fr 14:00-18:00; sa 09:00-13:00', '0172 / 2463359', ['batt', 'kuehl', 'pv', 'flach'], { name: 'Wertstoffhof Moosburg' }),
  hof('Nandlstadt', 'Hausmehringer Str. 32', 'di,fr 15:00-18:00; sa 09:00-13:00', '0172 / 2551171', ['batt', 'kuehl']),
  hof('Neufahrn b. Freising', 'Christl-Cranz-Str. 20', 'di 15:00-19:00; mi 13:00-16:00; do 10:00-13:00; fr 13:00-17:00; sa 09:00-13:00', '0172 / 2459976', ['batt', 'kuehl'], { name: 'Wertstoffhof Neufahrn' }),
  hof('Paunzhausen', 'Walterskirchner Str. 15', 'mi 16:00-18:00; sa 09:00-12:00', '0172 / 2461843'),
  hof('Rudelzhausen', 'Regensburger Str. 23 a', 'fr 13:00-17:00; sa 09:00-12:00', '0172 / 2474655'),
  hof('Wang', 'Untere Hauptstr. 17 c', 'fr 15:00-18:00; sa 09:00-12:00', '0172 / 2479512'),
  hof('Wolfersdorf', 'Am Bauhof 10', 'fr 13:00-17:00; sa 09:00-12:00', '0172 / 2445699'),
  hof('Zolling', 'Bachstraße 6', 'mi,fr 15:00-18:00; sa 09:00-12:00', '0172 / 2525364', ['kuehl']),
];
