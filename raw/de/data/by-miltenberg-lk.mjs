import { H, L } from '../lib.mjs';
// Landkreis Miltenberg: Kommunale Abfallwirtschaft im Landratsamt. Wertstoffhof Süd Bürgstadt, Müllumladestation Erlenbach (mit Wertstoffhof), Kreismülldeponie Guggenberg.
// Private Anlieferungen nur mit Voranmeldung (terminland).
const base = 'https://www.landkreis-miltenberg.de/themen/abfall/';
const fees = 'https://www.landkreis-miltenberg.de/themen/abfall/satzung-und-gebuehren.html?file=files%2FLandratsamt%2FThemen%2FAbfall%2FSatzung_Gebuehren%2FInformationen%2FAnliefergebuehren_Wertstoffhoefe.pdf';
const appt = {
  appointment: 'required',
  appointment_note: 'Private Anlieferungen nur mit Voranmeldung online; ohne Internet telefonisch Mo-Fr 08:00-12:00 unter 09371 501-392. Terminbestätigung mitbringen.',
  appointment_url: 'https://www.terminland.de/abfallwirtschaft-miltenberg',
  fees_source_url: fees,
};
const WINTER = { from: '11-01', to: '03-31' };
export default [
  L({
    kreis: '09676', city: 'Bürgstadt', site: 'sued', name: 'Wertstoffhof Süd Bürgstadt', operator: 'Landkreis Miltenberg (Kommunale Abfallwirtschaft)',
    address: 'Industriestraße 3d, 63927 Bürgstadt', phone: '0800 0412412',
    hours: H('mi 12:00-16:00; do,fr 08:00-18:00; sa 08:00-13:00'), hours_note: 'April bis Oktober.',
    alt_hours: [{ label: 'November bis März', hours: H('mi 12:00-16:00; do,fr 08:00-16:00; sa 08:00-13:00'), period: WINTER }],
    ...appt,
    access: 'Nur für Privatanlieferungen.',
    limits: 'Nur haushaltsübliche Mengen; ab 0,5 m³ Bauschutt wird ein Transportzuschlag erhoben.',
    notes: ['Keine Elektrogroßgeräte, keine Problemabfälle, keine Garten- und Grünabfälle.'],
    source_url: base + 'wertstoffhof-buergstadt.html',
  }),
  L({
    kreis: '09676', city: 'Erlenbach a.Main', site: 'muellumladestation', name: 'Müllumladestation Erlenbach', operator: 'Landkreis Miltenberg (Kommunale Abfallwirtschaft)',
    address: 'Südstraße 2, 63906 Erlenbach a.Main', phone: '06022 614367',
    hours: H('mo-mi 08:00-16:00; do,fr 08:00-18:00; sa 08:00-13:00'), hours_note: 'April bis Oktober.',
    alt_hours: [{ label: 'November bis März', hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), period: WINTER }],
    ...appt,
    notes: ['Grünabfallsammelplatz für Elsenfeld, Erlenbach und Obernburg mit eigenen Öffnungszeiten (Sommer Mo, Do 13:00-18:00, Fr 08:00-18:00, Sa 08:00-13:00; Winter Mo, Do, Fr 13:00-16:00, Sa 08:00-13:00).', 'Abfälle bitte vorsortiert anliefern.'],
    source_url: base + 'muellumladestation-erlenbach.html',
  }),
  L({
    kreis: '09676', city: 'Eichenbühl', district: 'Guggenberg', site: 'kreismuelldeponie-guggenberg', name: 'Kreismülldeponie Guggenberg', operator: 'Landkreis Miltenberg (Kommunale Abfallwirtschaft)',
    address: 'Rütschdorfer Straße, 63928 Eichenbühl', phone: '09378 740',
    hours: H('mo,di 08:00-12:00,12:45-16:00; mi 08:00-12:00; do,fr 08:00-12:00,12:45-16:00; sa 08:00-13:00'),
    ...appt,
    notes: ['Asbest nur nach Voranmeldung und Terminabsprache.', 'Abfälle bitte vorsortiert anliefern.'],
    source_url: base + 'kreismuelldeponie-guggenberg.html',
  }),
];
