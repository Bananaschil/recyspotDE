import { H, X, L, A } from '../lib.mjs';
// Landkreis Calw: 3 Entsorgungsanlagen, 4 Recyclinghöfe and the RecyclingSTATION Nagold (AWG Abfallwirtschaft Landkreis Calw GmbH).
// Nagold "Technische Dienste" (only Nachtspeicher/PV/Akkus by registration) left out.
const SRC = 'https://www.awg-info.de/unsere-leistungen/oeffnungszeiten/recyclinghoefe-entsorgungsanlagen';
const FEES = 'https://www.awb-calw.de/fileadmin/Dateien/AWG/Dateien/Merkblaetter/AWB_Gebuehren_und_Mengenbegrenzungen.pdf';
const NEWS = 'https://www.awg-info.de/gut-zu-wissen/aktuelles/249/entsorgungsanlagen-und-recyclinghoefe-im-landkreis-calw-heiligabend-und-silvester-geschlossen';
const NAGOLD = 'https://www.awg-info.de/unsere-leistungen/oeffnungszeiten/recyclingstation-nagold-aktueller-stand';

// Accepted waste per site type, from the Merkblatt "Gebühren und Mengenbegrenzungen" (Stand April 2026).
// Merkblatt columns: W = Walddorf, S = Simmozheim, O = Oberhaugstett, R = Bad Wildbad, Dobel, Langenbrand, Zettelberg.
// The limit null = "k. A." (keine Annahme auf dieser Anlage).
const COL = { W: 0, S: 1, O: 2, R: 3 };
const u = 'unbegrenzt';
const EL = '5 Großgeräte, 5 Bildschirme, Kleingeräte bis 500 kg';
function acc(t) {
  const c = COL[t];
  const m = (price, ...lim) => (lim[c] == null ? null : `${price}; max. ${lim[c]} pro Tag`);
  const o = {
    'restafval': m('€ 33,00 je m³, ab 200 kg € 270,00 je t (Abfall zur Beseitigung, Einzelteile max. 2 m)', u, u, '1,0 m³', '1,0 m³'),
    'asbest': m('€ 90,00 je m³, ab 200 kg € 110,00 je t, zzgl. € 7,50 Handlingsgebühr je Sack', u, '2,0 m³ (nur Privathaushalte)', null, null),
    'dakleer': m('Asbest- und teerhaltige Dachpappe € 105,00 je m³ bzw. € 330,00 je t, zzgl. € 7,50 Handlingsgebühr je Sack', u, '1,0 m³ (nur Privathaushalte)', null, null),
    'mineralwolle': m('€ 30,00 je m³, ab 200 kg € 425,00 je t', u, '5,0 m³', null, null),
    'bouw-sloopafval': m('Schwer sortierbare Bau- und Abbruchabfälle € 130,00 je m³ (leicht € 55,00 je m³), ab 200 kg € 120,00 je t', u, '5,0 m³', '0,5 m³', '0,5 m³'),
    'puin': m('Mineralischer Bauschutt € 55,00 je m³, ab 200 kg € 46,00 je t', u, '3,0 m³', '0,5 m³', '0,5 m³'),
    'grond': m('Unbelasteter Erdaushub € 45,00 je m³, ab 200 kg € 25,00 je t', u, null, null, null),
    'boomstronken': m('€ 20,00 je m³, ab 200 kg € 55,00 je t', u, u, '0,5 m³', '0,5 m³'),
    'hout': m('Altholz A I/A II € 16,00 je m³, ab 200 kg € 65,00 je t', u, u, '1,0 m³', '1,0 m³'),
    'c-hout': m('Altholz A III/A IV € 24,00 je m³, ab 200 kg € 95,00 je t', u, u, '1,0 m³', '1,0 m³'),
    'tuinafval': m('Verholzt gebührenfrei; nicht verholzt bis 1,0 m³ gebührenfrei, darüber € 10,00 je m³', u, u, '6,0 m³ verholzt bzw. 2,0 m³ nicht verholzt', '6,0 m³ verholzt bzw. 2,0 m³ nicht verholzt'),
    'glas': m('gebührenfrei', '2,0 m³', '2,0 m³', '0,5 m³', '0,5 m³'),
    'vlakglas': m('Bis 0,1 m³ gebührenfrei, darüber € 48,00 je m³', '2,0 m³', '2,0 m³', '0,5 m³', '0,5 m³'),
    'papier': m('gebührenfrei', '4,0 m³', '4,0 m³', '1,0 m³', '1,0 m³'),
    'textiel': m('gebührenfrei (tragfähig, gewaschen, trocken)', '1,0 m³', '1,0 m³', '1,0 m³', '1,0 m³'),
    'metaal': m('Eisen-, Alu-, Edelstahl- und NE-Schrott sowie Kupferkabel gebührenfrei; Metall-Verbundmaterialien € 20,00 je m³', u, u, '0,5 bis 1,0 m³ je Sorte', '0,1 bis 1,0 m³ je Sorte'),
    'elektrisch': m('gebührenfrei', EL, EL, EL, EL),
    'koel-vries': m('gebührenfrei', '5 Geräte', '5 Geräte', '5 Geräte', '5 Geräte'),
    'lampen': m('gebührenfrei, an der Theke abgeben', '200 Stück', '200 Stück', '200 Stück', '200 Stück'),
    'batterijen': m('gebührenfrei, auch Autobatterien (max. 10 Stück)', '0,1 m³', '0,1 m³', '0,01 m³', '0,01 m³'),
    'harde-kunststof': m('Bis 0,1 m³ gebührenfrei, darüber € 10,00 je m³', u, u, '1,0 m³', '1,0 m³'),
    'pmd': m('gebührenfrei', '2,0 m³', '2,0 m³', '0,5 m³', '0,5 m³'),
    'piepschuim': m('Verpackungsstyropor € 10,00 je m³; Baustyropor € 20,00 je m³, HBCD-haltig € 75,00 je m³', '5,0 m³', '5,0 m³', '2,0 m³', '1,0 m³'),
    'folie': m('PE-Folien bis 0,5 m³ gebührenfrei, darüber € 5,00 je m³', '10 m³', '4,0 m³', '4,0 m³', '4,0 m³'),
    'banden': m('Pkw- und Motorradreifen € 5,00 je Stück, mit Felge € 5,50', '25 Stück', '25 Stück', '4 Stück', '4 Stück'),
    'altolie': m('€ 1,00 je Liter', '25 l', '25 l', null, null),
    'frituurvet': m('gebührenfrei, nur in geschlossenen Behältern', '0,1 m³', '0,1 m³', '0,1 m³', '0,1 m³'),
    'gasflessen': m('Nur leere Propan- und Butanflaschen, € 20,00 je Stück', '2 Stück', '2 Stück', null, null),
    'cd': m('gebührenfrei, ohne Hüllen', '500 Stück', '500 Stück', '200 Stück', '200 Stück'),
    'kurk': m('gebührenfrei', '1,0 m³', '1,0 m³', '0,2 m³', '0,2 m³'),
    'cartridges': m('gebührenfrei', '20 Stück', '20 Stück', '10 Stück', '10 Stück'),
  };
  const keep = Object.fromEntries(Object.entries(o).filter(([, p]) => p != null));
  const not = Object.keys(o).filter((k) => o[k] == null);
  return { accepts: A(keep), ...(not.length ? { not_accepted: not } : {}) };
}

