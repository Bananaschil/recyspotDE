import { A, H, X, L } from '../lib.mjs';
// Unstrut-Hainich-Kreis (16064): the Abfallwirtschaftsbetrieb UHK has no network of Wertstoffhöfe; its one public
// drop-off point is the Umladestation Aemilienhausen (the AWB calls it "Wertstoffhof zwischen Mühlhausen und Höngeda"),
// with the kommunale Sammelstelle for Elektrogeräte and Altmetalle.
const src = 'https://www.abfallwirtschaft-uhk.de/umlade';
const dec = 'https://www.abfallwirtschaft-uhk.de/';
export default [
  L({
    kreis: '16064', city: 'Mühlhausen/Thüringen', district: 'Aemilienhausen', site: 'umladestation-aemilienhausen',
    name: 'Umladestation Aemilienhausen (Wertstoffhof)', operator: 'Abfallwirtschaftsbetrieb Unstrut-Hainich-Kreis',
    address: 'Aemilienhäuser Straße 59, 99974 Mühlhausen', phone: '03601 404760', appointment: 'none',
    hours: H('mo-fr 07:00-17:00; sa 09:00-12:30'),
    // Round 8: accepts from the Anlage (Positivkatalog) zur Gebührensatzung der Umladestation; no regular holiday rule published.
    accepts: A({ 'grof-restafval': '243,16 €/t', restafval: 'Hausmüll, 243,16 €/t', hout: '243,16 €/t', 'harde-kunststof': '243,16 €/t',
      'bouw-sloopafval': 'gemischte Bau- und Abbruchabfälle, 243,16 €/t', textiel: 'Bekleidung und Textilien', tuinafval: 'biologisch abbaubare Gartenabfälle',
      elektrisch: 'kostenfrei', metaal: 'Altmetalle, kostenfrei' }),
    not_accepted: ['asbest', 'puin', 'dakleer'],
    none: ['holidays'], checked_at: '2026-12-18',
    access: 'Nur Abfälle aus dem Unstrut-Hainich-Kreis (private Haushalte und andere Herkunftsbereiche). An der B 247, Ortsausgang Mühlhausen Richtung Bad Langensalza.',
    fees: [
      { item: 'Abfälle laut Gebührensatzung (außer Bioabfälle)', price: '243,16 EUR pro Tonne, mindestens 4,87 EUR je Anlieferung' },
      { item: 'Elektro- und Elektronikgeräte, Altmetalle', price: 'kostenfrei' },
      { item: 'Weihnachtsbäume (bis Ende Januar)', price: 'gebührenfrei' },
    ],
    fees_source_url: src,
    limits: 'Pro Anlieferung max. 4 Tonnen und max. 10 m³.',
    payment: 'Gebühr ist sofort fällig.',
    notes: ['Umladestation des Kreises mit kommunaler Sammelstelle für Elektrogeräte und Altmetalle; Annahme u. a. von Sperrmüll gegen Gebühr.'],
    hours_note: 'Am 24.12. und 31.12.2026 nur 09:00-12:30 Uhr besetzt.',
    exceptions: X({ '2026-12-16': '13:00', '2026-12-24': '12:30', '2026-12-31': '12:30' }),
    exceptions_source_url: dec,
    source_url: src,
  }),
];
