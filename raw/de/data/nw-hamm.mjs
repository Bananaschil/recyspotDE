import { H, X, L } from '../lib.mjs';
const src = 'https://www.hamm.de/ash/oeffnungszeiten/kontakt/recyclinghof';
const src2 = 'https://www.hamm.de/ash/oeffnungszeiten/kontakt/abfallsammelstelle-zentralhallen';
const common = { kreis: '05915', city: 'Hamm', operator: 'Abfallwirtschafts- und Stadtreinigungsbetrieb Hamm (ASH)', appointment: 'none', phone: '02381 17-8282' };
export default [
  L({ ...common, site: 'am-lausbach', district: 'Bockum-Hövel', name: 'Wertstoffhof Am Lausbach', address: 'Am Lausbach 4, 59075 Hamm',
    hours: H('mo-fr 08:30-17:00; sa 08:30-13:00'),
    hours_note: 'Gewerbliche Anlieferungen zur Verwiegung nur Mo-Fr 08:30-17:00 Uhr. Heiligabend und Silvester geschlossen.',
    access: 'Gebührenfreie Anlieferung nur für private Haushalte aus Hamm bei eigener Anlieferung und Vorlage von Ausweispapieren.',
    fees: [
      { item: 'Grünabfälle, Metalle, Papier, Altglas, Verpackungen, Problemabfälle (außer Altöl), Elektrogeräte', price: 'kostenlos' },
      { item: 'Alle übrigen Abfälle (u. a. Bau- und Renovierungsabfälle)', price: 'gebührenpflichtig; Kofferraummengen bis 100 kg pauschal, größere Mengen nach Gewicht' },
    ],
    fees_source_url: src,
    payment: 'Kontaktlos per Karte oder Smartphone', hazardous: true,
    notes: ['Zwischenlager für Problemabfälle.', 'Altakten und Datenträger gegen Gebühr jeden ersten Freitag im Monat.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
    source_url: src }),
  L({ ...common, site: 'zentralhallen', name: 'Abfall-Sammelstelle an den Zentralhallen', address: 'Ökonomierat-Peitzmeier-Platz, Hamm',
    hours: H('mo-fr 08:30-16:00; sa 08:30-13:00'),
    hours_note: 'Zufahrt über den Hellweg. Heiligabend und Silvester geschlossen.',
    access: 'Für Bürgerinnen und Bürger aus Hamm.',
    payment: 'Nur bar',
    notes: ['Nur Grünschnitt, Altpapier und Sperrmüll. Grünabfälle über 1 m³ bitte zum Wertstoffhof Am Lausbach.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src2,
    verify: '[quelle] Seite der Sammelstelle nennt Mo-Fr 08:30-16:00, Wertstoffhof-Seite Mo-Fr 10:30-17:00, Serviceportal (serviceportal.hamm.de, Einrichtung 146410) Mo-Fr 10:30-19:00, Sa 08:30-16:00.',
    source_url: src2 }),
];
