import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Traunstein: 25 kommunale + 9 private Wertstoffhöfe. Addresses from the Landkreis list
// "Wertstoffhöfe im Landkreis Traunstein" (Wertstoffhof-Angebot, also printed in the Abfuhrkalender 2026),
// hours from the Gemeinde (or operator) pages.
const LIST = 'https://www.schleching.de/storage/sites/4/2023/11/Wertstoffhof.pdf';
const W = (o) => L({ kreis: '09189', appointment: 'none', checked_at: '2026-12-16', ...o });
const RECS = [
  W({
    city: 'Engelsberg', site: 'emertshamer-strasse', name: 'Wertstoffhof Engelsberg', operator: 'Gemeinde Engelsberg',
    address: 'Emertshamer Str. 1, Engelsberg', phone: '08634 688023',
    hours: H('mi 09:00-12:00; fr 14:00-17:00; sa 09:00-12:30'),
    alt_hours: [{ label: 'Winter (1. November bis 31. März)', hours: H('mi 09:00-12:00; fr 14:00-17:00; sa 09:00-12:00'), period: { from: '11-01', to: '03-31' } }],
    hours_note: 'Von April bis Oktober mittwochs zusätzlich 17:30-18:30 Uhr nur Grüngut.',
    source_url: 'https://www.engelsberg.de/gemeinde-politik/aussendienststellen/wertstoffhof/',
  }),
  W({
    city: 'Fridolfing', district: 'Strohhof', site: 'muehlfeld', name: 'Wertstoffhof Fridolfing', operator: 'Gemeinde Fridolfing',
    address: 'Mühlfeld 6, Strohhof, Fridolfing',
    hours: H('mi 09:00-12:00; fr 09:00-12:00,14:00-17:00; sa 09:00-12:00'),
    source_url: 'https://www.fridolfing.de/bauhof-wertstoffhof-fridolfing',
  }),
  W({
    city: 'Grabenstätt', site: 'gewerbestrasse', name: 'Wertstoffhof Grabenstätt', operator: 'Gemeinde Grabenstätt',
    address: 'Gewerbestraße 21, 83355 Grabenstätt',
    hours: H('di 14:00-17:00; mi 09:00-12:00; fr 14:00-18:00; sa 08:00-12:00'),
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://www.grabenstaett.de/rathaus-service/ver-und-entsorgung/abfall-und-wertstoffe',
    source_url: 'https://www.grabenstaett.de/rathaus-service/ver-und-entsorgung/abfall-und-wertstoffe',
  }),
  W({
    city: 'Grassau', site: 'achental', name: 'Wertstoffhof Achental', operator: 'Schaumaier (für die Gemeinden Grassau, Marquartstein und Staudach-Egerndach)',
    address: 'Eichelreuth 8, 83224 Grassau',
    hours: H('mo 07:30-18:00; mi-fr 07:30-18:00; sa 08:00-13:00'),
    access: 'Gemeinsamer Wertstoffhof für die Bürger von Grassau, Marquartstein und Staudach-Egerndach.',
    fees: [{ item: 'Grüngut bis 2 m³ im Monat', price: 'kostenlos' }],
    fees_source_url: 'https://www.schaumaier.de/standorte/wertstoffhof-achental',
    source_url: 'https://www.grassau.de/abfall',
  }),
  W({
    city: 'Kirchanschöring', site: 'leobendorfer-strasse', name: 'Wertstoffhof Kirchanschöring', operator: 'Gemeinde Kirchanschöring',
    address: 'Leobendorfer Str. 21, Kirchanschöring',
    hours: H('di 17:00-20:00; fr 15:00-19:00; sa 08:00-12:00'),
    source_url: 'https://www.kirchanschoering.de/rathaus-politik/ver-und-entsorgung/abfall-und-wertstoffe',
  }),
  W({
    city: 'Palling', site: 'feichtner-strasse', name: 'Wertstoffhof Palling', operator: 'Gemeinde Palling',
    address: 'Feichtner Str. 25, Palling',
    hours: H('mi 15:00-18:00; fr 14:00-18:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'November bis April', hours: H('mi 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00'), period: { from: '11-01', to: '04-30' } }],
    source_url: 'https://www.palling.de/rathaus-service/infos-und-ortsrecht/abfallentsorgung/wertstoffhof',
  }),
  W({
    city: 'Petting', site: 'hinterpoint', name: 'Wertstoffhof Petting', operator: 'Gemeinde Petting',
    address: 'Hinterpoint 3, Petting', phone: '08686 8162',
    hours: H('mi 10:00-12:00; fr 14:00-17:00; sa 08:00-12:00'),
    source_url: 'https://www.gemeinde-petting.de/einrichtungen/bauhof-wertstoffhof/',
  }),
  W({
    city: 'Ruhpolding', site: 'seehauser-strasse', name: 'Wertstoffhof Ruhpolding', operator: 'Gemeinde Ruhpolding',
    address: 'Seehauser Straße 43, Gewerbegebiet Gastager, Ruhpolding',
    hours: H('di 09:00-18:00; mi 08:00-12:00; do 13:00-18:00; fr 08:00-17:00; sa 08:00-12:00'),
    hours_note: 'Im Gewerbegebiet Gastager hinter den Autohäusern.',
    exceptions: X({ '2026-12-21': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 }),
    exceptions_source_url: 'https://www.ruhpolding-rathaus.de/wertstoffhof',
    source_url: 'https://www.ruhpolding-rathaus.de/wertstoffhof',
  }),
  W({
    city: 'Schnaitsee', district: 'Rumering', site: 'rumering', name: 'Wertstoffhof Schnaitsee', operator: 'Gemeinde Schnaitsee',
    address: 'Gewerbestraße 2, 83530 Schnaitsee',
    hours: H('mi 08:30-12:00; fr 08:30-12:00,14:30-17:30; sa 08:30-12:00'),
    source_url: 'https://www.schnaitsee.de/buergerservice-und-politik/ver-und-entsorgung/abfall-und-wertstoffe',
  }),
  W({
    city: 'Seeon-Seebruck', district: 'Truchtlaching', site: 'truchtlaching', name: 'Wertstoffhof Truchtlaching', operator: 'Gemeinde Seeon-Seebruck',
    address: 'Chiemseestraße 16, 83376 Truchtlaching',
    hours: H('mo 10:00-12:00; fr 15:00-18:00; sa 09:00-12:00'),
    hours_note: 'An Feiertagen geschlossen.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://www.seeon-seebruck-rathaus.de/wertstoffhof',
    source_url: 'https://www.seeon-seebruck-rathaus.de/wertstoffhof',
  }),
  W({
    city: 'Surberg', district: 'Lauter', site: 'lauter', name: 'Bau- und Wertstoffhof Lauter', operator: 'Gemeinde Surberg',
    address: 'Zeller Str. 10, Lauter, Surberg',
    hours: H('do 15:00-17:00; fr 13:00-17:00; sa 08:00-12:00'),
    source_url: 'https://www.gemeinde-surberg.de/buergerservice-und-politik/ver-und-entsorgung/abfall-und-wertstoffe',
  }),
  W({
    city: 'Tacherting', site: 'roemerstrasse', name: 'Wertstoffhof Tacherting', operator: 'Gemeinde Tacherting',
    address: 'Römerstr. 18, 83342 Tacherting', phone: '08621 3796',
    hours: H('mi 08:00-12:00; fr 08:00-12:00,14:00-18:00; sa 08:00-12:00'),
    source_url: 'https://www.tacherting.de/Wertstoffhof-und-sammelstellen.n102.html',
  }),
  W({
    city: 'Taching am See', district: 'Tengling', site: 'tengling', name: 'Wertstoffhof Tengling', operator: 'Gemeinde Taching am See',
    address: 'Hennhart 6, Tengling, Taching am See',
    hours: H('fr 13:00-17:00'),
    hours_note: 'Hinter dem Feuerwehrhaus/Dorfladen.',
    source_url: 'https://www.taching.de/einrichtungen/gemeindliche-infrastruktur/wertstoffhof',
  }),
  W({
    city: 'Traunreut', site: 'kolpingstrasse', name: 'Wertstoffhof Traunreut', operator: 'Remondis',
    address: 'Kolpingstr. 5, Traunreut', phone: '08664 98850',
    hours: H('mo 08:00-12:00,13:00-15:00; di 08:00-12:00,13:00-16:00; mi 08:00-12:00; do 08:00-12:00,13:00-16:00; fr 08:00-12:00,13:00-18:00; sa 08:00-13:00'),
    source_url: 'https://www.traunreut.de/leben-in-traunreut/ver-und-entsorgung/abfallentsorgung/',
  }),
  W({
    city: 'Traunstein', site: 'scheibenstrasse', name: 'Städtischer Wertstoffhof Traunstein', operator: 'Stadt Traunstein',
    address: 'Scheibenstraße 31, 83278 Traunstein',
    hours: H('mo,mi,fr 07:00-18:00; sa 07:00-12:00'),
    source_url: 'https://www.traunstein.de/Stadt-B%C3%BCrger/%C3%84mter-und-Dienststellen/Telefonliste/St%C3%A4dtischer-Wertstoffhof.php?ModID=9&FID=4380.528.1',
  }),
  W({
    city: 'Traunstein', site: 'schaumaier-industriestrasse', name: 'Schaumaier Wertstoffzentrum Traunstein', operator: 'Schaumaier',
    address: 'Industriestraße 24, 83278 Traunstein', phone: '0861 16686-0',
    hours: H('mo-fr 07:30-17:00; sa 08:00-13:00'),
    notes: ['Privater Wertstoffhof in der Liste des Landkreises; am selben Standort Annahmestelle für Sonderstoffe (Sonderstoff Süd GmbH).'],
    source_url: 'https://www.schaumaier.de/standorte/recyclinghof-traunstein',
  }),
  W({
    city: 'Trostberg', site: 'soeldenhofstrasse', name: 'Wertstoffhof Trostberg', operator: 'Veolia Umweltservice GmbH',
    address: 'Söldenhofstr. 17, Trostberg', phone: '08621 806190',
    hours: H('mo,mi,fr 08:00-18:00; sa 08:00-12:00'),
    hours_note: 'Annahmeschluss für Wertstoffe 17:45 Uhr.',
    fees: [{ item: 'Graue Müllsäcke', price: '€ 3,00' }],
    fees_source_url: 'https://www.trostberg.de/stadt-buerger/versorgung-entsorgung/abfallentsorgung/',
    source_url: 'https://www.trostberg.de/stadt-buerger/versorgung-entsorgung/abfallentsorgung/',
  }),
  W({
    city: 'Übersee', site: 'waldweg', name: 'Wertstoffhof Übersee', operator: 'Gemeinde Übersee',
    address: 'Waldweg 32, Übersee',
    hours: H('di 14:00-17:00; mi 09:00-12:00,14:00-17:00; fr 09:00-12:00,13:00-17:00; sa 09:00-13:00'),
    hours_note: 'Geschlossen an Sonn- und Feiertagen, am 24.12., 31.12. und am Faschingsdienstag.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
    exceptions_source_url: 'https://www.uebersee.com/rathaus-service/ver-und-entsorgung/abfallentsorgung',
    source_url: 'https://www.uebersee.com/rathaus-service/ver-und-entsorgung/abfallentsorgung',
  }),
  W({
    city: 'Vachendorf', site: 'am-schwimmbad', name: 'Wertstoffhof Vachendorf', operator: 'Gemeinde Vachendorf',
    address: 'Am Schwimmbad, Vachendorf',
    hours: H('mi 14:00-17:00; fr 14:00-17:00; sa 09:00-13:00'),
    source_url: 'https://www.vachendorf.de/ver-entsorgung',
  }),
  W({
    city: 'Waging am See', site: 'am-hoellenbach', name: 'Wertstoffhof Waging am See', operator: 'Markt Waging am See',
    address: 'Am Höllenbach 17, Waging am See', phone: '08681 45385',
    hours: H('di 14:00-17:00; fr 14:00-17:00; sa 08:00-12:00'),
    source_url: 'https://www.waging.de/unsere-gemeinde/gemeindliche-einrichtungen/wertstoffhof',
    verify: `[quelle] Hausnummer: Gemeindeseite "Am Höllenbach 17", Landkreisliste (${LIST}) "Am Höllenbach 21"; keine neuere Quelle.`,
  }),
  W({
    city: 'Wonneberg', site: 'am-sportplatz', name: 'Wertstoffhof Wonneberg', operator: 'Gemeinde Wonneberg',
    address: 'Am Sportplatz (beim Mooshäusl), Wonneberg',
    hours: H('sa 08:00-12:00'),
    alt_hours: [{ label: 'Mai bis September', hours: H('mi 18:00-19:00; sa 08:00-12:00'), period: { from: '05-01', to: '09-30' } }],
    limits: 'Nur haushaltsübliche Mengen; Wertstoffe sortenrein, sauber und trocken.',
    source_url: 'https://www.wonneberg.de/gemeindemenue/einrichtungen/wertstoffhof.html',
  }),
  W({
    city: 'Bergen', site: 'grabenstaetter-strasse', name: 'Wertstoffhof Bergen', operator: 'Gemeinde Bergen',
    address: 'Grabenstätter Straße 30, Bergen',
    hours: H('mi 13:00-17:00; fr 13:00-17:00; sa 09:00-12:00'),
    hours_note: 'Nach dem gemeindlichen Friedhof in den Achenstauden; Grabenstätter Straße 30 ist die Navigationsadresse. Häckselplatz daneben zu denselben Zeiten.',
    source_url: 'https://www.bergen-chiemgau.de/abfallwirtschaft',
  }),
  W({
    city: 'Chieming', district: 'Egerer', site: 'engfeldstrasse', name: 'Wertstoffhof Chieming', operator: 'Remondis',
    address: 'Engfeldstraße 5, Gewerbegebiet Egerer, 83339 Chieming', phone: '08664 9885-0',
    hours: H('mo 08:00-18:00; mi 13:00-18:00; fr 08:00-18:00; sa 08:00-12:00'),
    notes: ['Wertstoffhof und Grüngutentsorgung, betrieben von der Firma Remondis.'],
    source_url: 'https://www.chieming.de/buergerservice-politik/ver-und-entsorgung/abfall-wertstoffe-und-wiederverwendung',
  }),
  W({
    city: 'Inzell', site: 'see', name: 'Wertstoffhof Inzell', operator: 'Mayertrans',
    address: 'See 12, 83334 Inzell',
    hours: H('di 09:00-12:00; mi 12:00-18:00; fr 12:00-18:00; sa 08:00-12:00'),
    rules: [R('12:00-18:00', { dates: ['2026-12-22', '2026-12-29'], label: 'Weihnachtsöffnung' })],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-05': 0, '2027-01-06': 0 }),
    exceptions_source_url: 'https://www.gemeindeverwaltung-inzell.de/nachrichten/artikel/oeffnungszeiten-des-wertstoffhofes-ueber-weihnachten-neujahr',
    hours_note: 'Regulär dienstags 9:00–12:00 Uhr; laut Weihnachtsplan der Gemeinde am 22.12. und 29.12.2026 ausnahmsweise 9:00–18:00 Uhr. Ab 07.01.2027 wieder reguläre Zeiten.',
    source_url: 'https://www.mayertrans.de/', checked_at: '2026-12-18',
  }),
  W({
    city: 'Kienberg', site: 'schnaitseer-strasse', name: 'Wertstoffhof Kienberg', operator: 'Gemeinde Kienberg',
    address: 'Schnaitseer Str. 23, 83361 Kienberg',
    hours: H('di 16:00-18:00; fr 14:00-17:00; sa 08:00-12:00'),
    source_url: 'https://www.vg-obing.de/oeffnungszeiten/',
  }),
  W({
    city: 'Obing', site: 'fabrikstrasse', name: 'Wertstoffhof Obing', operator: 'Schaumaier',
    address: 'Fabrikstraße 4, 83119 Obing',
    hours: H('mo 08:00-17:00; mi 08:00-17:00; do,fr 08:00-18:00; sa 08:00-13:00'),
    // Address confirmed 2026-12-18: VG Obing and the Landkreis Giftmobil-Merkblatt 2026
    // (https://www.traunstein.com/assets/abfallwirtschaft/merkblatt-giftmobil2026.pdf) both give Fabrikstraße 4;
    // only the older Landkreis list (11/2025) still has Lohenfeld 13.
    source_url: 'https://www.vg-obing.de/oeffnungszeiten/', checked_at: '2026-12-18',
  }),
  W({
    city: 'Pittenhart', site: 'strassberg', name: 'Wertstoffhof Pittenhart', operator: 'Gemeinde Pittenhart',
    address: 'Straßberg 10, 83132 Pittenhart',
    hours: H('di 13:00-17:00; fr 13:00-17:00; sa 08:00-13:00'),
    source_url: 'https://www.vg-obing.de/oeffnungszeiten/',
  }),
  W({
    city: 'Reit im Winkl', site: 'loferaustrasse', name: 'Wertstoffhof Reit im Winkl', operator: 'Gemeinde Reit im Winkl',
    address: 'Loferaustraße 19, 83242 Reit im Winkl', phone: '08640 1657',
    hours: H('di-fr 13:00-17:00; sa 09:00-12:00'),
    hours_note: 'An Feiertagen geschlossen. Sonderzeiten: 24.12. und 31.12.2026 09:00-12:00 Uhr, Montag 28.12.2026 13:00-17:00 Uhr.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-06': 0 }),
    exceptions_source_url: 'https://www.reitimwinkl.de/wertstoffhof',
    source_url: 'https://www.reitimwinkl.de/wertstoffhof',
  }),
  W({
    city: 'Schleching', site: 'kampenwandstrasse', name: 'Wertstoffhof Schleching', operator: 'Gemeinde Schleching',
    address: 'Kampenwandstr. 13, 83259 Schleching', phone: '08649 226',
    hours: H('mo 13:00-15:00; fr 13:00-16:00; sa 09:00-12:00'),
    source_url: 'https://www.schleching.de/ort/wertstoffhof-schleching/',
  }),
  W({
    city: 'Siegsdorf', site: 'am-hochgatter', name: 'Wertstoffhof Siegsdorf', operator: 'Gemeinde Siegsdorf',
    address: 'Am Hochgatter 1, 83313 Siegsdorf', phone: '08662 12006',
    hours: H('mo,mi,fr 07:30-18:30; sa 07:30-13:30'),
    access: 'Nur für Bürger der Gemeinde Siegsdorf. Gewerbliche Anlieferungen nur montags und mittwochs.',
    limits: 'Höchstens 1/4 m³ (Pkw-Kofferraum) pro Anlieferung, auch für Kleingewerbe.',
    source_url: 'https://www.rathaus-siegsdorf.de/buergerservice-politik/ver-und-entsorgung/abfallentsorgung',
  }),
  W({
    city: 'Tittmoning', district: 'Mayerhofen', site: 'muehlbachstrasse', name: 'Wertstoffhof Tittmoning', operator: 'Wallisch & Strasser',
    address: 'Mühlbachstraße 5, 84529 Tittmoning/Mayerhofen', phone: '08683 519',
    hours: H('mo-fr 09:00-12:00,13:00-16:00; sa 09:00-12:00'),
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.wallisch-strasser.de/de/willkommen',
    fees: [{ item: 'Altpapier, Schrott, Altkleider, Elektroschrott', price: 'kostenlos' }, { item: 'Bauschutt bis 0,5 m³ pro Monat', price: 'kostenlos' }, { item: 'Grüngut bis 2 m³ pro Monat', price: 'kostenlos' }],
    fees_source_url: 'https://www.wallisch-strasser.de/de/privatkunden',
    source_url: 'https://www.wallisch-strasser.de/de/willkommen',
  }),
  W({
    city: 'Unterwössen', site: 'streichenweg', name: 'Wertstoffhof Unterwössen', operator: 'Gemeinde Unterwössen',
    address: 'Streichenweg 22, 83246 Unterwössen',
    hours: H('mo 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    hours_note: 'Am Streichenweg neben den Tennisplätzen.',
    source_url: 'https://www.unterwoessen.de/buergerservice/abfallwirtschaft/wertstoffhof/',
  }),
  W({
    city: 'Unterwössen', district: 'Oberwössen', site: 'oberwoessen', name: 'Wertstoffhof Oberwössen', operator: 'Gemeinde Unterwössen',
    address: 'Taubenseestr., 83246 Oberwössen',
    hours: H('di 13:00-17:00; fr 13:00-17:00; sa 09:00-12:00'),
    hours_note: 'An der Taubenseestraße neben der Moosbachbrücke.',
    source_url: 'https://www.unterwoessen.de/buergerservice/abfallwirtschaft/wertstoffhof/',
  }),
  W({
    city: 'Altenmarkt a.d. Alz', site: 'trostberger-strasse', name: 'Wertstoffhof Altenmarkt', operator: 'Gemeinde Altenmarkt a.d. Alz',
    address: 'Trostberger Straße 13, 83352 Altenmarkt a.d. Alz', phone: '08621 1536', checked_at: '2026-12-18',
    hours: H('mo,di 16:00-18:00; mi 10:00-12:00; fr 16:00-18:00; sa 10:00-12:00'),
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 }),
    exceptions_source_url: 'https://www.altenmarkt.de/',
    hours_note: 'Vom 24.12.2026 bis 03.01.2027 und am 06.01.2027 geschlossen.',
    source_url: 'https://www.altenmarkt.de/buergerservice/wichtige-adressen',
  }),
];
// Round 8 (2026-12-18). Accepted lists only where the Hof's own source page lists them (Gemeinde or operator page);
// large electrical appliances, cooling devices and PV modules per the LRA sheet "Entsorgung von Elektroaltgeräten" for the Höfe it names.
// The other Gemeinde pages give hours only; their accepts stay open (no Landkreis-wide list is published as text).
const ELEKTRO = 'https://www.traunstein.com/assets/abfallwirtschaft/sammelgruppenuebersicht-elektro.pdf';
const BIG = ['Chieming|engfeldstrasse', 'Traunreut|kolpingstrasse', 'Traunstein|schaumaier-industriestrasse', 'Grassau|achental', 'Obing|fabrikstrasse', 'Tittmoning|muehlbachstrasse', 'Trostberg|soeldenhofstrasse'];
const ACC = {
  'Grabenstätt|gewerbestrasse': { papier: 'Kartons zerlegt', puin: 'haushaltsübliche Mengen', elektrisch: 'bis 50 cm', piepschuim: 'nur sauberes weißes Verpackungsstyropor', pmd: 'Alu, Weißblech, Kunststoffflaschen, Verbund- und Leichtverpackungen',
    folie: '', 'harde-kunststof': 'Hartplastik, Mischkunststoffe', glas: '', vlakglas: '', tuinafval: 'haushaltsübliche Mengen', lampen: 'LED-, Leuchtstoff-, Energiespar- und Entladungslampen',
    batterijen: 'Haushaltsbatterien und Akkus, keine E-Bike- oder Autobatterien', textiel: 'Altkleidercontainer' },
  'Palling|feichtner-strasse': { pmd: 'Alu, Becher, Schalen, Flaschen, Kanister, Papierverbund, Weißblech', batterijen: '', puin: '', cd: '', frituurvet: 'Fette und Öle', folie: 'PE-Folien', glas: 'Grün-, Braun- und Weißglas',
    tuinafval: 'Grüngut und Häckselgut bis 0,5 m Länge', textiel: 'Kleider und Schuhe', kurk: '', lampen: 'haushaltsübliche Menge', papier: '', metaal: 'Schrott', piepschuim: '' },
  'Schnaitsee|rumering': { batterijen: '', puin: '', cd: '', frituurvet: 'Fettbox', pmd: 'Flaschen, Kanister, Becher, Schalen, Papierverbund, Weißblech', folie: '', glas: 'Grün-, Braun- und Weißglas', tuinafval: '',
    textiel: 'nur in Plastiksack verpackt', kurk: '', lampen: 'haushaltsübliche Menge', papier: '', metaal: 'Schrott', piepschuim: '' },
  'Seeon-Seebruck|truchtlaching': { tuinafval: '', papier: '', glas: '', vlakglas: '', frituurvet: 'Altfett und Öl', piepschuim: '', pmd: 'Tetrapak, Weißblech/Dosen, Alu', folie: '', metaal: 'Metallschrott', puin: '',
    batterijen: 'keine Industriebatterien wie E-Bike-Akkus', textiel: 'über das Rote Kreuz', lampen: 'Leuchtstoffröhren', elektrisch: 'bis 50 cm', 'harde-kunststof': 'Mischkunststoffe' },
  'Traunreut|kolpingstrasse': { frituurvet: 'Altfett', metaal: '', batterijen: '', cd: '', puin: '', elektrisch: 'Kleingeräte, IT-Geräte; Großgeräte laut Landratsamt', lampen: 'Energiesparlampen', glas: 'Hohlglas', tuinafval: 'ebenerdig',
    pmd: 'Leichtverpackungen', papier: '', 'harde-kunststof': 'sonstige Kunststoffe', 'grof-restafval': 'kostenpflichtig', hout: 'kostenpflichtig' },
  'Traunstein|schaumaier-industriestrasse': { frituurvet: '', textiel: '', pmd: 'Alu, Weißblech, Verbund- und sonstige Verpackungen, Flaschen bis 5 l', batterijen: '', puin: '0,5 m³ pro Monat frei', cd: '',
    elektrisch: 'Klein- und Großgeräte', lampen: 'Energiesparlampen, Neonröhren', vlakglas: 'kleine Mengen', glas: '', tuinafval: 'Freimenge pro Monat', 'harde-kunststof': 'Hartplastik', papier: '', folie: 'PE-Folien',
    metaal: 'Schrott', piepschuim: 'nur Verpackung', cartridges: 'Toner', hout: 'kostenpflichtig', banden: 'kostenpflichtig, mit oder ohne Felge', restafval: 'kostenpflichtig', kca: 'Sonderstoffe kostenpflichtig' },
  'Vachendorf|am-schwimmbad': { papier: '', glas: 'Hohlglas', metaal: '', elektrisch: 'Kleingeräte, IT-Geräte', lampen: 'Energiesparlampen', tuinafval: 'ebenerdig, Container', puin: '', batterijen: '', cd: '' },
  'Wonneberg|am-sportplatz': { glas: 'nach Farben getrennt', textiel: 'tragbare Straßenschuhe', papier: '', cd: 'nur unverpackt', tuinafval: 'kein Bio-Hausmüll', 'harde-kunststof': 'Becher, Schalen, Flaschen und Kanister aus PP/PS/PE',
    kurk: '', pmd: 'Papierverbunde, Alu, Weißblech', folie: 'PE-Folien', metaal: 'Schrott', elektrisch: 'IT-, Telekommunikations- und Unterhaltungsgeräte, Elektrowerkzeug' },
  'Siegsdorf|am-hochgatter': { tuinafval: 'Gartenabfälle', puin: 'Kleinmengen', papier: 'Kartonagen zusammengelegt', glas: 'nach Farben sortiert', textiel: 'Altkleider und Schuhe', folie: 'Weichplastik',
    piepschuim: '', pmd: 'Alu, Verpackungen mit dem Grünen Punkt, PET-Flaschen, Getränkekartons', metaal: 'Alteisen', kurk: 'Naturkork', elektrisch: 'Kleingeräte' },
  'Engelsberg|emertshamer-strasse': { tuinafval: 'mittwochs abends nur Grüngut' },
  'Trostberg|soeldenhofstrasse': { tuinafval: '' },
};
const PAGE_SRC = { 'Traunreut|kolpingstrasse': null };
const NOT = { 'Übersee|waldweg': ['elektrisch'], 'Traunstein|schaumaier-industriestrasse': [] };
const FEES = { 'Traunstein|schaumaier-industriestrasse': [
  { item: 'Altglas, Papier, Verpackungen, Elektrogeräte, Schrott, Batterien u. a.', price: 'kostenlos' },
  { item: 'Bauschutt / Grüngut über der monatlichen Freimenge, Altholz, Reifen, Müll, Sonderstoffe', price: 'kostenpflichtig (Betrag nicht angegeben)' }] };
