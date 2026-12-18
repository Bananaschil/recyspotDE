import { A, H, X, L, R } from '../lib.mjs';
// Abfallwirtschaftszweckverband Ostthüringen (AWV): Stadt Gera (16052) + Landkreis Greiz (16076). Recyclinghöfe run by contractors.
// Re-checked 2026-12-18 against the new AWV site (list + Christmas/New Year 2026/27 hours on the same page).
const src = 'https://awv-ot.de/recycling-hoefe';
const karte = 'AWV-Kundenkarte für Grüngut wird akzeptiert (Jahresgebühr 25 €, max. 1 m³ pro Anlieferung).';
const mobilNote = 'Schadstoffe in Kleinmengen nur zu den Stellzeiten des Schadstoffmobils (Termine 2027 werden laut AWV noch überarbeitet).';
// Round 8: services per Hof from the AWV list (Sperrmüll, Elektroschrott, Grünschnitt mit Kundenkarte, Schadstoffmobil/Sonderabfall);
// Kundenkarte rules from awv-ot.de/kundenkarte; exclusions (Altöl, Asbest, Reifen) from awv-ot.de/entsorgungsmoeglichkeiten.
const KK = 'https://awv-ot.de/kundenkarte';
const SPERR = { 'grof-restafval': 'bis max. 2 m³ entgeltfrei', elektrisch: 'Elektro- und Elektronikschrott kostenfrei' };
const GRUEN = { tuinafval: 'nur mit Kundenkarte (Jahresgebühr € 25,00), max. 1 m³ pro Anlieferung' };
const MOBIL = { kca: 'nur zu den Stellzeiten des Schadstoffmobils; bis 30 kg bzw. 30 l pro Anlieferung kostenlos' };
const acc = (o) => A({ ...SPERR, ...o });
const common = {
  accepts: acc({ ...GRUEN, ...MOBIL }), not_accepted: ['altolie', 'asbest', 'banden'],
  none: ['payment', 'holidays'],
  appointment: 'none',
  access: 'Entgeltfreie Sperrmüllabgabe nur für Abfälle aus dem AWV-Gebiet (Stadt Gera, Landkreis Greiz).',
  fees: [{ item: 'Sperrmüll bis 2 m³', price: 'kostenlos' }, { item: 'Elektro- und Elektronikschrott', price: 'kostenlos' },
    { item: 'Kundenkarte Grüngut (12 Monate)', price: '€ 25,00' }, { item: 'Sonderabfall in Kleinmengen bis 30 kg bzw. 30 l', price: 'kostenlos' }],
  fees_source_url: src,
  limits: 'Sperrmüll entgeltfrei bis max. 2 m³.',
  notes: [karte, mobilNote],
  exceptions_source_url: src,
  source_url: src,
  checked_at: '2026-12-18',
};
const veolia = 'Veolia Umweltservice Ost GmbH (im Auftrag des AWV Ostthüringen)';
const ues = 'Umwelt Entsorgungs- und Straßenservice GmbH (im Auftrag des AWV Ostthüringen)';
const short12 = X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }); // 24.12. und 31.12.2026 nur 09:00-12:00 Uhr
const closed2431 = X({ '2026-12-24': 0, '2026-12-31': 0 });
export default [
  // Stadt Gera
  L({ ...common, kreis: '16052', city: 'Gera', site: 'hainstrasse', name: 'Recyclinghof Gera Hainstraße', operator: veolia, address: 'Hainstraße 17, 07545 Gera', phone: '0365 82487150',
    hours: H('mo-fr 09:00-17:00; sa 09:00-14:00'), exceptions: short12, hazardous: true,
    accepts: acc({ ...GRUEN, kca: 'Sonderabfall; bis 30 kg bzw. 30 l pro Anlieferung kostenlos' }),
    notes: [karte, 'Annahme von Sonderabfall (laut AWV-Liste).'] }),
  L({ ...common, kreis: '16052', city: 'Gera', site: 'berta-schaefer-strasse', name: 'Recyclinghof Gera Berta-Schäfer-Straße', operator: veolia, address: 'Berta-Schäfer-Straße, 07549 Gera', phone: '0162 4180805',
    hours: H('di-do 09:00-17:00; sa 09:00-12:00'), exceptions: short12 }),
  L({ ...common, kreis: '16052', city: 'Gera', district: 'Langenberg', site: 'langenberg', name: 'Recyclinghof Gera-Langenberg', operator: veolia, address: 'Steinbeckstraße 67, 07552 Gera', phone: '0365 4375923',
    hours: H('di-fr 09:00-17:00; sa 09:00-12:00'), exceptions: short12 }),
  L({ ...common, kreis: '16052', city: 'Gera', site: 'berliner-strasse', name: 'Recyclinghof Gera Berliner Straße', operator: veolia, address: 'Berliner Straße, 07546 Gera', phone: '0365 8310118',
    hours: H('mo,do,fr 09:00-17:00; mi 12:00-17:00'), exceptions: short12 }),
  // Landkreis Greiz
  L({ ...common, kreis: '16076', city: 'Bad Köstritz', site: 'schuetz-strasse', name: 'Recyclinghof Bad Köstritz', operator: veolia, address: 'H.-Schütz-Str. 20, Bad Köstritz', phone: '0162 4180806',
    hours: H('mo 10:00-18:00; di 14:00-18:00; fr 10:00-18:00; sa 09:00-13:00'), exceptions: closed2431 }),
  L({ ...common, kreis: '16076', city: 'Ronneburg', site: 'paitzdorfer-strasse', name: 'Recyclinghof Ronneburg', operator: 'Containerdienst Adler (im Auftrag des AWV Ostthüringen)', address: 'Paitzdorfer Straße, Ronneburg', phone: '036602 22387',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'), notes: [mobilNote, 'Keine Grünschnitt-Annahme laut AWV-Liste.'],
    accepts: acc(MOBIL), not_accepted: ['tuinafval', 'altolie', 'asbest', 'banden'],
    exceptions: X({ '2026-12-24': 0, '2026-12-28': '14:00', '2026-12-29': '14:00', '2026-12-30': '14:00', '2026-12-31': 0, '2027-01-02': 0 }) }),
  L({ ...common, kreis: '16076', city: 'Weida', site: 'geraer-landstrasse', name: 'Recyclinghof Weida', operator: ues, address: 'Geraer Landstraße, 07570 Weida', phone: '0151 15010497',
    hours: H('di,do 09:00-12:00,13:00-18:00; sa 08:00-13:00'), exceptions: closed2431 }),
  L({ ...common, kreis: '16076', city: 'Münchenbernsdorf', site: 'thomas-muentzer-strasse', name: 'Recyclinghof Münchenbernsdorf', operator: ues, address: 'Thomas-Müntzer-Straße 29, 07589 Münchenbernsdorf', phone: '0151 15010497',
    hours: H('mi 09:30-12:00,12:30-16:00; fr 12:00-18:00'), exceptions: closed2431 }),
  L({ ...common, kreis: '16076', city: 'Berga-Wünschendorf', district: 'Berga', site: 'august-bebel-strasse', name: 'Recyclinghof Berga', operator: 'Garten- & Landschaftsbau Schmidt (im Auftrag des AWV Ostthüringen)', address: 'August-Bebel-Straße 5, Berga-Wünschendorf', phone: '036623 21135',
    hours: H('mo 10:00-14:00; mi,fr 13:00-17:00'),
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0 }) }),
  L({ ...common, kreis: '16076', city: 'Greiz', site: 'untergrochlitzer-strasse', name: 'Recyclinghof Greiz', operator: 'Containerdienst Steudel (im Auftrag des AWV Ostthüringen)', address: 'Untergrochlitzer Straße 4, 07973 Greiz', phone: '03661 63253',
    hours: H('mo-fr 07:00-17:00; sa 08:00-11:30'), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }) }),
  L({ ...common, kreis: '16076', city: 'Zeulenroda-Triebes', site: 'industriestrasse', name: 'Recyclinghof Zeulenroda', operator: ues, address: 'Industriestraße 13, 07937 Zeulenroda-Triebes', phone: '036628 6414',
    hours: H('di-do 09:00-12:00,13:00-18:00; sa 08:00-13:00'), exceptions: closed2431 }),
  L({ ...common, kreis: '16076', city: 'Zeulenroda-Triebes', district: 'Mehla', site: 'mehla', name: 'Recyclinghof Mehla', operator: ues, address: 'Mehlaer Hauptstraße 24a, 07950 Zeulenroda-Triebes OT Mehla', phone: '036622 5680',
    hours: H('mo,mi-fr 09:00-12:00,13:00-18:00; sa 08:00-13:00'), exceptions: closed2431 }),
  L({ ...common, kreis: '16076', city: 'Berga-Wünschendorf', district: 'Untitz', site: 'recyclingzentrum', name: 'Kleinannahmezentrum im Recyclingzentrum Untitz', operator: veolia, address: 'Recyclingzentrum Untitz, 07980 Berga-Wünschendorf', phone: '036603 83300',
    hours: H('mo-fr 06:00-18:00; sa 08:00-12:00'),
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }),
    verify: '[quelle] Keine Hausnummer für das Recyclingzentrum; Ort und PLZ von der Deponie Untitz (Untitz 51, 07980 Berga-Wünschendorf, Zufahrt über das Recyclingzentrum; awv-ot.de/standort-untitz-recyclingpark-und-deponie).' }),
  // Kleinannahmezentrum at the AWV landfill Krölpa (located in the Saale-Orla-Kreis, serves the AWV area)
  L({ ...common, kreis: '16075', serves: ['16052', '16076'], city: 'Dittersdorf', district: 'Krölpa-Chursdorf', site: 'kroelpa-chursdorf', name: 'Kleinannahmezentrum im Entsorgungszentrum Krölpa-Chursdorf', operator: ues,
    address: 'Krölpa-Chursdorf 70, 07907 Dittersdorf', phone: '036626 31131',
    hours: H('mo-fr 07:45-15:45'), rules: [R('sa 08:00-11:45', { weeks: 'odd' })],
    hours_note: 'Samstags nur für Kleinanlieferer in ungeraden Kalenderwochen 08:00-11:45 Uhr.',
    notes: [karte, 'Keine Schadstoffannahme (kein Schadstoffmobil) laut AWV-Liste.'],
    accepts: acc(GRUEN), not_accepted: ['kca', 'altolie', 'asbest', 'banden'], hazardous: false,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }) }),
];
