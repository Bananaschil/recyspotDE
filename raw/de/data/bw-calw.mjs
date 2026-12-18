import { H, L } from '../lib.mjs';
// Landkreis Calw: 3 Entsorgungsanlagen, 4 Recyclinghöfe and the RecyclingSTATION Nagold (AWG Abfallwirtschaft Landkreis Calw GmbH).
// Nagold "Technische Dienste" (only Nachtspeicher/PV/Akkus by registration) left out.
const SRC = 'https://www.awg-info.de/unsere-leistungen/oeffnungszeiten/recyclinghoefe-entsorgungsanlagen';
const FEES = 'https://www.awb-calw.de/fileadmin/Dateien/AWG/Dateien/Merkblaetter/AWB_Gebuehren_und_Mengenbegrenzungen.pdf';
const base = (o) => L({
  kreis: '08235',
  operator: 'AWG Abfallwirtschaft Landkreis Calw GmbH (für den Abfallwirtschaftsbetrieb Landkreis Calw)',
  appointment: 'none',
  phone: '0800 30 30 839',
  access: 'Selbstanlieferer, die nicht im Landkreis Calw wohnen, zahlen zusätzlich 2,00 € Nutzungsgebühr pro Anlieferung.',
  fees: [{ item: 'Nutzungsgebühr für Anlieferer von außerhalb des Landkreises', price: '2,00 € pro Anlieferung' }],
  fees_source_url: FEES,
  notes: ['Gebührenfreie Anlieferung gilt nur für die erste Anlieferung pro Abfallart und Tag; Mengenbegrenzungen je Anlieferung und Tag laut Merkblatt.'],
  source_url: SRC,
  ...o,
});
const EA = 'Entsorgungsanlage: nimmt (fast) alle Abfallarten an, auch größere Mengen.';
export default [
  base({
    city: 'Altensteig', district: 'Walddorf', site: 'walddorf', name: 'Entsorgungsanlage Altensteig-Walddorf',
    address: 'Killbergstraße 15, Altensteig-Walddorf (ca. 200 m nach Ortsende Walddorf Richtung Egenhausen)',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-16:00'),
    hours_note: 'Samstags vorübergehend verlängert bis 16:00 Uhr (voraussichtlich bis Februar 2027).',
    verify: '[2027] Samstag laut AWG nur vorübergehend bis 16 Uhr verlängert (voraussichtlich bis Februar 2027); spätere Samstagszeit noch nicht veröffentlicht.',
    notes: [EA, 'Gebührenfreie Anlieferung gilt nur für die erste Anlieferung pro Abfallart und Tag.'],
  }),
  base({
    city: 'Simmozheim', site: 'entsorgungsanlage', name: 'Entsorgungsanlage Simmozheim',
    address: 'Zwischen Althengstett und Möttlingen, ca. 200 m nach der Mühle rechts, Simmozheim',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-14:00'),
    notes: [EA, 'Gebührenfreie Anlieferung gilt nur für die erste Anlieferung pro Abfallart und Tag.'],
  }),
  base({
    city: 'Neubulach', district: 'Oberhaugstett', site: 'oberhaugstett', name: 'Entsorgungsanlage Neubulach-Oberhaugstett',
    address: 'Härlestraße 12, Neubulach-Oberhaugstett (Verbindungsstraße Oberhaugstett–Martinsmoos)',
    hours: H('di,do,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    notes: [EA, 'Gebührenfreie Anlieferung gilt nur für die erste Anlieferung pro Abfallart und Tag.'],
  }),
  base({
    city: 'Bad Wildbad', site: 'recyclinghof', name: 'Recyclinghof Bad Wildbad',
    address: 'Ca. 400 m nach Ortsende Bad Wildbad Richtung Aichelberg, nach 2 km rechts, Bad Wildbad',
    hours: H('mo,mi,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
  }),
  base({
    city: 'Dobel', site: 'recyclinghof', name: 'Recyclinghof Dobel',
    address: 'An der L 340 (Neue Herrenalber Straße) zwischen Bad Herrenalb und Dobel',
    hours: H('mo,di,do 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
  }),
  base({
    city: 'Schömberg', district: 'Langenbrand', site: 'langenbrand', name: 'Recyclinghof Schömberg-Langenbrand',
    address: 'Benzstraße 11, Gewerbegebiet INTERKOM Nordschwarzwald, Schömberg-Langenbrand',
    hours: H('di,do,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
  }),
  base({
    city: 'Calw', district: 'Zettelberg', site: 'zettelberg', name: 'Recyclinghof Zettelberg (Calw)',
    address: 'An der Verbindungsstraße zwischen Oberreichenbach und Rötenbach',
    hours: H('mo,mi,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
  }),
  base({
    city: 'Nagold', district: 'Eisberg', site: 'recyclingstation', name: 'RecyclingSTATION Nagold',
    address: 'Gutenbergstraße, Industrie- und Gewerbepark Nagold-Gäu (Eisberg), Nagold',
    hours: H('fr 13:00-17:00; sa 08:30-14:00'),
    fees: [{ item: 'Grüngut (verholzt bis 6 m³, nicht verholzt bis 1 m³), Papier/Pappe bis 1 m³, Altglas bis 0,5 m³', price: 'kostenlos' }],
    notes: ['Seit April 2026; nimmt nur Grüngut, Papier/Pappe/Kartonagen und Altglas aus Verpackungen an.'],
  }),
];
