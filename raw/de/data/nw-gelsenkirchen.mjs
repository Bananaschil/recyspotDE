import { H, X, L, A } from '../lib.mjs';
const pdf = 'https://www.gelsendienste.de/wp-content/uploads/downloads/abfallentsorgung/wertstoffhoefe-preisliste.pdf';
const h = (a, b) => `€ ${a} je 100 l bis 1 m³; darüber € ${b} je 100 l`;
const src = 'https://www.gelsendienste.de/privathaushalte/wertstoffhoefe/';
const common = {
  kreis: '05513', city: 'Gelsenkirchen', operator: 'GELSENDIENSTE', appointment: 'none',
  hours: H('mo-fr 08:00-17:45; sa 08:30-14:45'),
  hours_note: 'An Feiertagen sowie am 24. und 31. Dezember geschlossen.',
  access: 'Für Abfälle aus Gelsenkirchen. Ohne GE-Kennzeichen Ausweis oder Herkunftsnachweis bereithalten.',
  fees: [
    { item: 'Grün- und Bioabfälle bis 1 m³ pro Tag, Sperrmüll (ein Teil bis 1 m³ pro Tag), Altmetalle, Schadstoffe und Elektrogeräte in haushaltsüblicher Menge', price: 'kostenlos' },
    { item: 'Grün- und Bioabfälle über 1 m³', price: '€ 4,00 je 100 l' },
    { item: 'Dickholz (Wurzeln, Stämme über 20 cm Ø)', price: h('4,00', '6,50') },
    { item: 'Sperrmüll über Freimenge', price: '€ 2,00 je 100 l' },
    { item: 'Hartkunststoffe, Folien (nur Wickingstraße)', price: h('1,00', '1,50') },
    { item: 'Styropor-Formteile (nur Wickingstraße)', price: 'bis 100 l kostenlos; € 0,50 je 100 l bis 1 m³; darüber € 3,00 je 100 l' },
    { item: 'Holz A I–A III', price: h('0,50', '2,00') },
    { item: 'Holz A IV', price: h('1,50', '4,00') },
    { item: 'Bauschutt ohne Störstoffe', price: h('3,00', '7,50') },
    { item: 'Boden ohne Störstoffe (nur Wickingstraße)', price: h('4,00', '6,00') },
    { item: 'Mischabfälle brennbar', price: h('6,00', '11,00') },
    { item: 'Mischabfälle nicht brennbar / Baumischabfall', price: h('10,50', '13,50') },
    { item: 'Asbesthaltige Abfälle (nur Adenauerallee)', price: h('21,00', '23,00') },
    { item: 'Polystyrol-Dämmplatten (nur Wickingstraße)', price: h('4,50', '7,50') },
    { item: 'KMF (nur Wickingstraße)', price: h('8,00', '11,00') },
    { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 2,50 / € 3,50 pro Stück (bis 1 m³)' },
    { item: 'Lkw-Reifen ohne / mit Felge', price: '€ 13,00 / € 18,00 pro Stück (bis 1 m³)' },
    { item: 'Altakten (nur Wickingstraße, Mo–Fr)', price: 'bis 20 kg € 3,50; bis 70 kg € 11,00; bis 120 kg € 18,00; darüber € 2,00 (laut Preisliste)' },
  ],
  fees_year: 2026, accepts_source_url: pdf, holidays: 'closed', checked_at: '2026-12-18',
  limits: 'Max. 5 m³ pro Anlieferung; Fahrzeuge bis 3,5 t zulässiges Gesamtgewicht. Altöl max. 10 Liter pro Tag.',
  fees_source_url: pdf,
  phone: '0209 954-20', hazardous: true,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
  source_url: src,
};
const accBase = { tuinafval: 'bis 1 m³ pro Tag kostenlos, darüber € 4,00 je 100 l', gft: 'bis 1 m³ pro Tag kostenlos', boomstronken: h('4,00', '6,50'), 'grof-restafval': 'ein Teil bis 1 m³ pro Tag kostenlos, sonst € 2,00 je 100 l', metaal: 'kostenlos', papier: 'kostenlos',
  kca: 'haushaltsübliche Menge kostenlos', altolie: 'max. 10 Liter pro Tag', elektrisch: 'kostenlos', hout: 'A I–A III ' + h('0,50', '2,00'), 'c-hout': 'A IV ' + h('1,50', '4,00'), puin: h('3,00', '7,50'),
  restafval: 'Mischabfälle brennbar ' + h('6,00', '11,00'), 'bouw-sloopafval': h('10,50', '13,50'), banden: 'Pkw € 2,50 ohne / € 3,50 mit Felge' };
export default [
  L({ ...common, site: 'nord', name: 'Wertstoffhof Nord', address: 'Adenauerallee 115, 45891 Gelsenkirchen', payment: 'Bar oder Debitkarte an der Kasse',
    accepts: A({ ...accBase, asbest: h('21,00', '23,00') }), not_accepted: ['koel-vries', 'grond', 'mineralwolle', 'harde-kunststof', 'piepschuim', 'folie'],
    notes: ['Auch asbesthaltige Abfälle (kostenpflichtig). Keine Kühlgeräte, kein Bodenaushub, keine Mineralfasern.'] }),
  L({ ...common, site: 'sued', name: 'Wertstoffhof Süd', address: 'Wickingstraße 25b, 45886 Gelsenkirchen', payment: 'Kassenautomat: Debit-/Kreditkarte oder bar (Wechselgeld nur in Münzen)',
    accepts: A({ ...accBase, 'koel-vries': 'kostenlos', grond: h('4,00', '6,00'), mineralwolle: h('8,00', '11,00'), 'harde-kunststof': h('1,00', '1,50'), folie: h('1,00', '1,50'), piepschuim: 'bis 100 l kostenlos; Dämmplatten ' + h('4,50', '7,50') }), not_accepted: ['asbest'],
    hours_note: common.hours_note + ' Self-Service für Grünabfälle und Altpapier (max. 1 m³, nur Pkw) mit Terminbuchung in der MAEX-App: Mo-Fr 18:45-21:00, Sa 15:45-21:00 Uhr.',
    notes: ['Auch Kühlgeräte, Bodenaushub und künstliche Mineralfasern (kostenpflichtig). Keine asbesthaltigen Abfälle.'] }),
];
