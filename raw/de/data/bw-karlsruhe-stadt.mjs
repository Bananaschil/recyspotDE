import { H, X, L, R, A } from '../lib.mjs';
// Hours = schedule valid from 1 January 2027 (published on the same page next to the 2026 hours).
const src = 'https://tsk.karlsruhe.de/abfall-entsorgen/stationen-und-anlagen/wertstoffstationen';
const common = {
  kreis: '08212', city: 'Karlsruhe', operator: 'Stadt Karlsruhe, Team Sauberes Karlsruhe (TSK)', appointment: 'none',
  access: 'Für Privathaushalte aus dem Stadtkreis Karlsruhe.',
  hours_note: 'Letzte Anlieferung 15 Minuten vor Betriebsschluss.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
  source_url: src, checked_at: '2026-12-18',
};
const smallNotes = [
  'Wertstoffe (u. a. unbehandeltes Altholz, Altmetall, Papier/Pappe, Aluminium, Hartkunststoffe, Kork, Styropor) bis 1 m³ kostenlos.',
  'Elektrokleingeräte und Energiesparlampen kostenlos; Depotcontainer für Altglas, Alttextilien und Grünabfall.',
];
const smallAccepts = A({
  hout: 'unbehandelt; bis 1 m³ kostenlos', metaal: 'inkl. Aluminium; bis 1 m³ kostenlos', papier: 'bis 1 m³ kostenlos', cd: 'CD/DVD/Blu-Ray; bis 1 m³ kostenlos',
  'harde-kunststof': 'bis 1 m³ kostenlos', kurk: 'bis 1 m³ kostenlos', piepschuim: 'nur von Verpackungen; bis 1 m³ kostenlos',
  elektrisch: 'nur Elektrokleingeräte; kostenlos ohne Mengenbeschränkung', lampen: 'Energiesparlampen; kostenlos ohne Mengenbeschränkung',
  glas: 'Depotcontainer (Weiß-, Grün-, Braunglas)', textiel: 'Depotcontainer; gut erhalten und sauber', tuinafval: 'Depotcontainer',
});
// Small stations take only free materials: no payment, no phone on the TSK page (only the city number 115).
const small = { accepts: smallAccepts, limits: 'Wertstoffe nur bis 1 m³ kostenlos; keine Annahme von Rest- und Sperrmüll.', none: ['payment', 'phone', 'holidays'] };
const smallFees = [{ item: 'Wertstoffe bis 1 m³', price: 'kostenlos' }, { item: 'Elektrokleingeräte, Energiesparlampen', price: 'kostenlos' }];
const bigAccepts = {
  hout: 'unbehandelt; bis 1 m³ kostenlos', metaal: 'inkl. Aluminium; bis 1 m³ kostenlos', papier: 'bis 1 m³ kostenlos', cd: 'CD/DVD/Blu-Ray; bis 1 m³ kostenlos',
  vlakglas: 'bis 1 m³ kostenlos', 'harde-kunststof': 'bis 1 m³ kostenlos', kurk: 'bis 1 m³ kostenlos', piepschuim: 'nur von Verpackungen; bis 1 m³ kostenlos',
  elektrisch: 'nur aus Haushalten; kostenlos', 'koel-vries': 'nur aus Haushalten; kostenlos', kca: 'nur aus Haushalten; kostenlos',
  batterijen: 'Haushaltsbatterien; kostenlos', lampen: 'Leuchtstoffröhren und Energiesparlampen; kostenlos',
  glas: 'Depotcontainer (Weiß-, Grün-, Braunglas)', textiel: 'Depotcontainer; gut erhalten und sauber', tuinafval: 'Depotcontainer',
  'grof-restafval': '25 Euro je angefangenem halben m³; Kleinmengen bis 100 Liter 6 Euro',
  restafval: '25 Euro je angefangenem halben m³; Kleinmengen bis 100 Liter 6 Euro',
  puin: '50 Euro je angefangenem halben m³', grond: 'unbelastet; 50 Euro je angefangenem halben m³', gips: '50 Euro je angefangenem halben m³',
  banden: 'PKW ohne/mit Felge 10/20 Euro, LKW ohne/mit Felge 30/40 Euro je Stück',
};
const big = {
  access: 'Für Privathaushalte und Kleingewerbe (nur haushaltsübliche Mengen) aus dem Stadtkreis Karlsruhe.',
  hours: H('di-fr 09:00-17:00; sa 09:00-16:00'),
  hazardous: true,
  limits: 'Nur haushaltsübliche Mengen; Wertstoffe bis 1 m³ kostenlos.',
  none: ['phone', 'holidays'],
  payment: 'Bar, EC-Karte, Kreditkarte oder Smartphone',
  fees: [
    { item: 'Wertstoffe bis 1 m³', price: 'kostenlos' },
    { item: 'Elektro-/Elektronikschrott und Schadstoffe aus Haushalten', price: 'kostenlos' },
    { item: 'Sperrmüll oder Restmüll', price: '25 Euro je angefangenem halben m³; Kleinmengen bis 100 Liter 6 Euro' },
    { item: 'Bauschutt, unbelasteter Bodenaushub, Gips', price: '50 Euro je angefangenem halben m³' },
    { item: 'PKW-Reifen ohne / mit Felge', price: '10 Euro / 20 Euro pro Stück' },
    { item: 'LKW-Reifen ohne / mit Felge', price: '30 Euro / 40 Euro pro Stück' },
  ],
  fees_source_url: src,
  notes: [
    'Nimmt zusätzlich Restmüll und Sperrmüll an (gebührenpflichtig).',
    'Wertstoffe (u. a. unbehandeltes Altholz, Altmetall, Papier/Pappe, Aluminium, Flachglas, Hartkunststoffe, Kork, Styropor) bis 1 m³ kostenlos.',
    'Elektrogroß- und -kleingeräte sowie Schadstoffe aus Haushalten kostenlos; Depotcontainer für Altglas, Alttextilien und Grünabfall.',
  ],
};
export default [
  L({ ...common, ...big, district: 'Mühlburg', site: 'nordbeckenstrasse', name: 'Wertstoffstation Nordbeckenstraße', address: 'Nordbeckenstraße 1, Karlsruhe',
    accepts: A({ ...bigAccepts, asbest: '50 Euro je angefangenem halben m³', mineralwolle: '50 Euro je angefangenem halben m³', 'c-hout': 'Holz mit gefährlichen Stoffen: 15 Euro je angefangenem halben m³' }),
    fees: [...big.fees, { item: 'Asbest- und Mineralfaserabfälle', price: '50 Euro je angefangenem halben m³' }, { item: 'Holz mit gefährlichen Stoffen', price: '15 Euro je angefangenem halben m³' },
      { item: 'Plattensack Asbest / Big-Bag Asbest / Mineralfasersack', price: '6 Euro / 5 Euro / 2 Euro je Stück' }] }),
  L({ ...common, ...big, district: 'Durlach', site: 'maybachstrasse', name: 'Wertstoffstation Maybachstraße', address: 'Maybachstraße 10 b, Karlsruhe',
    accepts: A(bigAccepts) }),
  L({ ...common, district: 'Daxlanden', site: 'fettweisstrasse', name: 'Wertstoffstation Fettweisstraße', address: 'Fettweisstraße, Karlsruhe-Daxlanden',
    hours: H(''), rules: [R('sa 09:30-15:00', { weeks: 'even' })], hours_note: 'Zeiten ab 1.1.2027: nur samstags in geraden Wochen geöffnet. Letzte Anlieferung 15 Minuten vor Betriebsschluss.',
    fees: smallFees, notes: smallNotes, ...small }),
  L({ ...common, district: 'Durlach', site: 'alte-weingartener-strasse', name: 'Wertstoffstation Alte Weingartener Straße', address: 'Alte Weingartener Straße 63, Karlsruhe-Durlach',
    hours: H('di,do 09:00-12:30,13:30-17:00; sa 09:30-15:00'), fees: smallFees, notes: smallNotes, ...small }),
  L({ ...common, district: 'Neureut', site: 'am-junkertschritt', name: 'Wertstoffstation Am Junkertschritt', address: 'Am Junkertschritt, Karlsruhe-Neureut',
    hours: H('mi 10:00-15:30; fr 13:30-15:30; sa 10:00-15:30'), fees: smallFees, notes: smallNotes, ...small }),
  L({ ...common, district: 'Neureut-Kirchfeld', site: 'waldsportplatz', name: 'Wertstoffstation Waldsportplatz', address: 'An der Waldschule 27, Karlsruhe-Neureut',
    hours: H('mi 10:00-15:30; fr 13:30-15:30; sa 10:00-15:30'), fees: smallFees, notes: smallNotes, ...small }),
  L({ ...common, district: 'Oberreut', site: 'grossoberfeld', name: 'Wertstoffstation Großoberfeld', address: 'Großoberfeld, Karlsruhe-Oberreut',
    hours: H('mo 09:30-15:00; mi,fr 09:00-12:30,13:30-17:00'), rules: [R('sa 09:30-15:00', { weeks: 'odd' })], hours_note: 'Zeiten ab 1.1.2027: samstags nur in ungeraden Wochen geöffnet. Letzte Anlieferung 15 Minuten vor Betriebsschluss.',
    fees: smallFees, notes: smallNotes, ...small }),
  L({ ...common, district: 'Palmbach', site: 'rudolf-link-strasse', name: 'Wertstoffstation Palmbach', address: 'Rudolf-Link-Straße 2, Karlsruhe-Palmbach',
    hours: H('mi,fr 13:00-17:00; sa 10:30-16:00'),
    alt_hours: [{ label: '1. Mai bis 30. September', hours: H('mi,fr 14:30-18:30; sa 10:30-16:00'), period: { from: '05-01', to: '09-30' } }],
    fees: smallFees, notes: smallNotes, ...small }),
];
