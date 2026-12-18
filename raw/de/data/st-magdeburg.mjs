import { H, X, L } from '../lib.mjs';
// Städtischer Abfallwirtschaftsbetrieb Magdeburg (SAB), pages on magdeburg.de (hours valid since 01.01.2026).
const src = 'https://www.magdeburg.de/B%C3%BCrger-Stadt/Leben-in-Magdeburg/Umwelt/Abfall/Recycling-und-Entsorgung/Wertstoffh%C3%B6fe/';
// Abfallwegweiser 2027 (served under the old 2026 file name): hours, holiday rule and closures 2027.
const xmas = 'https://www.magdeburg.de/PDF/Abfallwegweiser_2026.PDF?ObjSvrID=37&ObjID=18428&ObjLa=1&Ext=PDF&WTR=1&_ts=1790232738';
const common = {
  kreis: '15003', city: 'Magdeburg', operator: 'Städtischer Abfallwirtschaftsbetrieb Magdeburg (SAB)', appointment: 'none',
  access: 'Gebührenfreie Kleinmengen nur für Abfälle aus der Stadt Magdeburg; bei Zweifeln Herkunft nachweisen (ggf. Ausweis). Für Nicht-Angeschlossene ist jede Abgabe gebührenpflichtig (außer Elektroaltgeräte), mind. 10 EUR je Anlieferung.',
  fees: [
    { item: 'Elektro- und Elektronikaltgeräte aus Haushalten', price: 'kostenlos' },
    { item: 'Abfälle bis 0,2 m³ je Tag und Haushalt (außer Asbest, Altreifen, Teer)', price: 'gebührenfrei' },
    { item: 'Grünabfälle bis 1 m³ je Anlieferung', price: 'gebührenfrei' },
    { item: 'Abfälle über 0,2 bis 0,5 m³ (außer Sperrmüll, Grünabfälle u. a.)', price: '5,00 EUR' },
    { item: 'Abfälle über 0,5 bis 1 m³ oder mehrmalige Anlieferung am Tag', price: '10,00 EUR' },
    { item: 'Gartenabfälle bzw. Sperrmüll über 1 bis 2 m³', price: '10,00 EUR' },
    { item: 'Altreifen mit / ohne Felge', price: '4,00 EUR / 3,00 EUR pro Stück' },
    { item: 'Asbest (Kleinmengen)', price: '12,00 EUR je 0,1 m³' },
    { item: 'Schadstoffe über 20 l/kg', price: '10,00 EUR je weitere angefangene 20 l/kg' },
  ],
  fees_source_url: src,
  hazardous: true,
  phone: '115',
  source_url: src,
  exceptions_source_url: xmas,
  checked_at: '2026-12-18',
};
const small = {
  hours: H('mo,di,do,fr 09:30-12:00,13:00-17:00; mi 09:30-12:00,13:00-16:00; sa 08:00-13:00'),
  limits: 'Nur Mengen bis 1 m³, Gartenabfälle bis 2 m³.',
  exceptions: X({ '2027-03-27': 0, '2027-12-24': 0, '2027-12-25': 0, '2027-12-26': 0, '2027-12-27': 0, '2027-12-28': 0, '2027-12-29': 0, '2027-12-30': 0, '2027-12-31': 0, '2028-01-01': 0, '2028-01-02': 0 }),
  notes: ['Mit Schadstoffsammelstelle.', 'An Feiertagen geschlossen; außerdem am 27.03.2027 und vom 24.12.2027 bis 02.01.2028 geschlossen.'],
};
export default [
  L({ ...common, site: 'haengelsberge', district: 'Ottersleben', name: 'Wertstoffhof Hängelsberge', address: 'Königstraße 96, 39116 Magdeburg',
    hours: H('mo,di,do,fr 07:00-17:00; mi 07:00-16:00; sa 08:00-13:00'),
    limits: 'Keine Mengenbegrenzung; größere Mengen gebührenpflichtig nach Abfallgebührensatzung.',
    exceptions: X({ '2027-12-25': 0, '2027-12-26': 0, '2027-12-27': '14:00', '2027-12-28': '14:00', '2027-12-29': '14:00', '2027-12-30': '14:00', '2028-01-01': 0 }),
    notes: ['Mit Schadstoffsammelstelle (Deponie Hängelsberge).', 'Asbest nur an festgelegten Tagen.', 'An Feiertagen geschlossen; 27. bis 30.12.2027 von 07:00 bis 14:00 Uhr geöffnet.'],
    verify: '[quelle] Abfallwegweiser 2027 nennt für Hängelsberge nur 27.-30.12.2027 (7-14 Uhr); ob am 24.12. und 31.12.2027 geöffnet ist, steht auf keiner offiziellen Seite.' }),
  L({ ...common, ...small, site: 'cracauer-anger', district: 'Cracau', name: 'Wertstoffhof Cracauer Anger', address: 'An der Lake 3, Berliner Chaussee, 39114 Magdeburg' }),
  L({ ...common, ...small, site: 'silberbergweg', district: 'Großer Silberberg', name: 'Wertstoffhof Silberbergweg', address: 'Silberbergweg 26, 39128 Magdeburg' }),
];
