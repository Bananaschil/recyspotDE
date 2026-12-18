import { H, X, L, R } from '../lib.mjs';
// Landkreis Bautzen: no Kreis-run Wertstoffhöfe. The Landkreis' Abfallkalender 2027 (pp. 47-52, "Eigenanlieferung von
// Abfällen und Wertstoffen") lists privately run Wertstoffhöfe; their fees are not part of the kommunale Abfallgebühren.
const ak = 'https://www.landkreis-bautzen.de/download/Abfallamt/2027_AKweb.pdf';
const common = {
  kreis: '14625', appointment: 'none', source_url: ak,
  fees: [{ item: 'Elektroaltgeräte', price: 'kostenlos' }, { item: 'Übrige Abfälle und Wertstoffe', price: 'Preise beim jeweiligen Wertstoffhof erfragen (nicht Teil der kommunalen Abfallgebühren)' }],
  fees_source_url: ak,
};
const sat13 = 'Samstag nur am 1. und 3. Samstag im Monat geöffnet.';
const sat13R = [R('sa 08:00-12:00', { nth: [1, 3] })];
export default [
  L({ ...common, city: 'Bautzen', site: 'veolia-zeppelinstrasse', name: 'Wertstoffhof Veolia Bautzen', operator: 'Veolia Umweltservice Ost GmbH', address: 'Zeppelinstraße 1, 02625 Bautzen', phone: '03591 490073',
    hours: H('mo-mi 08:00-12:00,12:30-18:00; do-fr 08:00-12:00,12:30-17:00'),
    alt_hours: [{ label: 'November bis März', hours: H('mo-mi 08:00-12:00,12:30-18:00; do-fr 08:00-12:00,12:30-16:00'), period: { from: '11-01', to: '03-31' } }],
    rules: sat13R, hours_note: sat13, payment: 'Nur bargeldlose Zahlung.', hazardous: true,
    notes: ['Schadstoffe in haushaltsüblicher Menge ganzjährig gegen Entgelt.', 'Asbest (haushaltsübliche Menge) nur nach vorheriger telefonischer Anfrage.'],
    exceptions: X({ '2027-01-02': 0, '2027-12-24': 0, '2027-12-31': 0 }), exceptions_source_url: ak, checked_at: '2026-12-18',
    source_url: 'https://www.veolia.de/ueber-uns/geschaeftsfelder/standorte-und-dienstleistungen/bautzen-wertstoffhof',
    verify: '[quelle] Winterzeiten (Do/Fr bis 16 Uhr): Veolia-Standortseite nennt November-Februar, Abfallkalender 2027 des Landkreises November-März; Zeitraum hier nach Kalender.' }),
  L({ ...common, city: 'Radibor', district: 'Droben', site: 'veolia-droben', name: 'Wertstoffhof Veolia Droben', operator: 'Veolia Umweltservice Ost GmbH', address: 'Droben Nr. 23, 02627 Radibor', phone: '035934 65626',
    hours: H('mo-fr 08:00-16:30'), payment: 'Nur bargeldlose Zahlung.',
    notes: ['Annahme u. a. von Sperrmüll, Bauschutt, Baumischabfällen, Asbest (verpackt), Altreifen, Grünschnitt und Schrott.'] }),
  L({ ...common, city: 'Hoyerswerda', site: 'hld-strasse-d', name: 'Wertstoffhof HLD Umwelt Hoyerswerda', operator: 'HLD Umwelt GmbH', address: 'Industriegelände Straße D, Nr. 7, 02977 Hoyerswerda', phone: '03571 48360',
    hours: H('mo-di 08:00-12:00,13:00-17:30; mi 08:00-12:00; do 08:00-12:00,13:00-17:30; fr 08:00-12:00'), rules: [R('sa 08:00-12:00', { nth: [1] })],
    hours_note: 'Samstag nur am 1. Samstag im Monat geöffnet.', notes: ['Keine Annahme von Schadstoffen.'],
    verify: '[quelle] Abfallkalender 2027: S. 50 nennt 1. Sa im Monat, S. 47 keinen Samstag, S. 52 (Elektroaltgeräte) jeden 1./3. Sa und Mo/Di/Do 14-18 Uhr; Betreiberseite hld-umwelt.de ohne Zeiten.' }),
  L({ ...common, city: 'Kamenz', site: 'glau-con-macherstrasse', name: 'Wertstoffhof Glau Con Kamenz', operator: 'Glau-Con-Recycling und Entsorgungsgesellschaft mbH', address: 'Macherstraße 81 a, 01917 Kamenz', phone: '03578 38870',
    hours: H('mo-di 08:00-12:00,13:00-16:00; mi 08:00-12:00; do 08:00-12:00,13:00-18:00; fr 08:00-12:00'), notes: ['Keine Annahme von Schadstoffen.'],
    verify: '[quelle] Abfallkalender 2027: S. 47 nennt Mo-Mi 08-12 und 13-16 Uhr, S. 50 Mittwoch nur 08-12 Uhr; Betreiberseite nicht lesbar (TLS-Fehler).' }),
  L({ ...common, city: 'Kamenz', site: 'nehlsen-neschwitzer-strasse', name: 'Wertstoffhof Nehlsen Kamenz', operator: 'Nehlsen Sachsen GmbH & Co. KG', address: 'Neschwitzer Straße 66, 01917 Kamenz', phone: '03578 34020',
    hours: H('mo-mi 08:00-12:00,12:30-17:00; do 08:00-12:00,12:30-18:00; fr 08:00-12:00,12:30-17:00; sa 08:00-12:00'), hazardous: true,
    notes: ['Schadstoffe in haushaltsüblicher Menge ganzjährig Mo-Fr gegen Entgelt.'] }),
  L({ ...common, city: 'Hochkirch', district: 'Pommritz', site: 'ole-pommritz', name: 'Wertstoffhof OLE Pommritz', operator: 'Oberlausitzer Entsorgungs GmbH', address: 'OT Pommritz, Am Bahnhof 23a, 02627 Hochkirch', phone: '035939 81394',
    hours: H('mo-do 06:30-12:00,13:00-16:45; fr 06:30-12:00,13:00-15:45'), rules: sat13R, hours_note: sat13, notes: ['Keine Annahme von Schadstoffen.'] }),
  L({ ...common, city: 'Radeberg', site: 'zumpe-oststrasse', name: 'Wertstoffannahme Zumpe Radeberg', operator: 'Zumpe Entsorgungs- und Verwertungs-GmbH', address: 'Oststraße 1e, 01454 Radeberg', phone: '03528 441404',
    hours: H('mo 06:30-18:00; di 06:30-15:30; mi 06:30-18:00; do-fr 06:30-15:30'),
    alt_hours: [{ label: 'Januar und Februar', hours: H('mo-fr 06:30-15:30'), period: { from: '01-01', to: '02-28' } }] }),
];
