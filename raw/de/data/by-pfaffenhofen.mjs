import { H, L, X, A } from '../lib.mjs';
// Landkreis Pfaffenhofen a.d.Ilm: 20 Wertstoffhöfe (one per Gemeinde, two in the Stadt Pfaffenhofen; AWP Abfallbericht 2025).
// The AWP list (awp-paf.de/abfall/entsorgungseinrichtungen/) only loads after cookie consent; it embeds the AWP portal
// (abfuhrtermine.awp-paf.de, PORTAL below), which is readable directly and gives the full-year opening hours per Hof
// (OPENINGHOURS attribute, OSM syntax). First collected Gemeinde by Gemeinde; hours cross-checked against the portal 2026-12-18.
// Operator: the Gemeinde pages present the Höfe as their own; the AWP organises the Abfallwirtschaft. Where no page names
// the operator explicitly, the record carries a verify note.
const AWP = 'Abfallwirtschaftsbetrieb des Landkreises Pfaffenhofen a.d.Ilm (AWP)';
const PORTAL = (id) => `https://abfuhrtermine.awp-paf.de/WasteManagementPfaffenhofen/WasteManagementServlet?SubmitAction=Entsein&InFrameMode=TRUE&prefill_serviceid=${id}`;
const OPV = '[quelle] Betreiber auf keiner offiziellen Seite genannt (Gemeinde-Wertstoffhof angenommen; die AWP führt ihn unter ihren Entsorgungseinrichtungen).';
const WINTER = { wintertime: true, offset_days: 0 };
// Round 8 (2026-12-18): AWP "Abfall- und Entsorgungsgebühren 01/2026" (Selbstanlieferung an den Wertstoffhöfen) and the AWP Bauschutt flyer (Stand 11/24).
const FEESRC = 'https://www.awp-paf.de/media/18929/abfall-und-entsorgungsgebuehren-01_2026.pdf';
const R8 = {
  accepts: A({ glas: 'Verpackungsglas, gebührenfrei', metaal: 'haushaltsübliche Menge bis 2 m³, gebührenfrei', 'grof-restafval': 'haushaltsübliche Menge bis 2 m³, gebührenfrei',
    hout: 'Möbelholz, bis 2 m³ gebührenfrei', tuinafval: 'haushaltsübliche Menge, gebührenfrei', elektrisch: 'gebührenfrei', papier: 'Papier und Kartonagen',
    puin: 'nur Kleinmengen aus Privathaushalten (Fliesen, Ziegel, Steine, Keramik, Mörtel, Beton): max. 100 Liter pro Öffnungstag, gebührenfrei' }),
  not_accepted: ['asbest', 'mineralwolle', 'gips', 'piepschuim'],
  accepts_source_url: FEESRC, fees_source_url: FEESRC, fees_year: 2026,
  fees: [{ item: 'Altmetall, Sperrmüll, Möbelholz (haushaltsübliche Menge bis 2 m³)', price: 'gebührenfrei' }, { item: 'Gartenabfälle (haushaltsübliche Menge)', price: 'gebührenfrei' },
    { item: 'Elektro- und Elektronikschrott, Verpackungsglas', price: 'gebührenfrei' }, { item: 'Bauschutt (max. 100 Liter)', price: 'gebührenfrei' }, { item: 'Restabfallsack 70 l (Verkauf)', price: '€ 6,00 pro Stück' }],
  limits: 'Altmetall, Sperrmüll und Möbelholz bis 2 m³; Bauschutt max. eine Schubkarrenladung (100 Liter) pro Öffnungstag, nur aus Privathaushalten.',
  access: 'Nur für Abfälle aus dem Landkreis Pfaffenhofen a.d.Ilm (Haushalte und Kleingewerbe).',
};
const w = (city, site, operator, address, hours, src, extra = {}) => L({
  ...R8, checked_at: '2026-12-18', kreis: '09186', city, site, name: `Wertstoffhof ${city}`, operator,
  address, appointment: 'none', hours: H(hours), source_url: src, ...extra,
  none: ['payment', ...(extra.phone ? [] : ['phone']), ...(extra.exceptions ? [] : ['exceptions']), ...(extra.holidays ? [] : ['holidays'])],
});
const alt = (label, hours, from, to) => ({ alt_hours: [{ label, hours: H(hours), period: { from, to } }] });
// Höfe added 2026-12-16 from the AWP list; full-year hours confirmed in the AWP portal on 2026-12-18
// ("Dec 24, 31 off; PH off").
const AWPX = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
const wa = (city, site, id, address, phone, hours, extra = {}) => w(city, site, AWP, address, hours, PORTAL(id),
  { phone, checked_at: '2026-12-18', exceptions: X(AWPX), exceptions_source_url: PORTAL(id), holidays: 'closed', ...extra });
