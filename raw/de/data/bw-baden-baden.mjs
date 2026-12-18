import { H, L, A } from '../lib.mjs';
// Stadtkreis Baden-Baden: Abfallannahmezentrum Deponie Tiefloch (Stadtwerke Baden-Baden). Grünschnittanlage out of scope.
const src = 'https://www.stadtwerke-baden-baden.de/de/entsorgung/deponie-abfallannahmezentrum.php';
const satzung = 'https://www.stadtwerke-baden-baden.de/media/docs/umwelttechnik/Abfallwirtschaftssatzung.pdf';
export default [
  L({
    kreis: '08211', city: 'Baden-Baden', site: 'tiefloch',
    name: 'Deponie Tiefloch – Abfallannahmezentrum',
    operator: 'Stadtwerke Baden-Baden (Entsorgung)',
    address: 'Zufahrt über Schwarzwaldstraße, 76532 Baden-Baden',
    phone: '07221 277 78 28',
    hours: H('mo-do 08:00-12:00,13:00-16:15; fr 08:00-12:00,13:00-14:45; sa 08:15-12:00'),
    appointment: 'none',
    // Wertstoffschleife (Satzung § 12 Abs. 5, § 14 Abs. 2); Elektro, Kühlgeräte, Lampen, Speiseöl laut Seite "Sperrmüll & Sondermüll"; Preise Satzung § 30.
    accepts: A({
      papier: '', pmd: 'Leichtverpackungen (Metalle, Kunststoffe, Verbundstoffe) über die Wertstoffschleife', glas: '', metaal: '',
      elektrisch: '', 'koel-vries': '', lampen: 'Energiesparlampen und Leuchtstoffröhren', frituurvet: 'Frittier- und Speiseöle',
      'grof-restafval': '€ 245,00 je t (privat); ohne Waage € 49,00 je angefangenem m³',
      hout: 'Holz A I–A III: € 125,00 je t; ohne Waage € 25,00 je m³',
      'c-hout': 'Holzabfälle A IV: € 175,00 je t; ohne Waage € 35,00 je m³',
      puin: 'recyclingfähig € 85,00 je t, nicht recyclingfähig € 185,00 je t',
      grond: 'unbelasteter Erdaushub (Kleinanlieferer) € 87,00 je t',
      'bouw-sloopafval': 'Baustellenmischabfälle € 309,00 je t',
      asbest: '€ 415,00 je t; Eternit in Asbest-Big-Bags',
      mineralwolle: '€ 745,00 je t; im speziellen Sack',
      banden: 'Zweirad- oder PKW-Reifen € 5,00 je Stück, andere Reifen € 15,00 je Stück',
    }),
    accepts_source_url: satzung,
    not_accepted: ['kca'],
    hazardous: false,
    fees: [
      { item: 'Mindestgebühr je Anlieferung', price: '€ 5,00' },
      { item: 'Sperrmüll privat', price: '€ 245,00 je t (ohne Waage € 49,00 je angefangenem m³)' },
      { item: 'Gewerbemüll, sonstige Abfälle, Baustellenmischabfälle', price: '€ 309,00 je t (ohne Waage € 61,00 je m³)' },
      { item: 'Bauschutt recyclingfähig / nicht recyclingfähig', price: '€ 85,00 / € 185,00 je t' },
      { item: 'Erdaushub unbelastet (Kleinanlieferer)', price: '€ 87,00 je t' },
      { item: 'Erdaushub belastet', price: '€ 309,00 je t' },
      { item: 'Asbestabfälle', price: '€ 415,00 je t (ohne Waage € 155,00 je m³)' },
      { item: 'Mineralwolle', price: '€ 745,00 je t (ohne Waage € 484,00 je m³)' },
      { item: 'Holz A I–A III / Holzabfälle A IV', price: '€ 125,00 / € 175,00 je t' },
      { item: 'Wertstoffe/Schrott', price: '€ 125,00 je t (ohne Waage € 12,00 je m³)' },
      { item: 'Altreifen Zweirad oder PKW / andere Reifen', price: '€ 5,00 / € 15,00 je Stück' },
    ],
    fees_year: 2026,
    fees_source_url: satzung,
    hours_note: 'Unter 200 kg wird die Menge nach Kubikmetern geschätzt.',
    notes: [
      'Zentrale Annahmestelle für den Stadtkreis: z. B. Elektroschrott (auch Bildschirme und Kühlgeräte), Sperrmüll, Altpapier, Kunststoffe, Metallschrott, Leuchtstoffröhren, Speiseöl.',
      'Gebühren nach der Abfallwirtschaftssatzung der Stadt Baden-Baden (in Kraft seit 01.01.2026).',
      'Sondermüll nur bei der monatlichen Sammlung in der Flugstraße 29.',
    ],
    none: ['limits', 'payment', 'access', 'exceptions', 'holidays'],
    source_url: src,
    checked_at: '2026-12-18',
  }),
];
