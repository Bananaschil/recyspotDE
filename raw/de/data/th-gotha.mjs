import { H, X, L, R } from '../lib.mjs';
// Kommunaler Abfallservice Landkreis Gotha (KAS). Hours from the KAS location list (AWIDO, embedded on abfallservice-gotha.de).
const src = 'https://www.abfallservice-gotha.de/online-services/oeffnungszeiten.html';
// Access rules and limits: https://www.landkreis-gotha.de/fileadmin/user_upload/pdf-Dateien/abfallservice/2024_Merkblatt_Anlieferung_an_WSH-Deponie.pdf
const std = H('di-fr 10:00-18:00; sa 08:00-14:00');
const small = H('do 15:00-18:00; fr 10:00-18:00; sa 08:00-14:00');
const common = {
  kreis: '16067', operator: 'Kommunaler Abfallservice Landkreis Gotha (KAS)', appointment: 'none',
  access: 'Nur für Einwohner des Landkreises Gotha und an die Abfallentsorgung angeschlossene Betriebe im Landkreis; Nachweis per Gebührenbescheid oder Kundennummer.',
  limits: 'Sperrmüll 2 m³ pro Tag, max. 6 m³ pro Jahr; Grünschnitt und Altholz A I–A III je 2 m³ pro Tag; Schadstoffe max. 100 kg je Anlieferung (Einzelbehälter max. 30 kg/30 l).',
  hazardous: true,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: src,
  notes: ['Größere Mengen vorher mit dem Kommunalen Abfallservice abstimmen.'],
  source_url: src,
};
const bauschutt = { notes: ['Größere Mengen vorher mit dem Kommunalen Abfallservice abstimmen.', 'Nicht asbesthaltiger Bauschutt bis 200 l pro Tag und Haushalt.'] };
export default [
  L({ ...common, city: 'Gotha', site: 'ost', name: 'Wertstoffhof Gotha-Ost', address: 'Kindleber Straße 188, 99867 Gotha', hours: std }),
  L({ ...common, ...bauschutt, city: 'Gotha', site: 'sued', name: 'Wertstoffhof Gotha-Süd', address: 'Gewerbepark Klinge, Schlegelstr. 15 b, 99867 Gotha', hours: std }),
  L({ ...common, ...bauschutt, city: 'Waltershausen', site: 'lauchaer-hoehe', name: 'Wertstoffhof Waltershausen', address: 'Lauchaer Höhe 38, 99880 Waltershausen', hours: std }),
  L({ ...common, city: 'Ohrdruf', site: 'suhler-strasse', name: 'Wertstoffhof Ohrdruf', address: 'Suhler Str. 7 f, 99885 Ohrdruf', hours: std }),
  L({ ...common, ...bauschutt, city: 'Tonna', district: 'Gräfentonna', site: 'graefentonna', name: 'Wertstoffhof Gräfentonna', address: 'Niedergrabenstraße 9a, 99958 Tonna', hours: small }),
  L({ ...common, city: 'Nesse-Apfelstädt', district: 'Kornhochheim', site: 'kornhochheim', name: 'Wertstoffhof Kornhochheim', address: 'Kornhochheimer Straße 39, 99192 Nesse-Apfelstädt OT Kornhochheim', hours: small, checked_at: '2026-12-18' }),
  L({ ...common, city: 'Georgenthal', district: 'Wipperoda', site: 'wipperoda', name: 'Wertstoffhof Wipperoda (Deponie)', address: 'Deponie Wipperoda, An der Hardt 1, 99887 Georgenthal', hours: H('mo-fr 08:00-16:00'),
    rules: [R('sa 08:00-12:00', { nth: [1] }), R('08:00-12:00', { dates: ['2027-01-09'], label: 'Zusätzliche Samstagsöffnung' })],
    hours_note: 'Zusätzlich jeden ersten Samstag im Monat 08:00-12:00 Uhr geöffnet; am 02.01.2027 geschlossen, dafür am 09.01.2027 08:00-12:00 Uhr.',
    source_url: 'https://www.landkreis-gotha.de/fileadmin/user_upload/pdf-Dateien/amtsblatt/AB-49-2026-4c_LY_05.pdf', checked_at: '2026-12-18',
    notes: ['Größere Mengen vorher mit dem Kommunalen Abfallservice abstimmen.', 'An der Deponie kostenpflichtig: Bauschutt (auch asbesthaltig), Restmüll, Altholz A IV, mineralische Dämmstoffe, teerhaltige Abfälle; bei gefährlichen Stoffen vorher die Abfallberatung (036253 31128) anrufen.'] }),
];
