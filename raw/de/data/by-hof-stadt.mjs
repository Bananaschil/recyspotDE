import { H, L, X } from '../lib.mjs';
// Stadt Hof: Wertstoffhof Hof at the AbfallServiceZentrum (ASZ) Silberberg of the Abfallzweckverband Stadt und Landkreis Hof (AZV Hof).
// The other AZV Höfe (Münchberg, Naila, Rehau, ...) lie in Landkreis Hof (09475) and are not covered here.
const asz = 'https://www.azv-hof.de/privat/sammeleinrichtungen/abfallservicezentrum-silberberg.html';
export default [
  L({
    kreis: '09464', city: 'Hof', site: 'silberberg', name: 'Wertstoffhof Hof (AbfallServiceZentrum Silberberg)',
    operator: 'Abfallzweckverband Stadt und Landkreis Hof (AZV Hof)', address: 'Am Silberberg 1a, 95030 Hof',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'), hours_note: 'Letzte Einfahrt 10 Minuten vor Betriebsende.',
    appointment: 'none', phone: '09281 628354', hazardous: true,
    fees: [
      { item: 'Verpackungen, Altpapier, Kartonagen, Altkleider, CDs, Toner, Schrott, Aluminium, NE-Metalle', price: 'kostenlos' },
      { item: 'Batterien, Leuchtstoffröhren/Energiesparlampen, PU-Schaumdosen, Autobatterien', price: 'kostenlos' },
      { item: 'Altlacke/Altfarben', price: '€ 2,00 pro kg' },
      { item: 'Dispersionsfarben', price: '€ 0,35 pro kg' },
      { item: 'Spraydosen', price: '€ 3,50 pro kg' },
    ],
    fees_source_url: 'https://www.azv-hof.de/privat/gebuehren/abfallservicezentrum-wertstoffhof-hof.html',
    notes: [
      'Mit Problemabfallsammelstelle (gebührenpflichtig je nach Stoff).',
      'Am Standort außerdem Restmüllannahme und Servicebereich für mineralische Abfälle, Altholz, Reifen, Flachglas (gebührenpflichtig).',
      'Elektroaltgeräte werden über eine Theke angenommen.',
    ],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:00' }),
    exceptions_source_url: asz,
    source_url: 'https://www.azv-hof.de/privat/sammeleinrichtungen/wertstoffhoefe.html',
    checked_at: '2026-12-08',
  }),
];
