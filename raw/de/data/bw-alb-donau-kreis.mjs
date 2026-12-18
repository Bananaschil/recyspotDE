import { H, L, A } from '../lib.mjs';
// Alb-Donau-Kreis (Abfallwirtschaft Alb-Donau-Kreis): 6 Entsorgungszentren and 18 Wertstoffhöfe (5 plain, 13 with
// Grüngutsammelplatz on the Standorte page). Pure Grüngutsammelplätze and Deponien are out of scope.
const SRC = 'https://www.aw-adk.de/standorte/';
const FEES = 'https://www.aw-adk.de/medias/gebuehrenuebersicht-bringsystem-2027-final_2eb515e863fc8610528f749bcc9128b8.pdf';
const SUMMER = { from: '03-01', to: '10-31' };
// "Das nehmen die Entsorgungszentren / Wertstoffhöfe an" (Standorte-Seite) und Gebührenübersicht Bringsystem 2027.
const WSH_ACC = {
  batterijen: 'Gerätebatterien und Akkus; keine E-Bike-/E-Scooter-Akkus', glas: '', elektrisch: 'nur Elektrokleingeräte', lampen: '', hout: 'Altholz A I-III', textiel: 'Altkleider und Altschuhe',
  papier: 'Altpapier und Kartonage', puin: 'verwertbar, max. 100 l je Anlieferung', metaal: '',
};
const EZ_ACC = {
  ...WSH_ACC, elektrisch: 'Groß- und Kleingeräte, Bildschirme', 'harde-kunststof': 'haushaltsübliche Mengen',
  puin: 'verwertbar bis 100 l gebührenfrei, sonst bis 200 kg 28 €, darüber 71,73 €/t; nicht verwertbar 28 € / 71,73 €/t',
  gips: 'bis 200 kg 28 €, darüber 71,73 €/t', 'grof-restafval': '1 Anlieferung pro Jahr bis 5 m³ gebührenfrei, sonst bis 0,5 m³ 10 €, bis 200 kg 28 €, darüber 250 €/t',
  'c-hout': 'Altholz A IV und Altfenster: bis 0,5 m³ 10 €, bis 200 kg 28 €, darüber 250 €/t', vlakglas: 'bis 0,5 m³ 10 €, bis 200 kg 28 €, darüber 250 €/t',
  banden: 'nur Pkw/Motorrad ohne Felge, 4,00 € je Reifen, max. 8', tuinafval: 'bis 5 m³ gebührenfrei, darüber 9,50 €/m³', kca: 'Problemstoffe nur an den Quartalsterminen',
};
const common = {
  kreis: '08425',
  operator: 'Abfallwirtschaft Alb-Donau-Kreis',
  appointment: 'none',
  source_url: SRC,
  fees_source_url: FEES,
  fees_year: 2027,
  phone: '07308 926 40 00',
  accepts_source_url: SRC,
  checked_at: '2026-12-18',
  none: ['payment', 'exceptions', 'holidays'],
};
const ezFees = [
  { item: 'Wertstoffe (Altglas, Altholz A I–III, Altkleider, Altmetall, Papier/Kartonage, Elektrogeräte, Lampen, Hartkunststoff)', price: 'gebührenfrei' },
  { item: 'Restsperrmüll (Haushalte)', price: '1 Anlieferung pro Jahr bis 5 m³ gebührenfrei (alternativ 1 Abholung); darüber bis 0,5 m³ 10 €, bis 200 kg 28 €, darüber 250 €/t' },
  { item: 'Altholz A IV, Altfenster, Flachglas', price: 'bis 0,5 m³ 10 €, bis 200 kg 28 €, darüber 250 €/t' },
  { item: 'Verwertbarer Bauschutt', price: 'bis 100 l gebührenfrei; bis 200 kg pauschal 28 €, darüber 71,73 €/t' },
  { item: 'Altreifen (nur Pkw/Motorrad, max. 8)', price: '4,00 € je Reifen' },
  { item: 'Grünabfall (Haushalte)', price: 'bis 5 m³ pro Anlieferung gebührenfrei, darüber 9,50 €/m³' },
];
const ez = (city, address, lat, lng, prob, extra = {}) => L({
  ...common, city, site: 'entsorgungszentrum', name: `Entsorgungszentrum ${city}`, address,
  hours: H('di,mi,fr,sa 09:00-17:00'),
  accepts: A(EZ_ACC), not_accepted: ['restafval'],
  limits: 'Wertstoffe in haushaltsüblichen Mengen; verwertbarer Bauschutt gebührenfrei bis 100 l; Grünabfall bis 5 m³ je Anlieferung gebührenfrei; max. 8 Altreifen je Anlieferung.',
  access: 'Für Einwohner des Alb-Donau-Kreises und im Kreis ansässige Gewerbebetriebe. Für die gebührenfreie Sperrmüllanlieferung den aktuellen Gebührenbescheid mitbringen.',
  fees: ezFees,
  hazardous: true,
  hours_note: `Ganzjährig gleiche Öffnungszeiten. Problemstoffannahme (Haushalte, 1× im Quartal gebührenfrei) nur an einzelnen Samstagen 2027: ${prob}.`,
  notes: ['Gebühren gültig ab 01.01.2027.', 'E-Bike- und E-Scooter-Akkus werden nicht angenommen.', 'Zwischen den Feiertagen zu den üblichen (Winter-)Öffnungszeiten geöffnet.'],
  lat, lng, ...extra,
});
const wshFees = [{ item: 'Wertstoffe aus Privathaushalten', price: 'gebührenfrei' }];
const wsh = (city, address, lat, lng, summer, winter, gruen, extra = {}) => L({
  ...common, city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`, address,
  hours: H(winter),
  ...(summer ? { alt_hours: [{ label: 'März bis Oktober', hours: H(summer), period: SUMMER }] } : {}),
  access: 'Nur für Privathaushalte aus dem Alb-Donau-Kreis; keine gewerblichen Anlieferungen.',
  accepts: A(gruen ? { ...WSH_ACC, tuinafval: 'bis 5 m³ je Anlieferung gebührenfrei, darüber 9,50 €/m³' } : WSH_ACC),
  not_accepted: ['grof-restafval', 'c-hout', 'kca', 'banden'],
  hazardous: false,
  fees: gruen ? [...wshFees, { item: 'Grünabfall', price: 'bis 5 m³ pro Anlieferung gebührenfrei, darüber 9,50 €/m³' }] : wshFees,
  limits: 'Haushaltsübliche Mengen; verwertbarer Bauschutt max. 100 l je Anlieferung.',
  notes: [
    'Angenommen: Batterien, Altglas, Akkus, Elektrokleingeräte, Lampen, Altholz A I–III, Altkleider/-schuhe, Altpapier, Kartonage, verwertbarer Bauschutt (Kleinmengen), Metallschrott. Kein Sperrmüll.',
    ...(gruen ? ['Mit Grüngutsammelplatz.'] : []),
  ],
  lat, lng, ...extra,
});
export default [
  ez('Blaustein', 'Weiherstr. 14-16 (gegenüber Steinbruch), Blaustein-Herrlingen', 48.42422, 9.90533, '06.03. 13–16 Uhr, 08.05. 9–12 Uhr, 17.07. 13–16 Uhr, 06.11. 9–12 Uhr', { district: 'Herrlingen', name: 'Entsorgungszentrum Blaustein-Herrlingen' }),
  ez('Ehingen (Donau)', 'Berkacher Straße 88, Ehingen', 48.295674, 9.731042, '13.03. 13–16 Uhr, 15.05. 9–12 Uhr, 24.07. 13–16 Uhr, 30.10. 13–16 Uhr', { name: 'Entsorgungszentrum Ehingen' }),
  ez('Erbach', 'Oberer Luß 29, Erbach', 48.3318, 9.903628, '15.03. 9–12 Uhr, 15.05. 13–16 Uhr, 24.07. 9–12 Uhr, 30.10. 9–12 Uhr', {
    verify: '[quelle] Standortseite nennt Problemstofftermin "Samstag, 15.03.2027", der 15.03.2027 ist aber ein Montag; keine andere Quelle für 2027.',
  }),
  ez('Laichingen', 'Graf von Zeppelin Straße 21, Laichingen', 48.495753, 9.710058, '20.03. 9–12 Uhr, 22.05. 13–16 Uhr, 31.07. 9–12 Uhr, 23.10. 13–16 Uhr'),
  ez('Langenau', 'Benzstr. 13, Langenau', 48.498658, 10.134784, '06.03. 9–12 Uhr, 08.05. 13–16 Uhr, 17.07. 9–12 Uhr, 23.10. 9–12 Uhr'),
  ez('Schelklingen', 'Breitlenstr. 36 (Gewerbegebiet Leimgruben), Schelklingen', 48.365317, 9.74479, '20.03. 13–16 Uhr, 22.05. 9–12 Uhr, 31.07. 13–16 Uhr, 06.11. 13–16 Uhr'),
  wsh('Staig', 'Langer Weg, Staig-Altheim', 48.303135, 9.973379, null, 'sa 09:00-13:00', false, { district: 'Altheim', name: 'Wertstoffhof Staig-Altheim' }),
  wsh('Beimerstetten', 'Dolenweg 1 (links von WLZ), Beimerstetten', 48.48331, 9.97719, null, 'mi 15:00-16:30; sa 10:00-12:30', false, {
    accepts: A({ batterijen: WSH_ACC.batterijen, glas: '', elektrisch: 'nur Elektrokleingeräte', lampen: '', textiel: 'Altkleider und Altschuhe', papier: 'Altpapier und Kartonage' }),
    not_accepted: ['grof-restafval', 'c-hout', 'kca', 'banden', 'hout', 'puin', 'metaal'],
    notes: ['Angenommen: Batterien, Altglas, Akkus, Elektrokleingeräte, Lampen, Altkleider/-schuhe, Altpapier, Kartonage. Hier keine Annahme von Altholz, Bauschutt und Metallschrott. Kein Sperrmüll.'],
  }),
  wsh('Lonsee', 'Salachbergstraße, Lonsee', 48.54923, 9.92167, 'mi,fr 15:00-17:00; sa 09:00-13:00', 'mi,fr 14:00-16:00; sa 09:00-13:00', false),
  wsh('Munderkingen', 'Ehinger Straße, Munderkingen', 48.23641, 9.65255, 'mi 15:00-17:00; fr 14:00-17:00; sa 09:00-16:00', 'mi 14:00-16:00; fr 13:00-16:00; sa 09:00-16:00', false),
  wsh('Westerstetten', 'Untere Mühle 10, Westerstetten', 48.5172, 9.95828, 'mi,fr 15:00-17:00; sa 09:00-13:00', 'mi,fr 14:00-16:00; sa 09:00-13:00', false),
  wsh('Balzheim', 'Carl-Otto-Weg 16, Balzheim', 48.18496, 10.08299, 'mi 15:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', true),
  wsh('Blaubeuren', 'Unter dem Kühnenbuch 15, Blaubeuren', 48.40164, 9.79102, 'mi 15:00-17:00; fr 12:00-17:00; sa 09:00-16:00', 'mi 14:00-16:00; fr 11:00-16:00; sa 09:00-16:00', true),
  wsh('Dietenheim', 'Stockenstraße 3, Dietenheim', 48.22001, 10.06962, 'mi,fr 15:00-17:00; sa 09:00-13:00', 'mi,fr 14:00-16:00; sa 09:00-13:00', true),
  wsh('Dornstadt', 'Hubertusweg 2, Dornstadt', 48.4677, 9.94942, 'mi 15:00-17:00; fr 13:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; fr 12:00-16:00; sa 09:00-13:00', true),
  wsh('Heroldstatt', 'Im Brunnengäßle, Heroldstatt', 48.44157, 9.65652, 'mi 15:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', true),
  wsh('Illerkirchberg', 'Hauptstraße 80, Illerkirchberg', 48.32896, 10.01098, null, 'mi 15:00-17:00; fr 13:00-17:00; sa 10:00-14:00', true),
  wsh('Illerrieden', 'Max-Eyth-Str. 100, Illerrieden', 48.27573, 10.05771, 'mi 15:00-17:00; sa 09:00-14:00', 'sa 09:00-13:00', true),
  wsh('Merklingen', 'Scharenstetter Str. (gegenüber Sportplatz), Merklingen', 48.51195, 9.7761, 'mi 15:00-17:00; sa 12:00-17:00', 'sa 12:00-16:00', true),
  wsh('Oberdischingen', 'Verlängerung Erlenbach, Oberdischingen', 48.30822, 9.83019, 'mi 15:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', true),
  wsh('Öpfingen', 'Inselweg (bei Kläranlage), Öpfingen', 48.286033, 9.813411, 'mi 15:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', true),
  wsh('Schnürpflingen', 'Im Brühl 8, Schnürpflingen', 48.27473, 9.99797, 'mi 15:00-17:00; sa 09:00-13:00', 'mi 14:00-16:00; sa 09:00-13:00', true),
  wsh('Westerheim', 'Riedstraße 25, Westerheim', 48.51522, 9.63028, null, 'mi 15:00-17:00; sa 10:00-14:00', true),
];
