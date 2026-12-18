import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Landsberg am Lech (09181). Source: Abfallplus-Widget "Öffnungszeiten und Standorte" on abfallberatung-landsberg.de
// (only visible after the cookie category "Abfallplus"); hours read from the widget calendar for weeks 51/2026 to 4/2027.
const page = 'https://www.abfallberatung-landsberg.de/unsichtbar/oeffnungszeiten-standorte/?awk-widget=places&awk-id=';
const wsUrl = 'https://www.abfallberatung-landsberg.de/abfallsorten/wertstoffe/allgemein/';
const awz = 'https://www.abfallberatung-landsberg.de/abfallwirtschaftszentrum/';
const small = 'Angenommen werden: Papier/Pappe, Altmetall, Grüngut, Gerätebatterien bis 500 g, Altglas, Alttextilien und Speisefett.';
const elektro = 'Angenommen werden: Papier/Pappe, Altmetall, Grüngut, Gerätebatterien, Altglas, Alttextilien, Speisefett, Elektronikschrott, Kühlgeräte, Leuchtstoffröhren und Energiesparlampen, Tonerkartuschen sowie CDs/DVDs.';
const common = {
  kreis: '09181',
  operator: 'Landkreis Landsberg am Lech',
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }],
  fees_source_url: wsUrl,
  hours_note: 'Am 24.12. (Heiligabend) und 31.12. (Silvester) geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  checked_at: '2026-12-18',
  // Round 8 (2026-12-18): Wertstoffe page: "in haushaltsüblichen Mengen möglich und kostenlos"; contact = Abfallberatung des Landkreises.
  appointment: 'none', phone: '08191 129-1495', limits: 'Wertstoffe in haushaltsüblichen Mengen.',
  none: ['payment', 'access', 'holidays'],
};
// accepted streams derived from the per-Hof notes (lists from the Landkreis widget / Wertstoffe page)
const KW = [[/Papier/, 'papier', ''], [/Altmetall/, 'metaal', ''], [/Grüngut/, 'tuinafval', ''], [/Gerätebatterien bis 500 g/, 'batterijen', 'Gerätebatterien bis 500 g'],
  [/Gerätebatterien(?! bis)/, 'batterijen', 'Gerätebatterien'], [/Altglas/, 'glas', ''], [/Alttextilien/, 'textiel', ''], [/Speisefett/, 'frituurvet', ''],
  [/Elektronikschrott|Elektroschrott/, 'elektrisch', ''], [/Kühlgeräte/, 'koel-vries', ''], [/Leuchtstoffröhren/, 'lampen', ''], [/Tonerkartuschen/, 'cartridges', ''],
  [/CDs/, 'cd', ''], [/Flachglas/, 'vlakglas', ''], [/Hartkunststoffe/, 'harde-kunststof', '']];
const accOf = (notes) => {
  const t = notes.filter((n) => /^Angenommen|^Zentrale|Außerdem/.test(n)).join(' ');
  const o = {};
  for (const [re, k, v] of KW) if (re.test(t) && !(k in o)) o[k] = v || 'kostenlos';
  return A(o);
};
const hof = (id, o) => {
  const notes = o.notes || [small, 'Kein Sperrmüll; Sperrmüll kann am Abfallwirtschaftszentrum Hofstetten angeliefert werden.'];
  const nos = notes.some((n) => /Kein Sperrmüll|Sperrmüll und Altholz werden .* nicht/.test(n)) ? ['grof-restafval'] : [];
  return L({ ...common, notes, accepts: accOf(notes), not_accepted: nos, source_url: page + id, exceptions_source_url: page + id, ...o });
};

