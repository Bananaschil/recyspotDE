import { H, X, L, R } from '../lib.mjs';
// Landkreis Schweinfurt: the Landkreis runs two Wertstoffhöfe (Rothmühle near Geldersheim/Bergrheinfeld and Gerolzhofen).
// Gemeinden only have container sites, Häckselplätze and Bauschutt-Sammelstellen (Faltblatt Wertstoffhof).
const hoursPage = 'https://www.landkreis-schweinfurt.de/landratsamt/serviceleistungen-informationen/details/detail/oeffnungszeiten-der-abfallwirtschaftlichen-einrichtungen-1652';
const leaflet = 'https://www.landkreis-schweinfurt.de/fileadmin/inhalt_service-info/SG43_Abfallwirtschaft/Bestellung_Infomaterial_Abfallwirtschaft/Faltblatt_Wertstoffhof.pdf';
void leaflet;
const prices = 'https://www.landkreis-schweinfurt.de/fileadmin/inhalt_service-info/SG43_Abfallwirtschaft/pdf-Formulare/Preisliste.pdf';
const common = {
  checked_at: '2026-12-16', kreis: '09678', operator: 'Landratsamt Schweinfurt (Abfallwirtschaft)', appointment: 'none',
  fees_source_url: prices,
};
export default [
  L({
    ...common, city: 'Bergrheinfeld', district: 'Rothmühle', site: 'rothmuehle', name: 'Wertstoffhof Rothmühle',
    address: 'Rothmühle 2, 97493 Bergrheinfeld',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'),
    alt_hours: [{ label: 'März bis Oktober', hours: H('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-13:00'), period: { from: '03-01', to: '10-31' } }],
    limits: 'Nur Kleinmengen (max. ein Pkw-Anhänger, max. 1 m³). Gewerbliche und größere Mengen nur am Abfallwirtschaftszentrum (Mo–Fr 08:00–16:00 Uhr).',
    hazardous: true,
    notes: [
      'Liegt beim Abfallwirtschaftszentrum Rothmühle (bei Geldersheim).',
      'Viele Wertstoffe kostenlos; kostenpflichtig u. a. brennbarer Sperrmüll, Restmüll, Altholz, Flachglas, Gips, Mineralwolle, Bauschutt, Altreifen (Preise laut Preisliste).',
      'Auch Annahme mancher Problemabfälle (z. B. Lacke, Feuerlöscher, PU-Schaumdosen).',
    ],
    exceptions: X({ '2026-12-16': '12:00' }), exceptions_source_url: 'https://www.landkreis-schweinfurt.de/landratsamt/serviceleistungen-informationen/details/detail/wertstoffhof-rothmuehle-1513',
    source_url: hoursPage,
  }),
  L({
    ...common, city: 'Gerolzhofen', site: 'kompostanlage', name: 'Kompostanlage und Wertstoffhof Gerolzhofen',
    address: 'Verlängerung der Dreimühlenstraße, 97447 Gerolzhofen',
    hours: H('di 13:00-16:00; fr 08:00-12:00,13:00-16:00'),
    alt_hours: [{ label: 'März bis Oktober', hours: H('di 13:00-16:00; fr 08:00-12:00,13:00-16:00; sa 08:30-14:00'), period: { from: '03-01', to: '10-31' } }],
    rules: [
      R('sa 08:30-14:00', { nth: [1], period: { from: '11-01', to: '12-31' }, label: 'November und Dezember' }),
      R('sa 08:30-14:00', { nth: [2], period: { from: '01-01', to: '01-31' }, label: 'Januar' }),
      R('sa 08:30-14:00', { nth: [1], period: { from: '02-01', to: '02-29' }, label: 'Februar' }),
    ],
    hours_note: 'November bis Februar zusätzlich am 1. Samstag im Monat 08:30–14:00 Uhr (im Januar am 2. Samstag).',
    notes: ['Kostenlos u. a. Gartenabfälle (bis 1 m³ kompostierbar, bis 10 m³ Baum-/Strauchschnitt), Papier, Glas, Metall, Elektrogeräte; kostenpflichtige Abfälle (Sperrmüll, Bauschutt usw.) nur am Wertstoffhof Rothmühle.'],
    source_url: hoursPage,
  }),
];
// Address and accepted materials from the Faltblatt Wertstoffhof (Stand Mai 2018), `leaflet`.
