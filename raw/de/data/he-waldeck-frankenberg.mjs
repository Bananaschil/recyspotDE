import { H, L, R, X, A } from '../lib.mjs';
// Landkreis Waldeck-Frankenberg (06635). The Fachdienst Abfallwirtschaft of the Landkreis runs three Entsorgungsanlagen
// that take deliveries (incl. private Kleinmengen, see Gebührenkurzübersicht). The Kreis pages give no street addresses
// (contact box only has phone/mail); Flechtdorf's address is on the Kreis Nachtspeicheröfen page, the Bad Wildungen street
// on the Stadt Bad Wildungen Wertstoffhof page. Saturday Sonderöffnungen come from the Kreis calendar (events.json).
const B = 'https://www.landkreis-waldeck-frankenberg.de/informieren-beantragen/verwaltung-verstehen/fachdienste/abfallwirtschaft/';
const op = 'Landkreis Waldeck-Frankenberg, Fachdienst Abfallwirtschaft';
const fees = [
  { item: 'Restabfall-Kleinmengen bis 100 kg je Einzelanlieferung', price: '20,00 €' },
  { item: 'Bioabfall von Privat bis 250 kg je Einzelanlieferung', price: '0,00 €' },
  { item: 'Verholzter Baum- und Astschnitt, erdfreie Wurzelstubben', price: '0,00 €/t' },
  { item: 'Bauschutt zur Verwertung', price: '50,00 €/t' },
  { item: 'Altholz/Bauholz (A IV)', price: '225,00 €/t' },
  { item: 'Mineralwolle', price: '400,00 €/t' },
];
const kreisAcc = { restafval: '20,00 € bis 100 kg je Anlieferung; sonst 225,00 € pro t', 'grof-restafval': '225,00 € pro t', tuinafval: 'Privat bis 250 kg kostenfrei (einmal täglich)', boomstronken: 'kostenfrei (erdfrei)',
  papier: 'kostenfrei', elektrisch: 'kostenfrei', puin: '50,00 € pro t', hout: '70,00 € pro t (A I-A III)', 'c-hout': '225,00 € pro t', 'bouw-sloopafval': '225,00 € pro t', asbest: '250,00 € pro t (Asbestzement)', mineralwolle: '400,00 € pro t', kca: 'Kleinmengen aus Privathaushalten kostenfrei' };
const W = (o) => L({ accepts: A(kreisAcc), none: ['payment', 'limits', 'access', 'holidays'], kreis: '06635', operator: op, appointment: 'none', fees, fees_source_url: B + 'gebuehrenkurzuebersicht.pdf?cid=oxu',
  hours_note: 'Letzte Annahme 15 Minuten vor Schließung. Sonderöffnungen/Schließtage im Kalender auf der Kreisseite.', phone: '05631 954 1746', ...o });
