import { H, L } from '../lib.mjs';
// A+B Abfallwirtschafts- und Beschäftigungsbetrieb Landkreis Peine.
const base = 'https://www.ab-peine.de/Standorte/Wertstoffh%C3%B6fe/';
const common = {
  kreis: '03157', operator: 'A+B Abfallwirtschafts- und Beschäftigungsbetrieb Landkreis Peine', appointment: 'none',
  access: 'Nur Abfälle, die im Landkreis Peine angefallen sind.',
  fees: [
    { item: 'Altglas (Hohlglas), Altkleider, Papier/Pappe, Gelber Sack, Schrott/Metall', price: 'kostenlos' },
    { item: 'Garten-/Bioabfall bis 1 m³ / 1 bis max. 2 m³', price: '€ 10,00 / € 20,00' },
    { item: 'Altholz bis 1 m³ / 1 bis max. 2 m³', price: '€ 7,00 / € 11,00' },
    { item: 'Bauschutt (max. 1 m³)', price: '€ 10,00 pro Anlieferung' },
  ],
  payment: 'EC-Karte möglich (mobiles EC-Cash-Gerät); keine Kreditkarte.',
  limits: 'Garten-/Bioabfall und Altholz max. 2 m³, Bauschutt max. 1 m³ pro Anlieferung.',
};
const klein = 'Elektrokleingeräte bis 50 cm Kantenlänge; Großgeräte, Bildschirme und Lampen nur in Peine und Stedum. Flachglas nur in Stedum.';
export default [
  L({ ...common, city: 'Hohenhameln', district: 'Stedum-Bekum', site: 'stedum', name: 'Wertstoffhof im Abfallentsorgungszentrum Stedum', address: 'Hildesheimer Straße 15, 31249 Hohenhameln',
    hours: H('mo-di 08:00-16:00; mi 08:00-17:00; do-fr 08:00-16:00; sa 08:00-12:00'), hazardous: true, limits: undefined,
    fees: [{ item: 'Altpapier, Gelber Sack, Schrott/Metall', price: 'kostenlos' }, { item: 'Übrige Abfälle', price: 'gebührenpflichtig nach Verwiegung' }],
    payment: 'Grünabfall-SB-Bereich (nur Pkw ohne Anhänger): Kassenautomat, keine Barzahlung.',
    notes: ['Gebührenpflichtiger Bereich über Waage; Sperrmüll mit Formular an der Einfahrt.', 'Sonderabfallzwischenlager auf dem Gelände.', 'Alle Elektroaltgeräte, Flachglas und Lampen.'],
    source_url: base + 'Wertstoffhof-im-Abfallentsorgungszentrum/' }),
  L({ ...common, city: 'Peine', district: 'Peine-Süd', site: 'fritz-stegen-allee', name: 'Wertstoffhof Peine', address: 'Fritz-Stegen-Allee, 31226 Peine',
    hours: H('di-fr 08:00-16:00; sa 08:00-12:00'), notes: ['Lampen bis 20 Stück kostenlos.', 'Flachglas nur in Stedum.'], fees_source_url: base + 'Wertstoffhof-Peine/', source_url: base + 'Wertstoffhof-Peine/' }),
  L({ ...common, city: 'Edemissen', site: 'muedesser-strasse', name: 'Wertstoffhof Edemissen', address: 'Mödesser Straße, 31234 Edemissen', location_hint: 'Richtung Kläranlage.',
    hours: H('fr 09:00-16:00; sa 08:00-12:00'), notes: [klein], fees_source_url: base + 'Wertstoffhof-Edemissen/', source_url: base + 'Wertstoffhof-Edemissen/' }),
  L({ ...common, city: 'Lengede', district: 'Broistedt', site: 'broistedt', name: 'Wertstoffhof Lengede', address: 'Vechelder Straße 26, 38268 Lengede-Broistedt',
    hours: H('mo 09:00-17:00; fr 09:00-17:00; sa 08:00-12:00'), notes: [klein], fees_source_url: base + 'Wertstoffhof-Lengede/', source_url: base + 'Wertstoffhof-Lengede/' }),
  L({ ...common, city: 'Vechelde', district: 'Wedtlenstedt', site: 'wedtlenstedt', name: 'Wertstoffhof Wedtlenstedt', address: 'Landstraße von Vechelade nach Bortfeld, 38159 Vechelde-Wedtlenstedt',
    hours: H('do 09:00-16:30; fr 08:00-15:30; sa 08:00-12:00'), notes: [klein], fees_source_url: base + 'Wertstoffhof-Wedtlenstedt/', source_url: base + 'Wertstoffhof-Wedtlenstedt/' }),
];
