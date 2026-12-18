import { H, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): Annahme je Hof aus Anlage 1 der 2. Änderungssatzung (Spalte W = Aschersleben/Bernburg/Schönebeck,
// S = Staßfurt und Wolmirsleben nur Kleinstmengen bis 1 m³, St = nur Staßfurt). Keine Jahreswechsel-/Feiertagsmeldung, keine Zahlungsangaben.
// Kreiswirtschaftsbetrieb Salzlandkreis (KWB), Eigenbetrieb des Landkreises: five Wertstoffhöfe.
const src = 'https://www.kwb-slk.de/wertstoffhoefe.html';
// Fees as of 01.01.2027: 2. Änderungssatzung zur Abfallgebührensatzung (§ 7 Abs. 10, 11, 13, 14 and Anlage 2).
const feesSrc = 'https://www.kwb-slk.de/files/2_aenderungssatzung_abfallgebuehren.pdf';
const fees = [
  { item: 'Sperrmüll aus privaten Haushalten (bis 1 m³ je Anlieferung und Tag)', price: 'kostenlos' },
  { item: 'Sperrmüll aus privaten Haushalten über 1 m³ (unter 200 kg)', price: '30,00 EUR' },
  { item: 'Grünabfälle aus privaten Haushalten mit Bioabfallentsorgung (bis 1 m³ je Anlieferung und Tag)', price: 'kostenlos' },
  { item: 'Grünabfälle über 1 m³ bzw. aus anderen Herkunftsbereichen (unter 200 kg)', price: '20,00 EUR' },
  { item: 'Altmetall, Elektrogeräte aus Haushalten', price: 'ohne Gebühr' },
  { item: 'Altholz (unbehandelt, Wurzelholz, Baumstubben)', price: '60,00 EUR pro Anlieferung' },
  { item: 'Fliesen, Keramik, Bauschutt, Boden, gemischte Bau- und Abbruchabfälle bis 0,5 m³ und 200 kg', price: '15,00 EUR' },
  { item: 'Gemischte Siedlungsabfälle (Kleinmenge)', price: '15,00 EUR' },
  { item: 'Pkw-Altreifen mit oder ohne Felge', price: '6,00 EUR pro Stück' },
  { item: 'Sonstige Kleinmengen aus Privathaushalten bis 1 m³ und 200 kg', price: '15,00 EUR' },
  { item: 'Größere Mengen (nach Gewicht)', price: 'Bauschutt/Boden 86, Holz 60, Grüngut 95, Sperrmüll/Siedlungsabfälle 245 EUR/t' },
];
const S = { papier: '', pmd: 'Verpackungen', glas: '', elektrisch: 'aus Haushalten ohne Gebühr', hout: '60 EUR pro Anlieferung', 'harde-kunststof': '',
  metaal: 'ohne Gebühr', tuinafval: 'bis 1 m³ je Tag ohne Gebühr (mit Biotonne), darüber 20 EUR' };
const W = { ...S, 'grof-restafval': 'bis 1 m³ je Tag ohne Gebühr, darüber 30 EUR (unter 200 kg)', restafval: '15 EUR Kleinmenge', textiel: '',
  lampen: 'Leuchtstoffröhren', puin: '15 EUR bis 0,5 m³', grond: '15 EUR bis 0,5 m³', 'bouw-sloopafval': '15 EUR bis 0,5 m³', mineralwolle: 'Dämmmaterial (nicht gefährlich), 245 EUR/t',
  banden: 'Pkw-Reifen 6 EUR pro Stück' };
const St = { ...S, puin: '15 EUR bis 0,5 m³', grond: '15 EUR bis 0,5 m³', 'bouw-sloopafval': '15 EUR bis 0,5 m³' };
const common = {
  kreis: '15089', operator: 'Kreiswirtschaftsbetrieb Salzlandkreis (KWB)', appointment: 'none',
  hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
  fees, fees_source_url: feesSrc, fees_year: 2027, source_url: src, checked_at: '2026-12-18',
  accepts: A(W), accepts_source_url: feesSrc,
  limits: 'Freimengen für Sperrmüll und Grünabfall bis 1 m³ je Anlieferung und Tag; über 200 kg wird nach Gewicht abgerechnet.',
  access: 'Gebührenfreie Mengen nur für private Haushalte (Grünabfall nur bei Anschluss an die Bioabfallentsorgung); andere Herkunftsbereiche gebührenpflichtig.',
  none: ['payment', 'exceptions', 'holidays'],
};
const small = {
  limits: 'Nur Kleinstmengen bis 1 m³.',
  fees: fees.filter((f) => !/Sperrmüll|Siedlungsabfälle|Größere/.test(f.item)),
  not_accepted: ['grof-restafval'],
};
export default [
  L({ ...common, city: 'Aschersleben', site: 'wilslebener-chaussee', name: 'Wertstoffhof Aschersleben', address: 'Wilslebener Chaussee, Aschersleben', phone: '03471 684-4525' }),
  L({ ...common, city: 'Bernburg (Saale)', site: 'dessauer-strasse', name: 'Wertstoffhof Bernburg', address: 'Dessauer Straße 121, Bernburg', phone: '03471 684-4527' }),
  L({ ...common, city: 'Schönebeck (Elbe)', site: 'welsleber-weg', name: 'Wertstoffhof Schönebeck', address: 'Welsleber Weg, Schönebeck (Elbe)', phone: '03471 684-4532' }),
  L({ ...common, ...small, city: 'Staßfurt', site: 'marnitzer-weg', name: 'Wertstoffhof Staßfurt', address: 'Marnitzer Weg 1, Staßfurt', phone: '03471 684-4527',
    hours: H('di-do 07:00-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'November bis März', hours: H('di-do 08:00-17:00; sa 08:00-12:00'), period: { from: '11-01', to: '03-31' } }], accepts: A(St) }),
  L({ ...common, ...small, city: 'Wolmirsleben', site: 'chaussee', name: 'Wertstoffhof Wolmirsleben', address: 'Chaussee, Wolmirsleben', phone: '03471 684-4527',
    hours: H('mo 13:00-17:00; fr 09:00-12:00'), accepts: A(S), not_accepted: ['grof-restafval', 'puin', 'bouw-sloopafval'],
    fees: fees.filter((f) => !/Sperrmüll|Siedlungsabfälle|Größere|Fliesen/.test(f.item)) }),
];
