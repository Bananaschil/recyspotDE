import { H, X, L } from '../lib.mjs';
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
  fees_source_url: fees,
  limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos.',
  payment: 'Bar oder Karte (ohne Mindestbetrag); keine 200-/500-Euro-Scheine.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '12:00', '2027-01-01': 0 }),
  exceptions_source_url: xmas,
  hours_note: 'An Feiertagen geschlossen; an Rosenmontag geschlossen.',
  notes: ['Keine Hilfe beim Abladen.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Troisdorf', district: 'Friedrich-Wilhelms-Hütte', site: 'josef-kitz-strasse', name: 'RSAG-Wertstoffhof Troisdorf',
    address: 'Josef-Kitz-Straße 20, 53840 Troisdorf',
    hours: H('mo-fr 08:00-17:30'),
    notes: ['Keine Hilfe beim Abladen.', 'Alle Mengen werden nach Volumen abgerechnet.', 'Second-Hand-Container "Schatzkiste" auf dem Gelände.'] }),
  L({ ...common, city: 'Swisttal', district: 'Miel', site: 'luetzermiel', name: 'RSAG-Entsorgungsanlage Swisttal',
    address: 'Lützermiel 1, 53913 Swisttal-Miel',
    hours: H('mo-fr 08:00-16:30; sa 08:00-13:00'),
    limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos; Asbest und Dämmstoff max. 4 m³.',
    verify: '[blocked] Karnevalsmeldung 2026 und Gesamtbroschüre nennen Mo-Fr 8-17, Schatzkiste-Seite Mo-Fr 8-16:30; Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungsanlage-swisttal' }),
  L({ ...common, city: 'Eitorf', site: 'im-auel', name: 'RSAG-Entsorgungsanlage Eitorf',
    address: 'Im Auel 24, 53783 Eitorf',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    hours_note: 'Karsamstag und an Feiertagen geschlossen; an Rosenmontag geschlossen.',
    limits: 'Sperrmüll und Grünschnitt aus privaten Haushalten bis max. 3 m³ pro Tag und Anlieferung kostenlos; Asbest und Dämmstoff max. 4 m³.',
    notes: ['Keine Hilfe beim Abladen.', 'Kleinmengen werden pauschal nach Volumen abgerechnet (Preisliste Kleinmengen).'],
    source_url: brosch, checked_at: '2026-12-16',
    verify: '[blocked] Sa-Zeit nur aus undatierter Gesamtbroschüre (Mo-Fr 8-17 durch Karnevalsmeldung 2026 bestätigt); Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungsanlage-eitorf' }),
  L({ ...common, city: 'Sankt Augustin', district: 'Niederpleis', site: 'auf-dem-sand', name: 'RSAG-Entsorgungs- und Verwertungspark Sankt Augustin',
    address: 'Auf dem Sand, 53757 Sankt Augustin',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    hours_note: 'Karsamstag und an Feiertagen geschlossen; an Rosenmontag geschlossen.',
    notes: ['Keine Hilfe beim Abladen.', 'Kleinmengen werden pauschal nach Volumen abgerechnet (Preisliste Kleinmengen).'],
    source_url: brosch, checked_at: '2026-12-16',
    verify: '[blocked] Sa-Zeit nur aus undatierter Gesamtbroschüre (Mo-Fr 8-17 durch Karnevalsmeldung 2026 bestätigt); Standortseite lädt Zeiten per Widget (abfallabc.rsag.de/api, braucht Token; auch im Browser am 18.12.2026 nicht geladen): https://www.rsag.de/service/standorte/entsorgungsanlagen/rsag-entsorgungs-und-verwertungspark-sankt-augustin' }),
];
