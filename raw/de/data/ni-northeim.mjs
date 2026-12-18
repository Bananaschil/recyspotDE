import { H, L } from '../lib.mjs';
// Landkreis Northeim: Kreisabfallwirtschaft runs no Wertstoffhöfe as such; households deliver to the Hausmülldeponie Blankenhagen and the
// Containerplätze on the three Bauabfalldeponien (Einbeck, Katlenburg-Lindau, Uslar-Verliehausen). All four take Sperrmüll and Wertstoffe free.
// The official pages give no street addresses, only directions; the address field holds those directions.
const page = 'https://www.landkreis-northeim.de/abfall-und-deponien/deponien-und-sammlungen/deponien/';
const flyer = 'https://www.landkreis-northeim.de/downloads/datei/YmQwY2U1YWIwMzhjY2M4NkRIazJQSVNTZnhrekdsSnJLV2tKSHEvUTZoQXFHMjYyZGM3eVBvN2cxdDVLeDhpb3hPelJjUFA0bnB5Z1htUGV0U1F1RXlSQ0doVmNEbTdLTG9Pd0NFZVdJK2sycGxUYkpZY0VzVUtlclFlUDk3UjVMNFhVakNjUEcyU3hrS1REY3MvRWpGZzBUTnlCKzhrY3VYeGljZz09';
const op = 'Kreisabfallwirtschaft Landkreis Northeim';
const fees = [
  { item: 'Sperrmüll aus Privathaushalten (mit ausgefüllter Sperrmüllkarte, max. 3 m³)', price: 'kostenlos' },
  { item: 'Papier, Pappe, Metall, Altglas, Gelbe Säcke, Elektrogeräte', price: 'kostenlos' },
  { item: 'Restabfälle Kleinmenge: Handwagen/Pkw-Kofferraum / Pkw erweiterte Ladefläche / Anhänger bis 1,5 m³ / 1,5 bis 3 m³', price: '€ 21,00 / € 43,00 / € 86,00 / € 172,00' },
  { item: 'Gartenabfälle Kleinmenge (gleiche Staffel)', price: '€ 5,00 / € 7,00 / € 10,00 / € 20,00' },
  { item: 'Altholz Kleinmenge (gleiche Staffel)', price: '€ 3,00 / € 5,00 / € 7,00 / € 14,00' },
];
const common = {
  operator: op, appointment: 'unknown', fees, fees_source_url: flyer,
  limits: 'Containerplatz: Kleinmengen bis 1 t bzw. 3 m³; Sperrmüll max. 3 m³ pro Anlieferung.',
  hours_note: 'An Feiertagen oder anlassbezogen sind Änderungen möglich (Meldungen unter Aktuelles).',
  notes: ['Abfälle, die mit der regulären Müllabfuhr abgeholt werden, sollen möglichst nicht angeliefert werden.', 'Sperrmüll kostenlos nur aus Privathaushalten im Kreisgebiet mit vollständig ausgefüllter Karte aus dem Abfallkalender.'],
  source_url: page,
};
export default [
  L({ ...common, kreis: '03155', city: 'Moringen', district: 'Blankenhagen', site: 'deponie-blankenhagen', name: 'Hausmülldeponie Blankenhagen',
    address: 'K 427 Richtung Blankenhagen (über B 241 Moringen–Hardegsen)', phone: '05551 708-81862',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    limits: 'Ab 200 kg Verwiegung und Abrechnung pro Tonne; Sperrmüll max. 3 m³ pro Anlieferung.',
    notes: [...common.notes, 'Dachpappe, Asbest, gefährliche Dämmstoffe, Gipskarton und verunreinigter Boden/Bauschutt nur hier; Asbest nur montags 8-15 Uhr, staubdicht verpackt auf Palette, vorher telefonisch beraten lassen (05551 708 160).'] }),
  L({ ...common, kreis: '03155', city: 'Einbeck', site: 'bauabfalldeponie-einbeck', name: 'Bauabfalldeponie Einbeck',
    address: 'Walkemühlenweg, K 510 Einbeck–Dassensen (Wegweiser), Einbeck', phone: '0151 72284684',
    hours: H('di-fr 08:00-12:00,12:30-16:00; sa 08:00-12:00') }),
  L({ ...common, kreis: '03155', city: 'Katlenburg-Lindau', site: 'brandisbreite', name: 'Bauabfalldeponie Katlenburg-Lindau (Brandisbreite)',
    address: 'Brandisbreite, 37191 Katlenburg-Lindau', phone: '0151 72284677',
    hours: H('di 13:00-16:00; mi 08:00-12:00,12:30-16:00; do 13:00-16:30; fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'),
    notes: [...common.notes, 'Bodenaushub und Bauschutt hier gegen Gebühr in unbegrenzter Menge (ab 15 t Analyse nötig).'] }),
  L({ ...common, kreis: '03155', city: 'Uslar', district: 'Verliehausen', site: 'deponie-verliehausen', name: 'Bauabfalldeponie Uslar-Verliehausen',
    address: 'L 544 Uslar–Verliehausen, über Ortsmitte (Wegweiser), Uslar', phone: '0151 55652274',
    hours: H('di,mi 13:30-17:00; do,fr 09:00-13:00; sa 08:00-12:00') }),
];
