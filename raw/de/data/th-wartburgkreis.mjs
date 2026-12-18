import { H, L } from '../lib.mjs';
// Abfallwirtschaftszweckverband Wartburgkreis – Stadt Eisenach (AZV). Covers Wartburgkreis incl. Eisenach.
const src = 'https://www.azv-wak-ea.de/entsorgung/abfallarten/wertstoff';
const common = { kreis: '16063', operator: 'Abfallwirtschaftszweckverband Wartburgkreis – Stadt Eisenach (AZV)', appointment: 'none', payment: 'Nur Kartenzahlung', fees_source_url: src, source_url: src };
const free = { item: 'Leichtverpackungen, Papier/Pappe, Altkleider, Altglas, Metallschrott, Elektrogeräte, Kühlgeräte bis 400 l', price: 'kostenlos' };
export default [
  L({ ...common, city: 'Hörselberg-Hainich', district: 'Großenlupnitz', site: 'grossenlupnitz', name: 'Wertstoffhof Großenlupnitz', address: 'Am Kreuz 7, 99820 Hörselberg-Hainich-Großenlupnitz',
    hours: H('di,mi,fr 08:00-16:00; do 08:00-18:00; sa 09:00-14:00'),
    access: 'Nur für Privathaushalte und Kleingewerbe.',
    fees: [free, { item: 'Schadstoffe aus Haushalten', price: 'kostenlos' }, { item: 'Bauschutt (bis max. 1 m³)', price: '62,36 € pro t' }, { item: 'Reifen, Asbest, Dämmstoffe', price: 'kostenpflichtig nach Entgeltordnung' }],
    hazardous: true, hours_note: 'Schadstoffannahme durch das Schadstoffmobil samstags 09:00-14:00 Uhr.',
    notes: ['Alle Abfallarten können über die Waage kostenpflichtig abgegeben werden; ggf. Mindestgebühr.'] }),
  L({ ...common, city: 'Krayenberggemeinde', district: 'Merkers', site: 'merkers', name: 'Müllumladestation & Wertstoffhof Merkers', address: 'Planstraße C, 36460 Krayenberggemeinde',
    hours: H('mo-fr 08:00-16:00; sa 09:00-14:00'),
    access: 'Für Privathaushalte und Gewerbe.',
    fees: [free, { item: 'Haus- und Sperrmüll (nach Verwiegung)', price: '153,70 € pro t; Mindestgebühr bis 50 kg 7,50 €' }, { item: 'Bauschutt (bis max. 1 m³)', price: '62,36 € pro t' }, { item: 'Reifen, Dämmstoffe', price: 'kostenpflichtig nach Entgeltordnung' }] }),
];