export default [
  w('Pfaffenhofen a.d.Ilm', 'martin-binder-ring', AWP, 'Martin-Binder-Ring 4, 85276 Pfaffenhofen a. d. Ilm',
    'mo 16:00-18:00; di 09:00-12:00; do 16:00-18:00; fr 14:00-18:00; sa 09:00-14:00', 'https://pfaffenhofen.de/artikel/wertstoffhoefe/',
    { name: 'Wertstoffhof (Recyclinghof) des Landkreises Pfaffenhofen', phone: '08441 804339' }),
  w('Pfaffenhofen a.d.Ilm', 'joseph-fraunhofer-strasse', 'Stadt Pfaffenhofen a.d.Ilm', 'Joseph-Fraunhofer-Straße 62, 85276 Pfaffenhofen',
    'mi 17:00-20:00; do 09:00-12:00; fr 15:00-18:00; sa 09:00-14:00', PORTAL('116779352001'),
    { name: 'Wertstoffhof Stadt Pfaffenhofen', checked_at: '2026-12-18',
      ...alt('März bis Oktober', 'mo 17:00-20:00; mi 17:00-20:00; do 09:00-12:00; fr 15:00-18:00; sa 09:00-14:00', '03-01', '10-31'),
      hours_note: 'Montags nur März bis Oktober geöffnet (AWP).' }),
  w('Wolnzach', 'bahnerberg', 'Markt Wolnzach', 'Bahnerberg 2, Wolnzach',
    'mo 16:00-18:00; mi 14:30-18:00; fr 13:00-17:00; sa 09:00-14:00', 'https://www.wolnzach.de/Wertstoffhof.n167.html',
    { phone: '08442 4472', ...alt('November bis März', 'mo 16:00-18:00; mi 14:30-17:00; fr 13:00-17:00; sa 09:00-14:00', '11-01', '03-31'),
      checked_at: '2026-12-18',
      verify: `[quelle] Mittwoch laut Gemeinde April–Okt. 14:30–18:00, Nov.–März 14:30–17:00; laut AWP-Portal (${PORTAL('116779356001')}) März–Okt. 14:30–18:30, Nov.–Feb. 14:30–17:00.` }),
  w('Vohburg a.d.Donau', 'regensburger-strasse', 'Stadt Vohburg a.d.Donau', 'Regensburger Straße 40, 85088 Vohburg',
    'mo 10:00-12:00; mi 15:00-19:00; fr 15:00-19:00; sa 09:00-13:00', 'https://www.vohburg.de/stadtverwaltung-buergerservice/wertstoffhof',
    { name: 'Wertstoffhof Vohburg', phone: '08457 395142', verify: OPV, checked_at: '2026-12-18',
      ...alt('1. November bis 31. März', 'mo 10:00-12:00; mi 14:00-17:00; fr 15:00-17:00; sa 09:00-13:00', '11-01', '03-31') }),
  w('Manching', 'weberstrasse', 'Markt Manching', 'Weberstraße 15, Manching',
    'mo 16:00-19:00; mi 10:00-12:00,16:00-19:00; fr 15:00-19:00; sa 10:00-15:00', 'https://www.manching.de/buergerservice/ver-und-entsorgung/abfallbeseitigung',
    { checked_at: '2026-12-18',
      verify: `[quelle] Mittwochs im Winter laut Gemeinde 16–19 Uhr, laut AWP-Portal (${PORTAL('127187556001')}) 16–18 Uhr; Betreiber auf keiner Seite genannt.`,
      notes: ['Haussperrmüll wird direkt am Wertstoffhof angenommen; zweimal jährlich Problemmüllsammlung am Wertstoffhof.'],
      ...alt('Winter (01.11.–31.03.)', 'mo 16:00-19:00; mi 10:00-12:00,16:00-19:00; fr 15:00-18:00; sa 10:00-14:00', '11-01', '03-31') }),
  w('Reichertshofen', 'muellerweg', 'Markt Reichertshofen', 'Müllerweg 14, 85084 Reichertshofen',
    'di 15:00-19:00; do 15:00-19:00; sa 08:00-13:00', 'https://www.reichertshofen.de/Wertstoffhof-Reichertshofen',
    { district: 'Winden', verify: OPV, checked_at: '2026-12-18',
      exceptions: X({ '2026-12-17': 0, '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': 0 }),
      exceptions_source_url: 'https://www.reichertshofen.de/Wertstoffhof-Reichertshofen',
      notes: ['Liegt zwischen Reichertshofen und Winden bei der Kläranlage, entlang der B300.', 'Geschlossen am 24.12., 31.12. und Faschingsdienstag; am 17.12.2026 geschlossen laut AWP-Meldung https://www.awp-paf.de/aktuelle-meldungen/wertstoffhof-und-gruengutsammelstelle-reichertshofen-am-17122026-geschlossen/'],
      ...alt('Oktober bis März', 'di 15:00-18:00; do 15:00-18:00; sa 09:00-13:00', '10-01', '03-31') }),
  w('Baar-Ebenhausen', 'am-see', 'Gemeinde Baar-Ebenhausen', 'Am See 7, 85107 Baar-Ebenhausen',
    'di 16:00-19:00; fr 16:00-19:00; sa 10:00-13:00', 'https://www.baar-ebenhausen.de/rathaus-service/buergerdienste-a-z/muellabfuhrtermine/abfallentsorgung/wertstoffhof-baar-ebenhausen',
    { verify: OPV, checked_at: '2026-12-18', ...alt('1. Oktober bis Ende Februar', 'di 15:00-17:00; fr 15:00-17:00; sa 10:00-13:00', '10-01', '02-28') }),
  w('Rohrbach', 'sportweg', 'Gemeinde Rohrbach', 'Sportweg 24, 85296 Rohrbach',
    'mo 17:00-19:00; mi 17:00-19:00; fr 16:00-19:00; sa 09:00-14:00', 'https://www.rohrbach-ilm.de/project/wertstoffhof/',
    { phone: '08442 964269', verify: OPV, checked_at: '2026-12-18',
      ...alt('November bis Februar', 'mo 16:00-18:00; mi 16:00-18:00; fr 15:00-18:00; sa 09:00-14:00', '11-01', '02-28') }),
  w('Hettenshausen', 'hauptstrasse', 'Gemeinde Hettenshausen', 'Hauptstr. 71, 85276 Hettenshausen',
    'mo 17:00-19:00; fr 17:00-19:00; sa 09:00-12:00', 'https://www.hettenshausen.de/abfallentsorgung-hettenshausen',
    { phone: '08441 859694', verify: OPV, checked_at: '2026-12-18',
      alt_hours: [{ label: 'Winterzeit', hours: H('mo 16:00-18:00; fr 16:00-18:00; sa 09:00-12:00'), period: WINTER }],
      hours_note: `Sommerzeiten vom letzten Sonntag im März bis zum letzten Sonntag im Oktober (AWP-Portal ${PORTAL('127179391001')}).` }),
  w('Ilmmünster', 'am-sportplatz', 'Gemeinde Ilmmünster', 'Am Sportplatz 1, 85304 Ilmmünster',
    'mi 17:00-19:00; fr 17:00-19:00; sa 09:00-12:00', 'https://www.ilmmuenster.de/abfallentsorgung-ilmmuenster',
    { phone: '08441 788618', verify: OPV, checked_at: '2026-12-18',
      alt_hours: [{ label: 'Winterzeit', hours: H('mi 16:00-18:00; fr 16:00-18:00; sa 09:00-12:00'), period: WINTER }],
      hours_note: `Sommerzeiten vom letzten Sonntag im März bis zum letzten Sonntag im Oktober (AWP-Portal ${PORTAL('127179393001')}).` }),
  w('Jetzendorf', 'schulstrasse', 'Gemeinde Jetzendorf', 'An der Schulstraße, 85305 Jetzendorf',
    'mi 16:00-19:00; fr 16:00-19:00; sa 10:00-15:45', 'https://www.jetzendorf.de/abfall-und-wertstoffe/',
    { verify: OPV, checked_at: '2026-12-18', notes: ['Zufahrt am Tennisheim und am Lorenz-Wagner-Stadion vorbei bis zum Ende der Straße.'] }),
  w('Scheyern', 'hochstrasse', 'Gemeinde Scheyern', 'Hochstr. 40, 85298 Scheyern',
    'mo 17:00-19:00; mi 17:00-19:00; fr 16:00-19:00; sa 09:00-14:00', 'https://www.scheyern.de/Abfallentsorgung.n42.html',
    { ...alt('November bis Februar (montags geschlossen)', 'mi 17:00-19:00; fr 16:00-19:00; sa 09:00-14:00', '11-01', '02-28') }),
  w('Pörnbach', 'am-anger', 'Gemeinde Pörnbach', 'Am Anger 100, 85309 Pörnbach',
    'mi 15:00-19:00; fr 15:00-18:00; sa 09:00-12:00', 'https://www.poernbach.de/wertstoffhof-poernbach',
    { verify: OPV, checked_at: '2026-12-18', ...alt('November bis März', 'mi 14:00-17:00; fr 14:00-17:00; sa 09:00-12:00', '11-01', '03-31') }),
  wa('Geisenfeld', 'mettenbacher-strasse', '127213700001', 'Mettenbacher Str. 27, 85290 Geisenfeld', '08452 732776', 'mo,mi,fr 15:00-18:00; sa 09:00-14:00',
    alt('April bis Oktober', 'mo,mi,fr 16:00-19:00; sa 09:00-14:00', '04-01', '10-31')),
  wa('Ernsgaden', 'geisenfelder-strasse', '127179207001', 'An der Geisenfelder Str. zwischen Gewerbegebiet und B16, 85119 Ernsgaden', '08452 7369963',
    'di,fr 15:00-18:00; sa 09:00-14:00'),
  wa('Gerolsbach', 'bauhofstrasse', '127179390001', 'Bauhofstr. 6 (neben Bauhof), 85302 Gerolsbach', '08445 1010', 'mo,fr 16:00-18:00; sa 09:00-12:00',
    { hours_note: 'Laut Gemeinde gelten diese Zeiten seit 1.2.2026; ganzjährig gleich laut AWP-Portal.' }),
  wa('Hohenwart', 'daimlerstrasse', '127179392001', 'Daimlerstr. 2, 86558 Hohenwart', '08443 9179434', 'mo 17:00-19:00; mi 09:00-11:00; fr 16:00-18:00; sa 10:00-14:00'),
  wa('Münchsmünster', 'bahnhofstrasse', '127187557001', 'Bahnhofstr. 9, 85126 Münchsmünster', '08402 1739', 'mi,fr 15:00-18:00; sa 09:00-13:00'),
  wa('Reichertshausen', 'ilmtal', '127187559001', 'Ilmtal 21, 85293 Reichertshausen', '08441 803804', 'di,do 17:00-19:00; fr 16:00-19:00; sa 09:00-14:00'),
  wa('Schweitenkirchen', 'woelkestrasse', '127214288001', 'Woelkestr. 23, 85301 Schweitenkirchen', '08444 916044', 'mi 08:00-10:00; fr 14:00-17:00; sa 09:00-13:00',
    alt('März bis Oktober', 'mo 17:00-19:00; mi 08:00-10:00; fr 16:00-19:00; sa 09:00-15:00', '03-01', '10-31')),
];
