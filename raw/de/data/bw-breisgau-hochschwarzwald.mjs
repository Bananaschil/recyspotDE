import { H, X, L, R } from '../lib.mjs';
// Landkreis Breisgau-Hochschwarzwald: ALB runs 2 RAZ; 16 Recyclinghöfe (mostly run by the Gemeinden, financed by ALB).
// Mobile/monthly Recyclinghöfe Gundelfingen (1. Freitag im Monat) and Münstertal (1. Samstag im Monat) as rules (R).
const listUrl = 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/Recyclinghoefe.html';
const WZ = { wintertime: true, offset_days: 0 };
const rh = (city, site, address, hours, lat, lng, extra = {}) => L({
  kreis: '08315', city, site, name: `Recyclinghof ${city}`, operator: extra.operator || `Gemeinde ${city} (im Auftrag der ALB)`,
  address, hours, lat, lng, appointment: 'none',
  notes: ['Annahme von Wertstoffen aus Privathaushalten und Kleingewerbe (z. B. Papier, Kartonagen, Schrott, Elektroschrott, Glas, CDs) sowie Alttextilien.', ...(extra.notes || [])],
  source_url: listUrl, ...extra, ...(extra.notes ? { notes: ['Annahme von Wertstoffen aus Privathaushalten und Kleingewerbe (z. B. Papier, Kartonagen, Schrott, Elektroschrott, Glas, CDs) sowie Alttextilien.', ...extra.notes] } : {}),
});
const razFees = [
  { item: 'Sperrmüll mit Sperrmüllkarte, Elektrogeräte, Papier/Pappe (max. 1 m³ pro Tag), Altmetall, Grünschnitt aus Privathaushalten', price: 'kostenlos' },
  { item: 'Pkw-Reifen (max. 4)', price: '€ 3,50 pro Stück; mit Felge € 5,00' },
];
export default [
  L({
    kreis: '08315', city: 'Eschbach', site: 'raz-breisgau', name: 'Regionales Abfallzentrum (RAZ) Breisgau',
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)',
    address: 'Gewerbepark Breisgau, Ehrenkirchener Straße 3, 79427 Eschbach', phone: '07634 694938-5',
    hours: H('mo,di 09:00-15:00; do,fr 12:00-18:00; sa 08:00-12:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung.',
    appointment: 'none',
    limits: 'Restmüll max. 1,5 t, mineralische Baureststoffe max. 0,5 t, Asbest max. 250 kg, Mineralfaser max. 0,5 m³ pro Tag und Anlieferer; Kantenlänge max. 2 m.',
    notes: ['Nimmt alle Materialien der Recyclinghöfe sowie Sperrmüll, Restmüll, Grünschnitt, Bauschutt, Asbest und Mineralfaser an.'],
    fees: razFees,
    fees_source_url: 'https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_E869289074/2409635/WEB_Flyer_RAZ_Breisgau_Gebuehren_2026.pdf',
    lat: 47.8923056, lng: 7.6207847,
    source_url: 'https://www.breisgau-hochschwarzwald.de/Start/Service+_+Verwaltung/RAZ+Breisgau_+Regionales+Abfallzentrum.html',
  }),
  L({
    kreis: '08315', city: 'Titisee-Neustadt', district: 'Titisee', site: 'raz-hochschwarzwald', name: 'Regionales Abfallzentrum (RAZ) Hochschwarzwald',
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)',
    address: 'Gewerbestraße 16 (Gewerbegebiet Titisee), 79822 Titisee-Neustadt', phone: '07651 933383',
    hours: H('mo,di 09:00-15:00; do,fr 12:00-18:00'), rules: [R('sa 09:00-13:00', { weeks: 'odd' })],
    hours_note: 'Samstags 09:00-13:00 Uhr nur in ungeraden Kalenderwochen. Letzter Einlass 15 Minuten vor Schließung.',
    appointment: 'none',
    notes: ['Nimmt alle Materialien der Recyclinghöfe sowie Sperrmüll, Restmüll und Grünschnitt an. Ersetzt seit August 2026 die Wertstoffannahme in Eisenbach.'],
    fees: razFees,
    fees_source_url: 'https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_E-2039718121/1410864/WEB_Flyer_RAZ_Hochschwarzwald_Gebuehren_2026.pdf',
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
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)' }),
  rh('Müllheim', 'renkenrunstrasse', 'Renkenrunstraße (vor Breisgau-Kompost GmbH), Müllheim im Markgräflerland', H('mi 14:00-17:00; sa 10:00-14:00'), 47.816696, 7.602989, {
    operator: 'Abfallwirtschaft Landkreis Breisgau-Hochschwarzwald (ALB)' }),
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
