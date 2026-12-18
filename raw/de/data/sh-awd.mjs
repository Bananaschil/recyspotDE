import { H, X, L } from '../lib.mjs';
// AWD Abfallwirtschaft Dithmarschen: 9 Recyclinghöfe (AWD and partners REMONDIS, KBA), read 2026-12-08.
const page = (s) => `https://www.awd-online.de/recyclinghoefe/${s}/`;
const pl = 'https://www.awd-online.de/recyclinghoefe/preislisten-recyclinghoefe-2026/';
const fees = (full) => [
  { item: 'Sperrmüll (Haushalte)', price: 'kostenlos bis 5 m³' },
  { item: 'Elektrogeräte, Kühlgeräte, Altmetall, Papier/Pappe, Glas, Verpackungen', price: 'kostenlos' },
  { item: 'Holz unbehandelt (A1)', price: 'kostenlos' },
  { item: 'Holz behandelt (A2/A3)', price: '€ 18,00 je 0,25 m³' },
  { item: 'Holz schadstoffbelastet (A4)', price: '€ 23,00 je 0,25 m³' },
  { item: 'Pflanzenabfälle', price: '€ 7,00 je 0,25 m³; Sack bis 120 l € 2,50' },
  { item: 'Bauschutt sauber', price: '€ 62,50 je 0,25 m³' },
  { item: 'Mischabfälle', price: '€ 22,50 je 0,25 m³; Sack bis 120 l € 7,50' },
  { item: 'Gipskarton', price: '€ 43,00 je 0,25 m³' },
  { item: 'Pkw-Altreifen', price: '€ 8,00 ohne Felge, € 10,00 mit Felge (pro Stück)' },
  ...(full ? [{ item: 'Asbest-Zementplatten (verpackt, max. 10 m²)', price: '€ 16,00 je m²' }] : []),
];
const common = {
  kreis: '01051', operator: 'AWD Abfallwirtschaft Dithmarschen', appointment: 'none',
  limits: 'Nur haushaltsübliche Mengen.',
  hours_note: 'An Feiertagen, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
};
const big = (s, feeUrl) => ({ fees: fees(true), fees_source_url: pl + feeUrl + '/', hazardous: true, exceptions_source_url: page(s), source_url: page(s) });
const small = (s, feeUrl = 'preisliste-buchholz-lunden-marne-pahlen-und-wesselburen') => ({
  fees: fees(false), fees_source_url: pl + feeUrl + '/', exceptions_source_url: page(s), source_url: page(s),
  notes: ['Asbest, Mineralwolle, Dachpappe und verunreinigter Bauschutt nur in Bargenstedt, Brunsbüttel und Heide.'],
});
const sommer = (h) => [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H(h), period: { from: '04-01', to: '10-31' } }];
export default [
  L({ ...common, ...big('heide', 'preisliste-heide-und-brunsbuettel'), city: 'Heide', site: 'recyclinghof', name: 'Recyclinghof Heide',
    operator: 'REMONDIS Dithmarschen GmbH (im Auftrag der AWD)', address: 'Hinrich-Schmidt-Str. 26 d, 25746 Heide', phone: '0481 850140',
    hours: H('mo-fr 08:00-12:00,12:30-17:00; sa 08:30-13:00'), payment: 'Bar, EC- und Kreditkarte', notes: ['Mit Schadstoffannahmestelle.'] }),
  L({ ...common, ...big('brunsbuettel', 'preisliste-heide-und-brunsbuettel'), city: 'Brunsbüttel', site: 'recyclinghof', name: 'Recyclinghof Brunsbüttel',
    operator: 'REMONDIS Dithmarschen GmbH (im Auftrag der AWD)', address: 'Fritz-Staiger-Str. 45, 25541 Brunsbüttel', phone: '04852 9900',
    hours: H('mo-fr 08:00-12:00,12:30-17:00; sa 08:30-13:00'), payment: 'Bar, EC- und Kreditkarte', notes: ['Mit Schadstoffannahmestelle.'] }),
  L({ ...common, ...big('bargenstedt', 'preisliste-bargenstedt'), city: 'Bargenstedt', site: 'recyclinghof', name: 'Recyclinghof Bargenstedt',
    operator: 'KBA Dithmarschen (im Auftrag der AWD)', address: 'Klintweg 15, 25704 Bargenstedt', phone: '04832 95700',
    hours: H('mo-fr 07:30-17:00; sa 08:30-13:00'), hours_note: 'Letzte Annahme 15 Minuten vor Schließung. ' + common.hours_note, notes: ['Mit Schadstoffannahmestelle.'],
    fees: fees(true).map((x) => x.item.startsWith('Pflanzen') ? { item: 'Pflanzenabfälle', price: '€ 4,50 je 0,25 m³ (lose); Sack bis 120 l € 2,50' }
      : x.item === 'Mischabfälle' ? { item: 'Mischabfälle', price: '€ 20,00 je 0,25 m³ (lose); Sack 120 l € 7,50' } : x) }),
  L({ ...common, ...small('buesum', 'preisliste-buesum'), city: 'Büsum', site: 'recyclinghof', name: 'Recyclinghof Büsum', address: 'Am Bauhof 26, 25761 Büsum',
    hours: H('mo,mi 13:00-17:00; sa 09:00-13:00'), notes: ['Schadstoffmobil einmal pro Monat.'] }),
  L({ ...common, ...small('marne'), city: 'Marne', site: 'recyclinghof', name: 'Recyclinghof Marne', address: 'Alter Kirchweg 9, 25709 Marne',
    hours: H('mo 13:00-17:00; sa 09:00-13:00'), alt_hours: sommer('mo 13:00-17:00; mi 14:00-18:00; sa 09:00-13:00') }),
  L({ ...common, ...small('lunden'), city: 'Lunden', site: 'recyclinghof', name: 'Recyclinghof Lunden', address: 'Alte Ladestraße (neben dem Bahnhof), 25774 Lunden',
    hours: H('fr 12:00-16:00; sa 09:00-13:00'), alt_hours: sommer('fr 13:00-17:00; sa 09:00-13:00') }),
  L({ ...common, ...small('wesselburen'), city: 'Wesselburen', site: 'recyclinghof', name: 'Recyclinghof Wesselburen', address: 'Heider Chaussee, 25764 Wesselburen',
    hours: H('fr 12:00-16:00; sa 09:00-13:00'), alt_hours: sommer('fr 13:00-17:00; sa 09:00-13:00') }),
  L({ ...common, ...small('buchholz'), city: 'Buchholz', site: 'recyclinghof', name: 'Recyclinghof Buchholz', address: 'Stubbenberg, 25712 Buchholz',
    hours: H('fr 12:00-16:00; sa 09:00-13:00'), alt_hours: sommer('fr 13:00-17:00; sa 09:00-13:00') }),
  L({ ...common, ...small('pahlen'), city: 'Pahlen', site: 'recyclinghof', name: 'Recyclinghof Pahlen', address: 'Höchster Berg, 25794 Pahlen',
    hours: H('fr 12:00-16:00'), alt_hours: sommer('fr 13:00-17:00; sa 09:00-13:00'), hours_note: 'Im Winter samstags geschlossen. ' + common.hours_note }),
];
