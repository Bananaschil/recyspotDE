import { H, X, L } from '../lib.mjs';
// Landkreis Celle: Zweckverband Abfallwirtschaft Celle (ZAC), four Abfallentsorgungsanlagen (AEA).
// Lebenshilfe Elektro-Annahmestellen and Grünabfall-Annahmestellen are out of scope.
const src = 'https://www.zacelle.de/entsorgungsanlagen/standorte-oeffnungszeiten';
const feesUrl = 'https://www.zacelle.de/entsorgungsanlagen/gebuehren';
const common = {
  kreis: '03351', operator: 'Zweckverband Abfallwirtschaft Celle (ZAC)', appointment: 'none',
  fees_source_url: feesUrl,
  fees: [
    { item: 'Elektroalt-, Kühl- und Bildschirmgeräte, Altpapier/-pappe, Altmetall, Nachtspeicheröfen, Feuerlöscher (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Sperrmüll, Altholz (innen)', price: '€ 8,40 (bis Pkw-Kofferraum) / € 21,00 (mehr als Kofferraum) Mindestgebühr bis 190 kg; € 134,00 pro t' },
    { item: 'Hausmüll, Baustellenabfälle', price: '€ 14,00 / € 35,00 Mindestgebühr bis 190 kg; € 234,00 pro t' },
    { item: 'Grünabfall', price: '€ 3,80 / € 9,50 Mindestgebühr bis 190 kg; € 64,00 pro t' },
    { item: 'Bauschutt, Erdaushub (max. 1 m³)', price: '€ 1,70 / € 4,25 Mindestgebühr bis 190 kg; € 26,00 pro t' },
    { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '€ 3,50 / € 7,00 pro Stück' },
  ],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
  source_url: src,
};
export default [
  L({ ...common, city: 'Celle', district: 'Altencelle', site: 'aea-altencelle', name: 'Abfallentsorgungsanlage Altencelle', address: 'Braunschweiger Heerstr. 111, 29227 Celle',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), phone: '05141 7502-812', lat: 52.58461, lng: 10.11999 }),
  L({ ...common, city: 'Hambühren', site: 'aea-hambuehren', name: 'Abfallentsorgungsanlage Hambühren', address: 'Bruchweg 39, 29313 Hambühren',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), phone: '05141 7502-831', hazardous: true, hours_note: 'Schadstoffannahme Montag bis Samstag.', lat: 52.6256693, lng: 9.9834771 }),
  L({ ...common, city: 'Südheide', district: 'Hermannsburg', site: 'aea-hermannsburg', name: 'Abfallentsorgungsanlage Hermannsburg', address: 'Brandenbusch 8, 29320 Hermannsburg',
    hours: H('mo 12:00-16:00; di-do 08:00-12:00; fr 13:00-16:00; sa 08:00-13:00'), phone: '05141 7502-841' }),
  L({ ...common, city: 'Eschede', district: 'Scharnhorst', site: 'aea-hoefer', name: 'Abfallentsorgungsanlage Höfer', address: 'Alte Heide, 29348 Scharnhorst',
    hours: H('di-do 13:00-16:00; fr 08:00-12:00; sa 08:00-13:00'), phone: '05141 7502-821', lat: 52.6930293, lng: 10.2728131 }),
];
