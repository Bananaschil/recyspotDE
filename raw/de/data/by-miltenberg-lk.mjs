import { H, L, A } from '../lib.mjs';
// Landkreis Miltenberg: Kommunale Abfallwirtschaft im Landratsamt. Wertstoffhof Süd Bürgstadt, Müllumladestation Erlenbach (mit Wertstoffhof), Kreismülldeponie Guggenberg.
// Private Anlieferungen nur mit Voranmeldung (terminland).
const base = 'https://www.landkreis-miltenberg.de/themen/abfall/';
const fees = 'https://www.landkreis-miltenberg.de/themen/abfall/satzung-und-gebuehren.html?file=files%2FLandratsamt%2FThemen%2FAbfall%2FSatzung_Gebuehren%2FInformationen%2FAnliefergebuehren_Wertstoffhoefe.pdf';
const appt = {
  appointment: 'required',
  appointment_note: 'Private Anlieferungen nur mit Voranmeldung online; ohne Internet telefonisch Mo-Fr 08:00-12:00 unter 09371 501-392. Terminbestätigung mitbringen.',
  appointment_url: 'https://www.terminland.de/abfallwirtschaft-miltenberg',
  fees_source_url: fees, accepts_source_url: fees, checked_at: '2026-12-18', none: ['payment', 'exceptions', 'holidays'],
  fees: [
    { item: 'Altholz, Sperrmüll, Bauschutt, Erdaushub, Flachglas (je Kategorie und Arbeitstag)', price: 'bis 0,2 t kostenlos; darüber Altholz € 144,50 /t, Sperrmüll € 197,40 /t, Bauschutt € 24,10 bzw. € 125,30 /t (Ytong, Rigips), Erdaushub € 19,30 /t, Flachglas € 77,00 /t' },
    { item: 'Restmüll, Baustellenabfälle, brennbare Abfälle', price: 'bis 50/100/150/200 kg € 8,00 / € 16,00 / € 24,00 / € 32,00; sonst € 197,40 /t' },
    { item: 'Grüngut', price: 'bis 200 kg € 8,20 pauschal, sonst € 31,80 /t (Elsenfeld, Erlenbach, Eichenbühl, Obernburg kostenlos)' },
    { item: 'Asbest / künstliche Mineralfasern (Big-Bag)', price: '€ 19,25 bis 100 kg, € 38,50 bis 200 kg; sonst € 187,90 /t bzw. € 234,90 /t' },
    { item: 'Gefährliches Altholz, teerhaltige Dachbahnen', price: '€ 40,40 bis 100 kg, € 80,80 bis 200 kg; sonst € 374,30 /t' },
    { item: 'Reifen bis 70 cm / über 70 cm (mit Felge doppelt)', price: '€ 5,00 / € 14,50' },
    { item: 'Bioabfälle', price: '€ 21,00 bis 200 kg; sonst € 125,30 /t' },
    { item: 'Metall, Papier, Elektrogeräte, Altkleider, Kork, Styropor, Gelbe Säcke, Problemabfälle', price: 'kostenlos' },
  ],
  limits: 'Freimengen je Abfallkategorie nur einmal pro Arbeitstag; Objekt-Nummer vom Gebührenbescheid mitbringen. Ab 0,5 t in Erlenbach und Bürgstadt Transportzuschlag € 30,30 /t.',
};
const accAll = {
  hout: 'bis 0,2 t frei', 'c-hout': 'bis 0,2 t frei; gefährliches Holz (Bahnschwellen) kostenpflichtig', textiel: '', puin: 'bis 0,2 t frei', gips: 'Ytong, Rigips bis 0,2 t frei',
  'bouw-sloopafval': 'kostenpflichtig', elektrisch: '', grond: 'bis 0,2 t frei', vlakglas: 'bis 0,2 t frei', kurk: '', metaal: 'auch Kabelreste', papier: '', banden: '€ 5,00 bzw. € 14,50',
  restafval: 'Staffelpreise ab € 8,00', 'grof-restafval': 'bis 0,2 t frei', piepschuim: 'Verpackungsstyropor', pmd: 'Gelbe Säcke', gft: 'kostenpflichtig', dakleer: 'teerhaltige Dachbahnen, kostenpflichtig',
  asbest: 'im Big-Bag', mineralwolle: 'im Big-Bag',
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
    limits: 'Nur haushaltsübliche Mengen; Bauschutt und Erdaushub max. 0,5 m³, Asbest max. 200 kg, Mineralfasern max. 200 Liter, Elektrogeräte max. 30 cm Kantenlänge; ab 0,5 t Transportzuschlag.',
    accepts: A({ ...accAll, asbest: 'max. 200 kg, im Big-Bag', mineralwolle: 'max. 200 Liter, im Big-Bag', elektrisch: 'max. 30 cm Kantenlänge' }), not_accepted: ['tuinafval', 'kca'],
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
    accepts: A({ ...accAll, tuinafval: 'kostenpflichtig, für Elsenfeld, Erlenbach, Obernburg kostenlos', kca: 'Problemabfälle kostenlos', asbest: 'max. 200 kg, im Big-Bag' }), access: 'Für Privatanlieferer aus dem Landkreis (Objekt-Nummer vom Gebührenbescheid).',
    source_url: base + 'muellumladestation-erlenbach.html',
  }),
  L({
    kreis: '09676', city: 'Eichenbühl', district: 'Guggenberg', site: 'kreismuelldeponie-guggenberg', name: 'Kreismülldeponie Guggenberg', operator: 'Landkreis Miltenberg (Kommunale Abfallwirtschaft)',
    address: 'Rütschdorfer Straße, 63928 Eichenbühl', phone: '09378 740',
    hours: H('mo,di 08:00-12:00,12:45-16:00; mi 08:00-12:00; do,fr 08:00-12:00,12:45-16:00; sa 08:00-13:00'),
    ...appt,
    notes: ['Asbest nur nach Voranmeldung und Terminabsprache.', 'Abfälle bitte vorsortiert anliefern.'],
    accepts: A({ ...accAll, tuinafval: 'kostenpflichtig, für Eichenbühl kostenlos', kca: 'Problemabfälle kostenlos' }), access: 'Für Privatanlieferer aus dem Landkreis (Objekt-Nummer vom Gebührenbescheid).',
    source_url: base + 'kreismuelldeponie-guggenberg.html',
  }),
];
