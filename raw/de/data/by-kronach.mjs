import { H, L } from '../lib.mjs';
// Landkreis Kronach: 12 Wertstoffhöfe of the Landkreis, all on https://www.landkreis-kronach.de/Wertstoffh%C3%B6fe/
// Small Höfe have month-based schedules: `hours` = April–Oktober, other months in alt_hours.
const src = 'https://www.landkreis-kronach.de/Wertstoffh%C3%B6fe/';
const common = { kreis: '09476', operator: 'Landkreis Kronach', appointment: 'none', source_url: src, checked_at: '2026-12-08' };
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
  ...(extra.more || {}),
});
const F_BASE = 'Wachs, Metall, Elektrogeräte, Leuchtstoffröhren, PU-Schaumdosen, Batterien, Altfett, Tonerkartuschen, Bioabfall';
export default [
  big('Kronach', 'birkach', 'Wertstoffhof Birkach', 'Birkach 2, 96317 Kronach', '09261 93438', {
    district: 'Birkach', fees_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.509.1.PDF',
  }),
  big('Steinbach am Wald', 'wertstoffhof', 'Wertstoffhof Steinbach am Wald', 'Otto-Wiegand-Straße 11, 96361 Steinbach am Wald', null, {
    fees_source_url: 'https://www.landkreis-kronach.de/output/download.php?fid=4367.511.1.PDF',
  }),
  small('Wallenfels', 'wertstoffhof', 'Hammer 5, 96346 Wallenfels', P.janClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe, Papier`, 'Bauschutt, Pkw-Reifen, Flachglas, brennbare Abfälle, Altholz, gipshaltige Abfälle', true),
  small('Ludwigsstadt', 'wertstoffhof', 'Lauensteiner Straße 78, 96337 Ludwigsstadt', P.janClosed,
    `Gartenabfälle, ${F_BASE}, Kleidung und Schuhe, Glas`, 'Bauschutt, Pkw-Reifen', true),
  small('Küps', 'wertstoffhof', 'Bamberger Straße 15, 96328 Küps', P.janClosed,
    `${F_BASE}, Kleidung und Schuhe, Glas`, 'Bauschutt, Pkw-Reifen', false),
  small('Marktrodach', 'wertstoffhof', 'Im Gries 12 b, 96364 Marktrodach', P.janClosed, null, null, false),
  small('Steinwiesen', 'wertstoffhof', 'Lagerhausstraße 13, 96349 Steinwiesen', P.febClosed,
    `Gartenabfälle, ${F_BASE}, Papier`, 'Bauschutt, Pkw-Reifen, brennbare Abfälle, Altholz', true),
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
