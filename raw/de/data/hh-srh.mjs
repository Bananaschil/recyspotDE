import { H, X, L } from '../lib.mjs';
const src = 'https://www.stadtreinigung.hamburg/entsorgung-recycling/recyclinghoefe/';
const fees = 'https://www.stadtreinigung.hamburg/entsorgung-recycling/gebuehren-uebersicht/';
const common = {
  kreis: '02000', operator: 'Stadtreinigung Hamburg', appointment: 'none',
  access: 'Für Abfälle aus Hamburger Privathaushalten. Herkunftsnachweis mitbringen, z. B. Personalausweis oder Reisepass mit Meldebestätigung; im Zweifel wird eine Abgabeerklärung unterschrieben.',
  fees: [
    { item: 'Sperrmüll, Laub und Grünabfälle, Elektrogeräte, unbelastetes Altholz (Privatkunden)', price: 'kostenlos' },
    { item: 'Restmüll', price: '€ 3,50 pro angef. 120 Liter' },
    { item: 'Bauschutt, mineralisch (kein Rigips)', price: '€ 18,00 pro angef. 100 Liter (max. 500 Liter)' },
    { item: 'Bauschutt, Kleinmengen (max. 10 Liter)', price: '€ 1,80 pro Anlieferung' },
    { item: 'Pkw-, Zweirad- und Anhängerreifen', price: '€ 7,50 pro Reifen (max. 5)' },
    { item: 'Akten', price: '€ 12,00 pro angef. 100 Liter' },
  ],
  fees_source_url: fees,
  notes: ['Asbestzement, Mineralfaser und gemischte Bauabfälle nur nach Absprache (Tel. 040 / 2576-0).'],
  phone: '040 / 2576-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: src, source_url: src,
};
const late = H('mo-fr 08:00-19:00; sa 08:00-17:00'), std = H('mo-fr 08:00-17:00; sa 08:00-17:00');
const hof = (site, district, street, hours, extra = {}) => L({ ...common, city: 'Hamburg', district, site, name: `Recyclinghof ${district}`, address: `${street}, Hamburg`, hours, ...extra });
export default [
  hof('harburg', 'Harburg', 'Neuländer Kamp 6', late),
  hof('neugraben-fischbek', 'Neugraben-Fischbek', 'Am Aschenland 11', std),
  hof('st-pauli', 'St. Pauli', 'Feldstraße 69', std),
  hof('osdorf', 'Osdorf', 'Brandstücken 36', std),
  hof('bahrenfeld', 'Bahrenfeld', 'Rondenbarg 52a', late, { limits: 'Nur Kfz mit max. 7,5 t Gesamtgewicht und max. 3,4 m Höhe.' }),
  hof('niendorf', 'Niendorf', 'Krähenweg 22', std),
  hof('hummelsbuettel', 'Hummelsbüttel', 'Lademannbogen 32', late),
  hof('steilshoop', 'Steilshoop', 'Schwarzer Weg 10', std),
  hof('sasel', 'Sasel', 'Volksdorfer Weg 196', std),
  hof('wandsbek', 'Wandsbek', 'Wilma-Witte-Stieg 6', late),
  hof('billbrook', 'Billbrook', 'Liebigstraße 66', std),
  hof('bergedorf', 'Bergedorf', 'Kampweg 9', std),
];
