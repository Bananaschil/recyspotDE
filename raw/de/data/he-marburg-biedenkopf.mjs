import { H, X, L } from '../lib.mjs';
// Landkreis Marburg-Biedenkopf (06534). Abfallwirtschaft Lahn-Fulda (ALF) runs the Entsorgungszentrum in Marburg-Wehrda;
// the Stadt Marburg (DBM) and some Städte/Gemeinden run their own Wertstoffhöfe.
const alf = 'https://www.a-lf.de/lk-marburg-biedenkopf/oeffnungszeiten-und-preise/';
export default [
  L({
    kreis: '06534', city: 'Marburg', district: 'Wehrda', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Marburg-Biedenkopf (ehem. Müllumladestation)',
    operator: 'Abfallwirtschaft Lahn-Fulda (ALF)', address: 'Siemensstraße 5, 35041 Marburg-Wehrda', phone: '0800 253 1000',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'), appointment: 'none',
    hours_note: 'An gesetzlichen Feiertagen geschlossen. Freitags ab 12 Uhr und samstags keine Annahme von Asbestzement und Nachtspeicheröfen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: alf,
    fees: [
      { item: 'Hausmüll, Sperrmüll', price: '225,00 € pro t' },
      { item: 'Bio- und Grünabfall', price: '78,00 € pro t; Kleinmengen pauschal ab 1,50 €' },
      { item: 'Bauschutt unbelastet (max. 1 t pro Anlieferung)', price: '80,00 € pro t; bis 50 l pauschal 8,00 €' },
      { item: 'Asbestzement (in Big Bags)', price: '190,00 € pro t' },
      { item: 'Dämmmaterial/Mineralwolle', price: '355,00 € pro t; 80-l-Sack pauschal 3,50 €' },
      { item: 'Reifen', price: '250,00 € pro t' },
    ],
    fees_source_url: 'https://www.a-lf.de/uploads/Gebuehren_und_Preise/2026-01-01_Gebuehren_MR_ALF.pdf',
    payment: 'Bar oder EC-Karte',
    notes: ['Abfälle unter 200 kg werden als Kleinmenge pauschal abgerechnet.', 'Keine Gelben Säcke.'],
    source_url: alf,
  }),
  L({
    kreis: '06534', city: 'Marburg', site: 'servicehof-am-krekel', name: 'Servicehof Am Krekel', operator: 'Dienstleistungsbetrieb der Stadt Marburg (DBM)',
    address: 'Am Krekel 17, 35039 Marburg', phone: '06421 201-8913',
    hours: H('mo-fr 07:00-15:30'), appointment: 'none',
    alt_hours: [{ label: '1. März bis 31. Oktober', hours: H('mo,fr 07:00-17:45; di-do 07:00-15:30'), period: { from: '03-01', to: '10-31' } }],
    access: 'Für Haushalte aus dem Marburger Stadtgebiet.',
    fees: [{ item: 'Altpapier/Kartonagen, Metallschrott (Kleinmengen), Gelbe Säcke', price: 'kostenlos' }, { item: 'Restmüll in Säcken, geringe Mengen Rigips, Altreifen', price: 'kostenpflichtig' }],
    fees_source_url: 'https://dbm.marburg.de/portal/seiten/preisliste-servicehof-am-krekel-900004069-23001.html?rubrik=900000008',
    payment: 'Kartenzahlung möglich',
    notes: ['Auch ein Kofferraum voll Sperrmüll kann abgegeben werden.', 'Gelbe Säcke können in Marburg nur hier abgegeben werden.'],
    source_url: 'https://dbm.marburg.de/stadtunterhaltung/servicehof-am-krekel/',
  }),
  L({
    kreis: '06534', city: 'Stadtallendorf', site: 'niederrheinische-strasse', name: 'Wertstoffhof Stadtallendorf', operator: 'Stadtwerke Stadtallendorf',
    address: 'Niederrheinische Straße 26b, 35260 Stadtallendorf', phone: '06428 707-421',
    hours: H('mi 15:00-17:00; sa 09:00-12:00'), appointment: 'none',
    alt_hours: [{ label: 'April bis Oktober', hours: H('mi 15:00-18:00; sa 09:00-12:00'), period: { from: '04-01', to: '10-31' } }],
    hours_note: 'Abweichungen an Feiertagen und zwischen den Jahren, siehe Abfallkalender.',
    fees_source_url: 'https://stadtallendorf.de/loadDocument.phtml?FID=2605.11562.1&Ext=PDF',
    notes: ['Angenommen u. a. Metalle, Elektroschrott, Kühlgeräte, Altpapier, Styropor, Gelbe Säcke sowie Kleinmengen Grünschnitt, Bauschutt, Sperrmüll und Restmüll.', 'Am zweiten Samstag im Monat 10-12 Uhr Sondermüllfahrzeug des Landkreises.'],
    source_url: 'https://stadtallendorf.de/Leben/Ver-und-Entsorgung/Abfallwirtschaft/Wertstoffhof/',
  }),
  // --- Round 4: INTEGRAL gGmbH (Elektroaltgeräte im Auftrag der Kommunen, z. B. laut kirchhain.de) ---
  L({
    kreis: '06534', city: 'Marburg', district: 'Cappel', site: 'integral-cappel', name: 'Recyclinghof Cappel (INTEGRAL)',
    operator: 'INTEGRAL gGmbH', address: 'Umgehungsstraße 7, 35043 Marburg-Cappel', phone: '06421 9441-0',
    hours: H('mo-fr 07:30-14:30; sa 09:00-12:00'), appointment: 'none',
    hours_note: 'Zwischen den Jahren: 28.-30.12.2026 Annahme 09:00-14:30 Uhr, 02.01.2027 09:00-12:00 Uhr; Regelbetrieb ab 04.01.2027.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://integral-online.de/dienstleistung/recyclinghof',
    notes: ['Annahme von Elektro- und Elektronik-Altgeräten und Metallschrott sowie Altkleidern; keine sonstigen Abfälle.', 'Kostenlose Abholung von Elektroaltgeräten im ganzen Landkreis nach Anmeldung (06421 944 144).'],
    source_url: 'https://integral-online.de/dienstleistung/recyclinghof',
  }),
  L({
    kreis: '06534', city: 'Dautphetal', district: 'Dautphe', site: 'integral-dautphe', name: 'Recyclinghof Dautphe (INTEGRAL)',
    operator: 'INTEGRAL gGmbH', address: 'Industriestraße 9, 35232 Dautphetal-Dautphe', phone: '06466 9136-31',
    hours: H('mo-fr 07:30-16:00'), appointment: 'none',
    hours_note: 'Winterpause: 28.12.2026 bis 02.01.2027 geschlossen; Regelbetrieb ab 04.01.2027.',
    exceptions: X({ '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://integral-online.de/dienstleistung/recyclinghof',
    notes: ['Annahme von Elektro- und Elektronik-Altgeräten und Metallschrott; keine sonstigen Abfälle.'],
    source_url: 'https://integral-online.de/dienstleistung/recyclinghof', checked_at: '2026-12-18',
    verify: '[quelle] INTEGRAL (integral-online.de, Stand Dez. 2026) nennt Mo-Fr 7:30-16:00; biedenkopf.de (Elektro-Altgeräte) nennt Mo-Do 7:30-15:00, Fr 7:30-13:00.',
  }),
];
