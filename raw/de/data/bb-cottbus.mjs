import { H, X, L } from '../lib.mjs';
// Stadt Cottbus/Chóśebuz: three Wertstoffhöfe run by ALBA Cottbus GmbH for the Stadt. Kostenpflichtige Umladestation (Lakomaer Chaussee 5) not listed.
const page = 'https://cottbus.de/verwaltung/gb-1/sb-70-1-abfallwirtschaft-entsorgungsanlagen-stadtreinigung-beleuchtung-2/abfallentsorgung/abfallentsorgungsanlagen/';

const common = {
  kreis: '12052', city: 'Cottbus', operator: 'ALBA Cottbus GmbH im Auftrag der Stadt Cottbus/Chóśebuz',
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
};
export default [
  L({ ...common, site: 'wsh-alba-dissenchener-strasse', name: 'Wertstoffhof ALBA',
    address: 'Dissenchener Straße 50, 03042 Cottbus', hazardous: true,
    notes: [...common.notes, 'Schadstoffe am Schadstofflager auf demselben Gelände (Mo, Di, Do, Fr; nicht Mi und Sa).', 'Hier auch Altkleider, Dämmmaterial, Nachtspeicheröfen und Photovoltaikmodule (letztere zwei nach telefonischer Absprache).', 'Keine mineralischen Abfälle.'],
    source_url: page }),
  L({ ...common, site: 'wsh-deponie-lakomaer-chaussee', name: 'Wertstoffhof am Standort der Deponie',
    address: 'Lakomaer Chaussee 6, 03044 Cottbus',
    notes: [...common.notes, 'Mineralische Abfälle bis 0,5 m³, viermal pro Jahr.', 'Keine Schadstoffe, Altkleider, Dämmmaterial, Nachtspeicheröfen, Photovoltaikmodule.'] }),
  L({ ...common, site: 'wsh-sued-hegelstrasse', name: 'Wertstoffhof SÜD',
    address: 'Hegelstraße 7, 03050 Cottbus',
    notes: [...common.notes, 'Mineralische Abfälle bis 0,5 m³, viermal pro Jahr.', 'Keine Schadstoffe, Altkleider, Dämmmaterial, Nachtspeicheröfen, Photovoltaikmodule.'] }),
];
