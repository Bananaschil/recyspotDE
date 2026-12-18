import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Nürnberger Land: Wertstoffhöfe Typ A (Landkreis: Neunkirchen a. Sand, Altdorf) and Typ B (Gemeinden, only Wertstoffe).
const src = 'https://www.nuernberger-land.de/serviceleistungen/wertstoffhoefe';
const fees = 'https://www.nuernberger-land.de/fileadmin/user_upload/20260414_ueberarbeitete_Preisliste_Wertstoffhoefe_2026-04-13.pdf';
const appt = 'https://nuernberger-land.konsentas.de/modules/ota_public/form/5/?signup_new=1';
const access = 'Nur für Abfälle, die im Landkreis Nürnberger Land angefallen sind.';
const feesA = [
  { item: 'Restmüll, Sperrmüll, Baustellenabfälle', price: '€ 7,50 pro Kofferraum-Menge; € 15,00 doppelte Kofferraum-Menge; darüber € 332,00 pro Tonne' },
  { item: 'Holz und Papier', price: '€ 7,50 pro Kofferraum-Menge; € 15,00 doppelte Kofferraum-Menge; darüber € 209,00 pro Tonne' },
  { item: 'Bauschutt (max. halbe Kofferraum-Menge)', price: '€ 7,50' },
  { item: 'Gartenabfälle (max. dreifache Kofferraum-Menge)', price: '€ 2,00 / € 4,00 / € 6,00 je ein-, zwei-, dreifache Kofferraum-Menge' },
  { item: 'Asbesthaltige Abfälle (im Big-Bag)', price: '€ 45,00 pro Kofferraum-Menge' },
  { item: 'Künstliche Mineralfasern (im Big-Bag)', price: '€ 80,00 pro Kofferraum-Menge' },
  { item: 'Pkw-/Motorradreifen (max. 8)', price: '€ 3,00 ohne Felge, € 5,00 mit Felge je Stück' },
  { item: 'Metall, Elektrogeräte, Verpackungsglas, Gelbe Säcke, Speisefette, Altkleider, Schuhe', price: 'kostenlos' },
];
const xmasA = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 };
const xVerify = '[quelle] Landkreisseite nennt oben Schließzeit 31.12.2026–06.01.2027, die Tabelle darunter nur 24.12., 31.12. und 02.01.2027.';
const B_NOTE = 'Gemeindlicher Wertstoffhof Typ B: nur Wertstoffe (u. a. Gartenabfälle, Pkw-Reifen, CDs/DVDs, Druckerpatronen, Speisefett, Altkleider/Schuhe, sperriger Metallschrott); kein Rest- oder Sperrmüll.';
// Landkreis page: lists for Typ A and Typ B; Elektrogeräte groups per Typ-B-Hof from the table (5 = Kleingeräte only).
const accA = (o = {}) => A({
  banden: 'Pkw- und Motorradreifen, max. 8; € 3,00 ohne, € 5,00 mit Felge', cd: 'CDs, DVDs, Blu-rays', cartridges: 'Druckerpatronen, Toner, Trommeleinheiten', frituurvet: 'pflanzliche und tierische Fette und Öle',
  tuinafval: 'bis dreifache Kofferraummenge, € 2,00 je Kofferraum', textiel: 'Altkleider und paarweise gebundene Schuhe', metaal: 'sperriger Metallschrott, kostenlos',
  restafval: '€ 7,50 je Kofferraummenge', 'grof-restafval': 'zerkleinert auf max. 80 x 80 cm; € 7,50 je Kofferraummenge', 'bouw-sloopafval': 'Baustellenabfälle sortiert (Gips, Ytong sortenrein)',
  puin: 'max. halbe Kofferraummenge, € 7,50', papier: 'Papier und Kartonagen, zerlegt auf max. 1 m', hout: 'behandelt und unbehandelt', 'c-hout': '',
  pmd: 'Gelbe Säcke', elektrisch: 'kostenlos', glas: 'Verpackungsglas', ...o,
});
const NOFETT = ['Alfeld', 'Hartenstein', 'Lauf an der Pegnitz', 'Offenhausen', 'Pommelsbrunn', 'Rückersdorf', 'Winkelhaid'];
const KLEIN = ['Engelthal', 'Feucht', 'Hartenstein', 'Henfenfeld', 'Kirchensittenbach', 'Leinburg', 'Neuhaus an der Pegnitz', 'Offenhausen', 'Ottensoos', 'Röthenbach an der Pegnitz', 'Rückersdorf', 'Schwaig', 'Schwarzenbruck', 'Simmelsdorf', 'Winkelhaid'];
const accB = (city, key) => A({
  tuinafval: '', banden: 'Pkw- und Motorradreifen mit und ohne Felge', cd: 'CDs, DVDs, Blu-rays', cartridges: 'Druckerpatronen, Toner, Trommeleinheiten', textiel: 'Kleider und paarweise gebundene Schuhe',
  metaal: 'sperriger Metallschrott', ...(NOFETT.includes(city) ? {} : { frituurvet: 'pflanzliche und tierische Fette und Öle' }),
  ...(key === 'Burgthann' ? { elektrisch: 'Groß- und Kleingeräte, Bildschirme', 'koel-vries': 'Wärmetauscher (Kühlgeräte usw.)' } : KLEIN.includes(key) ? { elektrisch: 'nur Kleingeräte bis 50 cm' } : {}),
});
const slug = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const P = (label, spec, from, to) => ({ label, hours: H(spec), period: { from, to } });
const nth = (spec, n, period, label) => R(spec, { nth: n, ...(period ? { period, label } : {}) });
const B = (city, address, site, hours, o = {}) => L({
  kreis: '09574', city, site, name: `Wertstoffhof ${o.nameSuffix || city}`, operator: o.operator || `Gemeinde ${city}`, address, hours: H(hours),
  appointment: 'none', access, notes: [B_NOTE, ...(o.notes || [])], source_url: src,
  phone: '09123 950-6380', accepts: accB(city, o.nameSuffix || city), accepts_source_url: src, not_accepted: ['restafval', 'grof-restafval'],
  none: ['fees', 'limits', 'payment', 'exceptions', 'holidays'], checked_at: '2026-12-18', ...Object.fromEntries(Object.entries(o).filter(([k]) => !['nameSuffix', 'operator', 'notes'].includes(k))),
});
export default [
  L({ kreis: '09574', city: 'Neunkirchen am Sand', site: 'im-zwirn', name: 'Wertstoffhof Neunkirchen am Sand', operator: 'Landkreis Nürnberger Land', address: 'Im Zwirn 1, Neunkirchen am Sand', phone: '09123 - 950 - 6940',
    hours: H('mo 13:00-16:30; di-fr 08:00-11:45,13:00-16:30; sa 08:00-11:45'),
    appointment: 'required_except', appointment_note: 'Montags bis mittwochs ohne Termin; donnerstags bis samstags für Privatanlieferer nur mit Online-Terminbuchung.', appointment_url: src,
    access, fees: feesA, fees_source_url: fees, payment: 'Nur Barzahlung, keine EC-Karte', holidays: 'closed', checked_at: '2026-12-18',
    accepts: accA({ asbest: 'im Big-Bag, max. doppelte Kofferraummenge; € 45,00 je Kofferraum', mineralwolle: 'im Big-Bag, max. doppelte Kofferraummenge; € 80,00 je Kofferraum' }), accepts_source_url: src,
    not_accepted: ['kca', 'altolie'],
    limits: 'Mehr als 20 Elektrogeräte vorher telefonisch anmelden. Samstags keine gewerblichen Anlieferungen.',
    hours_note: 'Letzte Anlieferung 15 Minuten vor Ende der Öffnungszeit; Abladen muss innerhalb der Öffnungszeit beendet sein. An Sonn- und Feiertagen geschlossen.',
    exceptions: X(xmasA), exceptions_source_url: src,
    notes: ['Wertstoffhof Typ A: Wertstoffe, Rest- und Sperrmüll.'],
    source_url: src, verify: xVerify + ' Zudem Termin samstags laut Seite nötig, laut Preisliste 04/2026 nur Do–Fr.' }),
  L({ kreis: '09574', city: 'Altdorf bei Nürnberg', site: 'interim', name: 'Interimswertstoffhof Altdorf', operator: 'Landkreis Nürnberger Land', address: 'Neumarkter Str. 54 (gegenüber), Altdorf bei Nürnberg',
    hours: H('di-fr 10:00-12:00,13:00-18:00; sa 08:00-12:00'),
    appointment: 'required', appointment_note: 'An allen Tagen nur mit Online-Terminanmeldung.', appointment_url: appt,
    access: access + ' Kein Gewerbe.', fees: feesA, fees_source_url: fees, payment: 'Nur Kartenzahlung, kein Bargeld', holidays: 'closed', checked_at: '2026-12-18', phone: '09123 950-6380',
    accepts: accA(), accepts_source_url: src, not_accepted: ['asbest', 'mineralwolle', 'kca', 'altolie'],
    limits: 'Nur Pkw mit max. einachsigem Anhänger; max. zwei Kofferraummengen.',
    hours_note: 'Letzte Anlieferung 15 Minuten vor Ende der Öffnungszeit. An Sonn- und Feiertagen geschlossen.',
    exceptions: X({ '2026-12-09': '14:00', ...xmasA }), exceptions_source_url: src,
    notes: ['Wertstoffhof Typ A (Interimslösung): Wertstoffe, Rest- und Sperrmüll.'],
    source_url: src, verify: xVerify }),
  B('Alfeld', 'Bauhof, Hersbrucker Str., Alfeld', 'bauhof', 'sa 10:00-12:00', { hours_note: 'Dezember bis März nur am 2. und 4. Samstag im Monat.',
    alt_hours: [P('Dezember bis März (nur 2. und 4. Samstag im Monat)', '', '12-01', '03-31')],
    rules: [nth('sa 10:00-12:00', [2, 4], { from: '12-01', to: '03-31' }, 'Dezember bis März')] }),
  B('Burgthann', 'Bachmühle (ehemalige Bauschuttdeponie), Burgthann', 'bachmuehle', 'di 15:00-17:00; sa 10:00-16:00', { operator: 'Markt Burgthann',
    alt_hours: [P('Dezember bis Februar', 'sa 10:00-14:00', '12-01', '02-28')], notes: ['Nimmt Elektrogeräte der Gruppen 1, 2, 4 und 5 an.'] }),
  B('Engelthal', 'Gewerbepark neben Bauhof, Engelthal', 'gewerbepark', 'sa 10:00-12:00', { alt_hours: [P('September bis Oktober', 'sa 09:30-12:30', '09-01', '10-31')] }),
  B('Feucht', 'Kläranlage, Feucht', 'klaeranlage', 'mi 17:30-19:30; sa 08:30-12:30', { operator: 'Markt Feucht' }),
  B('Happurg', 'Bauhof an der Staatsstr. 2236, Happurg', 'bauhof', 'sa 09:00-12:00', {
    alt_hours: [P('16. März bis Mai', 'mi 16:00-18:00; sa 09:00-12:00', '03-16', '05-31'), P('September bis Oktober', 'mi 16:00-18:00; sa 09:00-12:00', '09-01', '10-31')] }),
  B('Hartenstein', 'Bauhof, Höflaser Str. 1, Hartenstein', 'bauhof', '', { hours_note: 'Nur am 1. Donnerstag im Monat.', rules: [nth('do 16:00-18:00', [1])] }),
  B('Henfenfeld', 'Bauhof, Schulstr. 10, Henfenfeld', 'bauhof', 'sa 13:00-15:00'),
  B('Hersbruck', 'Bauhof (Happurger Str.), Hersbruck', 'bauhof', 'fr 14:00-18:00; sa 10:00-15:00', { operator: 'Stadt Hersbruck',
    alt_hours: [P('Winter (1. Dezember bis 28. Februar)', 'fr 13:00-16:00', '12-01', '02-28')] }),
  B('Kirchensittenbach', 'Bauhof, Wiesenweg 16, 91241 Kirchensittenbach', 'bauhof', '', { hours_note: 'Nur am 2. und 4. Samstag im Monat.', rules: [nth('sa 14:00-16:00', [2, 4])], lat: 49.55231, lng: 11.42528 }),
  B('Lauf an der Pegnitz', 'Im Reis (Bauhof neben Kläranlage, Brücke West), Lauf an der Pegnitz', 'im-reis', 'fr 14:00-17:00; sa 09:00-14:00', { operator: 'Stadt Lauf an der Pegnitz',
    alt_hours: [P('April bis Oktober', 'fr 09:00-17:00; sa 09:00-17:00', '04-01', '10-31')] }),
  B('Leinburg', 'Bauhof, Nürnberger Str. 45, Leinburg', 'bauhof', 'mi 14:00-15:30; fr 09:30-11:45', {
    alt_hours: [P('April bis Oktober', 'mi 14:00-17:30; fr 09:30-11:45', '04-01', '10-31')],
    rules: [nth('sa 09:00-13:00', [1])],
    hours_note: 'Samstags nur am 1. Samstag im Monat (2026 zusätzlich vom 26.09. bis 07.11. jeden Samstag).' }),
  B('Neuhaus an der Pegnitz', 'Hersbrucker Str. 1, bei der Kläranlage, Neuhaus an der Pegnitz', 'klaeranlage', 'sa 10:00-12:00', { operator: 'Markt Neuhaus an der Pegnitz',
    alt_hours: [P('Mai bis Oktober', 'mi 16:00-18:00; sa 10:00-12:00', '05-01', '10-31')] }),
  B('Offenhausen', 'Kläranlage Schrotsdorf, Offenhausen', 'schrotsdorf', 'sa 08:00-10:00', { alt_hours: [P('April bis Oktober', 'mi 17:30-19:00; sa 08:00-10:00', '04-01', '10-31')] }),
  B('Ottensoos', 'Bauhof, Schulstr. 41, Ottensoos', 'bauhof', 'sa 11:00-12:00', {
    alt_hours: [P('März bis Oktober', 'mo 17:30-18:30; sa 09:00-12:00', '03-01', '10-31'), P('November', 'sa 09:00-12:00', '11-01', '11-30')] }),
  B('Reichenschwand', 'Gewerbegebiet Altentränke 5, Reichenschwand', 'altentraenke', 'sa 11:00-12:00', {
    alt_hours: [P('April bis Oktober', 'mi 17:00-19:00; sa 11:00-13:00', '04-01', '10-31'), P('November bis Dezember', 'sa 11:00-13:00', '11-01', '12-31')] }),
  B('Röthenbach an der Pegnitz', 'Mühllach 32, Gewerbegebiet, Röthenbach an der Pegnitz', 'muehllach', 'sa 09:00-12:00', { operator: 'Stadt Röthenbach an der Pegnitz',
    alt_hours: [P('März bis November', 'di 16:00-18:00; fr 16:00-18:00; sa 09:00-12:00', '03-01', '11-30')] }),
  B('Rückersdorf', 'Bauhof, Kirchgasse 23, Rückersdorf', 'bauhof', 'sa 10:00-12:00', { alt_hours: [P('März bis November', 'fr 16:00-18:00; sa 10:00-13:00', '03-01', '11-30')] }),
  B('Schnaittach', 'Frohnleitener Str., Schnaittach', 'frohnleitener-strasse', 'sa 09:00-11:30', { operator: 'Markt Schnaittach',
    alt_hours: [P('März bis Mai', 'mi 17:00-18:30; sa 09:00-11:30', '03-01', '05-31'), P('September bis Oktober', 'mi 17:00-18:30; sa 09:00-14:00', '09-01', '10-31'), P('November', 'mi 16:00-17:30; sa 09:00-11:30', '11-01', '11-30')] }),
  B('Schwaig bei Nürnberg', 'Bauhof, Bauhofstr. 6, Schwaig bei Nürnberg', 'bauhof', 'sa 11:00-13:00', { operator: 'Gemeinde Schwaig b. Nürnberg', nameSuffix: 'Schwaig',
    alt_hours: [P('März bis November', 'mi 15:00-16:00; sa 11:00-13:00', '03-01', '11-30')] }),
  B('Schwaig bei Nürnberg', 'Günthersbühler Str. (zwischen Terrassenwohnanlage und Sportplatz), Schwaig-Behringersdorf', 'behringersdorf', 'sa 11:00-13:00', { operator: 'Gemeinde Schwaig b. Nürnberg', nameSuffix: 'Behringersdorf', district: 'Behringersdorf',
    alt_hours: [P('März bis November', 'mi 15:00-16:00; sa 11:00-13:00', '03-01', '11-30')] }),
  B('Schwarzenbruck', 'Verlängerung der Industriestr., Ochenbruck, Schwarzenbruck', 'ochenbruck', 'sa 09:00-13:00', { district: 'Ochenbruck',
    alt_hours: [P('April bis Oktober', 'mi 16:00-18:00; sa 09:00-13:00', '04-01', '10-31')] }),
  B('Simmelsdorf', 'Bauhof Hüttenbach, Mühlwiese 4, Simmelsdorf', 'huettenbach', 'sa 09:00-12:00', { district: 'Hüttenbach',
    alt_hours: [P('April bis Oktober', 'mi 17:00-18:30; sa 09:00-12:00', '04-01', '10-31')] }),
  B('Velden', 'Bauhof, Plecher Str. 25, Velden', 'bauhof', '', { operator: 'Stadt Velden',
    alt_hours: [P('April bis Oktober', 'mo-do 07:00-07:15,15:45-16:00; fr 07:00-07:15', '04-01', '10-31')],
    rules: [nth('sa 09:00-12:00', [1, 3])],
    hours_note: 'Samstags nur am 1. und 3. Samstag im Monat.' }),
  B('Pommelsbrunn', 'Bauhof, Reckenberger Weg 4, 91224 Pommelsbrunn', 'bauhof', '', {
    alt_hours: [P('September und Oktober', 'fr 15:00-17:00; sa 09:00-12:00', '09-01', '10-31')],
    rules: [nth('fr 15:00-17:00', [1, 3, 5], { from: '11-01', to: '08-31' }, 'November bis August'), nth('sa 09:00-12:00', [1, 3, 5], { from: '11-01', to: '08-31' }, 'November bis August')],
    hours_note: 'Außer September/Oktober nur am 1., 3. und ggf. 5. Freitag/Samstag im Monat. Laut Kalender 2027 erste Öffnung am 15.01.2027; Winterpause 17.12.2027–17.01.2028.',
    exceptions: X({ '2027-01-01': 0, '2027-01-02': 0, '2027-12-17': 0, '2027-12-18': 0 }),
    exceptions_source_url: 'https://www.pommelsbrunn.de/wp-content/uploads/2026/12/Oeffnungszeiten-Wertstoffhof-Gemeinde-Pommelsbrunn-2027_bearbeitet.pdf',
    source_url: 'https://www.pommelsbrunn.de/adressen/wertstoffhof-pommelsbrunn/', phone: '09154 9198-0', none: ['fees', 'limits', 'payment', 'holidays'],
    verify: '[quelle] Aushang und Kalender 2027 der Gemeinde bestätigen die Zeiten 2027; ob die Winterpause schon im Dezember 2026 (18./19.12.) gilt, steht auf keiner Seite.' }),
  B('Vorra', 'Bauhof, Hauptstr. 33, Vorra', 'bauhof', 'mi 15:30-17:00'),
  B('Winkelhaid', 'an der Straße nach Ungelstetten, Winkelhaid', 'ungelstetten', 'sa 09:00-12:00', { alt_hours: [P('März bis Oktober', 'sa 08:00-13:00', '03-01', '10-31')] }),
];
