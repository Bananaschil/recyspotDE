import { H, L, R } from '../lib.mjs';
// Landkreis Wittenberg: five Annahmestellen run by contracted companies (since 1 July 2026).
const src = 'https://www.landkreis-wittenberg.de/landkreis-wittenberg-entdecken/abfallwirtschaft/fragen-beantworten/entsorgungsunternehmen/';
const news = 'https://www.landkreis-wittenberg.de/aenderungen-bei-der-abfallentsorgung-ab-1-juli-2026-im-landkreis-wittenberg/';
const common = {
  kreis: '15091', appointment: 'none',
  hours: H('mo-do 08:00-17:00; fr 07:00-19:00'),
  alt_hours: [{ label: 'Winter (1. November bis Ende Februar)', hours: H('mo-fr 08:00-17:00'), period: { from: '11-01', to: '02-29' } }],
  access: 'Für Abfälle aus privaten Haushalten im Landkreis Wittenberg.',
  fees: [{ item: 'Grünschnitt und Sperrmüll aus privaten Haushalten, E-Geräte, Altbatterien, Altmetall/Schrott, Alttextilien, Papier/Pappe/Kartonagen', price: 'ohne zusätzliche Gebühr' }],
  fees_source_url: news,
  source_url: src,
};
const sat13 = 'Zusätzlich jeden 1. und 3. Samstag im Monat 09:00-12:00 Uhr.';
const sat24 = 'Zusätzlich jeden 2. und 4. Samstag im Monat 09:00-12:00 Uhr.';
const r13 = [R('sa 09:00-12:00', { nth: [1, 3] })];
const r24 = [R('sa 09:00-12:00', { nth: [2, 4] })];
export default [
  L({ ...common, city: 'Coswig (Anhalt)', district: 'Klieken', site: 'klieken', name: 'Annahmestelle Klieken', operator: 'REMONDIS GmbH & Co. KG, Region Ost (im Auftrag des Landkreises)',
    address: 'An der B 187, 06869 Coswig (Anhalt) OT Klieken', phone: '034903 515-0', rules: r24, hours_note: sat24 }),
  L({ ...common, city: 'Jessen (Elster)', district: 'Schweinitz', site: 'schweinitz', name: 'Betriebshof REMONDIS Wittenberg (Annahmestelle Jessen)', operator: 'REMONDIS Wittenberg GmbH (im Auftrag des Landkreises)',
    address: 'Großkorgaer Landstr. 4, 06917 Jessen (Elster) OT Schweinitz', phone: '03537 203660', rules: r24, hours_note: sat24 }),
  L({ ...common, city: 'Gräfenhainichen', district: 'Zschornewitz', site: 'zschornewitz', name: 'Annahmestelle Zschornewitz', operator: 'ALBA Sachsen GmbH (im Auftrag des Landkreises)',
    address: 'Burgkemnitzer Str. 1a-c, 06772 Gräfenhainichen OT Zschornewitz', phone: '034927 70070', rules: r13, hours_note: sat13 }),
  L({ ...common, city: 'Lutherstadt Wittenberg', district: 'Reinsdorf', site: 'reinsdorf', name: 'Betriebshof Zegarek (Annahmestelle Wittenberg)', operator: 'Zegarek GmbH Transporte (im Auftrag des Landkreises)',
    address: 'Lindenstr. 23, 06889 Lutherstadt Wittenberg OT Reinsdorf', phone: '03491 62320', rules: r13, hours_note: sat13 }),
  L({ ...common, city: 'Kemberg', district: 'Rackith', site: 'rackith', name: 'Annahmestelle Rackith', operator: 'ALBA Sachsen GmbH (im Auftrag des Landkreises)',
    address: 'Rackither Gewerbepark 1, 06901 Kemberg OT Rackith', phone: '034927 7000', rules: r24, hours_note: sat24,
    hazardous: true,
    notes: ['Am Standort zusätzlich Annahmestelle für Problemabfälle und Asbest aus privaten Haushalten: Mo-Fr 09:00-17:00, jeden 2. u. 4. Sa 09:00-12:00.', 'Annahme sonstiger zugelassener Abfälle (auch Gewerbe): Mo, Mi-Fr 08:00-17:00, Di 08:00-18:00, jeden 2. u. 4. Sa 09:00-12:00.'] }),
];
