import { A, H, L, X } from '../lib.mjs';
// Abfallwirtschaftszweckverband Wartburgkreis – Stadt Eisenach (AZV). Covers Wartburgkreis incl. Eisenach.
const src = 'https://www.azv-wak-ea.de/entsorgung/abfallarten/wertstoff';
// Round 8: kostenlos/kostenpflichtig lists from the Wertstoff page; holiday news of 09.12.2026; phone = AZV Beratung Deponien, Wertstoffhöfe.
const XMAS = 'https://www.azv-wak-ea.de/service/news/detail?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=19&cHash=878e792595b35ef9f9c075170175cfd9';
const FREE = { pmd: 'Leichtverpackungen, kostenlos', papier: 'auch Pappe und Kartonagen, kostenlos', textiel: 'Altkleider, kostenlos', glas: 'Altglas, kostenlos',
  metaal: 'Metallschrott, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'bis max. 400 l Inhalt, kostenlos', puin: 'Bauschutt bis max. 1 m³, 62,36 €/t',
  banden: 'mit und ohne Felgen, kostenpflichtig', mineralwolle: 'Dämmstoffe, kostenpflichtig' };
const common = { phone: '03695 673471', limits: 'Bauschutt bis max. 1 m³; Kühlgeräte bis max. 400 l Inhalt.', checked_at: '2026-12-18',
  exceptions: X({ '2026-12-24': '12:00', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00' }), exceptions_source_url: XMAS, none: ['holidays'], kreis: '16063', operator: 'Abfallwirtschaftszweckverband Wartburgkreis – Stadt Eisenach (AZV)', appointment: 'none', payment: 'Nur Kartenzahlung', fees_source_url: src, source_url: src };
const free = { item: 'Leichtverpackungen, Papier/Pappe, Altkleider, Altglas, Metallschrott, Elektrogeräte, Kühlgeräte bis 400 l', price: 'kostenlos' };
export default [
  L({ ...common, city: 'Hörselberg-Hainich', district: 'Großenlupnitz', site: 'grossenlupnitz', name: 'Wertstoffhof Großenlupnitz', address: 'Am Kreuz 7, 99820 Hörselberg-Hainich-Großenlupnitz',
    hours: H('di,mi,fr 08:00-16:00; do 08:00-18:00; sa 09:00-14:00'),
    access: 'Nur für Privathaushalte und Kleingewerbe.',
    accepts: A({ ...FREE, kca: 'Sonderabfall aus Haushalten, kostenlos (Schadstoffmobil samstags 09:00-14:00 Uhr)', asbest: 'kostenpflichtig' }),
    fees: [free, { item: 'Schadstoffe aus Haushalten', price: 'kostenlos' }, { item: 'Bauschutt (bis max. 1 m³)', price: '62,36 € pro t' }, { item: 'Reifen, Asbest, Dämmstoffe', price: 'kostenpflichtig nach Entgeltordnung' }],
    hazardous: true, hours_note: 'Schadstoffannahme durch das Schadstoffmobil samstags 09:00-14:00 Uhr.',
    notes: ['Alle Abfallarten können über die Waage kostenpflichtig abgegeben werden; ggf. Mindestgebühr.'] }),
  L({ ...common, city: 'Krayenberggemeinde', district: 'Merkers', site: 'merkers', name: 'Müllumladestation & Wertstoffhof Merkers', address: 'Planstraße C, 36460 Krayenberggemeinde',
    hours: H('mo-fr 08:00-16:00; sa 09:00-14:00'),
    access: 'Für Privathaushalte und Gewerbe.',
    accepts: A({ ...FREE, 'grof-restafval': '153,70 €/t, Mindestgebühr bis 50 kg 7,50 €', restafval: 'Hausmüll, 153,70 €/t', grond: 'Boden, kostenpflichtig' }),
    fees: [free, { item: 'Haus- und Sperrmüll (nach Verwiegung)', price: '153,70 € pro t; Mindestgebühr bis 50 kg 7,50 €' }, { item: 'Bauschutt (bis max. 1 m³)', price: '62,36 € pro t' }, { item: 'Reifen, Dämmstoffe', price: 'kostenpflichtig nach Entgeltordnung' }] }),
];
