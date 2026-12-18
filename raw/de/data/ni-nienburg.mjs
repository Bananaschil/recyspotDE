import { H, X, L, A } from '../lib.mjs';
// BAWN Betrieb Abfallwirtschaft Nienburg/Weser (AöR), Landkreis Nienburg (Weser).
// The six seasonal Grüngutannahmestellen (Doenhausen, Lichtenmoor, Lemke, Rehburg, Wenden-Lohe, Lavelsloh) and Liebenau are not listed (Grüngut only).
const feeUrl = 'https://www.bawn.de/downloads/datei/MGYzZTk4ZDZmOTkzZmRhMldSSFpYbys4L3l1K3ZFRnc1c2FvT1JXa0VRbzVRVzU1RURkTUxSS3ZwNFJmQ3piaXd4VkNuNlZTWXl5VXYzWUpNNXMzVEN1NWxEWkozVEpBbWlrdDl6b3g3akZZY2ZrUExMR1pWS1Yxb3FOM1FxNk1vdVIwamVOcmZHSVBwZ2h0STV5akZON0UyV1Jxb0FseFlLaGIrQzFGSnBydnB3WXlrWitTNXpnNk1TQT0';
const listUrl = 'https://www.bawn.de/portal/seiten/wertstoffhoefe-und-oeffnungszeiten-901000543-10009.html?rubrik=900000001';
const common = {
  kreis: '03256', operator: 'BAWN Betrieb Abfallwirtschaft Nienburg/Weser', appointment: 'none',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: listUrl,
  // Round 8: Gebührenübersicht Anlieferung gültig ab 01.01.2026 (gilt für alle Wertstoffhöfe); Sperrmüll- und Sonderabfallseiten.
  fees_source_url: feeUrl, fees_year: 2026, accepts_source_url: feeUrl,
  payment: 'Bargeldlose Zahlung erwünscht.', phone: '05021 9219-0 (BAWN)',
  access: 'Gebührenfreie Sperrmüll-Selbstanlieferung (Freimenge) nur mit vorab beantragtem Berechtigungsschein; ohne Schein kostenpflichtig.',
  limits: 'Sperrmüll-Freimenge 6 m³ pro Haushalt und Jahr (2 × 3 m³ oder 1 × 6 m³); Sonderabfälle aus Privathaushalten bis 20 kg je Abfallart frei; Einzelstücke Sperrmüll max. 2,20 × 1,50 × 0,75 m und 50 kg.',
  none: ['holidays'], checked_at: '2026-12-18',
};
const fees = [
  { item: 'Sperrmüll (Freimenge 6 m³/Jahr mit Berechtigungsschein frei)', price: '18 € bis 0,5 m³, 36 € bis 1 m³, 54 € bis 1,5 m³, 72 € bis 2 m³, 164 € je t' },
  { item: 'Rest- und Bauabfall', price: '5 € bis 0,1 m³, 10 € bis 0,2 m³, 25 € bis 0,5 m³, 50 € bis 1 m³, 167 € je t' },
  { item: 'Grüngut (Stamm bis 15 cm)', price: '5 € je 0,5 m³ bis 20 € bis 2 m³, 74 € je t; Baumstubben 112 € je t' },
  { item: 'Altholz A I–III', price: '4 € bis 0,2 m³, 10 € bis 0,5 m³, 20 € bis 1 m³, 100 € je t' },
  { item: 'Altholz A IV', price: '7,50 € bis 0,2 m³, 18 € bis 0,5 m³, 36 € bis 1 m³, 120 € je t' },
  { item: 'Mineralischer Bauabfall', price: '8 € bis 0,2 m³, 20 € bis 0,5 m³, 38 € je t' }, { item: 'Beton', price: '3 € bis 0,2 m³, 7,50 € bis 0,5 m³, 13 € je t' },
  { item: 'Porenbeton', price: '9 € bis 0,2 m³, 22,50 € bis 0,5 m³, 129 € je t' }, { item: 'Baustellenmischabfall', price: '53 € bis 0,5 m³, 106 € bis 1 m³, 212 € je t' },
  { item: 'Bodenaushub', price: '17 € bis 0,5 m³, 34 € je t' }, { item: 'Altreifen', price: '5 € je Reifen (bis 4 Stück), sonst 220 € je t' },
  { item: 'Sonderabfälle aus Privathaushalten', price: 'bis 20 kg je Abfallart frei, darüber 5,50 € je kg; Altöl 2 € je l' },
  { item: 'Elektrogeräte, Kühlgeräte, Metall, Papier, Kunststoffe, Altglas, Kleidung, CDs, Speisefett, Batterien', price: 'gebührenfrei' },
];
const wsA = { 'grof-restafval': 'Freimenge mit Berechtigungsschein, sonst ab 18 € je 0,5 m³', restafval: 'ab 5 € (0,1 m³), 167 € je t', tuinafval: '5 € je 0,5 m³', boomstronken: '112 € je t',
  hout: 'A I–III ab 4 €, 100 € je t', 'c-hout': 'A IV ab 7,50 €, 120 € je t', puin: 'mineralisch 38 € je t, Beton 13 € je t', 'bouw-sloopafval': 'Baustellenmischabfall 212 € je t', grond: '17 € bis 0,5 m³',
  banden: '5 € je Reifen', elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei', metaal: 'gebührenfrei, auch Sperrschrott', papier: 'gebührenfrei', pmd: 'Kunststoffe gebührenfrei', 'harde-kunststof': 'gebührenfrei',
  glas: 'gebührenfrei', textiel: 'sauber, in Säcken', cd: 'gebührenfrei', frituurvet: 'Speisefett gebührenfrei', batterijen: 'gebührenfrei' };
