import { A, H, L, R } from '../lib.mjs';
const SUM = { from: '03-01', to: '10-31' };
const WIN = { from: '11-01', to: '02-29' };
// Saale-Holzland-Kreis (Dienstleistungsbetrieb Abfallwirtschaft, DLB-SHK). Two Wertstoffhöfe + Deponie Größlöbichau.
const src = 'https://www.saaleholzlandkreis.de/de/privathaushalte.html';
const kal = 'https://www.saaleholzlandkreis.de/datei/anzeigen/id/8596,54/abfallkalender_saale_holzland_kreis_2027.pdf';
const op = 'Saale-Holzland-Kreis, Dienstleistungsbetrieb Abfallwirtschaft (DLB-SHK)';
// Round 8: accepts from the Abfallkalender 2027 (Wertstoffhöfe, Sperrmüll, E-Schrott, Papier pages); no Hof holiday info published.
const whf = {
  accepts: A({ 'grof-restafval': 'bis 1 m³ kostenfrei', elektrisch: 'kostenfrei', papier: 'auch Pappe und Kartonagen, kostenfrei',
    tuinafval: 'Grünschnitt mit Grünschnittkarte (Kundenkarte)', gft: 'Bioabfall mit Grünschnittkarte (Kundenkarte)' }),
  none: ['payment', 'exceptions', 'holidays'],
  checked_at: '2026-12-18', kreis: '16074', operator: op, appointment: 'none',
  access: 'Für Haushalte im Saale-Holzland-Kreis. Annahme von Sperrmüll, Elektroschrott, Papier/Pappe sowie Grünschnitt und Bioabfall (mit Grünschnittkarte). Warnwesten-Tragepflicht auf dem Hof.',
  fees: [
    { item: 'Sperrmüll bis 1 m³', price: 'kostenlos' },
    { item: 'Elektroschrott', price: 'kostenlos' },
    { item: 'Papier, Pappe, Kartonagen', price: 'kostenlos' },
    { item: 'Grünschnitt/Bioabfall mit Grünschnittkarte (Kundenkarte)', price: 'kostenlos' },
  ],
  fees_source_url: kal,
  limits: 'Sperrmüll bis 1 m³.',
  notes: ['Annahmekapazität begrenzt; vorher anrufen wird empfohlen.', 'Grünschnittkarte nur für volljährige Gebührenzahler im Kreis, keine gewerbliche Nutzung.'],
  source_url: src,
};
export default [
  L({ ...whf, city: 'Eisenberg', site: 'mozartstrasse', name: 'Wertstoffhof Eisenberg', address: 'Mozartstraße 4, 07607 Eisenberg', phone: '0172 1051451',
    hours: H('mo,mi,fr 08:30-12:15,13:00-17:30'),
    rules: [R('sa 08:00-12:00', { nth: [2, 4], period: SUM }), R('sa 08:00-12:00', { nth: [3], period: WIN })], source_url: kal,
    hours_note: 'Zusätzlich samstags 08:00-12:00 Uhr: März bis Oktober am 2. und 4. Samstag im Monat, November bis Februar am 3. Samstag im Monat.' }),
  L({ ...whf, city: 'Kahla', site: 'oelwiesenweg', name: 'Wertstoffhof Kahla', address: 'Ölwiesenweg 7, 07768 Kahla', phone: '0171 8189922',
    hours: H('mo-di 08:30-12:15,13:00-17:30; do 08:30-12:15,13:00-17:30'),
    rules: [R('sa 08:00-12:00', { nth: [1, 3], period: SUM }), R('sa 08:00-12:00', { nth: [1], period: WIN })], source_url: kal,
    hours_note: 'Zusätzlich samstags 08:00-12:00 Uhr: März bis Oktober am 1. und 3. Samstag im Monat, November bis Februar am 1. Samstag im Monat.' }),
  L({
    checked_at: '2026-12-18', kreis: '16074', city: 'Großlöbichau',
    accepts: A({ 'grof-restafval': 'bis 4 m³ kostenfrei', asbest: 'nur in Big Bags', mineralwolle: 'in reißfesten, geschlossenen Kunststoffsäcken',
      'bouw-sloopafval': 'Baustellenabfälle, 214,25 €/t', restafval: 'Hausmüll, 214,25 €/t' }),
    none: ['payment', 'exceptions', 'holidays'], site: 'deponie', name: 'Deponie & Müllumladestation Großlöbichau', operator: op,
    address: 'An der B7, 07751 Großlöbichau', phone: '03641 4666-0', appointment: 'none',
    hours: H('mo 07:00-12:00,12:30-15:00; di-do 07:00-12:00,12:30-16:00; fr 07:00-12:00,12:30-15:00'),
    access: 'Abgabe von Sperrmüll; Asbest (in Big Bags) und Mineralfaserabfälle (in geschlossenen Säcken); Baustellenabfälle und Hausmüll gegen Gebühr.',
    fees: [
      { item: 'Sperrmüll bis 4 m³', price: 'kostenlos' },
      { item: 'Baustellenabfälle, Hausmüll u. a.', price: '214,25 €/t' },
    ],
    fees_source_url: kal,
    limits: 'Sperrmüll bis 4 m³.',
    source_url: kal,
  }),
];
