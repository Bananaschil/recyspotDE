import { H, X, L, A } from '../lib.mjs';
// Landkreis Celle: Zweckverband Abfallwirtschaft Celle (ZAC), four Abfallentsorgungsanlagen (AEA).
// Lebenshilfe Elektro-Annahmestellen and Grünabfall-Annahmestellen are out of scope.
const src = 'https://www.zacelle.de/entsorgungsanlagen/standorte-oeffnungszeiten';
const feesUrl = 'https://www.zacelle.de/entsorgungsanlagen/gebuehren';
const common = {
  kreis: '03351', operator: 'Zweckverband Abfallwirtschaft Celle (ZAC)', appointment: 'none',
  // Round 8: Abfallratgeber 2027 p. 20 "Entsorgungsanlagen Gebühren 2027" (same rates as the web table); p. 28 Schadstoffe.
  fees_source_url: 'https://www.zacelle.de/abfallratgeber_2027/', fees_year: 2027,
  fees: [
    { item: 'Elektroalt-, Kühl- und Bildschirmgeräte, Altpapier/-pappe, Altmetall, Nachtspeicheröfen, Feuerlöscher (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Sperrmüll, Altholz (innen)', price: '€ 8,40 (bis Pkw-Kofferraum) / € 21,00 (mehr als Kofferraum) Mindestgebühr bis 190 kg; € 134,00 pro t' },
    { item: 'Hausmüll, Baustellenabfälle', price: '€ 14,00 / € 35,00 Mindestgebühr bis 190 kg; € 234,00 pro t' },
    { item: 'Grünabfall', price: '€ 3,80 / € 9,50 Mindestgebühr bis 190 kg; € 64,00 pro t' },
    { item: 'Bauschutt, Erdaushub (max. 1 m³)', price: '€ 1,70 / € 4,25 Mindestgebühr bis 190 kg; € 26,00 pro t' },
    { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '€ 3,50 / € 7,00 pro Stück' },
    { item: 'Besondere Bauabfälle (Gasbeton, Gips, Porensteine)', price: '€ 4,30 / € 10,75 Mindestgebühr; € 65,00 pro t' },
    { item: 'Dachpappe (teerhaltig)', price: '€ 14,00 / € 35,00 Mindestgebühr; € 649,00 pro t' },
    { item: 'Altöl', price: '€ 1,00 pro kg (Mindestgebühr € 1,00)' },
  ],
  limits: 'Bis 190 kg Mindestgebühr (Kofferraum- oder größere Menge), darüber nach Gewicht. Bauschutt/Erdaushub max. 1 m³ (Großmengen nur in Höfer, ab 3 m³ anmelden). Schadstoffe: Gebinde max. 20 l bzw. 25 kg.',
  access: 'Haushaltsübliche Mengen von Privathaushalten; gefährliche Abfälle aus Gewerbebetrieben bis 2000 kg pro Jahr gegen Gebühr nach telefonischer Anmeldung (Altencelle, Hermannsburg, Höfer).',
  hazardous: true,
  none: ['payment', 'holidays'], checked_at: '2026-12-18', accepts_source_url: 'https://www.zacelle.de/abfallratgeber_2027/',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-03-27': 0, '2027-09-10': 0, '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: src,
  source_url: src,
};
const base = {
  restafval: '€ 14,00 / € 35,00 Mindestgebühr; € 234,00 pro t', 'grof-restafval': '€ 8,40 / € 21,00 Mindestgebühr; € 134,00 pro t', 'bouw-sloopafval': 'Baustellenabfälle € 14,00 / € 35,00; € 234,00 pro t',
  puin: 'max. 1 m³; € 1,70 / € 4,25; € 26,00 pro t', grond: 'Erdaushub max. 1 m³; € 26,00 pro t', gips: 'Gasbeton, Gips, Porensteine € 65,00 pro t', dakleer: 'teerhaltig € 649,00 pro t',
  hout: 'Innenbereich € 134,00 pro t, Außenbereich € 149,00 pro t', boomstronken: 'ab 15 cm Stammdurchmesser € 134,00 pro t', tuinafval: '€ 3,80 / € 9,50; € 64,00 pro t', folie: '€ 234,00 pro t',
  elektrisch: 'haushaltsübliche Mengen kostenlos', 'koel-vries': 'haushaltsübliche Mengen kostenlos', metaal: 'kostenlos', papier: 'kostenlos', banden: 'Pkw/Motorrad ohne Felge € 3,50, mit Felge € 7,00',
  kca: 'haushaltsübliche Mengen kostenlos', altolie: '€ 1,00 pro kg',
};
const kmf = { asbest: 'Asbest € 234,00 pro t (Mindestgebühr € 12,00 / € 36,00)', mineralwolle: 'Dämmwolle € 583,00 pro t' };
export default [
  L({ ...common, city: 'Celle', district: 'Altencelle', site: 'aea-altencelle', name: 'Abfallentsorgungsanlage Altencelle', address: 'Braunschweiger Heerstr. 111, 29227 Celle',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), phone: '05141 7502-812', accepts: A({ ...base, ...kmf }), lat: 52.58461, lng: 10.11999 }),
  L({ ...common, city: 'Hambühren', site: 'aea-hambuehren', name: 'Abfallentsorgungsanlage Hambühren', address: 'Bruchweg 39, 29313 Hambühren',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), phone: '05141 7502-831', accepts: A(base), not_accepted: ['asbest', 'mineralwolle'], hours_note: 'Schadstoffannahme Montag bis Samstag.', lat: 52.6256693, lng: 9.9834771 }),
  L({ ...common, city: 'Südheide', district: 'Hermannsburg', site: 'aea-hermannsburg', name: 'Abfallentsorgungsanlage Hermannsburg', address: 'Brandenbusch 8, 29320 Hermannsburg',
    hours: H('mo 12:00-16:00; di-do 08:00-12:00; fr 13:00-16:00; sa 08:00-13:00'), phone: '05141 7502-841', accepts: A({ ...base, ...kmf }) }),
  L({ ...common, city: 'Eschede', district: 'Scharnhorst', site: 'aea-hoefer', name: 'Abfallentsorgungsanlage Höfer', address: 'Alte Heide, 29348 Scharnhorst',
    hours: H('di-do 13:00-16:00; fr 08:00-12:00; sa 08:00-13:00'), phone: '05141 7502-821', accepts: A({ ...base, ...kmf }), hours_note: 'Nachtspeicheröfen (kostenlos) und mineralischer Bauschutt in Großmengen nur hier.', lat: 52.6930293, lng: 10.2728131 }),
];
