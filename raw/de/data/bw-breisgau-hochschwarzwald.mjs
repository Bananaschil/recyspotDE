import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Breisgau-Hochschwarzwald: ALB runs 2 RAZ; 16 Recyclinghöfe (mostly run by the Gemeinden, financed by ALB).
// Mobile/monthly Recyclinghöfe Gundelfingen (1. Freitag im Monat) and Münstertal (1. Samstag im Monat) as rules (R).
const listUrl = 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/Recyclinghoefe.html';
const WZ = { wintertime: true, offset_days: 0 };
const BO = 'https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_Dattachment/292490/Benutzungsordnung%20Recyclingh%C3%B6fe%20(Stand%201.%20Januar%202015).pdf';
const XMAS = 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/mitteilung+08_12_26+11_05.html';
// Benutzungsordnung (12): auf allen Höfen Altmetalle, Papier/Kartonagen, Elektroschrott; Kühlgeräte nur auf 8 Höfen.
const KUEHL = ['Bötzingen', 'Breisach', 'Kirchzarten', 'Löffingen', 'March', 'Merzhausen', 'Müllheim', 'Staufen'];
const rhAccepts = (city) => A({ metaal: 'auch Aluminium', papier: '', elektrisch: '', ...(KUEHL.includes(city) ? { 'koel-vries': '' } : {}), glas: '', cd: '', ...(['Gundelfingen', 'Münstertal'].includes(city) ? {} : { textiel: 'Alttextilien und Altkleider' }) });
const RAZ_ACC = {
  elektrisch: 'kostenlos (keine Nachtspeicheröfen)', 'koel-vries': 'kostenlos', zonnepanelen: 'kostenlos', lampen: 'kostenlos',
  papier: 'kostenlos, max. 1 m³ pro Tag', metaal: 'kostenlos',
  'grof-restafval': 'mit Sperrmüllkarte kostenlos; ohne Karte bzw. Übermengen 272,30 €/t, Kleinmengen unter 200 kg 15,00 € je angefangene 0,5 m³',
  matrassen: 'wie Sperrmüll', tapijt: 'wie Sperrmüll ohne Karte (z. B. Läufer)',
  tuinafval: 'aus Privathaushalten kostenlos; Gewerbe: Hecken-/Strauchschnitt 12,00 €/m³, Gras/Laub 32,00 €/m³; Laubsack 3,00 €',
  batterijen: 'kostenlos, auch Autobatterien', cd: 'kostenlos', kurk: 'kostenlos', textiel: 'kostenlos', glas: 'kostenlos, kein Flachglas',
  piepschuim: 'Verpackungsstyropor (privat), kostenlos', cartridges: 'kostenlos',
  hout: 'Altholz A I-A III 116,00 €/t; Kleinmengen unter 200 kg 4,00 € je angefangene 0,25 m³',
  'c-hout': 'Altholz A IV 153,00 €/t; Kleinmengen unter 200 kg 9,00 € je angefangene 0,25 m³',
  puin: 'Mineralische Baureststoffe 103,00 €/t; unter 200 kg 2,50 € je angefangene 20 l; Kleinmengen unter 200 kg und über 100 l 14,00 €; max. 0,5 t pro Tag',
  gips: 'wie mineralische Baureststoffe, getrennt anliefern',
  asbest: '277,00 €/t; Asbestsack 120 l (max. 30 kg) inkl. Entsorgung 9,00 €; max. 250 kg pro Tag, staubdicht verpackt',
  mineralwolle: 'KMF-Sack 120 l 5,00 €, 240 l 9,00 €; max. 0,5 m³ pro Tag, staubdicht verpackt',
  restafval: '272,30 €/t; Kleinmengen unter 200 kg 15,00 € je angefangene 0,5 m³; Restabfallsack 70 l 7,00 €; max. 1,5 t pro Tag',
  banden: 'Pkw-Reifen bis 19 Zoll, max. 4: ohne Felge 3,50 €, mit Felge 5,00 € pro Stück',
};
const RAZ_FEES = [
  { item: 'Restabfall, Sperrmüll ohne Karte', price: '272,30 €/t; unter 200 kg 15,00 € je angefangene 0,5 m³' },
  { item: 'Restabfallsack 70 l', price: '7,00 €' },
  { item: 'Agrarfoliensack 500 l inkl. Entsorgung', price: '17,00 €' },
  { item: 'Mineralische Baureststoffe', price: '103,00 €/t; unter 200 kg 2,50 € je angefangene 20 l; unter 200 kg und über 100 l 14,00 €' },
  { item: 'Asbesthaltige Abfälle', price: '277,00 €/t; Asbestsack 120 l inkl. Entsorgung 9,00 €' },
  { item: 'Künstliche Mineralfasern (KMF-Sack 120 l / 240 l inkl. Entsorgung)', price: '5,00 € / 9,00 €' },
  { item: 'Altholz A I bis A III', price: '116,00 €/t; unter 200 kg 4,00 € je angefangene 0,25 m³' },
  { item: 'Altholz A IV', price: '153,00 €/t; unter 200 kg 9,00 € je angefangene 0,25 m³' },
  { item: 'Hecken- und Strauchschnitt (Gewerbe)', price: '12,00 €/m³' },
  { item: 'Gras, Laub, Rasenschnitt (Gewerbe)', price: '32,00 €/m³' },
  { item: 'Laubsack', price: '3,00 € pro Stück' },
  { item: 'Pkw-Reifen ohne / mit Felge (max. 4)', price: '3,50 € / 5,00 € pro Stück' },
  { item: 'Sperrmüll mit Sperrmüllkarte, Elektrogeräte, Papier, Altmetall, Grünschnitt privat und sonstige Wertstoffe', price: 'kostenlos' },
];
const RAZ_COMMON = {
  appointment: 'none', fees_year: 2027,
  access: 'Für Privathaushalte und Gewerbe. Sperrmüll ist nur mit Sperrmüllkarte kostenlos (Sperrmüllkarten 2026 gelten bis 31.01.2027).',
  limits: 'Papier max. 1 m³, mineralische Baureststoffe max. 0,5 t, Restabfall max. 1,5 t, Asbest max. 250 kg, Mineralfaser max. 0,5 m³ pro Tag und Anlieferer; Kantenlänge max. 2 m; Reifen max. 4 Stück.',
  not_accepted: ['vlakglas'],
  exceptions: X({ '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: XMAS,
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
};
const rh = (city, site, address, hours, lat, lng, extra = {}) => L({
  kreis: '08315', city, site, name: `Recyclinghof ${city}`, operator: extra.operator || `Gemeinde ${city} (im Auftrag der ALB)`,
  address, hours, lat, lng, appointment: 'none',
  accepts: rhAccepts(city), accepts_source_url: BO,
  access: 'Für private Haushalte, Kleingewerbe, öffentliche Einrichtungen und Freiberufler aus dem Landkreis.',
  limits: 'Haushaltsübliche Mengen, in der Regel max. 1 m³ pro Abfallart und Anlieferung.',
  none: ['fees', 'payment', 'phone', 'holidays'],
  checked_at: '2026-12-18',
  notes: ['Annahme von Wertstoffen aus Privathaushalten und Kleingewerbe (z. B. Papier, Kartonagen, Schrott, Elektroschrott, Glas, CDs) sowie Alttextilien.', ...(extra.notes || [])],
  source_url: listUrl, ...extra, ...(extra.notes ? { notes: ['Annahme von Wertstoffen aus Privathaushalten und Kleingewerbe (z. B. Papier, Kartonagen, Schrott, Elektroschrott, Glas, CDs) sowie Alttextilien.', ...extra.notes] } : {}),
});
export default [
  L({
    kreis: '08315', city: 'Eschbach', site: 'raz-breisgau', name: 'Regionales Abfallzentrum (RAZ) Breisgau',
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)',
    address: 'Gewerbepark Breisgau, Ehrenkirchener Straße 3, 79427 Eschbach', phone: '07634 694938-5',
    hours: H('mo,di 09:00-15:00; do,fr 12:00-18:00; sa 08:00-12:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung.',
    appointment: 'none',
    ...RAZ_COMMON,
    notes: ['Nimmt alle Materialien der Recyclinghöfe sowie Sperrmüll, Restmüll, Grünschnitt, Bauschutt, Asbest und Mineralfaser an.', 'Vom 23.12.2026 bis 02.01.2027 geschlossen.'],
    accepts: A(RAZ_ACC),
    fees: RAZ_FEES,
    fees_source_url: 'https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_E629098505/2409635/WEB_Flyer_RAZ_Breisgau_Gebuehren_2027.pdf',
    lat: 47.8923056, lng: 7.6207847,
    source_url: 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/RAZ+Breisgau_+Regionales+Abfallzentrum.html',
  }),
  L({
    kreis: '08315', city: 'Titisee-Neustadt', district: 'Titisee', site: 'raz-hochschwarzwald', name: 'Regionales Abfallzentrum (RAZ) Hochschwarzwald',
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)',
    address: 'Gewerbestraße 16 (Gewerbegebiet Titisee), 79822 Titisee-Neustadt', phone: '07651 933383',
    hours: H('mo,di 09:00-15:00; do,fr 12:00-18:00'), rules: [R('sa 09:00-13:00', { weeks: 'odd' })],
    hours_note: 'Samstags 09:00-13:00 Uhr nur in ungeraden Kalenderwochen. Letzter Einlass 15 Minuten vor Schließung.',
    ...RAZ_COMMON,
    notes: ['Nimmt alle Materialien der Recyclinghöfe sowie Sperrmüll, Restmüll und Grünschnitt an. Ersetzt seit August 2026 die Wertstoffannahme in Eisenbach.', 'Vom 23.12.2026 bis 02.01.2027 geschlossen.'],
    accepts: A({ ...RAZ_ACC, boomstronken: '45,00 €/t; Kleinmengen unter 200 kg pauschal 9,00 € je Anlieferung' }),
    fees: [...RAZ_FEES.slice(0, -2), { item: 'Wurzelstöcke', price: '45,00 €/t; unter 200 kg pauschal 9,00 € je Anlieferung' }, ...RAZ_FEES.slice(-2)],
    fees_source_url: 'https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_E-1230552787/1410864/WEB_Flyer_RAZ_Hochschwarzwald_Gebuehren_2027.pdf',
    lat: 47.9088, lng: 8.16348,
    source_url: 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/RAZ+Hochschwarzwald_+Regionales+Abfallzentrum.html',
  }),
  rh('Ballrechten-Dottingen', 'sportplatz', 'Hohlenweg, beim Sportplatz, Ballrechten-Dottingen', H('fr 17:00-19:00; sa 09:00-11:00'), 47.85493, 7.690429),
  rh('Bötzingen', 'schlossmattenstrasse', 'Schloßmattenstraße 23, Bötzingen', H('mi 17:00-20:00; sa 09:00-14:00'), 48.062213, 7.71862, {
    alt_hours: [{ label: 'Winterzeit', hours: H('mi 17:00-19:00; sa 09:00-14:00'), period: WZ }],
    notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Breisach', 'hafenstrasse', 'Hafenstraße/Wiedengrün, Breisach am Rhein', H('mo 16:00-19:00; fr 16:00-19:00; sa 10:00-13:00'), 48.037534, 7.572181, {
    exceptions: X({ '2026-12-18': 0 }), exceptions_source_url: listUrl }),
  rh('Eichstetten', 'bruckmatten', 'Gewerbegebiet Bruckmatten, Eichstetten am Kaiserstuhl', H('mi 19:00-21:00'), 48.09308, 7.753735, {
    alt_hours: [{ label: 'Winterzeit', hours: H('mi 18:30-20:30'), period: WZ }],
    notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Gundelfingen', 'weiherweg', 'Parkplatz Weiherweg (Sportplatz), Gundelfingen', H(''), 48.041143, 7.878117, {
    name: 'Mobiler Recyclinghof Gundelfingen', rules: [R('fr 13:30-16:30', { nth: [1] })],
    hours_note: 'Mobiler Recyclinghof: geöffnet am 1. Freitag im Monat 13:30-16:30 Uhr.' }),
  rh('Hartheim', 'bauhof', 'Bauhof, Grünle 41, Hartheim am Rhein', H('mi 16:00-18:00; sa 10:00-12:00'), 47.940799, 7.627698, {
    alt_hours: [{ label: 'Winterzeit', hours: H('mi 16:00-17:00; sa 10:00-12:00'), period: WZ }],
    notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Ihringen', 'keltenweg', 'Keltenweg 2, Ihringen', H('di 16:00-19:00; sa 09:00-13:00'), 48.03941, 7.638448, { notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Kirchzarten', 'stegener-strasse', 'Stegener Straße 29 (Firma Löffler), Kirchzarten', H('di 09:00-12:00; do 15:30-18:30; sa 08:00-13:00'), 47.97135, 7.959061, {
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung.' }),
  rh('Lenzkirch', 'gewerbegebiet', 'Im Gewerbegebiet, Lenzkirch', H('mi 17:00-19:00; sa 10:00-13:00'), 47.876393, 8.191106),
  rh('Löffingen', 'kesselstrasse', 'Kesselstraße 12, Löffingen', H('do 16:00-18:00; sa 10:00-12:00'), 47.88414, 8.339522),
  rh('March', 'neuershausen', 'Gewerbestraße, March-Neuershausen', H('mi 17:00-19:00; fr 15:00-17:00; sa 08:30-11:30'), 48.072272, 7.762023, { district: 'Neuershausen' }),
  rh('Merzhausen', 'l122', 'L 122 zwischen Merzhausen und Au, Höhe Sportgelände', H('mi 14:00-18:00; sa 09:00-13:00'), 47.962315, 7.830711, {
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)', exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: XMAS, }),
  rh('Müllheim', 'renkenrunstrasse', 'Renkenrunstraße (vor Breisgau-Kompost GmbH), Müllheim im Markgräflerland', H('mi 14:00-17:00; sa 10:00-14:00'), 47.816696, 7.602989, {
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)', exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: XMAS, }),
  rh('Münstertal', 'belchenhalle', 'Parkplatz Belchenhalle, Münstertal/Schwarzwald', H(''), 47.85317, 7.78745, {
    name: 'Mobiler Recyclinghof Münstertal', rules: [R('sa 09:00-11:00', { nth: [1] })],
    hours_note: 'Mobiler Recyclinghof: geöffnet am 1. Samstag im Monat 09:00-11:00 Uhr.', notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Schluchsee', 'bauhof', 'Bauhof, Sägackerweg, Schluchsee', H('mi 15:30-16:30'), 47.821612, 8.168861),
  rh('Staufen', 'kirchhofener-strasse', 'Kirchhofener Straße, Staufen im Breisgau', H('mi 14:00-18:00; fr 15:00-18:00; sa 09:00-12:00'), 47.890111, 7.729027, {
    alt_hours: [
      { label: 'November', hours: H('mi 14:00-18:00; sa 09:00-12:00'), period: { from: '11-01', to: '11-30' } },
      { label: 'Dezember bis Februar', hours: H('mi 14:00-17:00; sa 09:00-12:00'), period: { from: '12-01', to: '02-28' } },
    ],
    notes: ['Auch Grünschnittsammelstelle.'] }),
  rh('Umkirch', 'rohrmatten', 'Rohrmatten, Umkirch', H('mi 16:00-18:00; fr 14:00-16:00; sa 10:00-12:00'), 48.039938, 7.7636),
];
