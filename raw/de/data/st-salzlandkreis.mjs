import { H, L } from '../lib.mjs';
// Kreiswirtschaftsbetrieb Salzlandkreis (KWB), Eigenbetrieb des Landkreises: five Wertstoffhöfe.
const src = 'https://www.kwb-slk.de/wertstoffhoefe.html';
// Fees as of 01.01.2027: 2. Änderungssatzung zur Abfallgebührensatzung (§ 7 Abs. 10, 11, 13, 14 and Anlage 2).
const feesSrc = 'https://www.kwb-slk.de/files/2_aenderungssatzung_abfallgebuehren.pdf';
const fees = [
  { item: 'Sperrmüll aus privaten Haushalten (bis 1 m³ je Anlieferung und Tag)', price: 'kostenlos' },
  { item: 'Grünabfälle aus privaten Haushalten mit Bioabfallentsorgung (bis 1 m³ je Anlieferung und Tag)', price: 'kostenlos' },
  { item: 'Altmetall, Elektrogeräte (Kleinmengen)', price: 'ohne Gebühr' },
  { item: 'Sonstige Kleinmengen aus Privathaushalten bis 1 m³ und 200 kg (außer Grünabfall, Sperrmüll, Altreifen, Bauschutt u. Ä.)', price: '15,00 EUR' },
  { item: 'Fliesen, Keramik, Bauschutt, Boden, Bau- und Abbruchabfälle bis 0,5 m³; Altreifen; größere Mengen', price: 'nach Anlage 1 der Abfallgebührensatzung' },
];
const common = {
  kreis: '15089', operator: 'Kreiswirtschaftsbetrieb Salzlandkreis (KWB)', appointment: 'none',
  hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
  fees, fees_source_url: feesSrc, source_url: src, checked_at: '2026-12-18',
};
const small = {
  limits: 'Nur Kleinstmengen bis 1 m³.',
  fees: fees.filter((f) => !/Anlage 1/.test(f.price)),
};
export default [
  L({ ...common, city: 'Aschersleben', site: 'wilslebener-chaussee', name: 'Wertstoffhof Aschersleben', address: 'Wilslebener Chaussee, Aschersleben', phone: '03471 684-4525' }),
  L({ ...common, city: 'Bernburg (Saale)', site: 'dessauer-strasse', name: 'Wertstoffhof Bernburg', address: 'Dessauer Straße 121, Bernburg', phone: '03471 684-4527' }),
  L({ ...common, city: 'Schönebeck (Elbe)', site: 'welsleber-weg', name: 'Wertstoffhof Schönebeck', address: 'Welsleber Weg, Schönebeck (Elbe)', phone: '03471 684-4532' }),
  L({ ...common, ...small, city: 'Staßfurt', site: 'marnitzer-weg', name: 'Wertstoffhof Staßfurt', address: 'Marnitzer Weg 1, Staßfurt', phone: '03471 684-4527',
    hours: H('di-do 07:00-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'November bis März', hours: H('di-do 08:00-17:00; sa 08:00-12:00'), period: { from: '11-01', to: '03-31' } }] }),
  L({ ...common, ...small, city: 'Wolmirsleben', site: 'chaussee', name: 'Wertstoffhof Wolmirsleben', address: 'Chaussee, Wolmirsleben', phone: '03471 684-4527',
    hours: H('mo 13:00-17:00; fr 09:00-12:00'),
    verify: '[quelle] Gebührensatzung Anlage 1 (auch Fassung ab 2027) führt Sperrmüll nur für Aschersleben/Bernburg/Schönebeck; KWB-Seite nennt für Wolmirsleben keine Abfallarten.' }),
];
