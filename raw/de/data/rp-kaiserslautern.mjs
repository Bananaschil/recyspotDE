import { H, X, L, A } from '../lib.mjs';
const sbpAcc = { textiel: 'kostenlos', papier: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', elektrisch: 'kostenlos', glas: 'kostenlos', tuinafval: 'kostenlos', 'harde-kunststof': 'kostenlos',
  lampen: 'kostenlos', kurk: 'kostenlos', folie: 'kostenlos', metaal: 'kostenlos', piepschuim: 'nur Verpackungsstyropor', hout: 'nur unbelastet, max. 0,5 m³', 'grof-restafval': 'max. 0,5 m³' };
const sbpNo = ['c-hout', 'banden', 'mineralwolle', 'restafval'];
// Kaiserslautern (Stadt 07312 + Landkreis 07335): ZAK Wertstoffhof Kapiteltal, Landkreis-Hof Kindsbach (run by ZAK),
// and the three städtische Wertstoffhöfe of the Stadtbildpflege Kaiserslautern (Daennerstraße, Pfaffstraße, Erfenbach).
const KREIS = 'https://www.kaiserslautern-kreis.de/verwaltung/abfallwirtschaft/entsorgungsstellen-und-oeffnungszeiten/wertstoffhoefe/';
const SBP = 'https://www.stadtbildpflege-kl.de/index.php?id=51';
const XMAS = 'https://www.kaiserslautern.de/buerger_rathaus_politik/medienportal/pressemitteilungen/081678/index.html.de';
const LAST = 'Letzte Einfahrt jeweils 15 Minuten vor Ende der Öffnungszeit.';
const SBP_ACCESS = 'Für Privathaushalte und Gewerbebetriebe aus dem Stadtgebiet Kaiserslautern; haushaltsübliche Mengen (Pkw bis 2,8 t mit Anhänger oder bis 3,5 t ohne Anhänger).';
const SBP_NOTES = [
  'Annahme u. a. Altkleider, Papier/Kartonagen, Batterien, CDs, Tonerkartuschen, Elektrogeräte, Glasverpackungen, Grünabfälle, Mischkunststoffe, Lampen, Korken, Folien, Metalle und Styropor (nur Verpackung).',
  'Nicht angenommen: schadstoffbelastetes Altholz, Autoreifen, große Akkus (über 500 g), Mineralwolle (alles beim Wertstoffhof ZAK), Restabfall.',
];
const sbp = (site, name, address, hours, url, extra = {}) => L({
  kreis: '07312', city: 'Kaiserslautern', site, name, operator: 'Stadtbildpflege Kaiserslautern', address, hours,
  hours_note: LAST, access: SBP_ACCESS,
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }], fees_source_url: SBP,
  accepts: A(sbpAcc), not_accepted: sbpNo,
  phone: '0631 365-1700', source_url: url, checked_at: '2026-12-18', ...extra,
  notes: [...(extra.notes || []), ...SBP_NOTES],
});
export default [
  L({
    kreis: '07312', city: 'Kaiserslautern', district: 'Kapiteltal', site: 'zak', name: 'Wertstoffhof ZAK Kapiteltal',
    operator: 'ZAK – Zentrale Abfallwirtschaft Kaiserslautern', address: 'Kapiteltal, 67657 Kaiserslautern',
    hours: H('mo-do 08:00-12:00,13:00-16:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    appointment: 'required', appointment_note: 'Anlieferung nur mit Voranmeldung über das Buchungsportal oder telefonisch (0631 34117-0); ohne Termin wird man abgewiesen.',
    appointment_url: 'https://wsh.zak-kl.de',
    access: 'Für Privatanlieferer aus der Stadt Kaiserslautern, dem Landkreis Kaiserslautern und dem Donnersbergkreis.',
    serves: ['07335', '07333'],
    fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'in der Regel kostenlos (Entgelt- und Nutzungsordnung der ZAK)' }],
    fees_source_url: 'https://www.zak-kl.de/anlagen/wertstoffhof/',
    limits: 'Haushaltsübliche Mengen; Anlieferung bis zu zweimal pro Woche.',
    hazardous: true,
    notes: ['Umfangreiches Annahmespektrum, auch Sonderabfälle (Sonderabfallannahmestelle), Altreifen, Mineralwolle und schadstoffbelastetes Altholz.', 'Tausch- und Verschenkbörse ("Knaudel-Ecke"); Verkauf von Kompost.'],
    accepts: A({ kca: 'kostenlos (Problemabfall-Annahme)', banden: '', mineralwolle: '', 'c-hout': '', elektrisch: 'kostenlos' }),
    phone: '0631 34117-0', source_url: 'https://www.zak-kl.de/anlagen/wertstoffhof/', checked_at: '2026-12-18',
  }),
  L({
    kreis: '07335', city: 'Kindsbach', site: 'wertstoffhof', name: 'Wertstoffhof Kindsbach',
    operator: 'ZAK – Zentrale Abfallwirtschaft Kaiserslautern (im Auftrag des Landkreises Kaiserslautern)',
    address: 'Hirtenpfad 65, 66862 Kindsbach',
    hours: H('mo-fr 13:00-17:00; sa 09:00-13:00'),
    appointment: 'required', appointment_note: 'Anlieferung nur mit Termin über das Buchungsportal oder telefonisch (0631 34117-0); ohne Termin wird man abgewiesen.',
    appointment_url: 'https://wsh.zak-kl.de',
    access: 'Für Privatpersonen und Kleingewerbe aus dem Landkreis Kaiserslautern; bei Anlieferung für andere Personen Nachweis (Ausweis oder Gebührenbescheid) mitbringen. Fahrzeuge mit fremdem Kennzeichen werden abgewiesen.',
    fees: [{ item: 'Wertstoffe', price: 'kostenlos' }], fees_source_url: KREIS + 'wertstoffhof-kindsbach/',
    limits: 'Max. 0,5 m³ pro Wertstoffart (Elektrogeräte ohne Begrenzung); Anlieferung einmal pro Monat.',
    notes: [
      'Am Bauhof der Verbandsgemeinde Landstuhl.',
      'Annahme u. a. Altholz A I–A III, Altkleider, Batterien, mineralischer Bauschutt, Elektrogeräte inkl. Kühlgeräte, Erde, Fenster aus Metall/Kunststoff, Flachglas, Gipskarton, Kunststoffe, Laminat, Metall, Papier, Styropor, kleine Mengen Sperrmüll.',
      'Nicht angenommen: Grünschnitt, Restabfall, Altreifen, Asbest, Dämmstoffe, Sonderabfälle.',
    ],
    accepts: A({ hout: 'A I-A III, kostenlos', textiel: 'kostenlos', batterijen: 'kostenlos', puin: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', grond: 'kostenlos', vlakglas: 'kostenlos', gips: 'kostenlos',
      'harde-kunststof': 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', piepschuim: 'kostenlos', 'grof-restafval': 'kleine Mengen' }),
    not_accepted: ['tuinafval', 'restafval', 'banden', 'asbest', 'mineralwolle', 'kca'],
    phone: '0631 7105-505', source_url: KREIS + 'wertstoffhof-kindsbach/', checked_at: '2026-12-18',
  }),
  sbp('daennerstrasse', 'Wertstoffhof Daennerstraße', 'Daennerstraße 17, 67657 Kaiserslautern',
    H('mo 07:00-12:30,13:00-16:30; di,fr 08:00-12:30,13:00-16:30; mi 10:00-12:30,13:00-18:30; sa 08:00-12:00'),
    'https://www.stadtbildpflege-kl.de/index.php?id=110', {
      appointment: 'none',
      exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: XMAS,
      notes: [
        'Altholz aus dem Innenbereich und Sperrmüll nur bis max. 0,5 m³.',
        'Self-Service mit der MAEX-App (kostenlos, gebuchte Anlieferung à 15 Minuten): Mo 17-20 Uhr, Mi 19-22 Uhr, Do 9-11 und 17-20 Uhr; nur Altholz, Papier/Kartonagen, Grünschnitt, Sperrmüll.',
        'Ausgabe kostenpflichtiger Zusatzsäcke für Restmüll und Bioabfall; ReUse-Regal.',
      ],
    }),
  sbp('pfaffstrasse', 'Wertstoffhof Pfaffstraße', 'Pfaffstraße 3 (Einfahrt Pirmasenser Straße), 67655 Kaiserslautern',
    H('mo-mi,fr 08:00-16:00; do 08:00-20:00; sa 08:00-14:00'),
    'https://www.stadtbildpflege-kl.de/index.php?id=77', {
      appointment: 'none',
      exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: XMAS,
      accepts: A(Object.fromEntries(Object.entries(sbpAcc).filter(([k]) => !['hout', 'grof-restafval'].includes(k)))), not_accepted: [...sbpNo, 'hout', 'grof-restafval', 'puin', 'koel-vries'],
      notes: ['Kein Altholz, kein Sperrmüll, kein Bauschutt; keine Kühl- und Gefriergeräte und keine Radiatoren.', 'Ausgabe kostenpflichtiger Zusatzsäcke für Restmüll und Bioabfall.'],
    }),
  sbp('erfenbach', 'Wertstoffhof Erfenbach', 'Siegelbacher Straße 187, 67659 Kaiserslautern',
    H('di 10:00-12:00,12:30-18:30; do,fr 08:00-12:00,12:30-16:30; sa 08:00-12:00'),
    'https://www.stadtbildpflege-kl.de/index.php?id=111', {
      district: 'Erfenbach',
      appointment: 'required', appointment_note: 'Anlieferung nur mit Onlineanmeldung.',
      appointment_url: 'https://www.stadtbildpflege-kl.de/index.php?id=1584',
      access: 'Für Haushalte und Gewerbe aus der Stadt Kaiserslautern sowie Bürgerinnen und Bürger des Landkreises Kaiserslautern (für Landkreis-Bewohner gelten eigene, engere Anlieferbedingungen).',
      serves: ['07335'],
      limits: 'Altholz, Sperrmüll und mineralischer Bauschutt max. 0,5 m³. Landkreis-Bewohner: Anlieferung einmal pro Monat, max. 0,5 m³ pro Wertstoffart.',
      exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: XMAS,
      notes: ['Einziger städtischer Hof mit Annahme von mineralischem Bauschutt; ReUse-Regal.'],
      accepts: A({ ...sbpAcc, puin: 'mineralisch, max. 0,5 m³' }),
      checked_at: '2026-12-18', // Onlineanmeldung laut Stadtbildpflege-Seite Pflicht; Kreisseite enthält keine abweichende Angabe mehr
    }),
];
