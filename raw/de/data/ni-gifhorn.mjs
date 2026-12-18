import { H, X, L, A } from '../lib.mjs';
// Landkreis Gifhorn, Fachbereich Umwelt / Abfallbewirtschaftung: zwei Entsorgungsanlagen.
const src = 'https://www.landkreis-gifhorn.de/Service/Entsorgungsanlagen.php?object=tx,4083.5061.1';
const common = {
  kreis: '03151', operator: 'Landkreis Gifhorn', appointment: 'none',
  // Round 8: Gebührentabelle Anlage 1 b "ab 01.06.2025" (no newer one), so no fees_year.
  fees: [
    { item: 'Papier, Metallschrott, Elektronikabfall, Schadstoffe', price: 'kostenlos' },
    { item: 'Restmüll bis 100 kg / bis 200 kg / darüber', price: '6,00 € / 12,00 € / 185,00 €/t' },
    { item: 'Sperrmüll bis 100 kg / bis 200 kg / darüber', price: '5,50 € / 11,00 € / 172,00 €/t' },
    { item: 'Holz A I-III (innen) bis 200 kg / bis 400 kg / darüber', price: '5,00 € / 10,00 € / 56,00 €/t' },
    { item: 'Holz A IV (außen, Bahnschwellen) bis 100 kg / bis 200 kg / darüber', price: '10,00 € / 20,00 € / 166,00 €/t' },
    { item: 'Bauschutt bis 200 kg / bis 400 kg / darüber', price: '6,00 € / 12,00 € / 45,00 €/t' },
    { item: 'Baustellenabfälle bis 100 kg / bis 200 kg / darüber', price: '6,00 € / 12,00 € / 185,00 €/t' },
    { item: 'Grünrückstände bis 200 kg / bis 400 kg / darüber; Kofferraum bis 0,5 m³', price: '5,00 € / 10,00 € / 88,00 €/t; 3,50 €' },
    { item: 'Asbesthaltige Baustoffe bis 100 kg / bis 200 kg / darüber', price: '6,00 € / 12,00 € / 185,00 €/t' },
    { item: 'Mineralwolle bis 100 kg / bis 200 kg / darüber', price: '22,50 € / 45,00 € / 800,00 €/t' },
    { item: 'Fenster je angefangener m²', price: '4,00 €' },
    { item: 'Pkw-/Kradreifen mit / ohne Felge', price: '5,00 € / 2,50 € pro Stück' },
  ],
  fees_source_url: 'https://www.landkreis-gifhorn.de/loadDocument.phtml?FID=4083.5904.1&Ext=PDF', hazardous: true,
  limits: 'Abfälle getrennt anliefern, sonst Abrechnung als Restmüll. Ohne Nachweis der Herkunft aus dem Landkreis Gifhorn gilt das 5-fache der Pauschale bzw. das 2-fache der Tonnengebühr.',
  accepts: A({
    papier: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos', kca: 'kostenlos', restafval: 'bis 100 kg 6,00 €', 'grof-restafval': 'bis 100 kg 5,50 €', hout: 'A I-III bis 200 kg 5,00 €; A IV bis 100 kg 10,00 €',
    puin: 'bis 200 kg 6,00 €', grond: 'als Bauschutt', 'bouw-sloopafval': 'bis 100 kg 6,00 €', tuinafval: 'Kofferraum bis 0,5 m³ 3,50 €', asbest: 'Säcke vor Ort erhältlich; bis 100 kg 6,00 €',
    mineralwolle: 'Säcke vor Ort erhältlich; bis 100 kg 22,50 €', vlakglas: 'Fenster 4,00 € je m²', banden: 'mit Felge 5,00 €, ohne Felge 2,50 € pro Stück',
  }),
  accepts_source_url: src, holidays: 'closed', none: ['payment'], checked_at: '2026-12-18',
  hours_note: 'Letzte Anlieferung 15 Minuten vor Schließung. An gesetzlichen Feiertagen und am Samstag vor Ostern geschlossen.',
  exceptions_source_url: src,
  notes: ['Abfälle vorsortiert anliefern; ungetrennte Anlieferungen werden als Restabfall berechnet.', 'Verkauf von Schutzausrüstung und Entsorgungssäcken für Asbest und Mineralwolle.'],
  source_url: src,
};
const sommer = (spec) => [{ label: 'Sommerzeit (April bis Oktober)', hours: H(spec), period: { from: '04-01', to: '10-31' } }];
export default [
  L({ ...common, city: 'Ribbesbüttel', district: 'Ausbüttel', site: 'ausbuettel', name: 'Abfallwirtschaftszentrum Ausbüttel', address: 'Gifhorner Straße 33, 38551 Ribbesbüttel', phone: '05371 82-781',
    hours: H('mo-do 08:00-15:30; fr 08:00-13:30; sa 08:00-12:00'),
    alt_hours: sommer('mo 08:00-18:00; di 08:00-15:30; mi 08:00-18:00; do 08:00-15:30; fr 08:00-13:30; sa 08:00-13:30'),
    access: 'Nur für Privathaushalte.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    notes: [...common.notes, 'Flohmarkt Di, Mi und Fr 09:00-13:00.'] }),
  L({ ...common, city: 'Wesendorf', site: 'zentrale-entsorgungsanlage', name: 'Zentrale Entsorgungsanlage Wesendorf', address: 'An der Kreisstraße 7, 29392 Wesendorf', phone: '05376 979911',
    hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
    alt_hours: sommer('mo 08:00-16:00; di 08:00-18:00; mi-fr 08:00-16:00; sa 08:00-12:00'),
    access: 'Für Privathaushalte und Gewerbebetriebe (hausmüllähnliche Gewerbeabfälle nur hier).',
    exceptions: X({ '2026-12-24': '11:45', '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': '11:45', '2027-01-01': 0, '2027-01-02': '11:45' }) }),
];
