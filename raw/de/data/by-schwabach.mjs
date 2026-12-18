import { H, L, X } from '../lib.mjs';
// Stadt Schwabach: Recyclinghof im Entsorgungs-Zentrum Schwabach (EZS), schwabach.de.
const src = 'https://www.schwabach.de/de/?view=article&id=10239%3Aezs-recyclinghof-kompostieranlage&catid=642';
export default [
  L({
    kreis: '09565', city: 'Schwabach', site: 'ezs', name: 'Recyclinghof im Entsorgungs-Zentrum Schwabach (EZS)',
    operator: 'Stadt Schwabach', address: 'Hirschenholzstraße, 91126 Schwabach', phone: '09122 73008',
    hours: H('di-fr 10:00-17:00; sa 09:00-15:00'), appointment: 'none',
    hours_note: 'An Feiertagen geschlossen, auch an Ostersamstag, Heiligabend und Silvester.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
    exceptions_source_url: src,
    access: 'Nur Abfälle von Schwabacher Grundstücken, die an die Restmüllabfuhr angeschlossen sind.',
    fees: [{ item: 'Abfälle in haushaltsüblichen Mengen (außer Restmüll)', price: 'kostenlos' }],
    fees_source_url: src,
    notes: ['Gebühren für größere Mengen laut Annahmekriterien EZS der Stadtwerke Schwabach.'],
    source_url: src, checked_at: '2026-12-16',
  }),
];
