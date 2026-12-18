import { H, X, L } from '../lib.mjs';
const src = 'https://www.gelsendienste.de/privathaushalte/wertstoffhoefe/';
const common = {
  kreis: '05513', city: 'Gelsenkirchen', operator: 'GELSENDIENSTE', appointment: 'none',
  hours: H('mo-fr 08:00-17:45; sa 08:30-14:45'),
  hours_note: 'An Feiertagen sowie am 24. und 31. Dezember geschlossen.',
  access: 'Für Abfälle aus Gelsenkirchen. Ohne GE-Kennzeichen Ausweis oder Herkunftsnachweis bereithalten.',
  fees: [
    { item: 'Altpapier, Glas, Metallschrott, Elektrogeräte, Schadstoffe, Altöl (bis 10 l), Bioabfälle, Grünabfälle (bis 1.000 l), Sperrmüll', price: 'kostenlos' },
    { item: 'Bauschutt, Baumischabfall, Bauabfall, Altreifen (bis 5), Flachglas, Lumpen, große Baumstämme/Wurzeln', price: 'kostenpflichtig (Preisliste)' },
  ],
  fees_source_url: 'https://www.gelsendienste.de/wertstoffhoefe-preisliste/',
  phone: '0209 954-20', hazardous: true,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  source_url: src,
};
export default [
  L({ ...common, site: 'nord', name: 'Wertstoffhof Nord', address: 'Adenauerallee 115, 45891 Gelsenkirchen', payment: 'Bar oder Debitkarte an der Kasse',
    notes: ['Auch asbesthaltige Abfälle (kostenpflichtig). Keine Kühlgeräte, kein Bodenaushub, keine Mineralfasern.'] }),
  L({ ...common, site: 'sued', name: 'Wertstoffhof Süd', address: 'Wickingstraße 25b, 45886 Gelsenkirchen', payment: 'Kassenautomat: Debit-/Kreditkarte oder bar (Wechselgeld nur in Münzen)',
    hours_note: common.hours_note + ' Self-Service für Grünabfälle und Altpapier (max. 1 m³, nur Pkw) mit Terminbuchung in der MAEX-App: Mo-Fr 18:45-21:00, Sa 15:45-21:00 Uhr.',
    notes: ['Auch Kühlgeräte, Bodenaushub und künstliche Mineralfasern (kostenpflichtig). Keine asbesthaltigen Abfälle.'] }),
];
