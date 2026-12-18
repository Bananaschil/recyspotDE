import { H, L, X, A } from '../lib.mjs';
// Round 8: Selbstanlieferungs-Gebühren ab 01.01.2025 (Bildtabelle auf /gebuehren/), Schließtage Weihnachten/Silvester 2026 (Meldung 17.12.2026).
const feesUrl = 'https://deponie-gmbh.de/gebuehren/';
const xsrc = 'https://deponie-gmbh.de/schliesszeiten-rund-um-weihnachten-und-silvester-2026/';
const xmas = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 });
const t = (a, b, c, d) => `Müllsack ${a} / Kofferraum Limousine ${b} / Kombi oder Pkw-Anhänger ${c} / über 400 kg nach Verwiegung ${d} Euro`;
// Altmarkkreis Salzwedel: Deponie GmbH Altmarkkreis Salzwedel. 2 Abfallwirtschaftshöfe (Gardelegen, Cheine) + 6 kleine Wertstoffhöfe.
// Each site page: deponie-gmbh.de/standort/<slug>/.
const op = 'Deponie GmbH Altmarkkreis Salzwedel';
const awh = {
  kreis: '15081', operator: op, appointment: 'none',
  hours: H('mo-fr 08:00-11:30,12:15-16:45; sa 08:00-13:00'),
  hazardous: true,
  fees: [
    { item: 'Gemischte Siedlungsabfälle, Sperrmüll, Bau- und Abbruchabfälle, Altholz (auch A IV)', price: t('7,20', '13,20', '43,20', '174,00') },
    { item: 'Asbesthaltige Abfälle', price: t('7,20', '19,20', '76,80', '192,00') },
    { item: 'Mineralfaserabfälle', price: t('12,00', '32,40', '127,20', '318,00') },
    { item: 'Teerpappe', price: t('13,20', '36,00', '144,00', '360,00') },
    { item: 'Weitere Abfälle, insbesondere gefährliche', price: t('6,00', '18,00', '69,60', '174,00') },
  ],
  fees_source_url: feesUrl,
  accepts: A({
    restafval: t('7,20', '13,20', '43,20', '174,00'), 'grof-restafval': t('7,20', '13,20', '43,20', '174,00'), gft: '',
    elektrisch: '', 'koel-vries': '', kca: 'gefährliche Abfälle: ' + t('6,00', '18,00', '69,60', '174,00'), glas: '', papier: '', textiel: 'Altkleider und Schuhe',
    tuinafval: 'Rasenschnitt, Baum- und Strauchwerk', banden: 'haushaltsübliche Menge', asbest: t('7,20', '19,20', '76,80', '192,00') + '; Big Bags und Plattensäcke erhältlich',
    'bouw-sloopafval': t('7,20', '13,20', '43,20', '174,00'), mineralwolle: t('12,00', '32,40', '127,20', '318,00'), dakleer: 'Teerpappe: ' + t('13,20', '36,00', '144,00', '360,00'),
    hout: t('7,20', '13,20', '43,20', '174,00'), 'c-hout': 'A IV und PCB-Altholz: ' + t('7,20', '13,20', '43,20', '174,00'),
  }),
  access: 'Selbstanlieferung von Abfällen aus privaten Haushalten; gewerbliche Abfälle nur auf den Abfallwirtschaftshöfen Gardelegen und Cheine (Preise beim Abfallmanagement, 03907 720922).',
  limits: 'Altreifen nur in haushaltsüblicher Menge.',
  exceptions: xmas, exceptions_source_url: xsrc, none: ['payment', 'holidays'],
  notes: [
    'Nimmt u. a. Haus- und Sperrmüll, Bioabfall, Elektro- und Kühlgeräte, gefährliche Abfälle, Altglas, Altpapier, Altkleider, Grünschnitt, Altreifen (haushaltsübliche Menge) und Asbest an.',
    'Big Bags und Plattensäcke für Asbest sowie Rest- und Bioabfallsäcke erhältlich; Ausgabe Gelber Säcke.',
    'Gewerbliche Abfälle werden nur auf den Abfallwirtschaftshöfen Gardelegen und Cheine angenommen (Preise beim Abfallmanagement, Tel. 03907 720922).',
  ],
  checked_at: '2026-12-18',
};
const wsh = {
  kreis: '15081', operator: op, appointment: 'none', phone: '03907 72090',
  notes: ['Kleiner Wertstoffhof: nur Elektro- und Kühlgeräte, Altpapier/Pappe, Altkleider und Schuhe, Rasen-, Baum- und Strauchschnitt sowie Altmetall. Kein Sperrmüll.'],
  accepts: A({ elektrisch: '', 'koel-vries': '', papier: '', textiel: 'Altkleider und Schuhe', tuinafval: 'Rasen-, Baum- und Strauchschnitt', metaal: '' }),
  not_accepted: ['grof-restafval'],
  exceptions: xmas, exceptions_source_url: xsrc, none: ['fees', 'limits', 'payment', 'access', 'holidays'],
  checked_at: '2026-12-18',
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
