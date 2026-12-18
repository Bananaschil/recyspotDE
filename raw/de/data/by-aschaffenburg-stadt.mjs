import { H, L, X } from '../lib.mjs';
const src = 'https://www.stwab.de/recycling';
const common = {
  kreis: '09661', city: 'Aschaffenburg', operator: 'Stadtwerke Aschaffenburg', source_url: src,
};
export default [
  L({
    ...common, site: 'fuerther-strasse', name: 'Recyclinghof Fürther Straße',
    address: 'Fürther Straße 13, 63741 Aschaffenburg',
    hours: H('mo-mi 09:00-17:00; do 09:00-19:00; fr-sa 09:00-17:00'),
    hazardous: true,
    notes: [
      'Zufahrt per Ampel geregelt; Dienstag bis Freitag meist weniger Andrang.',
      'Einige Abfälle sind gebührenpflichtig (nur gegen Quittung zahlen).',
      'Zusätzlich: Schadstoffannahme, Speisefett/-öl, Kranentladung (z. B. BigBags mit Asbest).',
    ],
  }),
  L({
    ...common, site: 'moerswiesenstrasse', name: 'Recyclinghof Mörswiesenstraße',
    address: 'Mörswiesenstraße 55, 63741 Aschaffenburg',
    hours: H('di 09:00-12:30; mi-do 09:00-12:30,13:30-17:00; fr-sa 09:00-12:30'),
    notes: ['Zufahrt per Ampel geregelt.', 'Einige Abfälle sind gebührenpflichtig (nur gegen Quittung zahlen).', 'Wegen einer Baumaßnahme (DS Smith) bis zum 19.12.2026 geschlossen (Meldung der Stadtwerke vom 01.12.2026).'],
    exceptions: X(Object.fromEntries(Array.from({ length: 19 }, (_, i) => [`2026-12-${String(1 + i).padStart(2, '0')}`, 0]))),
    exceptions_source_url: 'https://www.stwab.de/Unternehmen/News-Termine/Aktuelle-News-Termine/Recyclinghof-Moerswiesenstrasse-55-bis-zum-19.-Dezember-geschlossen.html',
    checked_at: '2026-12-18',
  }),
];
