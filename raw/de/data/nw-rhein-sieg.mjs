import { H, X, L, A } from '../lib.mjs';
// Rhein-Sieg-Kreis: RSAG AöR runs the Wertstoffhof Troisdorf and Entsorgungsanlagen in Swisttal, Eitorf and Sankt Augustin.
// The RSAG Standorte page loads hours by JS; Troisdorf and Swisttal hours come from the Schatzkiste project page.
const k = '05382';
const src = 'https://www.rsag.de/nachhaltigkeit/projekte/schatzkiste';
const fees = 'https://www.rsag.de/fileadmin/downloads/entgelte-gebuehren/preisliste-kleinmengen-entsorgungsanlagen.pdf';
const xmas = 'https://www.rsag.de/news/muellabfuhr-weihnachten-neujahr';
const brosch = 'https://www.rsag.de/fileadmin/downloads/sonstiges/gesamtbroschuere.pdf';
const common = {
  kreis: k, operator: 'RSAG AöR', appointment: 'none', phone: '02241 306 406',
  access: 'Für private Haushalte im Rhein-Sieg-Kreis.',
  fees_source_url: fees, fees_year: 2027, holidays: 'closed',
  fees: [
    { item: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis 3 m³ pro Tag', price: 'kostenlos (Satzungsregelung)' },
    { item: 'Altpapier/-pappe, Altmetall bis 0,5 m³; haushaltsübliche Elektroaltgeräte', price: 'kostenlos' },
    { item: 'Böden (unbelastet), Bauschutt', price: 'bis 100 l € 13,00; je angefangene 0,25 m³ € 35,00' },
    { item: 'Grassoden', price: 'bis 100 l € 10,00; je angefangene 0,25 m³ € 30,00' },
    { item: 'Asbest (in Asbest-Big-Bags)', price: 'Mini-Bag bis 120 l € 20,00; je angefangene 0,5 m³ € 80,00' },
    { item: 'Dämmstoff KMF / Baustyropor (in Big-Bags)', price: 'bis 100 l € 13,00; je angefangene 0,5 m³ € 50,00' },
    { item: 'Hausmüll, Sperrmüll (kostenpflichtige Mengen)', price: 'bis 100 l € 5,00; je angefangene 0,5 m³ € 20,00' },
    { item: 'Baustellenabfälle (gemischt, auch Dachpappe/Bitumen)', price: 'bis 100 l € 13,00; je angefangene 0,5 m³ € 55,00' },
    { item: 'Altholz innen / außen', price: 'bis 100 l € 5,00 / € 7,50; je angefangene 0,5 m³ € 15,00 / € 25,00' },
    { item: 'Rodungshölzer, Wurzelstöcke', price: '€ 2,50 je angefangene 0,5 m³' },
    { item: 'Grünabfälle (Äste max. 15 cm)', price: '€ 19,00 pro m³' },
    { item: 'Aktenvernichtung', price: 'bis 5 Ordner € 5,00; je angefangene 100 l € 20,00' },
    { item: 'Styroporverpackungen, PE-Folien (sortenrein)', price: '€ 5,00 je angefangenen m³; Sack € 2,00' },
    { item: 'Altreifen Pkw/Motorrad / Lkw', price: '€ 6,00 / € 12,00 pro Stück' },
    { item: 'Problemstoffe, Altbatterien', price: 'bis 50 kg kostenlos, darüber € 3,00 pro kg' },
    { item: 'Feuerlöscher / Altöl', price: '€ 6,00 pro Stück / € 1,50 pro kg' },
  ],
  accepts: A({ puin: 'bis 100 l € 13,00; je angefangene 0,25 m³ € 35,00', 'bouw-sloopafval': 'bis 100 l € 13,00; je angefangene 0,5 m³ € 55,00', dakleer: 'als Baustellenabfall, € 55,00 je angefangene 0,5 m³' }),
  accepts_source_url: fees,
  limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos.',
  payment: 'Bar oder Karte (ohne Mindestbetrag); keine 200-/500-Euro-Scheine.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0 }),
  exceptions_source_url: xmas,
  hours_note: 'An Feiertagen geschlossen; an Rosenmontag geschlossen.',
  notes: ['Keine Hilfe beim Abladen.'],
  source_url: src, checked_at: '2026-12-18',
};
export default [
  L({ ...common, city: 'Troisdorf', district: 'Friedrich-Wilhelms-Hütte', site: 'josef-kitz-strasse', name: 'RSAG-Wertstoffhof Troisdorf',
    address: 'Josef-Kitz-Straße 20, 53840 Troisdorf',
    hours: H('mo-fr 08:00-17:30'),
    verify:'[quelle] Preisliste 2027 ordnet weitere Abfallarten (Holz, Grünabfall, Papier, Metall, Elektro, Reifen, Schadstoffe, Asbest, Dämmstoff) per Spalte den Anlagen zu; Spalten im PDF-Text nicht eindeutig lesbar, daher nur die an allen 4 Anlagen angenommenen Arten erfasst.',
    notes: ['Keine Hilfe beim Abladen.', 'Alle Mengen werden nach Volumen abgerechnet.', 'Second-Hand-Container "Schatzkiste" auf dem Gelände.'] }),
  L({ ...common, city: 'Swisttal', district: 'Miel', site: 'luetzermiel', name: 'RSAG-Entsorgungsanlage Swisttal',
    address: 'Lützermiel 1, 53913 Swisttal-Miel',
    hours: H('mo-fr 08:00-16:30; sa 08:00-13:00'),
    limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos; Asbest und Dämmstoff max. 4 m³.',
    verify: '[blocked] Karnevalsmeldung 2026 und Gesamtbroschüre nennen Mo-Fr 8-17, Schatzkiste-Seite Mo-Fr 8-16:30; Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungsanlage-swisttal [quelle] Preisliste 2027 ordnet weitere Abfallarten (Holz, Grünabfall, Papier, Metall, Elektro, Reifen, Schadstoffe, Asbest, Dämmstoff) per Spalte den Anlagen zu; Spalten im PDF-Text nicht eindeutig lesbar, daher nur die an allen 4 Anlagen angenommenen Arten erfasst.' }),
  L({ ...common, city: 'Eitorf', site: 'im-auel', name: 'RSAG-Entsorgungsanlage Eitorf',
    address: 'Im Auel 24, 53783 Eitorf',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    hours_note: 'Karsamstag und an Feiertagen geschlossen; an Rosenmontag geschlossen.',
    limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos; Asbest und Dämmstoff max. 4 m³.',
    notes: ['Keine Hilfe beim Abladen.', 'Kleinmengen werden pauschal nach Volumen abgerechnet (Preisliste Kleinmengen).'],
    source_url: brosch, checked_at: '2026-12-18',
    verify: '[blocked] Sa-Zeit nur aus undatierter Gesamtbroschüre (Mo-Fr 8-17 durch Karnevalsmeldung 2026 bestätigt); Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungsanlage-eitorf [quelle] Preisliste 2027 ordnet weitere Abfallarten (Holz, Grünabfall, Papier, Metall, Elektro, Reifen, Schadstoffe, Asbest, Dämmstoff) per Spalte den Anlagen zu; Spalten im PDF-Text nicht eindeutig lesbar, daher nur die an allen 4 Anlagen angenommenen Arten erfasst.' }),
  L({ ...common, city: 'Sankt Augustin', district: 'Niederpleis', site: 'auf-dem-sand', name: 'RSAG-Entsorgungs- und Verwertungspark Sankt Augustin',
    address: 'Auf dem Sand, 53757 Sankt Augustin',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    hours_note: 'Karsamstag und an Feiertagen geschlossen; an Rosenmontag geschlossen.',
    notes: ['Keine Hilfe beim Abladen.', 'Kleinmengen werden pauschal nach Volumen abgerechnet (Preisliste Kleinmengen).'],
    source_url: brosch, checked_at: '2026-12-18',
    verify: '[blocked] Sa-Zeit nur aus undatierter Gesamtbroschüre (Mo-Fr 8-17 durch Karnevalsmeldung 2026 bestätigt); Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungs-und-verwertungspark-sankt-augustin [quelle] Preisliste 2027 ordnet weitere Abfallarten (Holz, Grünabfall, Papier, Metall, Elektro, Reifen, Schadstoffe, Asbest, Dämmstoff) per Spalte den Anlagen zu; Spalten im PDF-Text nicht eindeutig lesbar, daher nur die an allen 4 Anlagen angenommenen Arten erfasst.' }),
];
