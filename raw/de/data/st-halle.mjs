import { H, X, L } from '../lib.mjs';
// Hallesche Wasser und Stadtwirtschaft GmbH (HWS): three Wertstoffmärkte in Halle (Saale).
const src = 'https://hws-halle.de/produkte-dienstleistungen/wertstoffmarkt';
const common = {
  kreis: '15002', city: 'Halle (Saale)', operator: 'Hallesche Wasser und Stadtwirtschaft GmbH (HWS)', appointment: 'none',
  hours: H('mo-fr 06:00-20:30; sa 07:00-12:00'),
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
  exceptions_source_url: src,
  notes: ['An Sonntagen und gesetzlichen Feiertagen geschlossen.', 'Gut erhaltene Gebrauchtwaren können für den Second-Hand-Container abgegeben werden.'],
  source_url: src,
};
export default [
  L({ ...common, site: 'hordorfer-strasse', name: 'Wertstoffmarkt Äußere Hordorfer Straße', address: 'Äußere Hordorfer Str. 12, 06114 Halle (Saale)',
    hazardous: true,
    alt_hours: [{ label: 'Grünschnitt-Annahme (1. März bis 31. Oktober)', hours: H('mo-fr 06:00-20:30; sa 07:00-12:00,12:30-20:30; so 09:00-17:00'), period: { from: '03-01', to: '10-31' } }],
    hours_note: 'Vom 1. März bis 31. Oktober zusätzlich Grünschnitt-Annahme: Sa 12:30-20:30 und So 09:00-17:00 (nur Grünschnitt). Samstags von 12:00 bis 12:30 Uhr vollständig geschlossen.',
    notes: [...common.notes, 'Mit Schadstoffannahme (zu den regulären Öffnungszeiten).', 'Second-Hand-Container (Fundgrube) Mo-Fr 15-18 Uhr.', 'Verleih von Sperrmüllanhängern.'] }),
  L({ ...common, site: 'radeweller-strasse', name: 'Wertstoffmarkt Äußere Radeweller Straße', district: 'Radewell', address: 'Äußere Radeweller Straße 15, 06132 Halle (Saale)' }),
  L({ ...common, site: 'schieferstrasse', name: 'Wertstoffmarkt Schieferstraße', address: 'Schieferstraße 2, 06126 Halle (Saale)' }),
];
