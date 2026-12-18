import { A, H, X, L } from '../lib.mjs';
// Landeshauptstadt Dresden. Hours/phones from the city's AbfallApp list (dresden.de/wertstoffhof), cross-checked with
// the SRD page and the city PDF "Wertstoffhöfe und Abfallannahmestellen" (März 2026). Coordinates: UTM points in the AbfallApp map.
const app = 'https://www.dresden.de/apps_ext/AbfallApp/wastedisposalsites/reuseablematerial';
const pdf = 'https://www.dresden.de/media/pdf/abfallwirtschaft/WSH_und_Abfallannahmestellen_2026.pdf';
const srd = 'https://www.srdresden.de/ueber-uns/wertstoffhoefe';
const holidays = { '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 };
const common = {
  kreis: '14612', city: 'Dresden', appointment: 'none',
  access: 'Nur Abfälle aus Dresdner Haushalten; Herkunft auf Verlangen mit Ausweis, Miet- oder Pachtvertrag nachweisen. Wer für andere anliefert, braucht eine Vollmacht. Gewerbe nur mit Anschluss an die städtische Restabfallentsorgung und haushaltstypischen Mengen.',
  fees: [
    { item: 'Sperrmüll und Altholz (Möbelholz) bis 4 m³ pro Haushalt und Halbjahr', price: 'kostenlos' },
    { item: 'Schadstoffe bis 25 Liter pro Haushalt und Halbjahr', price: 'kostenlos' },
    { item: 'Elektrogeräte, Lampen, Batterien, Haushaltsschrott, Kunststoffe, Textilien, Papier, Glas', price: 'kostenlos' },
    { item: 'Grünabfälle bis 1 m³', price: '€ 1,00 pro 0,2 m³' },
    { item: 'Grünabfälle über 1 m³', price: '€ 5,00 pro angefangenem m³' },
  ],
  fees_source_url: pdf,
  limits: 'Sperrmüll und Altholz bis 4 m³, Schadstoffe bis 25 Liter pro Haushalt und Halbjahr.',
  hours_note: 'An Sonn- und Feiertagen geschlossen. Bei Warteschlangen kurz vor Schließung können nicht mehr alle Anlieferungen angenommen werden.',
  exceptions_source_url: app, source_url: app,
};
// Round 8: accepts from the city PDF (März 2026; per-Hof exclusions), holidays/payment from the Benutzungsordnung in the AbfallApp.
const BASE = { 'grof-restafval': 'bis 4 m³ pro Haushalt und Halbjahr kostenlos', hout: 'Möbelholz, zusammen mit Sperrmüll bis 4 m³ pro Halbjahr kostenlos',
  kca: 'bis 25 Liter pro Haushalt und Halbjahr kostenlos', elektrisch: 'kostenlos', lampen: 'LED-/Energiesparlampen, Leuchtstoffröhren',
  batterijen: 'Batterien, Akkus, Autobatterien (Pfand wird nicht erstattet)', metaal: 'Haushaltsschrott, kein Kfz-Schrott', 'harde-kunststof': 'Gegenstände aus Kunststoff',
  cd: 'auch Videokassetten', textiel: 'Kleidung, Schuhe, Heimtextilien, Bettwaren', papier: 'auch Pappe und Kartons', glas: 'Glasverpackungen', cartridges: '',
  tuinafval: 'bis 1 m³ € 1,00 je 0,2 m³, darüber € 5,00 je angefangenen m³; Straßenbaumlaub kostenlos', banden: 'Kfz-Reifen mit oder ohne Felge, gegen Entgelt' };
const acc = (o = {}) => ({ accepts: A(Object.fromEntries(Object.entries({ ...BASE, ...o }).filter(([, v]) => v !== null))), not_accepted: ['bouw-sloopafval'], accepts_source_url: pdf });
const R8 = { holidays: 'closed', payment: 'Gebühren und Entgelte sind vor der Abgabe zu bezahlen.', none: [], checked_at: '2026-12-18' };
const srdHof = { operator: 'Stadtreinigung Dresden GmbH (SRD)', hazardous: true, exceptions: X({ '2026-12-09': 0, ...holidays }) };
const other = { operator: 'Im Auftrag der Landeshauptstadt Dresden', exceptions: X(holidays) };
export default [
  L({ ...common, ...srdHof, site: 'friedrichstadt', ...R8, ...acc({ puin: 'mineralisch, bis 500 Liter, gegen Entgelt' }), district: 'Friedrichstadt', name: 'Wertstoffhof Friedrichstadt', address: 'Altonaer Straße 15, 01159 Dresden', phone: '0351 4455132',
    hours: H('mo-fr 07:00-19:00; sa 08:00-14:00'), lat: 51.049386, lng: 13.707932, notes: ['Mineralischer Bauschutt bis 500 Liter gegen Entgelt.'] }),
  L({ ...common, ...srdHof, site: 'hammerweg', ...R8, ...acc(), name: 'Wertstoffhof Hammerweg', address: 'Hammerweg 23, 01127 Dresden', phone: '0351 4455193',
    hours: H('mo-fr 07:00-19:00; sa 08:00-14:00'), lat: 51.090013, lng: 13.742328,
    notes: ['Bis 24.07.2027 Einschränkungen an der Zufahrt wegen Bauarbeiten (Kreuzung Stauffenbergallee); Ausweichen auf andere Höfe empfohlen.'] }),
  L({ ...common, ...srdHof, site: 'johannstadt', ...R8, ...acc(), district: 'Johannstadt', name: 'Wertstoffhof Johannstadt', address: 'Hertelstraße 3, 01307 Dresden', phone: '0351 4455270',
    hours: H('mo-fr 12:00-19:00; sa 08:00-14:00'), lat: 51.056326, lng: 13.771979 }),
  L({ ...common, ...srdHof, site: 'kaditz', ...R8, ...acc(), district: 'Kaditz', name: 'Wertstoffhof Kaditz', address: 'Scharfenberger Straße 146, 01139 Dresden', phone: '0351 4455177',
    hours: H('mo-fr 12:00-19:00; sa 08:00-14:00'), lat: 51.070573, lng: 13.683719 }),
  L({ ...common, ...srdHof, site: 'reick', ...R8, ...acc({ puin: 'mineralisch, bis 500 Liter, gegen Entgelt' }), district: 'Reick', name: 'Wertstoffhof Reick', address: 'Georg-Mehrtens-Straße 1, 01237 Dresden', phone: '0351 4455133',
    hours: H('mo-fr 07:00-19:00; sa 08:00-14:00'), lat: 51.015123, lng: 13.792927, notes: ['Mineralischer Bauschutt bis 500 Liter gegen Entgelt.'] }),
  L({ ...common, ...other, site: 'leuben', ...R8, ...acc({ puin: 'mineralisch, bis 10 Liter, gegen Entgelt', kca: 'nur an einzelnen Schadstoffterminen; keine PUR-Schaumdosen' }), district: 'Leuben', name: 'Wertstoffhof Leuben', address: 'Bahnhofstraße 4, 01259 Dresden', phone: '0351 4973120',
    hours: H('mo-fr 12:00-19:00; sa 08:00-14:00'), lat: 50.998131, lng: 13.833143,
    notes: ['Schadstoffannahme nur an einzelnen Terminen (2026: 17.06. und 11.12., 13-17 Uhr).', 'Keine PUR-Schaumdosen und Feuerlöscher.'] }),
  L({ ...common, ...other, site: 'loschwitz', ...R8, ...acc({ kca: 'nur an einzelnen Schadstoffterminen; keine PUR-Schaumdosen', batterijen: 'Batterien und Akkus, keine Autobatterien', banden: null }), district: 'Loschwitz', name: 'Wertstoffhof Loschwitz', address: 'Grundstraße 112, 01324 Dresden', phone: '0351 4973528',
    hours: H('mo-fr 12:00-19:00; sa 08:00-14:00'), lat: 51.05834, lng: 13.835126,
    notes: ['Schadstoffannahme nur an einzelnen Terminen (2026: 18.06. und 10.12., 13-17 Uhr).', 'Keine Autobatterien, Altreifen, PUR-Schaumdosen und Feuerlöscher.'] }),
  L({ ...common, ...other, hazardous: true, site: 'plauen', ...R8, ...acc({ puin: 'mineralisch, bis 10 Liter, gegen Entgelt' }), district: 'Plauen', name: 'Wertstoffhof Plauen', address: 'Pforzheimer Straße 1, 01189 Dresden', phone: '0351 40350101',
    hours: H('mo-fr 12:00-19:00; sa 08:00-14:00'), lat: 51.011091, lng: 13.706032 }),
  L({ kreis: '14612', city: 'Dresden', district: 'Schönfeld-Weißig', site: 'annahmestelle-schoenfeld-weissig', name: 'Annahmestelle Schönfeld-Weißig (Sperrmüll, Altholz, Grünabfall)',
    operator: 'Landeshauptstadt Dresden, Ortschaft Schönfeld-Weißig', address: 'Cunnersdorf, Alter Bahndamm, 01328 Dresden', appointment: 'none',
    hours: H('di 09:30-12:00; do 15:30-18:00; sa 09:00-11:00'),
    alt_hours: [
      { label: 'November', hours: H('di 09:30-12:00; do 13:30-16:00; sa 09:00-11:00'), period: { from: '11-01', to: '11-30' } },
      { label: 'Dezember bis Februar', hours: H('sa 10:00-12:00'), period: { from: '12-01', to: '02-28' } },
    ],
    fees: [{ item: 'Sperrmüll und Altholz (Möbelholz) bis 4 m³ pro Haushalt und Halbjahr', price: 'kostenlos' }, { item: 'Grünabfälle bis 1 m³', price: '€ 1,00 pro 0,2 m³' }],
    hours_note: 'Januar und Februar nur Sperrmüllannahme; im Januar Weihnachtsbäume gebührenfrei.',
    accepts: A({ 'grof-restafval': 'bis 4 m³ pro Haushalt und Halbjahr kostenlos', hout: 'Möbelholz, mit Sperrmüll bis 4 m³ pro Halbjahr kostenlos', tuinafval: 'bis 1 m³ € 1,00 je 0,2 m³; Äste bis 1 m Länge und 20 cm Durchmesser' }),
    accepts_source_url: pdf, phone: '0351 4889633', limits: 'Sperrmüll und Möbelholz bis 4 m³ pro Haushalt und Halbjahr; Äste und Stämme bis 1 m Länge und 20 cm Durchmesser.',
    none: ['payment', 'access', 'exceptions', 'holidays'],
    fees_source_url: pdf, source_url: 'https://www.dresden.de/apps_ext/AbfallApp/waste-abc/disposalsite/detail?id=20424&version=16&wid=146&wversion=1', checked_at: '2026-12-18' }),
];
