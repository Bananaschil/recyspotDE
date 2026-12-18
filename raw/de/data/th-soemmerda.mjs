import { A, H, L } from '../lib.mjs';
// Landkreis Sömmerda: no Wertstoffhof; self-delivery of Sperrmüll/Schrott at the Abfallumladestation (Abfallwirtschaftszentrum) Michelshöhe.
const src = 'https://www.lra-soemmerda.de/?page_id=373';
const fees = 'https://www.lra-soemmerda.de/wp-content/uploads/2026/03/Abfallgebuehrensatzung-vom-5.-November-2025.pdf';
export default [
  L({
    // Round 8: accepts from the Abfall page and § 6 Abfallgebührensatzung (Teerpappe, HBCD-Dämmstoffe); no holiday info published.
    accepts: A({ 'grof-restafval': 'Kleinanlieferung ab 20,00 €, über 200 kg 224,69 €/t', metaal: 'Schrott', tuinafval: 'Baum- und Strauchschnitt, kostenlos',
      dakleer: 'Teerpappe; Kofferraum 40,00 €, über 200 kg 803,42 €/t', piepschuim: 'HBCD-haltige Dämmstoffe (Baustyropor); Kofferraum 22,00 €, über 200 kg 2.513,85 €/t' }),
    limits: 'Selbstanlieferung höchstens 2.000 kg je Baustelle; Kleinanlieferungen sortenrein bis 200 kg. Astwerk/Baumschnitt bis 2 m Länge und 12 cm Durchmesser.',
    none: ['exceptions', 'holidays'],
    checked_at: '2026-12-18', kreis: '16068', city: 'Sömmerda', site: 'michelshoehe', name: 'Abfallumladestation Michelshöhe',
    operator: 'Landkreis Sömmerda', address: 'Michelshöhe, 99610 Sömmerda', phone: '03634 610601', appointment: 'none',
    hours: H('mo-fr 07:00-16:00'),
    alt_hours: [{ label: 'März bis November', hours: H('mo-mi 07:00-16:00; do 07:00-17:30; fr 07:00-16:00; sa 07:30-12:30'), period: { from: '03-01', to: '11-30' } }],
    access: 'Selbstanlieferung von Sperrmüll und Schrott; ausgefülltes Anlieferungsformular beim Waagepersonal vorlegen. Ganzjährig Container für Baum- und Strauchschnitt (Äste bis 2 m Länge und 12 cm Durchmesser).',
    fees: [
      { item: 'Baum- und Strauchschnitt', price: 'kostenlos' },
      { item: 'Kleinanlieferung bis 200 kg (sortenrein), Pkw-Kofferraum', price: '20,00 €' },
      { item: 'Kleinanlieferung, Pkw-Kombi', price: '30,00 €' },
      { item: 'Kleinanlieferung, Pkw-Anhänger bis 500 kg Nutzlast', price: '90,00 €' },
      { item: 'Kleinanlieferung, Pkw-Anhänger über 500 kg Nutzlast oder Kleintransporter', price: '100,00 €' },
      { item: 'Selbstanlieferung über 200 kg bis 2.000 kg', price: '224,69 €/t' },
      { item: 'Kleinanlieferung HBCD-haltige Dämmstoffe (Kofferraum / Kombi / Anhänger bis 500 kg / über 500 kg oder Kleintransporter)', price: '22,00 € / 40,00 € / 105,00 € / 120,00 €' },
      { item: 'Kleinanlieferung Teerpappe (Kofferraum / Kombi / Anhänger bis 500 kg / über 500 kg oder Kleintransporter)', price: '40,00 € / 60,00 € / 200,00 € / 340,00 €' },
      { item: 'Teerpappe / HBCD-haltige Dämmstoffe über 200 kg', price: '803,42 €/t / 2.513,85 €/t' },
    ],
    fees_source_url: fees,
    payment: 'Bar oder Kartenzahlung',
    notes: ['Elektrogeräte bei der Annahmestelle für Elektrogeräte, Am Oberwege 29, Sömmerda.', 'Teerpappe und HBCD-haltige Dämmstoffe zu höheren Gebühren.'],
    source_url: src,
  }),
];
