import { H, L, A } from '../lib.mjs';
// Landkreis Kronach: 12 Wertstoffhöfe of the Landkreis, all on https://www.landkreis-kronach.de/Wertstoffh%C3%B6fe/
// Small Höfe have month-based schedules: `hours` = April–Oktober, other months in alt_hours.
// Round 8: accepted lists from the page; prices from the Hof info sheets (Stand 1. April / 1. Juli 2026) and the
// Bauschutt leaflet (27.06.2025: Bauschutt at all Wertstoffhöfe up to 1 m³, € 30,00/m³).
const src = 'https://www.landkreis-kronach.de/Wertstoffh%C3%B6fe/';
const BAU = 'https://www.landkreis-kronach.de/output/download.php?fid=4367.510.1.PDF';
const common = { kreis: '09476', operator: 'Landkreis Kronach', appointment: 'none', source_url: src, checked_at: '2026-12-18',
  phone: '09261 678 346', limits: 'Bauschutt und brennbare Abfälle max. 1 m³ pro Anlieferung; lose Anlieferungen werden nach Volumen geschätzt.',
  not_accepted: ['asbest', 'mineralwolle'], none: ['payment', 'exceptions', 'holidays', 'access'] };
const PUIN = '€ 30,00 pro m³ (bis 1 m³); Eimer 10–15 l € 0,50, Wanne 30–50 l € 1,50, Schubkarre € 3,00–5,00';
// Full price list of the info sheets (Birkach, Steinbach, Wallenfels, Steinwiesen)
const feeList = (o = {}) => [
  { item: 'Wertstoffe laut Annahmeliste (z. B. Altfett, Bioabfall, CDs, Elektrogeräte, Batterien, Lampen, Korken, Papier, PU-Schaumdosen, Metall, Toner, Wachs)', price: 'kostenlos' },
  { item: 'Autoreifen mit/ohne Felgen, Motorrad- und Fahrradreifen', price: '€ 4,00 pro Stück' },
  ...(o.erde ? [{ item: 'Erdaushub', price: '€ 7,00 pro m³' }] : []),
  { item: 'Bauschutt', price: PUIN },
  ...(o.fenster ? [{ item: 'Fenster bis 1 m² / 1–2 m² / über 2 m² (pro Fensteröffnung)', price: '€ 4,00 / € 7,00 / € 12,00' }, { item: 'Glasreste (Fenster), Eimer', price: '€ 2,00' }] : []),
  ...(o.a4 ? [{ item: 'Altholz Innenbereich (A I–A III)', price: '€ 30,00 pro m³' }, { item: 'Altholz Außenbereich (A IV)', price: '€ 60,00 pro m³' }] : [{ item: 'Altholz', price: '€ 30,00 pro m³' }]),
  ...(o.asbest ? [{ item: 'Asbest (max. ½ m³)', price: '€ 40,00; Einzelanlieferung € 10,00' }] : []),
  { item: 'Dachpappe', price: '€ 60,00 pro m³' },
  ...(o.gips ? [{ item: 'Gipshaltige Abfälle', price: '€ 120,00 pro m³; Eimer (10 l) € 2,00; Sack (50–70 l) € 6,00' }] : []),
  { item: 'Brennbare Abfälle (Sperrmüll, Baustellenabfälle)', price: '€ 30,00 pro m³; Sack € 2,50' },
  { item: 'Außentür / Innentür / Innentür mit Rahmen', price: '€ 5,00 / € 1,50 / € 3,00' },
  { item: 'Matratze bis 2 m² / über 2 m²', price: '€ 3,00 / € 5,00' },
  { item: 'Sessel / Couch 2-Sitzer / Couch 3-Sitzer', price: '€ 5,00 / € 10,00 / € 15,00' },
];
const accFull = (o = {}) => ({
  frituurvet: 'nur pflanzlich, kostenlos', glas: 'kostenlos', textiel: 'kostenlos', gft: 'kostenlos', cd: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos',
  batterijen: 'Haushaltsbatterien, kostenlos', lampen: 'kostenlos', kurk: 'Naturkorken, kostenlos', papier: 'kostenlos', cartridges: 'kostenlos',
  banden: '€ 4,00 pro Stück', puin: PUIN,
  ...(o.erde ? { grond: '€ 7,00 pro m³' } : {}),
  ...(o.fenster ? { vlakglas: 'Fenster € 4,00 bis € 12,00 pro Fensteröffnung; Glasreste Eimer € 2,00' } : {}),
  hout: o.a4 ? 'A I–A III € 30,00 pro m³' : '€ 30,00 pro m³', ...(o.a4 ? { 'c-hout': '€ 60,00 pro m³' } : {}),
  ...(o.asbest ? { asbest: 'max. ½ m³ € 40,00; Einzelanlieferung € 10,00' } : {}),
  dakleer: '€ 60,00 pro m³', ...(o.gips ? { gips: '€ 120,00 pro m³; Eimer € 2,00; Sack € 6,00' } : {}),
  'grof-restafval': 'brennbare Abfälle € 30,00 pro m³, Sack € 2,50; Sessel € 5,00, Couch € 10,00–15,00, Türen € 1,50–5,00',
  'bouw-sloopafval': 'brennbare Baustellenabfälle € 30,00 pro m³', matrassen: 'bis 2 m² € 3,00, über 2 m² € 5,00',
  ...(o.garden ? { tuinafval: 'Grüngut kostenlos' } : {}),
});
const SUMMER = 'mi 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00';
const per = (label, hours, from, to) => ({ label, hours: H(hours), period: { from, to } });
// Seasonal patterns from the page (Nov / Dec / Jan / Feb / Mar)
const P = {
  // Wallenfels, Ludwigsstadt, Küps, Marktrodach: Nov Fr+Sa; Feb, Mär, Dez nur Sa; Jan geschlossen
  janClosed: [
    per('November', 'fr 14:00-17:00; sa 09:00-12:00', '11-01', '11-30'),
    per('Dezember', 'sa 09:00-12:00', '12-01', '12-31'),
    per('Januar (geschlossen)', '', '01-01', '01-31'),
    per('Februar und März', 'sa 09:00-12:00', '02-01', '03-31'),
  ],
  // Steinwiesen, Teuschnitz, Mitwitz: Nov Fr+Sa; Jan, Mär, Dez nur Sa; Feb geschlossen
  febClosed: [
    per('November', 'fr 14:00-17:00; sa 09:00-12:00', '11-01', '11-30'),
    per('Dezember', 'sa 09:00-12:00', '12-01', '12-31'),
    per('Januar', 'sa 09:00-12:00', '01-01', '01-31'),
    per('Februar (geschlossen)', '', '02-01', '02-28'),
    per('März', 'sa 09:00-12:00', '03-01', '03-31'),
  ],
  // Tettau, Nordhalben: Nov nur Fr; Dez–März geschlossen
  winterClosed: [
    per('November', 'fr 14:00-17:00', '11-01', '11-30'),
    per('Dezember (geschlossen)', '', '12-01', '12-31'),
    per('Januar bis März (geschlossen)', '', '01-01', '03-31'),
  ],
};
const PAID = 'Kostenpflichtig: ';
const big = (city, site, name, address, phone, extra = {}) => L({
  ...common, city, site, name, address, ...(phone ? { phone } : {}),
  hours: H('di,do,fr 08:00-12:00,13:00-16:30; mi,sa 08:00-12:00'),
  notes: [
    'Kostenlos: Wachs, Metall, Elektrogeräte, Leuchtstoffröhren, PU-Schaumdosen, Batterien, Altfett, Tonerkartuschen, Bioabfall, Kleidung und Schuhe, Glas, Papier.',
    PAID + 'Bauschutt, Pkw-Reifen, Flachglas, brennbare Abfälle, Altholz, gipshaltige Abfälle.',
    'Keine Gartenabfälle.',
  ],
  ...extra,
});
const small = (city, site, address, seasons, free, paid, garden, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${extra.nameCity || city}`, address,
  hours: H(extra.summer || SUMMER),
  alt_hours: seasons,
  notes: [
    ...(free ? [`Kostenlos: ${free}.`] : []),
    ...(paid ? [PAID + paid + '.'] : []),
    ...(garden ? [] : ['Keine Gartenabfälle.']),
  ],
  ...smallAcc(free, paid, garden),
  ...(extra.more || {}),
});
// Small Höfe without info sheet: accepted streams from the Landkreis page; only the Bauschutt price is published for all Höfe.
const KW = [[/Metall/, 'metaal'], [/Elektroger/, 'elektrisch'], [/Leuchtstoff/, 'lampen'], [/Batterien/, 'batterijen'], [/Altfett/, 'frituurvet'],
  [/Toner/, 'cartridges'], [/Bioabfall/, 'gft'], [/Kleidung/, 'textiel'], [/Glas(,|$)/, 'glas'], [/Papier/, 'papier'], [/Gartenabf/, 'tuinafval']];
function smallAcc(free, paid, garden) {
  const o = {};
  for (const [re, k] of KW) if (free && re.test(free)) o[k] = 'kostenlos';
  o.puin = PUIN;
  if (paid && /Reifen/.test(paid)) o.banden = 'gebührenpflichtig';
  return { accepts: A(o), fees: [{ item: 'Wertstoffe', price: 'kostenlos' }, { item: 'Bauschutt', price: PUIN }], fees_source_url: BAU,
    accepts_source_url: src, ...(garden ? {} : {}) };
}
const F_BASE = 'Wachs, Metall, Elektrogeräte, Leuchtstoffröhren, PU-Schaumdosen, Batterien, Altfett, Tonerkartuschen, Bioabfall';
export default [
  big('Kronach', 'birkach', 'Wertstoffhof Birkach', 'Birkach 2, 96317 Kronach', '09261 93438', {
    district: 'Birkach', fees_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.509.1.PDF',
    accepts: A(accFull({ fenster: true, a4: true, gips: true })), fees: feeList({ fenster: true, a4: true, gips: true }), fees_year: 2026,
    accepts_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.509.1.PDF',
  }),
  big('Steinbach am Wald', 'wertstoffhof', 'Wertstoffhof Steinbach am Wald', 'Otto-Wiegand-Straße 11, 96361 Steinbach am Wald', '09261 678 313', {
    fees_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.511.1.PDF',
    accepts: A(accFull({ erde: true, fenster: true, a4: true, asbest: true, gips: true })), fees: feeList({ erde: true, fenster: true, a4: true, asbest: true, gips: true }), fees_year: 2026,
    accepts_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.511.1.PDF',
    access: 'Anlieferungen von außerhalb des Landkreises Kronach sind nicht möglich.', not_accepted: ['mineralwolle'], none: ['payment', 'exceptions', 'holidays'],
    limits: 'Bauschutt und brennbare Abfälle max. 1 m³, Asbest max. ½ m³ pro Anlieferung; lose Anlieferungen werden nach Volumen geschätzt.',
  }),
  small('Wallenfels', 'wertstoffhof', 'Hammer 5, 96346 Wallenfels', P.janClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe, Papier`, 'Bauschutt, Pkw-Reifen, Flachglas, brennbare Abfälle, Altholz, gipshaltige Abfälle', true,
    { more: (() => { const a = accFull({ fenster: true, gips: true, garden: true }); delete a.glas; const u = 'https://www.landkreis-kronach.de/output/download.php?fid=4367.513.1.PDF';
      return { accepts: A(a), fees: feeList({ fenster: true, gips: true }), fees_year: 2026, fees_source_url: u, accepts_source_url: u }; })() }),
  small('Ludwigsstadt', 'wertstoffhof', 'Lauensteiner Straße 78, 96337 Ludwigsstadt', P.janClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe, Glas`, 'Bauschutt, Pkw-Reifen', true),
  small('Küps', 'wertstoffhof', 'Bamberger Straße 15, 96328 Küps', P.janClosed,
    `${F_BASE}, Kleidung und Schuhe, Glas`, 'Bauschutt, Pkw-Reifen', false),
  small('Marktrodach', 'wertstoffhof', 'Im Gries 12 b, 96364 Marktrodach', P.janClosed, null, null, false),
  small('Steinwiesen', 'wertstoffhof', 'Lagerhausstraße 13, 96349 Steinwiesen', P.febClosed,
    `Gartenabfälle, ${F_BASE}, Papier`, 'Bauschutt, Pkw-Reifen, brennbare Abfälle, Altholz', true,
    { more: (() => { const a = accFull({ garden: true }); delete a.glas; delete a.textiel; const u = 'https://www.landkreis-kronach.de/output/download.php?fid=4367.512.1.PDF';
      return { accepts: A(a), fees: feeList({}), fees_year: 2026, fees_source_url: u, accepts_source_url: u }; })() }),
  small('Teuschnitz', 'wertstoffhof', 'Rappoltengrüner Straße, 96358 Teuschnitz', P.febClosed,
    `${F_BASE}, Kleidung und Schuhe, Glas`, 'Bauschutt, Pkw-Reifen', false),
  small('Mitwitz', 'wertstoffhof', 'Am Riegel, 96268 Mitwitz', P.febClosed, null, null, false),
  small('Stockheim', 'pressig', 'Rittersmühle 10, 96342 Stockheim', P.febClosed, null, null, false,
    { nameCity: 'Pressig', summer: 'fr 14:00-17:00; sa 09:00-12:00',
      more: { checked_at: '2026-12-18', notes: ['Keine Gartenabfälle.', 'Wertstoffhof des Marktes Pressig; Adresse Rittersmühle 10, 96342 Stockheim laut Landkreis und Markt Pressig (pressig.de).'] } }),
  small('Tettau', 'wertstoffhof', 'Wildberg, 96355 Tettau', P.winterClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe`, 'Bauschutt, Pkw-Reifen', true),
  small('Nordhalben', 'wertstoffhof', 'Regberg, 96365 Nordhalben', P.winterClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe`, 'Bauschutt, Pkw-Reifen', true),
];
