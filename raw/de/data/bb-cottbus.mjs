import { H, X, L, A } from '../lib.mjs';
// Stadt Cottbus/Chóśebuz: three Wertstoffhöfe run by ALBA Cottbus GmbH for the Stadt. Kostenpflichtige Umladestation (Lakomaer Chaussee 5) not listed.
const k27 = 'https://cottbus.de/download/13250/dokumente/1401082/cottbus-abfallkalender-2027.pdf';
const annahme = 'https://cottbus.de/download/13253/abfallentsorgungsanlagen/105980/betriebsordnung_und_annahmeliste.pdf';
const page = 'https://cottbus.de/verwaltung/gb-1/sb-70-1-abfallwirtschaft-entsorgungsanlagen-stadtreinigung-beleuchtung-2/abfallentsorgung/abfallentsorgungsanlagen/';

const common = {
  kreis: '12052', city: 'Cottbus', operator: 'Städtische Dienste Cottbus GmbH (SDC) im Auftrag der Stadt Cottbus/Chóśebuz',
  hours: H('mo,di,do,fr 11:00-17:00; sa 10:00-16:00'),
  alt_hours: [{ label: 'März bis November', hours: H('mo,di,do,fr 07:00-19:00; sa 07:00-18:00'), period: { from: '03-01', to: '11-30' } }],
  hours_note: 'Mittwoch geschlossen. Winterzeiten Dezember bis Februar, Sommerzeiten März bis November.',
  appointment: 'none',
  appointment_note: 'Bei Mengen über 1 m³ wird um Terminvereinbarung gebeten (Tel. 0355 7508 700).',
  access: 'Nur Abfälle von Grundstücken in der Stadt Cottbus/Chóśebuz; Ausweiskontrolle möglich. Anlieferer aus dem Nachbarlandkreis werden abgewiesen.',
  fees: [{ item: 'Abfälle aus Privathaushalten der Stadt Cottbus in haushaltsüblichen Mengen', price: 'kostenlos' }, { item: 'Altreifen', price: 'kostenpflichtig' }],
  fees_source_url: page,
  limits: 'Je Anlieferung: Sperrmüll, Bioabfall, Äste, belastetes Altholz, Asbest, Bitumenpappe je max. 1 m³; Grünschnitt max. 2 m³. Nur Fahrzeuge bis 3,5 t; Entladung nur von Hand.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: page,
  notes: ['Asbest, Dämmmaterial und Nachtspeicheröfen nur in Folie luftdicht verpackt; Teer-/Bitumenpappe nur in UN-geprüften Säcken oder Big-Bags.', 'Keine Anlieferung mit Containerfahrzeugen.'],
  source_url: page,
  phone: '0355 7508 700 (Terminvereinbarung, laut Annahmeliste)', phone_source_url: annahme,
  payment: 'Bar oder EC-Karte (laut Abfallkalender 2027 für den Verkauf von Asbestsäcken; Hofannahme sonst kostenfrei)', payment_source_url: k27,
  accepts_source_url: k27, none: ['holidays'], checked_at: '2026-12-18',
};
// Abfallkalender 2027, Annahmegrenzen je Anlieferung (private Herkunft).
const acc = {
  tuinafval: 'Grünschnitt, Laub, Strauchwerk kostenfrei bis 2 m³ je Anlieferung', boomstronken: 'Starkholz über 15 cm, Wurzeln, Stubben bis 1 m³',
  gft: 'Bioabfall bis 1 m³', 'grof-restafval': 'bis 1 m³ je Anlieferung', metaal: 'kostenfrei', elektrisch: 'kostenfrei', lampen: 'Leuchtstoffröhren kostenfrei',
  batterijen: 'Trockenbatterien kostenfrei', 'c-hout': 'Altholz inkl. Holzfenster und -türen bis 1 m³', dakleer: 'Teerpappe bis 1 m³, nur in Asbestsäcken',
  asbest: 'bis 1 m³, nur in Folie oder Säcken verpackt', cd: 'kostenfrei', cartridges: 'kostenfrei', glas: 'Behälterglas kostenfrei',
  pmd: 'Leichtverpackungen kostenfrei', papier: 'kostenfrei', textiel: 'Altkleider und Schuhe kostenfrei',
  restafval: 'nur mit Kauf eines Abfallsacks (5,10 €)', banden: 'kostenpflichtig nach Preistabelle ALBA Lausitz',
};
const min = { puin: 'mineralische Abfälle (Fliesen, Ziegel, Keramik, Steine) bis 0,5 m³, viermal pro Jahr, mit Übernahmeschein', gips: 'als mineralischer Abfall bis 0,5 m³, viermal pro Jahr', grond: 'Bodenaushub bis 0,5 m³, viermal pro Jahr' };
const vAlt = '[2027] Abfallkalender 2027: Häkchen in der Annahmetabelle im PDF-Text nicht lesbar; Altkleider und Leichtverpackungen hier angenommen, Annahmeliste 2023 sagte noch nein.';
export default [
  L({ ...common, site: 'wsh-alba-dissenchener-strasse', name: 'Wertstoffhof ALBA',
    address: 'Dissenchener Straße 50, 03042 Cottbus', hazardous: true,
    accepts: A({ ...acc, mineralwolle: 'künstliche Mineralfasern bis 1 m³, in Folie verpackt (nur hier)', zonnepanelen: 'über 1 m³ nur nach Terminvereinbarung', kca: 'am Schadstofflager (nicht Mi und Sa)' }),
    not_accepted: ['puin', 'grond', 'gips'],
    notes: [...common.notes, 'Schadstoffe am Schadstofflager auf demselben Gelände (Mo, Di, Do, Fr; nicht Mi und Sa).', 'Hier auch Altkleider, Dämmmaterial, Nachtspeicheröfen und Photovoltaikmodule (letztere zwei nach telefonischer Absprache).', 'Keine mineralischen Abfälle.'],
    source_url: page }),
  L({ ...common, site: 'wsh-deponie-lakomaer-chaussee', name: 'Wertstoffhof am Standort der Deponie',
    address: 'Lakomaer Chaussee 6, 03044 Cottbus',
    accepts: A({ ...acc, ...min }), not_accepted: ['kca', 'mineralwolle', 'zonnepanelen'], verify: vAlt,
    notes: [...common.notes, 'Mineralische Abfälle bis 0,5 m³, viermal pro Jahr.', 'Keine Schadstoffe, Dämmmaterial, Nachtspeicheröfen, Photovoltaikmodule.'] }),
  L({ ...common, site: 'wsh-sued-hegelstrasse', name: 'Wertstoffhof SÜD',
    address: 'Hegelstraße 7, 03050 Cottbus',
    accepts: A({ ...acc, ...min }), not_accepted: ['kca', 'mineralwolle', 'zonnepanelen'], verify: vAlt,
    notes: [...common.notes, 'Mineralische Abfälle bis 0,5 m³, viermal pro Jahr.', 'Keine Schadstoffe, Dämmmaterial, Nachtspeicheröfen, Photovoltaikmodule.'] }),
];
