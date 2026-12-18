import { H, X, L } from '../lib.mjs';
// Landkreis Freudenstadt (Abfallwirtschaftsbetrieb, AWB): Entsorgungsanlagen Bengelbruck + Rexingen, and from 01.01.2027
// 8 RecyclingCenter + 11 RecyclingStationen (split from the AWB map on "Das ist neu 2027"). Hours + coordinates from the
// AWB location servlet (OSM opening_hours; January 2027 values used) and the "Das ist neu 2027" page.
const SV = (id) => `https://awb.kreis-fds.de/WasteManagementFreudenstadt/WasteManagementServlet?SubmitAction=Entsein&InFrameMode=TRUE&prefill_serviceid=${id}`;
// NEU: 'https://awb-fds.de/abfall-entsorgen/abgabestellen/das-ist-neu-2027/';
// EA: 'https://awb-fds.de/abfall-entsorgen/abgabestellen/entsorgungsanlagen/';
// RS_PAGE: 'https://awb-fds.de/abfall-entsorgen/abgabestellen/recyclingstationen/';
const JW = 'https://awb-fds.de/news/offnungszeiten-jahreswechsel-2026-2027/';
const OP = 'Abfallwirtschaftsbetrieb Landkreis Freudenstadt';
const PHONE = '0800 9638527';
const HOL = { '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 };
const RC_NOTES = [
  'Angenommen: Gartenabfälle (max. 1 m³ je Woche gebührenfrei), Papier/Pappe, Glas, Gelber Sack, Metallschrott, Hartplastik, Altkleider, CDs, Toner, Korken, Speiseöle, Elektro-Kleingeräte bis 50 cm, Batterien, Leuchten.',
  'Kein Restmüll, Sperrmüll, Bauschutt, Altholz und keine Schadstoffe.',
];
const RS_NOTES = [
  'Angenommen: Gartenabfälle (max. 1 m³ je Woche gebührenfrei), Papier (max. 0,5 m³ je Woche), Glas, Gelber Sack, Metallschrott, Hartplastik, Altkleider, CDs, Toner, Korken, Speiseöle.',
  'Keine Elektrogeräte, Batterien und Leuchten (ab 2027), kein Restmüll, Sperrmüll, Bauschutt, Altholz und keine Schadstoffe.',
];
const site = (kind, id, city, slug, address, lat, lng, o = {}) => L({
  kreis: '08237', city, site: slug,
  name: `${kind === 'RC' ? 'RecyclingCenter' : 'RecyclingStation'} ${o.label || city}`,
  operator: OP, address, phone: PHONE,
  hours: H('fr 14:00-17:00; sa 09:00-13:00'),
  appointment: 'none',
  hours_note: 'Zeiten ab 01.01.2027; bis 19.12.2026 noch Fr 13:00–17:00 und Sa 09:00–12:00 Uhr. Nach dem Jahreswechsel wieder ab 08.01.2027 geöffnet.',
  exceptions: X(HOL), exceptions_source_url: JW,
  notes: kind === 'RC' ? RC_NOTES : RS_NOTES,
  lat, lng,
  ...(o.district ? { district: o.district } : {}),
  source_url: SV(id),
});
export default [
  L({
    kreis: '08237', city: 'Freudenstadt', site: 'bengelbruck', name: 'Entsorgungsanlage Bengelbruck', operator: OP,
    address: 'An der B 294 (zwischen Freudenstadt und Seewald-Besenfeld), 72250 Freudenstadt', phone: PHONE,
    hours: H('mo,do 09:00-12:30,14:00-16:00; fr 09:00-12:30,14:00-17:00; sa 09:00-14:00'),
    appointment: 'none',
    hours_note: 'Zwischen den Jahren zusätzlich geöffnet am 22.12., 29.12.2026 und 05.01.2027 (9:00–12:30, 14:00–16:00 Uhr).',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, ...HOL }), exceptions_source_url: JW,
    notes: [
      'Wertstoffe kostenlos; gegen Gebühr u. a. Restmüll, Sperrmüll, Möbelholz, Bauschutt, Altholz, Altreifen, Flachglas, Bodenaushub. Nur hier: Altholz A IV, Asbest, KMF, Nachtspeicheröfen, Wurzelstöcke, PV-Module.',
      'Mit dem Sperrmüllgutschein aus dem Abfallkalender bis 3 m³ Sperrmüll und Möbelholz kostenlos.',
    ],
    lat: 48.5274, lng: 8.42965,
    source_url: SV('2352743001'),
  }),
  L({
    kreis: '08237', city: 'Horb am Neckar', district: 'Rexingen', site: 'rexingen', name: 'Entsorgungsanlage Rexingen', operator: OP,
    address: 'Zwischen Rexingen und Horb am Neckar, südlich der L 370, 72160 Horb am Neckar', phone: PHONE,
    hours: H('di 09:00-12:30,14:00-16:00; fr 09:00-12:30,14:00-17:00; sa 09:00-14:00'),
    appointment: 'none',
    hours_note: 'Zwischen den Jahren zusätzlich geöffnet am 21.12., 28.12.2026 und 04.01.2027 (9:00–12:30, 14:00–16:00 Uhr).',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, ...HOL }), exceptions_source_url: JW,
    notes: [
      'Wertstoffe kostenlos; gegen Gebühr u. a. Restmüll, Sperrmüll, Möbelholz, Bauschutt, Altholz, Altreifen, Flachglas, Bodenaushub. Keine Schad- und Problemstoffe.',
      'Mit dem Sperrmüllgutschein aus dem Abfallkalender bis 3 m³ Sperrmüll und Möbelholz kostenlos.',
    ],
    lat: 48.44927, lng: 8.66221,
    source_url: SV('2353541001'),
  }),
  site('RC', '2353545001', 'Baiersbronn', 'werkstrasse', 'An der Werkstraße, Baiersbronn', 48.51585, 8.38252),
  site('RC', '2352754001', 'Dornstetten', 'bachhalden', 'Bachhalden, beim Bauhof/Feuerwehr, Dornstetten', 48.47257, 8.4928),
  site('RC', '2353583001', 'Empfingen', 'auchtert', 'Bei der Erddeponie "Auchtert", Empfingen', 48.38365, 8.72141),
  site('RC', '2353586001', 'Eutingen im Gäu', 'stauffenbergstrasse', 'Stauffenbergstraße, Eutingen im Gäu', 48.47325, 8.74433),
  site('RC', '2353592001', 'Freudenstadt', 'heinrich-hertz-strasse', 'Heinrich-Hertz-Straße, Freudenstadt', 48.46805, 8.42655),
  site('RC', '2353637001', 'Horb am Neckar', 'hohenberg', 'Gewerbegebiet Hohenberg, Gewann "Rauher Grund", Horb am Neckar', 48.45986, 8.70059),
  site('RC', '2353668001', 'Loßburg', 'wittendorf', 'An der Kreisstraße nach Wittendorf, Loßburg', 48.40812, 8.4638),
  site('RC', '2353673001', 'Pfalzgrafenweiler', 'boesinger-strasse', 'An der Bösinger Straße, Pfalzgrafenweiler', 48.53169, 8.58021),
  site('RS', '2353544001', 'Alpirsbach', 'aischbach', 'Beim alten Müllplatz "Aischbach", Alpirsbach', 48.3475, 8.43131),
  site('RS', '2583030001', 'Bad Rippoldsau-Schapbach', 'wolftalstrasse', 'An der Wolftalstraße, Bad Rippoldsau-Schapbach', 48.41512, 8.33068),
  site('RS', '2353553001', 'Baiersbronn', 'schwarzenberg', 'In den Auen, Baiersbronn-Schwarzenberg', 48.59954, 8.37879, { district: 'Schwarzenberg', label: 'Schwarzenberg' }),
  site('RS', '2353636001', 'Glatten', 'klaeranlage', 'Bei der Kläranlage, Glatten', 48.43102, 8.51551),
  site('RS', '2353652001', 'Horb am Neckar', 'altheim', 'An der Kreisstraße Richtung Hochdorf, Horb-Altheim', 48.47589, 8.64024, { district: 'Altheim', label: 'Altheim' }),
  site('RS', '2353657001', 'Horb am Neckar', 'dettingen', 'Bei der Kläranlage, Horb-Dettingen', 48.41989, 8.63889, { district: 'Dettingen', label: 'Dettingen' }),
  site('RS', '2353654001', 'Horb am Neckar', 'nordstetten', 'An der Kreisstraße Richtung Dettensee, Horb-Nordstetten', 48.43173, 8.71232, { district: 'Nordstetten', label: 'Nordstetten' }),
  site('RS', '2353672001', 'Loßburg', 'betzweiler', 'Hummelbühlstraße, Loßburg-Betzweiler', 48.35658, 8.47373, { district: 'Betzweiler', label: 'Betzweiler' }),
  site('RS', '2353681001', 'Schopfloch', 'braeunleshalde', 'Bei der Erddeponie "Bräunleshalde", Schopfloch', 48.45064, 8.55801),
  site('RS', '2352752001', 'Seewald', 'urnagold', 'Beim Wasserhochbehälter/Sportplatz, Seewald-Urnagold', 48.60245, 8.43264, { district: 'Urnagold' }),
  site('RS', '2353685001', 'Waldachtal', 'laendle', 'Industriegebiet "Ländle", Waldachtal', 48.49303, 8.60092, { label: 'Salzstetten (Waldachtal)' }),
];
// Accepted lists: RC = NEU (see const)  + https://awb-fds.de/abfall-entsorgen/abgabestellen/recyclingcenter/ ; RS = RS_PAGE ; EA = EA.
