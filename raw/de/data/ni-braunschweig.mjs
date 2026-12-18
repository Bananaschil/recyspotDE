import { H, L } from '../lib.mjs';
// ALBA Braunschweig GmbH (im Auftrag der Stadt Braunschweig).
const src = 'https://alba-bs.de/service/kunden-zentren.html';
const common = {
  kreis: '03101', city: 'Braunschweig', operator: 'ALBA Braunschweig GmbH', appointment: 'none', phone: '0531 8862-0',
  access: 'Nur für Braunschweiger Einwohner. Bei Kfz-Kennzeichen von außerhalb Braunschweigs Ausweiskontrolle (Personalausweis im Original).',
  hazardous: true,
  notes: ['Beim Ausladen von Sperrmüll oder Grünabfällen wird nicht geholfen.', 'Asbest, Mineralfaserabfälle und Nachtspeicheröfen nur im AEZ Watenbüttel mit Anlieferungsgenehmigung.'],
  fees_source_url: src, source_url: src,
};
const frei = { item: 'Elektrogeräte, Schadstoffe aus Privathaushalten, Papier/Pappe, Metalle und Kunststoffe, Alttextilien, Handys/CDs', price: 'kostenlos' };
export default [
  L({ ...common, site: 'frankfurter-strasse', name: 'Wertstoffhof Frankfurter Straße', address: 'Frankfurter Straße 251, 38122 Braunschweig',
    hours: H('mo-mi 09:00-16:45; do 11:00-20:00; fr 09:00-16:45'),
    hours_note: 'Nur Privatanlieferer; gewerbliche Anlieferungen im AEZ Watenbüttel. Schrottplatz (nur Altmetalle) mit eigenen Zeiten.',
    fees: [{ item: 'Restabfall/Sperrmüll (bis 3 m³)', price: '€ 15,00 pro Anlieferung' }, { item: 'Grünabfälle (bis 3 m³)', price: '€ 10,00 pro Fahrzeug' }, frei],
    limits: 'Restabfall/Sperrmüll und Grünabfälle nur bis 3 m³; größere Mengen nur im AEZ Watenbüttel.' }),
  L({ ...common, site: 'aez-watenbuettel', district: 'Watenbüttel', name: 'Abfallentsorgungszentrum (AEZ) Watenbüttel', address: 'Celler Heerstraße 335, 38112 Braunschweig',
    hours: H('mo 11:00-20:00; di-do 07:00-15:30; fr 07:00-14:30; sa 07:00-12:00'),
    hours_note: 'Zeiten für Privatanlieferer. Gewerbekunden: Mo-Fr 07:00-15:30, Sa geschlossen. Für Asbestabfälle gelten gesonderte Zeiten.',
    fees: [{ item: 'Restabfall/Sperrmüll privat (bis 3 m³)', price: '€ 15,00 pro Anlieferung' }, { item: 'Grünabfälle privat (bis 3 m³)', price: '€ 10,00 pro Fahrzeug' },
      { item: 'Bodenaushub zusätzlich zu Grünabfall (bis 200 l)', price: '€ 15,00 Pauschale' }, frei] }),
];