const zNotes = ['Angenommen werden u. a. Altglas, Alttextilien, Boden, Elektrogeräte (auch Großgeräte), Grüngut, mineralische Bauabfälle, Papier, Sperrmüll/Sperrschrott und Wertstoffe.'];
export default [
  L({ ...common, city: 'Nienburg/Weser', district: 'Krähe', site: 'kraehe', name: 'Entsorgungszentrum Nienburg/Krähe',
    address: 'An der Steingrube 1-3, 31582 Nienburg', phone: '05021 9219-560',
    hours: H('mo-fr 07:15-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'Samstag 1. März bis 30. November', hours: H('mo-fr 07:15-17:00; sa 08:00-14:00'), period: { from: '03-01', to: '11-30' } }],
    hazardous: true,
    fees: [...fees, { item: 'Asbest (nur hier, staubdicht verpackt)', price: '21 € bis 0,1 m³, 175 € je t; Big Bag 13 €' }, { item: 'Dämmmaterial (nur hier)', price: '45 € bis 0,5 m³ … 180 € bis 2 m³, 750 € je t; Big Bag 5 €' },
      { item: 'Photovoltaikmodule, Nachtspeicheröfen (staubdicht verpackt)', price: 'gebührenfrei' }],
    limits: 'Mengen bis 2 m³ werden pauschal abgerechnet, darüber wird verwogen. Sperrmüll-Freimenge 6 m³ pro Haushalt und Jahr; Sonderabfälle privat bis 20 kg je Abfallart frei; mehr als 3 Big Bags Asbest vorher anmelden (05021 9219-451).',
    access: 'Gebührenfreie Sperrmüll-Anlieferung nur mit Berechtigungsschein. Asbest und Dämmmaterial nur aus dem Landkreis Nienburg/Weser, Asbest möglichst Mo–Fr vor 16 Uhr.',
    accepts: A({ ...wsA, kca: 'Privathaushalte bis 20 kg je Abfallart frei', altolie: '2 € je Liter', asbest: '175 € je t, staubdicht verpackt', mineralwolle: '750 € je t, staubdicht verpackt', zonnepanelen: 'gebührenfrei', folie: 'Agrarfolien besenrein' }),
    exceptions: X({ '2026-12-08': 0, '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: 'https://www.bawn.de/portal/meldungen/softwareumstellung-entsorgungszentrum-am-8-dezember-geschlossen-901001543-10009.html?rubrik=900000001',
    notes: ['Auch Restmüll, Altholz, Agrarfolien (besenrein) und Sonderabfälle.'],
    source_url: listUrl }),
  L({ ...common, city: 'Hoya', site: 'vor-dem-bussche-strasse', name: 'Zentraler Wertstoffhof Hoya', address: 'Vor-dem-Bussche-Straße 1, 27318 Hoya',
    location_hint: 'Auf dem Gelände der Weser-Wertstoff-Gesellschaft.',
    hours: H('mo-fr 09:00-17:30; sa 09:00-14:00'), notes: zNotes, fees, accepts: A(wsA), not_accepted: ['asbest', 'mineralwolle', 'zonnepanelen'], source_url: listUrl }),
  L({ ...common, city: 'Leese', site: 'oehmer-feld', name: 'Zentraler Wertstoffhof Leese', address: 'Oehmer Feld 1, 31633 Leese',
    location_hint: 'Gewerbegebiet Oehmer-Feld, nördlich von Leese.',
    hours: H('mo-fr 08:00-17:00; sa 08:00-14:00'), notes: zNotes, fees, accepts: A(wsA), not_accepted: ['asbest', 'mineralwolle', 'zonnepanelen'], source_url: listUrl }),
  L({ ...common, city: 'Uchte', site: 'auf-dem-berge', name: 'Zentraler Wertstoffhof Uchte', address: 'Auf dem Berge 17, 31600 Uchte',
    location_hint: 'Gewerbegebiet Am Richteberg, südlich der Ortsumgehung.',
    hours: H('mo 09:00-17:00; mi-fr 09:00-17:00; sa 09:00-14:00'), notes: zNotes, fees, accepts: A(wsA), not_accepted: ['asbest', 'mineralwolle', 'zonnepanelen'], source_url: listUrl }),
];
