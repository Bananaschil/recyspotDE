import { H, X, L } from '../lib.mjs';
// Mülheim an der Ruhr: MEG runs one Wertstoffhof (Pilgerstraße 25).
const src = 'https://www.mheg.de/fuer-privathaushalte/entsorgung/wertstoffhof/';
export default [
  L({
    kreis: '05117', city: 'Mülheim an der Ruhr', site: 'pilgerstrasse', name: 'Wertstoffhof Pilgerstraße',
    operator: 'Mülheimer Entsorgungsgesellschaft mbH (MEG)', address: 'Pilgerstraße 25, 45473 Mülheim an der Ruhr',
    hours: H('mo 08:00-16:00; di 10:00-18:00; do 10:00-18:00; fr 08:00-16:00; sa 08:00-15:00'),
    appointment: 'none',
    access: 'Nur für Privathaushalte aus Mülheim; Personalausweis oder Meldebescheinigung vorzeigen (Kennzeichen reicht nicht).',
    limits: 'Fahrzeuge max. 2,3 m hoch und 3,5 t; Anhänger nur einachsig hinter Pkw; Kleintransporter ohne Anhänger.',
    fees: [
      { item: 'Sperrmüll, Elektrogeräte, Grünabfälle, Metall, Papier, Schadstoffe', price: 'kostenlos' },
      { item: 'Altholz A I - A III', price: '€ 1,50 pro 100 l' },
      { item: 'Altholz A IV', price: '€ 4,50 pro 100 l' },
      { item: 'Bauschutt, sauber', price: '€ 5,50 pro 100 l' },
      { item: 'Baumischabfälle', price: '€ 12,00 pro 100 l' },
      { item: 'Restabfälle', price: '€ 3,50 pro 100 l' },
      { item: 'Altreifen Pkw ohne Felge', price: '€ 8,00 pro Stück' },
      { item: 'Altreifen Pkw mit Felge', price: '€ 12,00 pro Stück' },
      { item: 'Asbesthaltige Abfälle', price: '€ 34,00 pro 100 l' },
    ],
    fees_source_url: src,
    hazardous: true,
    phone: '0208 996600',
    exceptions: X({ '2026-12-07': '13:00' }),
    exceptions_source_url: 'https://www.mheg.de/geaenderte-oeffnungszeit-des-wertstoffhofs/',
    notes: ['Mindestabrechnungsmenge bei Volumenpreisen: 100 Liter.', 'Schadstoffe (Farben, Lacke, Lösungsmittel, Altöl) kostenlos.'],
    source_url: src,
    checked_at: '2026-12-08',
  }),
];