const FEE_TABLE = [
  { item: 'Erste Anlieferung je Abfallart und Tag bei gebührenfreien Abfällen (Wertstoffe, Elektrogeräte, Glas, Papier u. a.)', price: 'gebührenfrei' },
  { item: 'Restabfall (Abfall zur Beseitigung)', price: '€ 33,00 je m³, ab 200 kg € 270,00 je t' },
  { item: 'Gebundenes Asbestmaterial', price: '€ 90,00 je m³, ab 200 kg € 110,00 je t, zzgl. € 7,50 je Sack' },
  { item: 'Asbest- und teerhaltige Dachpappe', price: '€ 105,00 je m³ bzw. € 330,00 je t, zzgl. € 7,50 je Sack' },
  { item: 'Mineralfaserabfälle', price: '€ 30,00 je m³, ab 200 kg € 425,00 je t; verpresst € 220,00 je t' },
  { item: 'Baustellenmischabfall (nur Walddorf)', price: '€ 80,00 je m³, ab 200 kg € 250,00 je t' },
  { item: 'Nicht verwertbare Bau- und Abbruchabfälle (nur Walddorf)', price: '€ 130,00 je m³, ab 200 kg € 125,00 je t' },
  { item: 'Schwer sortierbare Bau- und Abbruchabfälle', price: '€ 130,00 je m³ (leicht € 55,00 je m³), ab 200 kg € 120,00 je t' },
  { item: 'Mineralischer Bauschutt, verwertbar', price: '€ 55,00 je m³, ab 200 kg € 46,00 je t' },
  { item: 'Tonziegel sortenrein (nur Walddorf und Simmozheim)', price: '€ 15,00 je m³, ab 200 kg € 10,00 je t' },
  { item: 'Unbelasteter Erdaushub (nur Walddorf)', price: '€ 45,00 je m³, ab 200 kg € 25,00 je t' },
  { item: 'Baumwurzeln und -stämme', price: '€ 20,00 je m³, ab 200 kg € 55,00 je t' },
  { item: 'Altholz A I/A II', price: '€ 16,00 je m³, ab 200 kg € 65,00 je t' },
  { item: 'Altholz A III/A IV', price: '€ 24,00 je m³, ab 200 kg € 95,00 je t' },
  { item: 'Holzfenster / Kunststofffenster', price: '€ 32,00 / € 40,00 je m³' },
  { item: 'Grünabfälle nicht verholzt (ab 1,0 m³)', price: '€ 10,00 je m³, ab 200 kg € 55,00 je t' },
  { item: 'Flachglas (ab 0,1 m³)', price: '€ 48,00 je m³, ab 200 kg € 60,00 je t' },
  { item: 'Hartplastik (ab 0,1 m³)', price: '€ 10,00 je m³, ab 200 kg € 100,00 je t' },
  { item: 'PE-Folien (ab 0,5 m³)', price: '€ 5,00 je m³' },
  { item: 'Metall-Verbundmaterialien', price: '€ 20,00 je m³, ab 200 kg € 110,00 je t' },
  { item: 'Verpackungsstyropor / Baustyropor / HBCD-haltiges Baustyropor', price: '€ 10,00 / € 20,00 / € 75,00 je m³' },
  { item: 'Pkw- und Motorradreifen ohne / mit Felge', price: '€ 5,00 / € 5,50 je Stück' },
  { item: 'Sonstige Reifen bis 1,35 m / Übergröße (nur Walddorf und Simmozheim)', price: '€ 30,00 / € 100,00 je Stück' },
  { item: 'Altöl (nur Walddorf und Simmozheim)', price: '€ 1,00 je Liter' },
  { item: 'Dispersionsfarbe ohne Lösungsmittel', price: '€ 1,00 je Liter' },
  { item: 'Feuerlöscher 2 / 6 / 12 kg', price: '€ 4,00 / € 10,00 / € 18,00' },
  { item: 'Gasflaschen (leer, Propan/Butan; nur Walddorf und Simmozheim)', price: '€ 20,00 je Stück' },
  { item: 'Kleinstmengen bis 0,02 m³ (sonst gebührenpflichtig)', price: '€ 1,50 pauschal' },
  { item: 'Nutzungsgebühr für Anlieferer von außerhalb des Landkreises', price: '€ 2,00 pro Anlieferung' },
];

