import { H, L, R, A } from '../lib.mjs';
// Landkreis Cham: 39 Wertstoffhöfe der Kreiswerke Cham (Abfallwirtschaft), one per Gemeinde.
// Round 8: accepts/fees from the Landkreis page, Infoblätter and the Gebühren- und Preisübersicht 2027; no Feiertags-/Weihnachtsregel published.
// Addresses, hours and accepted materials from the Landkreis page; coordinates from the Kreiswerke map (Google My Maps embedded in pwa.entsorgung-cham.de/wertstoffhof).
const src = 'https://www.landkreis-cham.de/breitband-kreiswerke/kreiswerke-cham/abfallwirtschaft/abfallverwertung/wertstoffhoefe/';
const BASE = 'Angenommen werden u. a. Altkleider, Altglas, Altmetall, Batterien, CDs/DVDs, Elektrogeräte, Getränkekartons, Kartonagen, Kunststoffe, Kühlgeräte, Speisefette und -öle, Toner.';
const GEB = 'https://www.landkreis-cham.de/breitband-kreiswerke/kreiswerke-cham/abfallwirtschaft/gebuehren-und-kosten/';
const SP = '7,90 € je angefangene 20 kg (Verwiegung vor Ort)';
const BS = '45,00 € je m³; unter 0,5 m³ pauschal 2,00 € je 10 Liter';
const RF = '4,00 € je Reifen (Gebührenmarke bei der Gemeinde oder am Wertstoffhof)';
// Accepted at all 39 Höfe (Landkreis page "Was kann ich bringen?" + Infoblätter of the Kreiswerke).
const ACC = {
  textiel: '', glas: '', metaal: '', batterijen: '', cd: '',
  elektrisch: 'kostenlos', lampen: 'nur Energiesparlampen und LED-Leuchtmittel (keine Leuchtstoffröhren)',
  pmd: '', papier: 'nur Kartonagen (Wellpappe); Papier über die Papiertonne', 'harde-kunststof': 'kostenlos',
  folie: 'nur saubere Verpackungsfolien', piepschuim: 'nur sauberes, weißes Styropor', 'koel-vries': 'nur haushaltsübliche Kühlgeräte',
  frituurvet: 'nur im Sammeleimer; erster Eimer (3 l) 1 €', cartridges: '',
};
const w = (city, site, address, hours, extras, lat, lng, more = {}) => {
  const x = extras || '';
  const accepts = A({ ...ACC,
    ...(x.includes('Grüngut') ? { tuinafval: 'Baum- und Strauchschnitt, Gartenabfälle' } : {}),
    ...(x.includes('Bauschutt') ? { puin: `Kleinmengen bis 1 m³; ${BS}` + (city === 'Chamerau' ? '; nur für Gemeindebürger' : '') } : {}),
    ...(x.includes('Flachglas') ? { vlakglas: 'kostenlos' } : {}),
    ...(x.includes('Sperrmüll') ? { 'grof-restafval': SP } : {}),
    ...(x.includes('Altreifen') ? { banden: `nur Pkw-Reifen ohne Felgen; ${RF}` } : {}),
    ...(more.extraAccepts || {}) });
  const fees = [
    { item: 'Wertstoffe, Elektrogeräte, Flachglas, Konsumkunststoffe', price: 'kostenlos' },
    ...(x.includes('Sperrmüll') ? [{ item: 'Sperrmüll', price: SP }] : []),
    ...(x.includes('Bauschutt') ? [{ item: 'Bauschutt (unbelastet, Kleinmengen)', price: BS }] : []),
    ...(x.includes('Altreifen') ? [{ item: 'Altreifen (Pkw, ohne Felgen)', price: RF }] : []),
    { item: 'Speisefette-Sammeleimer (erster Eimer)', price: '1 €' },
  ];
  const { extraAccepts, ...rest } = more;
  return L({
    kreis: '09372', city, site, name: `Wertstoffhof ${city}`, operator: 'Kreiswerke Cham',
    address, hours: H(hours),
    notes: [BASE, ...(extras ? [`Zusätzlich: ${extras}.`] : [])],
    accepts, accepts_source_url: src,
    not_accepted: city === 'Cham' ? ['asbest'] : ['gips', 'mineralwolle', 'asbest'],
    fees, fees_year: 2027, fees_source_url: GEB,
    limits: 'Nur haushaltsübliche Mengen; Bauschutt nur Kleinmengen bis 1 m³ (größere Mengen vorab mit der Abfallberatung klären); Altreifen nur Pkw-Reifen ohne Felgen.',
    access: 'Wertstoffhof der Kreiswerke Cham für den Landkreis; Verkaufsverpackungen aus Haushalt und Gewerbe. Wertstoffe sauber und sortiert anliefern, Anweisungen des Personals beachten.',
    appointment: 'none', phone: '+49 9971 78-569',
    none: ['payment', 'exceptions', 'holidays'],
    lat, lng, source_url: src, checked_at: '2026-12-18', ...rest,
  });
};
const G = 'Grüngut und Baumschnitt';
export default [
  w('Arnschwang', 'further-strasse', 'Further Straße 23, 93473 Arnschwang', 'fr 13:00-17:00; sa 08:00-12:00', G, 49.275713, 12.818237,
    { hours_note: 'Sommeröffnungszeiten.', alt_hours: [{ label: 'Winter', hours: H('fr 12:00-16:00; sa 08:00-12:00'), period: { wintertime: true, offset_days: 0 } }],
      checked_at: '2026-12-18',
      verify: '[quelle] Landkreis Cham und Bürgerpost der Gemeinde Arnschwang nennen nur „Sommer“/„Winter“ ohne Datum; Wechsel zur Zeitumstellung angenommen.' }),
  w('Arrach', 'gewerbepark', 'Gewerbepark 2, 93474 Arrach', 'mo 15:00-17:00; mi 15:00-18:00; sa 09:00-12:00', `Bauschutt, ${G}`, 49.197826, 12.999752),
  w('Bad Kötzting', 'arnbrucker-strasse', 'Arnbrucker Straße 34, 93444 Bad Kötzting', 'di 14:00-18:00; do 08:00-12:00; fr 14:00-18:00; sa 08:00-12:00', `Bauschutt, Flachglas, ${G}, Sperrmüll`, 49.164762, 12.869107),
  w('Blaibach', 'weiherwiesenweg', 'Weiherwiesenweg 3, 93476 Blaibach', 'mi 13:00-17:00; sa 08:00-12:00', `${G}, Altreifen`, 49.164885, 12.800402),
  w('Cham', 'mittelweg', 'Mittelweg 15-17, 93413 Cham', 'di 08:00-12:00; mi 08:00-12:00,13:00-17:00; do 08:00-12:00; fr 08:00-12:00,13:00-16:00; sa 08:00-12:00', 'Bauschutt, Flachglas', 49.201589, 12.664758,
    { notes: [BASE, 'Zusätzlich: Bauschutt, Flachglas.', 'Problemmüll-Sammelstelle am Wertstoffhof nur an einzelnen Terminen (2027: 13.01., 07.04., 12.05., 04.06., 21.07., 05.11., 15.12., jeweils ab 13 Uhr) und nur nach Terminvereinbarung (09971 78-497 oder 78-864).'],
      hazardous: true, extraAccepts: { kca: 'nur an den Terminen der Problemmüllsammelstelle nach Terminvereinbarung; Gebühr je nach Abfallart über der Freimenge', altolie: '1,00 € je kg (Problemmüllsammelstelle)' } }),
  w('Chamerau', 'schulstrasse', 'Schulstraße 12, 93466 Chamerau', 'mi 14:00-16:00; fr 14:00-17:00; sa 09:00-13:00', `Bauschutt, ${G}`, 49.201812, 12.748771),
  w('Eschlkam', 'stauseestrasse', 'Stauseestraße 1, 93458 Eschlkam', 'di 14:00-17:00; fr 13:00-17:00; sa 10:00-12:00', G, 49.298947, 12.900729),
  w('Falkenstein', 'rodinger-strasse', 'Rodinger Straße 27, 93167 Falkenstein', 'mi 09:00-12:00; fr 13:00-17:00; sa 09:00-13:00', G, 49.10182, 12.491935),
  w('Furth im Wald', 'nordgaustrasse', 'Nordgaustraße 5, 93437 Furth im Wald', 'mi 08:00-17:00; fr 13:00-18:00; sa 08:00-12:00', `Bauschutt, Flachglas, ${G}, Sperrmüll`, 49.308444, 12.826986),
  w('Gleißenberg', 'sportplatz', 'Am Sportplatz 11, 93477 Gleißenberg', 'mi,fr 14:00-16:00; sa 09:00-11:00', G, 49.317079, 12.745353),
  w('Grafenwiesen', 'stockweiherwiesen', 'Stockweiherwiesen 10, 93479 Grafenwiesen', 'di 09:00-11:00; do 16:00-18:00; sa 09:00-11:00', `Bauschutt, ${G}`, 49.204734, 12.882615),
  w('Hohenwarth', 'bahnhofstrasse', 'Bahnhofstraße 61, 93480 Hohenwarth', 'mi,fr 13:00-15:00; sa 09:00-12:00', `Bauschutt, ${G}`, 49.205407, 12.930524),
  w('Lam', 'engelshuetter-strasse', 'Engelshütter Straße 14, 93462 Lam', 'mi,fr 15:00-18:00; sa 09:00-12:00', `Bauschutt, ${G}, Sperrmüll`, 49.202246, 13.044271),
  w('Lohberg', 'aubachweg', 'Aubachweg 10, 93470 Lohberg', 'mo 11:00-16:30; sa 08:00-11:30', `Bauschutt, ${G}`, 49.180596, 13.067431),
  w('Michelsneukirchen', 'ponholzer-strasse', 'Ponholzer Str. 16, 93185 Michelsneukirchen', 'mi 15:00-16:45; fr 09:00-11:00; sa 08:15-11:00', `${G}, Sperrmüll`, 49.124509, 12.561846),
  w('Miltach', 'eismannsberger-strasse', 'Eismannsberger Straße 3, 93468 Miltach', 'mi,fr 13:00-16:00; sa 09:00-12:00', `Bauschutt, ${G}`, 49.151407, 12.765906),
  w('Neukirchen b. Hl. Blut', 'deschermuehlweg', 'Deschermühlweg 23a, 93453 Neukirchen b. Hl. Blut', 'mo 13:00-16:00; do 16:00-18:00; sa 09:00-12:00', G, 49.259674, 12.95769),
  w('Pemfling', 'sportplatzweg', 'Sportplatzweg 2, 93482 Pemfling', 'mi 13:00-17:00; sa 08:00-12:00', G, 49.263089, 12.608641),
  w('Pösing', 'gruber-weg', 'Gruber Weg 2, 93483 Pösing', 'fr 15:00-17:30; sa 08:30-11:00', G, 49.232726, 12.552898),
  w('Reichenbach', 'lindenstrasse', 'Lindenstraße 18, 93189 Reichenbach', 'fr 14:00-16:00; sa 09:00-12:00', G, 49.1844, 12.356452),
  w('Rettenbach', 'langauer-strasse', 'Langauer Str. 11, 93191 Rettenbach', 'di 16:00-19:00; fr 14:00-18:00', G, 49.065867, 12.459073),
  w('Rimbach', 'kollerbachstrasse', 'Kollerbachstraße 3, 93485 Rimbach', 'di 17:00-19:00; fr 15:00-17:00; sa 10:00-12:00', `Bauschutt, ${G}`, 49.227874, 12.885378),
  w('Roding', 'richterholz', 'Am Richterholz 2, 93426 Roding', 'di 09:00-12:00; mi 13:00-16:00; fr 12:00-16:00; sa 09:00-12:00', `Bauschutt, Flachglas, ${G}, Sperrmüll`, 49.185858, 12.537347),
  w('Rötz', 'chamer-strasse', 'Chamer Straße 10, 92444 Rötz', 'mi 14:00-18:00; sa 08:00-12:00', `Bauschutt, ${G}, Sperrmüll`, 49.337851, 12.525901),
  w('Runding', 'kirchstrasse', 'Kirchstraße 18, 93486 Runding', 'di 18:00-19:30; fr 13:00-17:00; sa 08:00-12:00', G, 49.216801, 12.754908,
    { hours_note: '01.04. bis 30.09.', alt_hours: [{ label: '01.10. bis 31.03.', hours: H('fr 13:00-17:00; sa 08:00-12:00'), period: { from: '10-01', to: '03-31' } }] }),
  w('Schönthal', 'fuechselholz', 'Zum Füchselholz 30, 93488 Schönthal', 'di 09:00-11:45; fr 14:00-16:45; sa 10:00-11:45', G, 49.356374, 12.595833),
  w('Schorndorf', 'nanzinger-strasse', 'Nanzinger Straße 27, 93489 Schorndorf', 'mi 15:00-19:00; sa 08:00-12:00', G, 49.164402, 12.58759),
  w('Stamsried', 'schwedenstein', 'Am Schwedenstein 50, 93491 Stamsried', 'mi 14:00-18:00; sa 08:00-12:00', G, 49.264738, 12.53524),
  w('Tiefenbach', 'kusarn', 'Kusarn 2, 93464 Tiefenbach', 'mi 13:00-16:00; fr 13:30-16:00; sa 08:00-12:00', G, 49.435785, 12.586617),
  w('Traitsching', 'industriestrasse', 'Industriestr. 6, 93455 Traitsching', 'mi 16:00-18:00; fr 16:00-19:00; sa 09:00-12:00', `${G}, Sperrmüll`, 49.174594, 12.647154),
  w('Treffelstein', 'spielanger', 'Spielanger 14, 93492 Treffelstein', 'fr 13:00-17:00; sa 08:30-10:30', G, 49.426201, 12.620554),
  w('Waffenbrunn', 'rhanwaltinger-strasse', 'Rhanwaltinger Straße 25, 93494 Waffenbrunn', 'fr 13:00-17:00; sa 09:00-12:00', `Bauschutt, ${G}`, 49.256508, 12.655645),
  w('Wald', 'tannenstrasse', 'Tannenstraße 20, 93192 Wald', 'mi 13:00-18:00; sa 07:30-11:30', `Bauschutt, ${G}, Sperrmüll`, 49.154383, 12.342475),
  w('Walderbach', 'industriestrasse', 'Industriestraße 5, 93194 Walderbach', 'mi 13:30-16:30; sa 08:30-12:30', `Bauschutt, ${G}, Sperrmüll`, 49.190259, 12.373404),
  w('Waldmünchen', 'lommerstrasse', 'Lommerstraße 11, 93449 Waldmünchen', 'mi,fr 14:00-17:30; sa 08:30-12:00', `Bauschutt, Flachglas, ${G}, Sperrmüll`, 49.380183, 12.69185),
  w('Weiding', 'dalkinger-strasse', 'Dalkinger Straße 21, 93495 Weiding', 'mi 13:00-17:00; fr 13:00-18:00; sa 10:00-14:00', G, 49.265705, 12.75263),
  w('Willmering', 'zifling', 'Zifling-Bierl 75, 93497 Willmering', 'di 09:00-11:00; do 15:00-17:00; sa 10:00-12:00', G, 49.238287, 12.676418),
  w('Zandt', 'in-der-au', 'In der Au 15, 93499 Zandt', 'di 09:00-12:00; do 13:00-15:00; fr 13:00-16:00', `Bauschutt, ${G}`, 49.150059, 12.720404,
    { rules: [R('sa 09:00-12:00', { nth: [1] })], hours_note: 'Samstags nur am ersten Samstag im Monat geöffnet.' }),
  w('Zell', 'wiesenweg', 'Wiesenweg 2a, 93199 Zell', 'mi 08:00-11:00; sa 08:00-11:00', G, 49.142139, 12.410056),
];
