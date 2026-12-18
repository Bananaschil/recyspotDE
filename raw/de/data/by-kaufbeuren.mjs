import { H, L, X } from '../lib.mjs';
// Stadt Kaufbeuren: Wertstoffzentrum Kaufbeuren (WZK), the city's single central facility since 24.06.2024.
const opening = 'https://www.kaufbeuren.de/desktopdefault.aspx/tabid-1838/3034_read-24903/';
const holidays = 'https://www.kaufbeuren.de/desktopdefault.aspx/tabid-1955/2400_read-26614/';
export default [
  L({
    kreis: '09762', city: 'Kaufbeuren', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Kaufbeuren (WZK)',
    operator: 'Stadt Kaufbeuren', address: 'Buronstraße 86, 87600 Kaufbeuren', phone: '08341 437-513',
    hours: H('mo-do 09:00-16:30; fr 09:00-18:00; sa 09:00-14:30'), appointment: 'none',
    hours_note: 'An Heiligabend 8–12 Uhr geöffnet, am 31.12. geschlossen.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': 0 }),
    exceptions_source_url: holidays,
    notes: ['Zentrale Entsorgungseinrichtung auf dem Gelände der Kläranlage: alle Wertstoffe von Altglas bis Zeitungen an einem Standort.', 'Presscontainer für Großkartonagen und größere Styroporteile.'],
    source_url: opening, checked_at: '2026-12-16',
  }),
];