export default [
  hof('4715', {
    city: 'Hofstetten', site: 'abfallwirtschaftszentrum', name: 'Abfallwirtschaftszentrum Hofstetten',
    address: 'Westerschondorfer Str. 98, 86928 Hofstetten',
    hours: H('mo-mi 08:00-12:00,13:00-16:00; do 08:00-12:00,13:00-18:00; fr 08:00-12:00,13:00-16:00; sa 08:00-16:00'),
    hours_note: 'Am 24.12. (Heiligabend) und 31.12. (Silvester) geschlossen. Problemstoffannahme nur Do und Fr 8-12 und 13-16 Uhr sowie am 1. und 2. Samstag im Monat 8-16 Uhr.',
    phone: '08196 999237',
    access: 'Sperrmüll ist kostenlos, wenn er im Landkreis Landsberg am Lech angefallen ist. Abfälle aus gewerblicher Tätigkeit sind gebührenpflichtig. Wertstoffe vorher trennen; das Personal sortiert und entlädt nicht.',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll (aus dem Landkreis)', price: 'kostenlos' },
      { item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' },
      { item: 'Gartenabfälle bis 5 m³ pro Grundstück und Jahr (Privathaushalte aus dem Landkreis)', price: 'kostenlos' },
      { item: 'Problemstoffe in haushaltsüblichen Mengen', price: 'kostenlos' },
      { item: 'Altholz (Spanplatten, Bretter, Schränke)', price: '95,00 € pro t, Mindestgebühr 3,80 €' },
      { item: 'Bauschutt', price: '200,00 € pro t, Mindestgebühr 8,00 €' },
      { item: 'Hausmüll, Gewerbemüll', price: '325,00 € pro t, Mindestgebühr 13,00 €' },
      { item: 'Künstliche Mineralfaserabfälle', price: '430,00 € pro t, Mindestgebühr 17,20 €' },
      { item: 'Asbestzementabfälle (nur in Big Bags)', price: '290,00 € pro t, Mindestgebühr 11,60 €' },
    ],
    fees_source_url: awz,
    accepts: A({ 'grof-restafval': 'kostenlos, wenn im Landkreis angefallen', papier: 'kostenlos', metaal: 'kostenlos', glas: 'kostenlos', textiel: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', vlakglas: '', 'harde-kunststof': '', batterijen: 'auch Kfz-Batterien und E-Bike-Akkus', kca: 'haushaltsübliche Mengen kostenlos (Do, Fr und 1./2. Samstag im Monat)', tuinafval: 'bis 5 m³ pro Grundstück und Jahr kostenlos (Privathaushalte)', hout: '€ 95,00 pro t, Mindestgebühr € 3,80', puin: '€ 200,00 pro t, Mindestgebühr € 8,00', 'bouw-sloopafval': 'Baustellenabfälle', restafval: '€ 325,00 pro t, Mindestgebühr € 13,00', mineralwolle: '€ 430,00 pro t, Mindestgebühr € 17,20', asbest: 'nur in Big Bags: € 290,00 pro t, Mindestgebühr € 11,60' }),
    not_accepted: ['altolie', 'banden'], limits: 'Gartenabfälle bis 5 m³ pro Grundstück und Jahr kostenlos; Wertstoffe in haushaltsüblichen Mengen. Mindestgebühr für Anlieferungen unter 40 kg.',
    notes: [
      'Zentrale Entsorgungseinrichtung des Landkreises: Sperrmüll, Wertstoffe, Elektroschrott, Kühlgeräte, Flachglas, Hartkunststoffe, KFZ-Batterien, Problemstoffe, Bauschutt und Baustellenabfälle, Restmüll.',
      'Mindestgebühr gilt für Anlieferungen bis 40 kg.',
      'E-Bike-Akkus nur hier. Ausgabe und Annahme der BILL-LA-BOX.',
      'Kein Altöl, keine Altreifen, keine Autowracks.',
    ],
    lat: 48.027403, lng: 10.972838,
  }),
  hof('1913', {
    city: 'Kaufering', site: 'recyclinghof', name: 'Recyclinghof Kaufering',
    address: 'Am Texet 2, 86916 Kaufering',
    hours: H('mo 13:30-16:00; di 13:30-18:00; mi 13:30-16:00; do,fr 13:30-18:00; sa 09:00-16:00'),
    hours_note: 'Am 24.12. (Heiligabend) und 31.12. (Silvester) geschlossen. Zusätzlich vom 1. März bis 30. November Mo-Fr 9-12 Uhr nur Grüngutannahme am Kompostplatz.',
    notes: [
      elektro + ' Außerdem Flachglas und Autobatterien.',
      'Sperrmüll und Altholz werden in Kaufering nicht angenommen.',
      'Wurzelstöcke über 15 cm Durchmesser nur hier (über den privaten Entsorger, kostenpflichtig).',
      'Von den Problemstoffen nur Trockenbatterien, Leuchtstoffröhren/Energiesparlampen und KFZ-Batterien.',
    ],
    lat: 48.07666, lng: 10.870607,
  }),
  hof('1916', { city: 'Apfeldorf', site: 'alpenstrasse', name: 'Wertstoffhof Apfeldorf', address: 'Alpenstr., 86974 Apfeldorf', location_hint: 'Alpenstraße, Richtung Rott', hours: H('mi 15:00-16:00; sa 10:00-12:00'), lat: 47.890363, lng: 10.937405 }),
  hof('1935', { city: 'Fuchstal', district: 'Asch', site: 'asch', name: 'Wertstoffhof Fuchstal/Asch', address: 'Gewerbegebiet, 86925 Asch', location_hint: 'Ehemalige Bauschuttdeponie/Gewerbegebiet', hours: H('di,fr 14:30-16:30; sa 10:00-12:00'), notes: [elektro, 'Kein Sperrmüll; Sperrmüll kann am Abfallwirtschaftszentrum Hofstetten angeliefert werden.'], lat: 47.949178, lng: 10.843892 }),
  hof('1925', { city: 'Denklingen', site: 'bauhof', name: 'Wertstoffhof Denklingen', address: 'Industriestraße 2, 86920 Denklingen', location_hint: 'Beim Bauhof', hours: H('di,do 16:00-18:00; sa 09:00-12:00'), lat: 47.913983, lng: 10.856294 }),
  hof('1941', { city: 'Dießen am Ammersee', site: 'fritz-winter-strasse', name: 'Wertstoffhof Dießen, Fritz-Winter-Straße', address: 'Fritz-Winter-Straße 4, 86911 Dießen am Ammersee', location_hint: 'Gewerbegebiet Fritz-Winter-Straße', hours: H('di 10:00-12:00; mi 15:00-17:00; do 10:00-12:00; sa 08:00-12:00'), notes: [elektro, 'Annahme und Ausgabe der BILL-LA-BOX.', 'Kein Sperrmüll; Sperrmüll kann am Abfallwirtschaftszentrum Hofstetten angeliefert werden.'], lat: 47.949035, lng: 11.088743 }),
  hof('1944', { city: 'Dießen am Ammersee', site: 'gruberberg', name: 'Wertstoffhof Dießen, Gruberberg', address: 'Gruberberg 3, 86911 Dießen am Ammersee', location_hint: 'Beim Tannenhof', hours: H('fr 13:00-17:00; sa 08:00-12:00'), lat: 47.959152, lng: 11.057072 }),
  hof('1918', { city: 'Eching am Ammersee', site: 'am-windachfeld', name: 'Wertstoffhof Eching am Ammersee', address: 'Am Windachfeld 4, 82279 Eching am Ammersee', location_hint: 'Beim Bauhof', hours: H('mi 15:00-18:00; sa 09:00-12:00'), lat: 48.077993, lng: 11.114194 }),
  hof('1930', { city: 'Egling an der Paar', site: 'bierweg', name: 'Wertstoffhof Egling an der Paar', address: 'Bierweg, 86492 Egling an der Paar', location_hint: 'Am Bauhof', hours: H('mi 15:00-17:00; sa 09:00-12:00'), lat: 48.188178, lng: 10.973003 }),
  hof('1943', { city: 'Eresing', site: 'gewerbering', name: 'Wertstoffhof Eresing', address: 'Gewerbering 7, 86922 Eresing', hours: H('mi 14:00-16:00; sa 10:00-12:00'), lat: 48.094878, lng: 11.025305 }),
  hof('1937', { city: 'Landsberg am Lech', district: 'Erpfting', site: 'erpfting', name: 'Wertstoffhof Erpfting', address: 'Eichkapellenstr., 86899 Erpfting', hours: H('sa 09:00-12:00'), lat: 48.025582, lng: 10.836124 }),
  hof('1922', { city: 'Finning', site: 'bauschuttdeponie', name: 'Wertstoffhof Finning', address: '86923 Finning', location_hint: 'Bei der ehemaligen Bauschuttdeponie', hours: H('fr 14:00-17:00; sa 09:00-12:00'), lat: 48.017756, lng: 11.021996 }),
  hof('1940', { city: 'Greifenberg', site: 'foehrenweg', name: 'Wertstoffhof Greifenberg', address: 'Föhrenweg 31, 86926 Greifenberg', location_hint: 'Am Feuerwehrhaus', hours: H('mi,fr 14:00-16:00; sa 10:00-12:00'), lat: 48.073047, lng: 11.087629 }),
  hof('1932', { city: 'Hurlach', site: 'kustererstrasse', name: 'Wertstoffhof Hurlach', address: 'Kustererstr., 86857 Hurlach', location_hint: 'Ehemalige Bauschuttdeponie', hours: H('sa 09:30-12:30'), lat: 48.124343, lng: 10.815428 }),
  hof('1969', { city: 'Igling', site: 'bahnlinie', name: 'Wertstoffhof Igling', address: '86859 Igling', location_hint: 'Südlich der Bahnlinie', hours: H('di,do 10:00-12:00; sa 11:00-14:00'), lat: 48.070774, lng: 10.81148 }),
  hof('1963', { city: 'Geltendorf', district: 'Kaltenberg', site: 'kaltenberg', name: 'Wertstoffhof Kaltenberg', address: 'Schönauer Ring, 82269 Kaltenberg', location_hint: 'Gewerbegebiet', hours: H('di,do 16:00-18:00; sa 10:00-12:00'), notes: [elektro, 'Kein Sperrmüll; Sperrmüll kann am Abfallwirtschaftszentrum Hofstetten angeliefert werden.'], lat: 48.120652, lng: 11.002808 }),
  hof('1938', {
    city: 'Kinsau', site: 'epfacher-strasse', name: 'Wertstoffhof Kinsau', address: 'Epfacher Str., 86981 Kinsau',
    hours: H('sa 09:00-12:00'),
    rules: [R('08:00-10:00', { dates: ['2026-12-15', '2026-12-29'] })],
    hours_note: 'Am 24.12. (Heiligabend) und 31.12. (Silvester) geschlossen. Laut Online-Kalender zusätzlich an einzelnen Dienstagen 8-10 Uhr (15.12. und 29.12.2026), im Januar/Februar 2027 aber nicht.',
    checked_at: '2026-12-18',
    verify: '[quelle] Dienstag 8–10 Uhr: Gemeinde Kinsau (kinsau.de/einrichtungen/wertstoffhof/) nennt ihn jede Woche, Abfallplus-Widget des Landkreises nur am 15.12. und 29.12.2026, nicht in KW 1–6/2027.',
    lat: 47.880146, lng: 10.908051,
  }),
  hof('1953', { city: 'Landsberg am Lech', district: 'Ost', site: 'spitalfeldstrasse', name: 'Wertstoffhof Landsberg-Ost', address: 'Spitalfeldstr., 86899 Landsberg am Lech', location_hint: 'Am Bauhof', hours: H('mo 09:00-18:00; mi 13:00-18:00; do 13:00-19:00; fr 13:00-18:00; sa 09:00-16:00'), lat: 48.050682, lng: 10.884522 }),
  hof('38442', { city: 'Landsberg am Lech', district: 'West', site: 'siegfried-meister-strasse', name: 'Wertstoffhof Landsberg-West', address: 'Siegfried-Meister-Str., 86899 Landsberg am Lech', location_hint: 'Ehemals Iglinger Straße; beim Trafohaus links', hours: H('di 09:00-16:00; mi-fr 13:00-16:00; sa 09:00-16:00'), lat: 48.059481, lng: 10.850372 }),
  hof('1955', { city: 'Reichling', district: 'Ludenhausen', site: 'ludenhausen', name: 'Wertstoffhof Ludenhausen', address: 'Leitenberg, 86934 Ludenhausen', location_hint: 'Leitenberg-Nord', hours: H('mi 13:00-15:00; sa 09:00-13:00'), lat: 47.939092, lng: 10.961072 }),
  hof('4714', { city: 'Obermeitingen', site: 'klosterlechfelder-strasse', name: 'Wertstoffhof Obermeitingen', address: 'Klosterlechfelder Str., 86836 Obermeitingen', hours: H('sa 09:30-12:30'), lat: 48.14835, lng: 10.817175 }),
  hof('1967', { city: 'Penzing', site: 'stillerhofstrasse', name: 'Wertstoffhof Penzing', address: 'Stillerhofstr., 86929 Penzing', hours: H('mi 14:00-16:00; sa 10:00-13:00'), lat: 48.069899, lng: 10.935194 }),
  hof('1958', { city: 'Vilgertshofen', district: 'Pflugdorf', site: 'pflugdorf', name: 'Wertstoffhof Pflugdorf', address: '86946 Pflugdorf', location_hint: 'Ehemalige Bauschuttdeponie', hours: H('di 11:00-13:00; sa 09:30-12:30'), lat: 47.965905, lng: 10.930216 }),
  hof('1952', { city: 'Prittriching', site: 'lechstrasse', name: 'Wertstoffhof Prittriching', address: 'Lechstr., 86931 Prittriching', hours: H('mi,fr 15:00-17:00; sa 08:30-11:30'), lat: 48.207086, lng: 10.923618 }),
  hof('1926', { city: 'Rott', site: 'muehlweg', name: 'Wertstoffhof Rott', address: 'Mühlweg 6, 86935 Rott', location_hint: 'Beim Bauhof', hours: H('di 17:00-19:00; sa 09:30-12:30'), lat: 47.899939, lng: 10.972565 }),
  hof('1928', { city: 'Scheuring', site: 'waldstrasse', name: 'Wertstoffhof Scheuring', address: 'Waldstr., 86937 Scheuring', location_hint: 'Beim Sportplatz', hours: H('mi 16:00-18:00; sa 09:00-12:00'), lat: 48.172354, lng: 10.889468 }),
  hof('1970', { city: 'Schondorf am Ammersee', site: 'uttinger-strasse', name: 'Wertstoffhof Schondorf am Ammersee', address: 'Uttinger Str., 86938 Schondorf am Ammersee', location_hint: 'Am südlichen Ortsrand', hours: H('di 10:00-12:00,14:00-16:30; mi-fr 14:00-16:30; sa 09:00-12:00'), lat: 48.04247, lng: 11.090248 }),
  hof('1920', { city: 'Schwifting', site: 'baderstrasse', name: 'Wertstoffhof Schwifting', address: 'Baderstr., 86940 Schwifting', hours: H('mi 11:00-12:00; sa 14:00-16:00'), lat: 48.046698, lng: 10.931804 }),
  hof('1945', { city: 'Thaining', site: 'hagenheimer-strasse', name: 'Wertstoffhof Thaining', address: 'Hagenheimer Str., 86943 Thaining', location_hint: 'Östlich vom Warmfreibad', hours: H('mi 15:00-17:00; sa 10:00-12:00'), lat: 47.978453, lng: 10.956888 }),
  hof('1951', { city: 'Pürgen', district: 'Ummendorf', site: 'ummendorf', name: 'Wertstoffhof Ummendorf', address: 'Landsberger Str., 86932 Ummendorf', location_hint: 'Ortsausgang', hours: H('fr 15:00-17:00; sa 10:00-12:00'), lat: 48.017724, lng: 10.904773 }),
  hof('1921', { city: 'Unterdießen', site: 'bahnhofstrasse', name: 'Wertstoffhof Unterdießen', address: 'Bahnhofstr., 86944 Unterdießen', location_hint: 'Ehemalige Bauschuttdeponie', hours: H('di,do 16:00-17:00; sa 10:00-12:00'), lat: 47.980737, lng: 10.844273 }),
  hof('1947', { city: 'Utting am Ammersee', site: 'holzhauser-strasse', name: 'Wertstoffhof Utting am Ammersee', address: 'Holzhauser Str., 86919 Utting am Ammersee', location_hint: 'Bei Fa. Eichberg', hours: H('di 17:00-19:00; mi 10:00-12:00; do 17:00-19:00; sa 09:00-12:00'), lat: 48.01397, lng: 11.088552 }),
  hof('49129', { city: 'Weil', site: 'nord', name: 'Wertstoffhof Weil', address: '86947 Weil', location_hint: 'Nördliche Ortsausfahrt', hours: H('mi 14:00-17:00; sa 09:00-12:00'), lat: 48.123992, lng: 10.933424 }),
  hof('84890', { city: 'Windach', site: 'hechenwanger-strasse', name: 'Wertstoffhof Windach', address: 'Hechenwanger Straße, 86949 Windach', hours: H('mi 16:00-19:00; sa 09:00-13:00'), lat: 48.063127, lng: 11.042916 }),
];
