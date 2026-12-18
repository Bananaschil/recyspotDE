import { H, L, R } from '../lib.mjs';
// AbfallWirtschaftsGesellschaft mbH (AWG) Bassum, Landkreis Diepholz. Wertstoffhöfe + Mini-Wertstoffhöfe (Mini-Wertstoffhof-Suche auf derselben Seite).
const src = 'https://www.awg-bassum.de/wertstoffhoefe-sammelstellen.html';
const feesUrl = 'https://www.awg-bassum.de/files/AWG/Preisliste/Flyer_Preisliste_Wertstoffh%C3%B6fe_2026.pdf';
const op = 'AbfallWirtschaftsGesellschaft mbH (AWG) Bassum';
const whf = {
  kreis: '03251', operator: op, appointment: 'none', phone: '04241 801-0',
  access: 'Nur Anlieferer (Haushalte und Kleingewerbe) aus dem Landkreis Diepholz; Personalausweis kann verlangt werden. Samstags nur Pkw mit/ohne Anhänger und Kleintransporter bis 2,8 t, keine Zugmaschinen.',
  limits: 'Max. 3 m³ pro Anlieferung, Bauabfälle max. 0,5 m³. Nur Pkw (mit/ohne Anhänger) und Kleintransporter bis 2,8 t.',
  fees: [
    { item: 'Sperrabfall, Elektro-Altgeräte, Verpackungen, Altmetall, Altpapier, Altglas, Altkleider', price: 'kostenlos' },
    { item: 'Problemabfall (bis 20 l/kg je Abfallart, Privathaushalte)', price: 'kostenlos' },
    { item: 'Restabfall-Kleinmenge bis 0,5 m³ / bis 1 m³ (Privathaushalte)', price: '€ 10 / € 20' },
    { item: 'Grünabfall-Kleinmenge bis 0,5 m³', price: '€ 4,50' },
    { item: 'Grünabfall bis 20 cm Stammdurchmesser', price: '€ 9 pro m³' },
    { item: 'Altholz unbelastet / schwach belastet', price: '€ 15 / € 20 pro m³' },
  ],
  fees_source_url: feesUrl, payment: 'Bargeldlose Zahlung möglich.',
  notes: ['Asbest, Dämmmaterial, Dachpappe und stark belastete Holzabfälle nur im Entsorgungszentrum Bassum (Mo-Fr).'],
  hazardous: true, source_url: src,
};
const mini = { kreis: '03251', operator: op, appointment: 'none', source_url: src };
export default [
  L({ ...whf, city: 'Bassum', site: 'entsorgungszentrum', name: 'Entsorgungszentrum / Wertstoffhof Bassum', address: 'Klövenhausen 20, 27211 Bassum',
    hours: H('mo-fr 07:30-17:00; sa 08:00-13:00'), lat: 52.8229751, lng: 8.6983419,
    notes: ['Siedlungsabfälle über 3 m³ werden an der Waage gewogen und abgerechnet.', 'Nachtspeicheröfen und Photovoltaikmodule nur hier.', 'Asbest, Dämmmaterial und andere gefährliche Abfälle Mo-Fr 07:30-17:00.'] }),
  L({ ...whf, city: 'Diepholz', district: 'Aschen', site: 'aschen', name: 'Wertstoffhof Diepholz-Aschen', address: 'Lindloge 50, 49356 Diepholz',
    hours: H('mo,di,do,fr 09:00-16:00; sa 08:00-13:00'),
    alt_hours: [{ label: 'März bis November', hours: H('mo,di,do,fr 09:00-17:00; sa 08:00-13:00'), period: { from: '03-01', to: '11-30' } }],
    hours_note: 'Mittwoch geschlossen. Mo/Di/Do/Fr im Dezember, Januar und Februar nur bis 16:00.',
    checked_at: '2026-12-18' }),
  L({ ...whf, city: 'Sulingen', site: 'rudolf-diesel-str', name: 'Wertstoffhof Sulinger Land', address: 'Rudolf-Diesel-Str. 11, 27232 Sulingen',
    hours: H('mo-mi 09:00-17:00; fr 09:00-18:00; sa 08:00-13:00'), lat: 52.673789, lng: 8.8036224 }),
  L({ ...whf, city: 'Weyhe', district: 'Melchiorshausen', site: 'stuhr-weyhe', name: 'Wertstoffhof Stuhr/Weyhe', address: 'Margarete-Steiff-Str. 9, 28844 Weyhe',
    location_hint: 'Im Gewerbegebiet Melchiorshausen an der B6.', hours: H('mo-do 09:00-17:00; fr 09:00-18:00; sa 08:00-14:00'), lat: 52.9691886, lng: 8.7919401 }),
  // Mini-Wertstoffhöfe (Problemabfall, Hartkunststoff, Altmetall, Elektrokleingeräte u. a.)
  L({ ...mini, city: 'Rehden', site: 'niedersachsenstr', name: 'Mini-Wertstoffhof / Grünabfallsammelstelle Rehden', address: 'Niedersachsenstr. 36, Rehden',
    hours: H('sa 09:00-12:00'), notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte, Grünabfall.'], hazardous: true }),
  L({ ...mini, city: 'Lemförde', district: 'Hüde', site: 'hueder-fladder', name: 'Mini-Wertstoffhof Lemförde-Hüde (ehemalige Deponie)', address: 'Hüder Fladder, Hüde',
    hours: H('fr 15:00-17:00; sa 10:00-12:00'), limits: 'Bauschutt bis 0,5 m³.',
    notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte, Grünabfall, Altholz (unbelastet/gering belastet), Altpapier, saubere Folien, Bauschutt.'], hazardous: true }),
  L({ ...mini, city: 'Wagenfeld', site: 'hasslinger-weg', name: 'Mini-Wertstoffhof Wagenfeld (Baubetriebshof)', address: 'Haßlinger Weg 42, Wagenfeld',
    hours: H('do 15:00-17:30; fr 13:00-14:30'), notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte.'], hazardous: true }),
  L({ ...mini, city: 'Barnstorf', site: 'am-bremer-dreh', name: 'Mini-Wertstoffhof Barnstorf (Barnstorfer Umwelt- und Erlebnis-Zentrum)', address: 'Am Bremer Dreh 1, Barnstorf',
    hours: H('di-fr 09:00-12:00,14:00-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'April bis September', hours: H('di-fr 09:00-12:00,14:00-17:00; sa 09:00-12:00'), period: { from: '04-01', to: '09-30' } }],
    hours_note: 'Nachmittags Oktober bis März nur 14:00-16:00.',
    notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte, Grünabfall, Altpapier, Altglas.'], hazardous: true }),
  L({ ...mini, city: 'Kirchdorf', site: 'im-nordfeld', name: 'Mini-Wertstoffhof Kirchdorf (Baubetriebshof)', address: 'Im Nordfeld 1, Kirchdorf',
    hours: H(''), rules: [R('sa 10:00-12:00', { nth: [1, 3] }), R('do 16:00-18:00', { nth: [2, 4] })],
    hours_note: 'Jeden 1. und 3. Samstag im Monat 10:00-12:00, jeden 2. und 4. Donnerstag im Monat 16:00-18:00.',
    notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte, Altpapier.'], hazardous: true }),
  L({ ...mini, city: 'Siedenburg', site: 'moordamm', name: 'Mini-Wertstoffhof Siedenburg (Baubetriebshof)', address: 'Moordamm 1, Siedenburg',
    hours: H('sa 10:00-12:00'), notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte.'], hazardous: true }),
  L({ ...mini, city: 'Bruchhausen-Vilsen', site: 'am-gaswerk', name: 'Mini-Wertstoffhof Bruchhausen-Vilsen', address: 'Am Gaswerk 1, Bruchhausen-Vilsen',
    hours: H('do 14:00-17:00; sa 10:00-12:00'), notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte, Altpapier, Verpackungen, Altholz, Sonstiges.'], hazardous: true }),
  L({ ...mini, city: 'Weyhe', site: 'baubetriebshof', name: 'Mini-Wertstoffhof Weyhe (Baubetriebshof)', address: 'Im Bruch 21, Weyhe',
    hours: H('mo,di,do 08:00-12:00,14:00-16:00; mi 08:00-12:00,14:00-15:30; fr 08:00-12:00'), rules: [R('sa 10:00-12:00', { nth: [1] })], hours_note: 'Zusätzlich jeden 1. Samstag im Monat 10:00-12:00.',
    notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte.'], hazardous: true }),
  L({ ...mini, city: 'Stuhr', site: 'bruchstr', name: 'Mini-Wertstoffhof Stuhr (Baubetriebshof)', address: 'Bruchstr. 20, Stuhr',
    hours: H('mo-do 08:00-12:00,12:30-15:30; fr 08:00-12:00'), notes: ['Annahme: Problemabfall, Hartkunststoff, Altmetall, Computer/IT, Haushaltskleingeräte.'], hazardous: true }),
];
