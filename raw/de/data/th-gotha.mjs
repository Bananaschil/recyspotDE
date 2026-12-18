import { A, H, X, L, R } from '../lib.mjs';
// Kommunaler Abfallservice Landkreis Gotha (KAS). Hours from the KAS location list (AWIDO, embedded on abfallservice-gotha.de).
const src = 'https://www.abfallservice-gotha.de/online-services/oeffnungszeiten.html';
// Access rules and limits: https://www.landkreis-gotha.de/fileadmin/user_upload/pdf-Dateien/abfallservice/2024_Merkblatt_Anlieferung_an_WSH-Deponie.pdf
const std = H('di-fr 10:00-18:00; sa 08:00-14:00');
const small = H('do 15:00-18:00; fr 10:00-18:00; sa 08:00-14:00');
// Round 8: "Angenommen wird" per Hof and Schadstoffmobil times from the AWIDO popups (client gotha); fees from gebuehren.html.
const AWIDO = 'https://awido.cubefour.de/Customer/gotha/v3/Recycling.aspx';
const FEES_URL = 'https://www.abfallservice-gotha.de/gebuehren.html';
const WSH_FEES = [
  { item: 'Grünschnitt', price: '10,00 EUR je m³ (max. 2 m³ am Tag)' },
  { item: 'Bauschutt nicht asbesthaltig (Gräfentonna, Gotha-Süd, Waltershausen)', price: '4,00 EUR je 100 Liter (max. 200 Liter am Tag)' },
  { item: 'Kleinstmengen Sonderabfall Gewerbe', price: '1,50 EUR je kg' },
];
const DEP_FEES = [
  { item: 'Bauschutt nicht asbesthaltig (nur Kleinmengen)', price: '80,00 EUR je Tonne' },
  { item: 'Asbesthaltige Abfälle (nur Kleinmengen)', price: '125,00 EUR je Tonne' },
  { item: 'Gemischter Siedlungsabfall (haushaltsübliche Mengen)', price: '180,00 EUR je Tonne' },
  { item: 'Mineralische Dämmmaterialien (nur Kleinmengen)', price: '400,00 EUR je Tonne' },
  { item: 'Kohlenteer/teerhaltige Abfälle (max. 200 kg pro Anlieferung)', price: '620,00 EUR je Tonne' },
];
const BASE = {
  batterijen: 'Altgerätebatterien', textiel: '', cd: 'auch Blu-rays (Rote Tonne)', cartridges: 'Druckzubehör (Rote Tonne)', elektrisch: 'haushaltsübliche Mengen',
  tuinafval: '10,00 EUR je m³, max. 2 m³ am Tag', lampen: '', papier: 'auch Pappe und Kartonagen', metaal: 'Schrott und Altmetalle',
  'grof-restafval': '2 m³ am Tag, max. 6 m³ im Jahr',
};
const PUIN = { puin: 'nicht asbesthaltig, 4,00 EUR je 100 Liter, max. 200 Liter am Tag' };
const OELI = { frituurvet: 'Öli-Sammelstelle' };
const EC = 'EC-/Girocard-Zahlung möglich (keine Kreditkarten).';
const g = (mobil, extra = {}, ec = false) => ({
  accepts: A({ ...BASE, ...extra, kca: `nur am Schadstoffmobil: ${mobil}; max. 100 kg je Anlieferung` }), accepts_source_url: AWIDO,
  fees: WSH_FEES, fees_source_url: FEES_URL, phone: '036253 31129',
  ...(ec ? { payment: EC, none: ['holidays'] } : { none: ['payment', 'holidays'] }), checked_at: '2026-12-18',
});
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
  L({ ...common, city: 'Gotha', site: 'ost', name: 'Wertstoffhof Gotha-Ost', address: 'Kindleber Straße 188, 99867 Gotha', hours: std, ...g('Donnerstag 10:00–14:00 Uhr', {}, true) }),
  L({ ...common, ...bauschutt, city: 'Gotha', site: 'sued', name: 'Wertstoffhof Gotha-Süd', address: 'Gewerbepark Klinge, Schlegelstr. 15 b, 99867 Gotha', hours: std, ...g('Donnerstag 14:30–18:00 Uhr', { ...PUIN, ...OELI }, true) }),
  L({ ...common, ...bauschutt, city: 'Waltershausen', site: 'lauchaer-hoehe', name: 'Wertstoffhof Waltershausen', address: 'Lauchaer Höhe 38, 99880 Waltershausen', hours: std, ...g('Mittwoch 13:00–18:00 Uhr', { ...PUIN, ...OELI }, true) }),
  L({ ...common, city: 'Ohrdruf', site: 'suhler-strasse', name: 'Wertstoffhof Ohrdruf', address: 'Suhler Str. 7 f, 99885 Ohrdruf', hours: std, ...g('Dienstag 15:00–18:00 Uhr') }),
  L({ ...common, ...bauschutt, city: 'Tonna', district: 'Gräfentonna', site: 'graefentonna', name: 'Wertstoffhof Gräfentonna', address: 'Niedergrabenstraße 9a, 99958 Tonna', hours: small, ...g('Freitag 13:00–15:00 Uhr', PUIN) }),
  L({ ...common, city: 'Nesse-Apfelstädt', district: 'Kornhochheim', site: 'kornhochheim', name: 'Wertstoffhof Kornhochheim', address: 'Kornhochheimer Straße 39, 99192 Nesse-Apfelstädt OT Kornhochheim', hours: small, ...g('Freitag 16:00–18:00 Uhr') }),
  L({ ...common, city: 'Georgenthal', district: 'Wipperoda', site: 'wipperoda', name: 'Wertstoffhof Wipperoda (Deponie)', address: 'Deponie Wipperoda, An der Hardt 1, 99887 Georgenthal', hours: H('mo-fr 08:00-16:00'), ...g('Dienstag 11:30–14:30 Uhr', {
      puin: 'Wertstoffhof: max. 200 Liter am Tag; Deponie: Kleinmengen 80,00 EUR je Tonne', asbest: 'nur Kleinmengen aus Privathaushalten, vorher anmelden; 125,00 EUR je Tonne',
      restafval: '180,00 EUR je Tonne', mineralwolle: 'nur Kleinmengen aus Privathaushalten in stabilen Foliensäcken, vorher anmelden; 400,00 EUR je Tonne',
      dakleer: 'teerhaltig (Teerpappe), max. 200 kg pro Anlieferung; 620,00 EUR je Tonne', 'c-hout': 'Altholz A IV, kostenpflichtig',
      gips: 'Baustoffe auf Gipsbasis', vlakglas: 'Glasabfälle, Fensterscheiben, Drahtglas (kein Verpackungsglas)', grond: 'Erde ohne organische Anteile, Kies, Lehm' }, true),
    fees: [...WSH_FEES, ...DEP_FEES],
    rules: [R('sa 08:00-12:00', { nth: [1] }), R('08:00-12:00', { dates: ['2027-01-09'], label: 'Zusätzliche Samstagsöffnung' })],
    hours_note: 'Zusätzlich jeden ersten Samstag im Monat 08:00-12:00 Uhr geöffnet; am 02.01.2027 geschlossen, dafür am 09.01.2027 08:00-12:00 Uhr.',
    source_url: 'https://www.landkreis-gotha.de/fileadmin/user_upload/pdf-Dateien/amtsblatt/AB-49-2026-4c_LY_05.pdf', 
    notes: ['Größere Mengen vorher mit dem Kommunalen Abfallservice abstimmen.', 'An der Deponie kostenpflichtig: Bauschutt (auch asbesthaltig), Restmüll, Altholz A IV, mineralische Dämmstoffe, teerhaltige Abfälle; bei gefährlichen Stoffen vorher die Abfallberatung (036253 31128) anrufen.'] }),
];
