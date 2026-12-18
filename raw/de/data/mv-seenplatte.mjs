import { H, L, R, A as Acc } from '../lib.mjs';
const ovvd = 'https://www.ovvd.de/anlieferorte/umschlagstationen/station-demmin';
// Landkreis Mecklenburgische Seenplatte: list "Wertstoffhöfe Anschriften" on the Kreis website (read via WebFetch 2026-12-07;
// the site answers 404 to the plain fetch script). The page names no operator for most Höfe.
const src = 'https://www.lk-mecklenburgische-seenplatte.de/Angebote/Abfall-M%C3%BCll/mehr-/index.php?object=tx,2761.5&ModID=255&FID=2037.2506.1&call=suche&kuo=1&k_sub=0&La=1';
const common = { kreis: '13071', operator: 'Landkreis Mecklenburgische Seenplatte', source_url: src, checked_at: '2026-12-18' };
// Round 8: Abfallwirtschaftssatzung § 13 (mit 2. und 3. Änderung, letztere ab 01.01.2027) und Abfallgebührensatzung 2027 § 4 Abs. 9.
const satzung = 'https://www.lk-mecklenburgische-seenplatte.de/Angebote/Abfallsatzungen.php?object=tx,2761.5.1&ModID=7&FID=2037.305.1&NavID=2761.8&La=1';
const geb27 = 'https://www.lk-mecklenburgische-seenplatte.de/output/download.php?fid=2761.4798.1';
const kreisHof = {
  appointment: 'none',
  access: 'Selbstanlieferung von Abfällen in haushaltsüblichen Mengen; gebührenpflichtige Abfälle zahlen Anlieferer bzw. Abfallerzeuger.',
  accepts: Acc({
    'grof-restafval': 'gebührenfrei bis 5 m³', metaal: 'Haushaltsschrott gebührenfrei', elektrisch: 'gebührenfrei', papier: 'gebührenfrei',
    pmd: 'gebührenfrei', glas: 'Behälterglas gebührenfrei', kurk: 'gebührenfrei', batterijen: 'gebührenfrei', textiel: 'Alttextilien und Altschuhe (ab 2027 laut Satzung)',
    tuinafval: '14,99 € pro m³', hout: '125,79 € pro m³', 'bouw-sloopafval': '125,84 € pro m³', puin: '119,17 € pro m³',
    asbest: '135,33 € pro m³', dakleer: 'teer- und bitumenhaltige Abfälle 699,82 € pro m³', banden: 'Pkw-Reifen 5,97 € pro Stück',
  }),
  not_accepted: ['restafval'],
  accepts_source_url: satzung,
  fees: [
    { item: 'Sperrmüll (bis 5 m³), Haushaltsschrott, Elektrogeräte, Papier, Verpackungen, Behälterglas, PU-Schaumdosen, Korken, Batterien', price: 'gebührenfrei' },
    { item: 'Grünabfall', price: '14,99 € pro m³' }, { item: 'Altholz', price: '125,79 € pro m³' },
    { item: 'Baumischabfall', price: '125,84 € pro m³' }, { item: 'Bauschutt', price: '119,17 € pro m³' },
    { item: 'Asbest', price: '135,33 € pro m³' }, { item: 'Teer- und bitumenhaltige Abfälle', price: '699,82 € pro m³' },
    { item: 'Pkw-Reifen', price: '5,97 € pro Stück' }, { item: '70-Liter-Restabfallsack', price: '3,91 €' },
  ],
  fees_year: 2027, fees_source_url: geb27,
  limits: 'Haushaltsübliche Mengen; Sperrmüll gebührenfrei bis 5 m³.',
  payment: 'Bar oder mit Bankkarte (ohne Mindestbetrag)',
  phone: '0395 57087-3283 (Umweltamt des Landkreises)',
  none: ['exceptions', 'holidays'],
};
const ovvdNone = { none: ['accepts', 'fees', 'limits', 'payment', 'access', 'appointment', 'exceptions', 'holidays'] };
const A = H('di 13:00-17:00; do 14:00-17:00; fr 13:00-18:00; sa 09:00-13:00');
const B = H('mo 13:00-17:00; mi 14:00-17:00; fr 13:00-18:00; sa 09:00-13:00');
const hof = (city, site, address, hours, extra = {}) => L({ ...common, ...kreisHof, city, site, name: `Wertstoffhof ${city}`, address, hours, ...extra });
export default [
  hof('Altentreptow', 'wertstoffhof', 'Fritz-Reuter-Straße 4, 17087 Altentreptow', A),
  hof('Feldberg', 'wertstoffhof', 'Küstersteig 24, 17258 Feldberg', A),
  hof('Friedland', 'wertstoffhof', 'Zum Jungfernholz 13, 17098 Friedland', B),
  hof('Malchin', 'wertstoffhof', 'Burgwallweg 81, 17139 Malchin', B),
  hof('Malchow', 'wertstoffhof', 'Lindenallee 37 (Gewerbegebiet, am ehem. Klärwerk), 17213 Malchow', B),
  hof('Mirow', 'wertstoffhof', 'Weinberg 24, 17252 Mirow', B),
  hof('Neubrandenburg', 'wertstoffhof', 'Ihlenfelder Straße 102, 17034 Neubrandenburg', H('mo-fr 10:00-18:00; sa 07:00-15:00'), {
    operator: 'REMONDIS (im Auftrag des Landkreises)',
    hours_note: 'Außerhalb der Öffnungszeiten digital nutzbar mit der App MAEX (Zeitfenster buchen).',
  }),
  hof('Penzlin', 'wertstoffhof', 'Puchower Chaussee, 17217 Penzlin', A),
  hof('Röbel/Müritz', 'wertstoffhof', 'Glienholzweg 24, 17207 Röbel/Müritz', A),
  hof('Waren (Müritz)', 'wertstoffhof', 'Warendorfer Straße 20, Gewerbegebiet West, 17192 Waren (Müritz)', H('mo-do 09:00-17:00; fr 10:00-18:00; sa 09:00-15:00')),
  hof('Woldegk', 'wertstoffhof', 'Mühlenblick 8, 17348 Woldegk', B),
  L({ ...common, city: 'Demmin', site: 'kleinanlieferbereich', name: 'Kleinanlieferbereich Umschlagstation Demmin', operator: 'OVVD GmbH', address: 'Davidsohnweg 1, 17109 Demmin', phone: '03998 432671', ...ovvdNone,
    hours: H('mo-fr 08:00-16:00'), rules: [R('sa 09:00-11:00', { nth: [3] })], hours_note: 'Zusätzlich jeden 3. Samstag im Monat 09:00–11:00 Uhr.', source_url: ovvd, notes: ['Kleinanlieferbereich an der Umschlagstation (kein klassischer Wertstoffhof).'] }),
  L({ ...common, city: 'Neustrelitz', site: 'kleinanlieferbereich', name: 'Kleinanlieferbereich Umschlagstation Neustrelitz', operator: 'OVVD GmbH', address: 'Am Kamp 1, 17235 Neustrelitz', phone: '03981 204000', ...ovvdNone,
    hours: H('mo-fr 07:00-17:00; sa 09:00-12:00'), notes: ['Kleinanlieferbereich an der Umschlagstation (kein klassischer Wertstoffhof).'] }),
  L({ ...common, city: 'Rosenow', site: 'kleinanlieferbereich', name: 'Kleinanlieferbereich AEA Rosenow', operator: 'OVVD GmbH', address: 'Zum Kranichmoor, 17091 Rosenow', phone: '039602 296-0', ...ovvdNone,
    hours: H('mo-fr 07:00-17:00'), rules: [R('sa 09:00-11:00', { nth: [1] })], hours_note: 'Zusätzlich jeden 1. Samstag im Monat 09:00–11:00 Uhr.', source_url: ovvd, notes: ['Kleinanlieferbereich an der Abfallentsorgungsanlage (kein klassischer Wertstoffhof).'] }),
];
