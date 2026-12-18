import { H, L } from '../lib.mjs';
// Landkreis Stade, Abfallwirtschaft: 2 Abfallwirtschaftszentren + 3 Wertstoffhöfe (Kompostierplätze/Grüngutsammelstellen nur Grün: not included).
const src = 'https://abfall.landkreis-stade.de/leistungen/annahmestellen/';
const feesUrl = 'https://abfall.landkreis-stade.de/fileadmin/media/dokumente/UEbersicht_Abfallannahmegebuehren_2025_2026.pdf';
const season = (h) => ({ alt_hours: [{ label: 'März bis Oktober', hours: H(h), period: { from: '03-01', to: '10-31' } }] });
const common = {
  kreis: '03359', operator: 'Landkreis Stade, Abfallwirtschaft', appointment: 'none', source_url: src, fees_source_url: src,
  payment: 'Bar, EC-Karte oder Kreditkarte',
  fees: [
    { item: 'Sperrmüll (bis 2 m³)', price: 'gebührenfrei' },
    { item: 'Elektro- und Elektronikgeräte, Altmetall', price: 'gebührenfrei' },
    { item: 'Grün- und Gehölzabfälle aus Haushalten', price: 'gebührenfrei' },
    { item: 'Übrige Abfälle (Restabfall, Bauschutt, Altholz u. a.)', price: 'gebührenpflichtig laut Gebührensatzung' },
  ],
  limits: 'Boden max. 0,5 m³ pro Woche. Gewerbliche Anlieferungen nur in haushaltsüblicher Art und Menge; Grün- und Gehölzabfälle max. 2 m³ pro Woche.',
};
const whNotes = ['Nur Elektro-Kleingeräte und Bildschirme; Großgeräte nur bei den Abfallwirtschaftszentren.', 'Altholz A IV (z. B. behandelte Gartenmöbel) nur bei den Abfallwirtschaftszentren.'];
export default [
  L({ ...common, city: 'Stade', site: 'awz-stade-sued', name: 'Abfallwirtschaftszentrum Stade-Süd', address: 'Klarenstrecker Damm 50, 21684 Stade',
    hours: H('mo-fr 08:00-16:00; sa 08:00-14:00'), hazardous: true,
    hours_note: 'Sonderabfallannahme Mo-Fr 08:00-13:00 und 13:30-16:00 Uhr, Sa 08:00-13:00 und 13:30-14:00 Uhr; an Donnerstagen mit Schadstoffmobil-Tour (Februar bis November) geschlossen.',
    notes: ['Nimmt auch Altholz A IV, Altreifen, Asbest, künstliche Mineralfasern, HBCD-Abfälle und Autobatterien an.'] }),
  L({ ...common, city: 'Neu Wulmstorf', district: 'Ardestorf', site: 'awz-buxtehude-ardestorf', name: 'Abfallwirtschaftszentrum Buxtehude-Ardestorf', address: 'Ardestorf 15a, 21629 Neu Wulmstorf',
    hours: H('mo-fr 08:00-16:00; sa 08:00-14:00'),
    notes: ['Nimmt auch Altholz A IV, Altreifen, Asbest, künstliche Mineralfasern und HBCD-Abfälle an.'] }),
  L({ ...common, city: 'Oldendorf', site: 'wertstoffhof', name: 'Wertstoffhof Oldendorf', address: 'Timmerlade 2a, 21726 Oldendorf',
    hours: H('di 10:00-16:30; sa 08:00-12:00'), ...season('di 10:00-17:30; sa 08:00-12:00'), notes: whNotes }),
  L({ ...common, city: 'Fredenbeck', district: 'Wedel', site: 'wertstoffhof-wedel', name: 'Wertstoffhof Wedel', address: 'Mulsumer Weg 50, 21717 Fredenbeck',
    hours: H('mi 10:00-16:30; sa 08:00-12:00'), ...season('mi 10:00-17:30; sa 08:00-12:00'), notes: whNotes }),
  L({ ...common, city: 'Wischhafen', site: 'wertstoffhof', name: 'Wertstoffhof Wischhafen', address: 'Stader Str. 63a, 21737 Wischhafen',
    hours: H('fr 10:00-12:00,12:30-17:00'), notes: [...whNotes, 'Keine Annahme von Grün- und Gehölzabfällen.'],
    fees: common.fees.filter((f) => !f.item.startsWith('Grün')) }),
];
