import { H, X, L } from '../lib.mjs';
// Leverkusen: AVEA Wertstoffzentrum (Dieselstraße) + Samstagsannahme am Müllheizkraftwerk.
const src = 'https://www.avea.de/privathaushalte/abfallentsorgung-leverkusen/wertstoffcontainer-standorte/wertstoffzentrum/';
const common = { kreis: '05316', city: 'Leverkusen', operator: 'AVEA GmbH & Co. KG', appointment: 'none', phone: '0214 8668 668', checked_at: '2026-12-08' };
export default [
  L({ ...common, site: 'dieselstrasse', name: 'AVEA-Wertstoffzentrum Leverkusen', address: 'Dieselstraße 18, 51381 Leverkusen',
    hours: H('mo-fr 08:00-18:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo-fr 08:00-20:00'), period: { from: '04-01', to: '10-31' } }],
    hours_note: 'Geschlossen an Rosenmontag, Heiligabend, Silvester sowie an allen gesetzlichen und kirchlichen Feiertagen.',
    hazardous: true,
    notes: ['Schadstoffannahmestelle auf dem Gelände: Leverkusener Privathaushalte bis 20 kg bzw. 20 l kostenfrei.', 'Viele Wertstoffe kostenlos; Preise für Ausnahmen in der AVEA-Preisliste.'],
    fees_source_url: 'https://www.avea.de/unternehmen/preislisten/',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: src,
    source_url: src }),
  L({ ...common, district: 'Küppersteg', site: 'mhkw', name: 'AVEA-Annahmestelle am Müllheizkraftwerk', address: 'Im Eisholz 12, Leverkusen',
    hours: H('sa 09:00-13:00'),
    access: 'Zusätzliches Angebot für Leverkusener Bürger.',
    notes: ['Nur Altpapier, Bioabfälle, Grünschnitt und Sperrmüll (keine Elektroaltgeräte).'],
    source_url: src }),
];