const LIMITS = { 'Traunstein|schaumaier-industriestrasse': 'Bauschutt 0,5 m³ pro Monat frei; Grüngut laut Betreiberseite "2 m²" pro Monat frei.',
  'Grabenstätt|gewerbestrasse': 'Bauschutt und Grüngut nur in haushaltsüblichen Mengen; Elektrogeräte bis 50 cm.',
  'Siegsdorf|am-hochgatter': 'Bauschutt nur in Kleinmengen.' };
const ACCESS = { 'Siegsdorf|am-hochgatter': 'Anlieferungen von Gewerbebetrieben nur montags und mittwochs.' };
const HOL = { 'Übersee|waldweg': 'closed', 'Reit im Winkl|loferaustrasse': 'closed', 'Seeon-Seebruck|truchtlaching': 'closed', 'Grabenstätt|gewerbestrasse': 'closed' };
export default RECS.map((r) => {
  const key = r.city + '|' + r.site;
  const o = { checked_at: '2026-12-18' };
  let acc = ACC[key] ? { ...ACC[key] } : null;
  if (BIG.includes(key)) { acc = { ...(acc || {}), elektrisch: (acc && acc.elektrisch) || 'Klein- und Großgeräte', 'koel-vries': '', zonnepanelen: '' }; }
  if (acc) { o.accepts = A(acc); o.accepts_source_url = ACC[key] ? r.source_url : ELEKTRO; }
  if (NOT[key] && NOT[key].length) o.not_accepted = NOT[key];
  if (FEES[key]) { o.fees = FEES[key]; o.fees_source_url = r.source_url; }
  if (LIMITS[key]) o.limits = LIMITS[key];
  if (ACCESS[key]) o.access = ACCESS[key];
  if (HOL[key]) o.holidays = HOL[key];
  const m = { ...r, ...o };
  const empty = (k) => !m[k] || (Array.isArray(m[k]) && !m[k].length);
  m.none = ['fees', 'limits', 'payment', 'phone', 'access', 'exceptions', 'holidays'].filter(empty);
  return m;
});
