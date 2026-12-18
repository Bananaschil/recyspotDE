import { H, L } from '../lib.mjs';
// Altmarkkreis Salzwedel: Deponie GmbH Altmarkkreis Salzwedel. 2 Abfallwirtschaftshöfe (Gardelegen, Cheine) + 6 kleine Wertstoffhöfe.
// Each site page: deponie-gmbh.de/standort/<slug>/.
const op = 'Deponie GmbH Altmarkkreis Salzwedel';
const awh = {
  kreis: '15081', operator: op, appointment: 'none',
  hours: H('mo-fr 08:00-11:30,12:15-16:45; sa 08:00-13:00'),
  hazardous: true,
  fees: [{ item: 'Sperrmüll (Selbstanlieferung außerhalb der Straßensammlung)', price: 'kostenpflichtig' }],
  fees_source_url: 'https://deponie-gmbh.de/abfaelle/sperrmuell/',
  notes: [
    'Nimmt u. a. Haus- und Sperrmüll, Bioabfall, Elektro- und Kühlgeräte, gefährliche Abfälle, Altglas, Altpapier, Altkleider, Grünschnitt, Altreifen (haushaltsübliche Menge) und Asbest an.',
    'Big Bags und Plattensäcke für Asbest sowie Rest- und Bioabfallsäcke erhältlich; Ausgabe Gelber Säcke.',
    'Gewerbliche Abfälle werden nur auf den Abfallwirtschaftshöfen Gardelegen und Cheine angenommen (Preise beim Abfallmanagement, Tel. 03907 720922).',
  ],
  checked_at: '2026-12-08',
};
const wsh = {
  kreis: '15081', operator: op, appointment: 'none', phone: '03907 72090',
  notes: ['Kleiner Wertstoffhof: nur Elektro- und Kühlgeräte, Altpapier/Pappe, Altkleider und Schuhe, Rasen-, Baum- und Strauchschnitt sowie Altmetall. Kein Sperrmüll.'],
  checked_at: '2026-12-08',
};
const s = (slug) => `https://deponie-gmbh.de/standort/${slug}/`;
export default [
  L({ ...awh, city: 'Gardelegen', site: 'bismarker-strasse', name: 'Abfallwirtschaftshof Gardelegen', address: 'Bismarker Straße 81, 39638 Gardelegen', phone: '03907 72090', source_url: s('gardelegen') }),
  L({ ...awh, city: 'Salzwedel', district: 'Cheine', site: 'cheine', name: 'Abfallwirtschaftshof Cheine', address: 'Am Witte Berg 3, 29410 Salzwedel, OT Cheine', phone: '03907 720951', source_url: s('cheine') }),
  L({ ...wsh, city: 'Klötze', site: 'salzwedeler-strasse', name: 'Wertstoffhof Klötze', address: 'Salzwedeler Straße 34b, 38486 Klötze',
    hours: H('di,do 14:00-17:00; sa 09:00-12:00'),
    notes: [...wsh.notes, 'Verkauf von Abfallsäcken; Ausgabe Gelber Säcke.'], source_url: s('kloetze') }),
  L({ ...wsh, city: 'Diesdorf', site: 'molmker-strasse', name: 'Wertstoffhof Diesdorf', address: 'Molmker Straße (hinter der Grundschule), 29413 Diesdorf',
    hours: H('mi 14:30-16:30; sa 08:15-12:00'), source_url: s('wertstoffhof-diesdorf') }),
  L({ ...wsh, city: 'Arendsee (Altmark)', site: 'osterburger-strasse', name: 'Wertstoffhof Arendsee', address: 'Osterburger Straße 41, 39619 Arendsee',
    hours: H('mi 15:00-16:00; sa 09:00-12:00'), source_url: s('arendsee') }),
  L({ ...wsh, city: 'Kalbe (Milde)', site: 'schulstrasse', name: 'Wertstoffhof Kalbe (Milde)', address: 'Schulstraße 11, 39624 Kalbe (Milde)',
    hours: H('mi 14:30-16:30; sa 08:15-12:00'), source_url: s('wertstoffhof-kalbe-milde') }),
  L({ ...wsh, city: 'Gardelegen', district: 'Mieste', site: 'mieste', name: 'Wertstoffhof Mieste', address: 'Siemser Straße, 39649 Gardelegen / OT Mieste',
    hours: H('do 14:30-16:30; sa 08:15-12:00'), source_url: s('wertstoffhof-mieste') }),
  L({ ...wsh, city: 'Apenburg-Winterfeld', district: 'Apenburg', site: 'apenburg', name: 'Wertstoffhof Apenburg', address: 'Badeler Straße, 38486 Apenburg',
    hours: H('di 14:30-16:30; sa 08:15-12:00'), source_url: s('wertstoffhof-apenburg') }),
];
