import { H, X, L } from '../lib.mjs';
// Landkreis Gifhorn, Fachbereich Umwelt / Abfallbewirtschaftung: zwei Entsorgungsanlagen.
const src = 'https://www.landkreis-gifhorn.de/Service/Entsorgungsanlagen.php?object=tx,4083.5061.1';
const common = {
  kreis: '03151', operator: 'Landkreis Gifhorn', appointment: 'none',
  fees: [{ item: 'Papier, Metallschrott, Elektronikabfall, Schadstoffe', price: 'kostenlos' }, { item: 'Übermengen sonstiger Abfälle', price: 'kostenpflichtig (siehe Gebührensatzung)' }],
  fees_source_url: src, hazardous: true,
  hours_note: 'Letzte Anlieferung 15 Minuten vor Schließung. An gesetzlichen Feiertagen und am Samstag vor Ostern geschlossen.',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  notes: ['Abfälle vorsortiert anliefern; ungetrennte Anlieferungen werden als Restabfall berechnet.', 'Verkauf von Schutzausrüstung und Entsorgungssäcken für Asbest und Mineralwolle.'],
  source_url: src,
};
const sommer = (spec) => [{ label: 'Sommerzeit (April bis Oktober)', hours: H(spec), period: { from: '04-01', to: '10-31' } }];
export default [
  L({ ...common, city: 'Ribbesbüttel', district: 'Ausbüttel', site: 'ausbuettel', name: 'Abfallwirtschaftszentrum Ausbüttel', address: 'Gifhorner Straße 33, 38551 Ribbesbüttel', phone: '05371 82-781',
    hours: H('mo-do 08:00-15:30; fr 08:00-13:30; sa 08:00-12:00'),
    alt_hours: sommer('mo 08:00-18:00; di 08:00-15:30; mi 08:00-18:00; do 08:00-15:30; fr 08:00-13:30; sa 08:00-13:30'),
    access: 'Nur für Privathaushalte.',
    notes: [...common.notes, 'Flohmarkt Di, Mi und Fr 09:00-13:00.'] }),
  L({ ...common, city: 'Wesendorf', site: 'zentrale-entsorgungsanlage', name: 'Zentrale Entsorgungsanlage Wesendorf', address: 'An der Kreisstraße 7, 29392 Wesendorf', phone: '05376 979911',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    alt_hours: sommer('mo 08:00-16:00; di 08:00-18:00; mi-fr 08:00-16:00; sa 08:00-12:00'),
    access: 'Für Privathaushalte und Gewerbebetriebe.' }),
];
