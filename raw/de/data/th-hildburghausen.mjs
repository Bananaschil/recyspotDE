import { H, L } from '../lib.mjs';
// Landkreis Hildburghausen: five Wertstoffhöfe run by contractors/Bauhof on behalf of the Landkreis.
// Source: Abfallfibel 2027 (PDF linked from the Landkreis news item of 10.12.2026), section 3 "Wertstoffhöfe", read 2026-12-16.
const src = 'https://www.landkreis-hildburghausen.de/media/custom/2902_8274_1.PDF';
const common = {
  checked_at: '2026-12-16', kreis: '16069', appointment: 'none',
  access: 'Haushaltsbezogene Kundenkarte der Abfallwirtschaft erforderlich; Sperrmüll, Grünschnitt, Altholz aus dem Außenbereich, Altholzfenster/-außentüren und Pkw-Reifen werden nur mit Kundenkarte angenommen.',
  hours_note: 'Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.',
  notes: ['PV-Module nur nach vorheriger telefonischer Anmeldung.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Hildburghausen', site: 'kirchwiesen', name: 'Wertstoffhof Hildburghausen (Recyclinghof Koob)', operator: 'Recyclinghof Koob (im Auftrag des Landkreises Hildburghausen)',
    address: 'Kirchwiesen 3, 98646 Hildburghausen', phone: '03685 702711',
    hours: H('di,do 13:00-17:00; fr 14:00-18:00; sa 08:30-12:00'),
    notes: ['PV-Module nur nach vorheriger telefonischer Anmeldung.',
      'Asbest, Mineralwolle, Baustyropor und Teerpappe nur hier und nur mit Übernahmeschein des Landratsamts; Anlieferung nur Montag bis Freitag zu den Öffnungszeiten der Waage, samstags nicht.'] }),
  L({ ...common, city: 'Themar', site: 'tachbacher-strasse', name: 'Wertstoffhof Themar', operator: 'PreZero Service Mitte-West GmbH & Co. KG (im Auftrag des Landkreises Hildburghausen)',
    address: 'Tachbacher Straße 5, 98660 Themar', phone: '0800 8866666',
    hours: H('fr 12:00-17:00; sa 08:00-12:00') }),
  L({ ...common, city: 'Schleusingen', site: 'ladestrasse', name: 'Wertstoffhof Schleusingen', operator: 'Kleider & Co. Recycling GmbH (im Auftrag des Landkreises Hildburghausen)',
    address: 'Ladestraße 6, 98553 Schleusingen', phone: '0151 55147204',
    hours: H('di,do 14:00-18:00; fr 13:00-17:00; sa 09:00-11:30'),
    hours_note: 'Telefonisch nur während der Öffnungszeiten erreichbar. Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.' }),
  L({ ...common, city: 'Eisfeld', site: 'zur-sandgrube', name: 'Wertstoffhof Eisfeld', operator: 'Heidemann Recycling Thüringen GmbH & Co. KG (im Auftrag des Landkreises Hildburghausen)',
    address: 'Zur Sandgrube 35, 98673 Eisfeld', phone: '03686 39100',
    hours: H('fr 13:00-17:00; sa 08:00-12:00') }),
  L({ ...common, city: 'Bad Colberg-Heldburg', district: 'Heldburg', site: 'heldburg', name: 'Wertstoffhof Heldburg (Bauhof)', operator: 'Bauhof Stadt Heldburg (im Auftrag des Landkreises Hildburghausen)',
    address: 'Einöder Straße 401, 98663 Heldburg', phone: '036871 21485',
    hours: H('mi 14:00-16:30; sa 08:00-12:00'),
    alt_hours: [{ label: 'November bis März', hours: H('sa 08:00-12:00'), period: { from: '11-01', to: '03-31' } }],
    hours_note: 'Samstag ganzjährig, Mittwoch nur April bis Oktober. Mengen werden über die Kundenkarte digital erfasst und mit dem Jahresgebührenbescheid abgerechnet.' }),
];