// Kreis calendar "Sonderöffnung Geismar und Flechtdorf" (Saturdays 08-12) and short days 24.12./31.12.2026.
const satBoth = ['2026-01-03', '2026-03-28', '2026-04-11', '2026-05-02', '2026-05-16', '2026-05-30', '2026-06-06', '2026-08-22', '2026-12-19', '2027-01-02'];
const satGeismarOnly = ['2026-07-11', '2026-10-17', '2026-11-14'];
const sonder = (dates) => [R('08:00-12:00', { dates, label: 'Sonderöffnung samstags' })];
const short = X({ '2026-08-19': 0, '2026-12-24': '12:00', '2026-12-31': '12:00' });
const satNote = 'Letzte Annahme 15 Minuten vor Schließung. Zusätzliche Samstags-Sonderöffnungen (08:00-12:00 Uhr) laut Kalender der Kreisseite; am 24.12. und 31.12.2026 nur 08:00-12:00 Uhr.';
export default [
  W({ city: 'Diemelsee', district: 'Flechtdorf', site: 'deponie-flechtdorf', name: 'Deponie Diemelsee-Flechtdorf',
    address: 'Am Steinsberg 1, 34519 Diemelsee-Flechtdorf',
    address_source_url: 'https://www.landkreis-waldeck-frankenberg.de/buergerservice/leistungen/HES:entry:957088-VLR/entsorgung-von-nachtspeicheroefen/',
    hours: H('mo-do 08:00-12:30,13:30-16:00; fr 08:00-13:30'),
    rules: sonder(satBoth), exceptions: short, exceptions_source_url: B + 'deponie-flechtdorf/', hours_note: satNote,
    notes: ['Größte der drei Entsorgungsanlagen des Kreises (Deponieklasse DK I).'],
    source_url: B + 'deponie-flechtdorf/', checked_at: '2026-12-18' }),
  W({ city: 'Frankenberg (Eder)', district: 'Geismar', site: 'umladestation-geismar', name: 'Müllumladestation Geismar',
    address: 'Müllumladestation Geismar, Frankenberg (Eder)-Geismar', hours: H('mo-do 08:00-12:30,13:30-16:00; fr 08:00-12:30,13:30-14:30'),
    rules: sonder([...satBoth, ...satGeismarOnly].sort()), exceptions: short, exceptions_source_url: B + 'muellumladestation-geismar/',
    hours_note: 'Angegeben sind die Öffnungszeiten Oktober bis März. ' + satNote,
    source_url: B + 'muellumladestation-geismar/', checked_at: '2026-12-18',
    verify: '[saison] Kreisseite nennt nur die Öffnungszeiten Oktober bis März, Sommerzeiten fehlen; zudem keine Straßenadresse auf einer offiziellen Seite.' }),
  W({ city: 'Bad Wildungen', site: 'umladestation-bad-wildungen', name: 'Müllumladestation Bad Wildungen', accepts: A(Object.fromEntries(Object.entries(kreisAcc).filter(([k]) => !['tuinafval', 'boomstronken', 'puin'].includes(k)))), not_accepted: ['tuinafval', 'boomstronken', 'puin'],
    address: 'Giflitzer Straße, Bad Wildungen', address_source_url: 'https://www.bad-wildungen.de/wertstoffhof-bad-wildungen/',
    hours: H('mo-do 08:00-12:30,13:30-16:00; fr 08:00-13:30'),
    notes: ['Keine Annahme von Bioabfällen, Baum- und Astschnitt sowie Bauschutt.'],
    source_url: B + 'muellumladestation-bad-wildungen/', checked_at: '2026-12-18',
    verify: '[quelle] Keine Hausnummer auf einer offiziellen Seite; Straße (Giflitzer Straße) nur auf der Wertstoffhof-Seite der Stadt Bad Wildungen.' }),
  // --- Round 4 ---
  L({
    kreis: '06635', city: 'Diemelstadt', district: 'Rhoden', site: 'am-rhoder-bach', name: 'Müllannahmestation Rhoden', accepts: A({ tuinafval: '', puin: '', metaal: '' }),
    operator: 'Stadt Diemelstadt', address: 'Am Rhoder Bach 1, 34474 Diemelstadt', phone: '+49 5694 1295',
    hours: H('sa 09:00-10:45'), appointment: 'none',
    hours_note: 'Zunächst nur samstags geöffnet.',
    notes: ['Annahme von Baum- und Strauchschnitt (Schredderplatz), Rasenschnitt, Bauschutt und Metallen.'],
    source_url: 'https://www.diemelstadt.de/buergerservice/umwelt-abfall/abfall/',
  }),
  // --- Round 6 ---
  L({
    kreis: '06635', city: 'Bad Wildungen', site: 'neue-muehle', name: 'Wertstoffhof Bad Wildungen',
    operator: 'Stadt Bad Wildungen', address: 'Neue Mühle 2 / Gilsarteich, 34537 Bad Wildungen', phone: '05621 701-0',
    hours: H('fr 14:00-17:00; sa 10:00-15:00'), appointment: 'none',
    hours_note: 'Ganzjährig geöffnet, außer an Feiertagen.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: 'https://www.bad-wildungen.de/wertstoffhof-bad-wildungen/',
    access: 'Kostenfreie Sperrmüllabgabe nur für Bürger und Grundstücksbesitzer der Stadt Bad Wildungen mit Nachweis; keine gewerbliche Annahme.',
    limits: 'Sperrmüll in haushaltsüblicher Menge bis 3 m³; Einzelstücke max. 1,20 x 1,50 x 2,00 m und 50 kg. Altmetall nur zusammen mit Sperrmüll, bis 50 kg. Ast- und Baumschnitt 5-50 cm Stammdurchmesser, max. 3 m lang.',
    fees: [
      { item: 'Sperrmüll und Altmetall (Kleinmengen)', price: 'kostenfrei' },
      { item: 'Verholzter Ast- und Baumschnitt, Weihnachtsbäume', price: 'kostenfrei' },
      { item: 'Strauch- und Grünschnitt, Gras, Laub: Kofferraumladung / Autoanhänger', price: '5,00 € / 10,00 € pauschal' },
    ],
    fees_source_url: 'https://www.bad-wildungen.de/wertstoffhof-bad-wildungen/',
    notes: [
      'Annahme von Sperrmüll, Altmetall, tragbaren Altkleidern (in Säcken) sowie Ast-, Baum-, Strauch- und Grünschnitt.',
      'Keine Annahme von Elektrogeräten, Bauschutt, Baustellenabfällen, Altholz, Reifen, Sondermüll, Papier und Glas.',
    ],
    accepts: A({ 'grof-restafval': 'kostenfrei (bis 3 m³)', metaal: 'kostenfrei (bis 50 kg)', textiel: 'tragbar, in Säcken', tuinafval: 'Ast- und Baumschnitt kostenfrei; Strauch-/Grünschnitt 5,00 € Kofferraum, 10,00 € Anhänger' }),
    not_accepted: ['elektrisch', 'puin', 'bouw-sloopafval', 'hout', 'banden', 'kca', 'papier', 'glas'], holidays: 'closed', none: ['payment'],
    source_url: 'https://www.bad-wildungen.de/wertstoffhof-bad-wildungen/',
    checked_at: '2026-12-18',
  }),
  L({
    kreis: '06635', city: 'Volkmarsen', site: 'alte-ziegelei', name: 'Schredderplatz/Containerplatz Volkmarsen',
    operator: 'Zweckverband Kommunale Betriebe Nordwaldeck (KBN)', address: 'Steinweg (Alte Ziegelei), Volkmarsen',
    hours: H('fr 15:00-18:00; sa 09:00-14:00'), appointment: 'none',
    access: 'Für Einwohner von Bad Arolsen und Volkmarsen.',
    fees: [
      { item: 'Hausmüll (zusätzlich zur Abfuhr) und Sperrmüll aus privaten Haushalten', price: '10,00 € je angefangene 50 kg' },
      { item: 'Schredderbarer Baum- und Strauchschnitt', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.zv-kbn.de/de/optigov/dienstleistung/39',
    notes: ['Annahme von Hausmüll, Sperrmüll, Baum- und Astschnitt, Obstbaumschnitt, Laub, Rasenschnitt und Vertikutiergut.'],
    accepts: A({ restafval: '10,00 € je angefangene 50 kg', 'grof-restafval': '10,00 € je angefangene 50 kg', tuinafval: 'kostenlos (schredderbar)' }),
    source_url: 'https://www.zv-kbn.de/de/optigov/dienstleistung/39',
    checked_at: '2026-12-18',
  }),
  L({
    kreis: '06635', city: 'Haina (Kloster)', district: 'Löhlbach', site: 'deponie-loehlbach', name: 'Deponie Löhlbach (Bauschutt und Grünschnitt)',
    operator: 'Gemeinde Haina (Kloster)', address: 'Deponie Löhlbach, Haina (Kloster)-Löhlbach',
    hours: H('mi 14:00-17:00; sa 08:00-12:00'), appointment: 'none',
    hours_note: 'In den Wintermonaten geschlossen; erster Öffnungstag 2026 war Samstag, 14.03.2026.',
    limits: 'Bauschutt bis 3 m³. Kein Porenbeton (z. B. Ytong) und keine Rigipsplatten.',
    fees: [
      { item: 'Bauschutt-Kleinmengen', price: '40,00 € je 0,5 m³' },
      { item: 'Baum- und Strauchschnitt, Rasenschnitt', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.haina.de/seite/276887/abfallwirtschaft.html',
    notes: ['Annahme von Bauschutt-Kleinmengen, Baum- und Strauchschnitt sowie Rasenschnitt.'],
    accepts: A({ puin: '40,00 € je 0,5 m³ (bis 3 m³)', tuinafval: 'kostenlos' }), not_accepted: ['gips'],
    source_url: 'https://www.haina.de/seite/276887/abfallwirtschaft.html',
    checked_at: '2026-12-18',
    verify: '[quelle] haina.de (Saison 2026): Mi 14-17, Sa 8-12 Uhr; Abfallkalender 2027 (https://daten.verwaltungsportal.de/dateien/service/4/3/7/4/3/Abfallkalender_2027.pdf): nur Sa 8-13 Uhr, in den Wintermonaten geschlossen. Saisonbeginn 2027 offen.',
  }),
  L({
    kreis: '06635', city: 'Battenberg (Eder)', site: 'auf-dem-kreutz', name: 'Erddeponie und Containerplatz „Auf dem Kreutz“',
    operator: 'Stadt Battenberg (Eder)', address: 'Auf dem Kreutz, Battenberg (Eder)',
    hours: H('sa 12:30-15:30'), appointment: 'none',
    alt_hours: [{ label: '1. April bis 30. September (zusätzlich donnerstags)', hours: H('do 18:00-19:00; sa 12:30-15:30'), period: { from: '04-01', to: '09-30' } }],
    hours_note: 'Derzeit wegen Umbau geschlossen; Wiedereröffnung für das 1. Quartal 2027 geplant.',
    access: 'Keine gewerblichen Anlieferungen.',
    limits: 'Bauschutt nur vorsortiert. Kein Erdaushub.',
    fees: [
      { item: 'Bauschutt', price: '40,00 € je angefangenem halben m³' },
      { item: 'Baum-, Strauch- und Grasschnitt', price: '15,00 € je angefangenem m³; Kleinstmengen bis 0,5 m³: 5,00 €' },
    ],
    fees_source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    notes: ['Annahme von sortenreinem und gemischtem Bauschutt sowie Baustellenmischabfällen (Folien, Kunststoffe, PVC, Steingut, Gipskartonplatten, Fenster mit Glas).'],
    accepts: A({ puin: '40,00 € je angefangenem halben m³', 'bouw-sloopafval': '40,00 € je angefangenem halben m³', tuinafval: '15,00 € je angefangenem m³; bis 0,5 m³ 5,00 €' }), not_accepted: ['grond'],
    source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    checked_at: '2026-12-18',
    verify: '[neu] Containerplatz laut Stadt wegen Umbau geschlossen; Wiedereröffnung für das 1. Quartal 2027 geplant, Datum offen.',
  }),
  L({
    kreis: '06635', city: 'Battenberg (Eder)', district: 'Dodenau', site: 'containerplatz-dodenau', name: 'Containerplatz Dodenau (Bauschutt)',
    operator: 'Stadt Battenberg (Eder)', address: 'Containerplatz im Stadtteil Dodenau, Battenberg (Eder)-Dodenau', phone: '0171 6430045',
    hours: H(''), appointment: 'required',
    hours_note: 'Nur nach telefonischer Absprache mit Herrn Graw (werktags 15:00-19:00 Uhr erreichbar).',
    access: 'Keine gewerblichen Anlieferungen.',
    limits: 'Bauschutt nur vorsortiert.',
    fees: [{ item: 'Bauschutt', price: '40,00 € je angefangenem halben m³' }],
    fees_source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    notes: ['Annahme von sortenreinem und verunreinigtem Bauschutt sowie Baustellenmischabfällen.'],
    accepts: A({ puin: '40,00 € je angefangenem halben m³', 'bouw-sloopafval': '40,00 € je angefangenem halben m³' }),
    source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    checked_at: '2026-12-18',
  }),
  L({
    kreis: '06635', city: 'Battenberg (Eder)', district: 'Frohnhausen', site: 'containerplatz-frohnhausen', name: 'Containerplatz Frohnhausen (Bauschutt)',
    operator: 'Stadt Battenberg (Eder)', address: 'Containerplatz im Stadtteil Frohnhausen, Battenberg (Eder)-Frohnhausen', phone: '06452 8204',
    hours: H(''), appointment: 'required',
    hours_note: 'Nur nach telefonischer Absprache mit Herrn Gerhard Müller.',
    access: 'Keine gewerblichen Anlieferungen.',
    fees: [{ item: 'Bauschutt', price: '40,00 € je angefangenem halben m³' }],
    fees_source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    notes: ['Nur Annahme von gemischtem Bauschutt (auch verunreinigt mit Erde, Porenbeton, Gipsputz, Fliesen, Mörtel).'],
    accepts: A({ puin: '40,00 € je angefangenem halben m³ (gemischt)' }),
    source_url: 'https://www.battenberg-eder.de/dienstleistung/anzeigen/id/6564/containerplaetze_und_-deponien-_unterhaltung_und_errichtung.html',
    checked_at: '2026-12-18',
  }),
];