const LIMITS = 'Mengenbegrenzungen gelten je Anlieferung und Tag und sind je Anlage unterschiedlich (siehe Merkblatt). Gebührenfrei ist nur die erste Anlieferung je Abfallart und Tag. Einzelteile von Sperrmüll und Altholz max. 2 m lang und 1,50 m breit.';
const NOTE = 'Gebührenfreie Anlieferung gilt nur für die erste Anlieferung pro Abfallart und Tag; Mengenbegrenzungen je Anlieferung und Tag laut Merkblatt.';

const base = (o) => L({
  kreis: '08235',
  operator: 'AWG Abfallwirtschaft Landkreis Calw GmbH (für den Abfallwirtschaftsbetrieb Landkreis Calw)',
  appointment: 'none',
  phone: '0800 30 30 839',
  access: 'Für Einwohner und Gewerbebetriebe des Landkreises Calw. Selbstanlieferer, die nicht im Landkreis Calw wohnen, zahlen zusätzlich 2,00 € Nutzungsgebühr pro Anlieferung.',
  fees: FEE_TABLE,
  fees_year: 2026,
  fees_source_url: FEES,
  accepts_source_url: FEES,
  limits: LIMITS,
  holidays: 'closed',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: NEWS,
  hours_note: 'An Sonn- und Feiertagen sowie am 24.12. und 31.12. geschlossen.',
  notes: [NOTE],
  source_url: SRC,
  checked_at: '2026-12-18',
  ...o,
});
const EA = 'Entsorgungsanlage: nimmt (fast) alle Abfallarten an, auch größere Mengen.';
const CARD = 'Zahlung mit Girocard; Kreditkarte ab 15,00 €.';
const EL_NOTE = 'Größere Mengen Elektrogeräte nach Anmeldung (3 Werktage Vorlauf) möglich.';
export default [
  base({
    city: 'Altensteig', district: 'Walddorf', site: 'walddorf', name: 'Entsorgungsanlage Altensteig-Walddorf',
    address: 'Killbergstraße 15, 72213 Altensteig-Walddorf (ca. 200 m nach Ortsende Walddorf Richtung Egenhausen)',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-16:00'),
    hours_note: 'Samstags vorübergehend verlängert bis 16:00 Uhr (voraussichtlich bis Februar 2027). An Sonn- und Feiertagen sowie am 24.12. und 31.12. geschlossen.',
    verify: '[2027] Samstag laut AWG (Meldung vom 10.12.2026) nur vorübergehend bis 16 Uhr verlängert, voraussichtlich bis Februar 2027; die Hof-Detailseite nennt Sa 8–14 Uhr; Zeit danach noch nicht veröffentlicht.',
    payment: CARD,
    ...acc('W'),
    notes: [EA, NOTE, EL_NOTE],
  }),
  base({
    city: 'Simmozheim', site: 'entsorgungsanlage', name: 'Entsorgungsanlage Simmozheim',
    address: 'Zwischen Althengstett und Möttlingen, ca. 200 m nach der Mühle rechts, Simmozheim',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-14:00'),
    payment: CARD,
    ...acc('S'),
    notes: [EA, NOTE, EL_NOTE],
  }),
  base({
    city: 'Neubulach', district: 'Oberhaugstett', site: 'oberhaugstett', name: 'Entsorgungsanlage Neubulach-Oberhaugstett',
    address: 'Härlestraße 12, 75387 Neubulach-Oberhaugstett (Verbindungsstraße Oberhaugstett–Martinsmoos)',
    hours: H('di,do,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    payment: CARD,
    ...acc('O'),
    notes: [EA, NOTE, 'Akten zur Vernichtung (€ 200,00 je m³, max. 0,25 m³) nur hier.'],
  }),
  base({
    city: 'Bad Wildbad', site: 'recyclinghof', name: 'Recyclinghof Bad Wildbad',
    address: 'Ca. 400 m nach Ortsende Bad Wildbad Richtung Aichelberg, nach 2 km rechts, Bad Wildbad',
    hours: H('mo,mi,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    none: ['payment'],
    ...acc('R'),
    notes: [NOTE, 'Keine Entladehilfe möglich.'],
  }),
  base({
    city: 'Dobel', site: 'recyclinghof', name: 'Recyclinghof Dobel',
    address: 'An der L 340 (Neue Herrenalber Straße) zwischen Bad Herrenalb und Dobel',
    hours: H('mo,di,do 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    none: ['payment'],
    ...acc('R'),
    notes: [NOTE, 'Keine Entladehilfe möglich.'],
  }),
  base({
    city: 'Schömberg', district: 'Langenbrand', site: 'langenbrand', name: 'Recyclinghof Schömberg-Langenbrand',
    address: 'Benzstraße 11, 75328 Schömberg-Langenbrand (Gewerbegebiet INTERKOM Nordschwarzwald)',
    hours: H('di,do,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    payment: CARD,
    ...acc('R'),
    notes: [NOTE, 'Keine Entladehilfe möglich.'],
  }),
  base({
    city: 'Calw', district: 'Zettelberg', site: 'zettelberg', name: 'Recyclinghof Zettelberg (Calw)',
    address: 'An der Verbindungsstraße zwischen Oberreichenbach und Rötenbach',
    hours: H('mo,mi,fr 08:00-12:00,13:00-17:00; sa 08:30-13:00'),
    none: ['payment'],
    ...acc('R'),
    notes: [NOTE, 'Keine Entladehilfe möglich.'],
  }),
  base({
    city: 'Nagold', district: 'Eisberg', site: 'recyclingstation', name: 'RecyclingSTATION Nagold',
    address: 'Gutenbergstraße, 72202 Nagold (Industrie- und Gewerbepark Nagold-Gäu, Eisberg)',
    hours: H('fr 13:00-17:00; sa 08:30-14:00'),
    source_url: NAGOLD,
    access: 'Gebührenfreie Abgabe der vier angenommenen Wertstoffe; die Nutzungsgebühr für landkreisfremde Anlieferer entfällt hier (Abfallsatzung § 18).',
    accepts: A({ papier: 'gebührenfrei, bis 1,0 m³', glas: 'Altglas aus Verpackungen gebührenfrei, bis 0,5 m³', tuinafval: 'gebührenfrei; verholzt bis 6,0 m³, nicht verholzt bis 1,0 m³' }),
    accepts_source_url: NAGOLD,
    fees: [{ item: 'Grüngut (verholzt bis 6 m³, nicht verholzt bis 1 m³), Papier/Pappe bis 1 m³, Altglas bis 0,5 m³', price: 'kostenlos' }],
    limits: 'Papier, Pappe, Kartonage bis 1,0 m³; Altglas bis 0,5 m³; verholzte Grünabfälle bis 6,0 m³; nicht verholzte Grünabfälle bis 1,0 m³.',
    payment: 'Kein Kassenbetrieb; nur gebührenfreie Abgabe.',
    holidays: undefined,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
    hours_note: 'Am 24.12. und 31.12. geschlossen.',
    notes: ['Seit April 2026; nimmt nur Grüngut, Papier/Pappe/Kartonagen und Altglas aus Verpackungen an.'],
    none: ['holidays'],
  }),
];
