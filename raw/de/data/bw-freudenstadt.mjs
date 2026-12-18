import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Freudenstadt (Abfallwirtschaftsbetrieb, AWB): Entsorgungsanlagen Bengelbruck + Rexingen, and from 01.01.2027
// 8 RecyclingCenter + 11 RecyclingStationen (split from the AWB map on "Das ist neu 2027"). Hours + coordinates from the
// AWB location servlet (OSM opening_hours; January 2027 values used) and the "Das ist neu 2027" page.
const SV = (id) => `https://awb.kreis-fds.de/WasteManagementFreudenstadt/WasteManagementServlet?SubmitAction=Entsein&InFrameMode=TRUE&prefill_serviceid=${id}`;
const NEU = 'https://awb-fds.de/abfall-entsorgen/abgabestellen/das-ist-neu-2027/';
const EA_PAGE = 'https://awb-fds.de/abfall-entsorgen/abgabestellen/entsorgungsanlagen/';
const RC_PAGE = 'https://awb-fds.de/abfall-entsorgen/abgabestellen/recyclingcenter/';
const RS_PAGE = 'https://awb-fds.de/abfall-entsorgen/abgabestellen/recyclingstationen/';
const GEB = 'https://awb-fds.de/infocenter/gebuehren/';
const BAU = 'https://awb-fds.de/abfall-entsorgen/abfall-trennen/bau-und-renovierungsabfaelle/';
const JW = 'https://awb-fds.de/news/offnungszeiten-jahreswechsel-2026-2027/';
const OP = 'Abfallwirtschaftsbetrieb Landkreis Freudenstadt';
const PHONE = '0800 9638527';
const HOL = { '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 };

// Anliefergebühren 2027 (Gebührenseite, Abschnitt "Abfallgebühren und Anliefergebühren 2027").
const EA_FEES = [
  { item: 'Wertstoffe (Glas, Papier, Hartplastik, Gelber Sack, Metall, Elektrogeräte, Batterien u. a.)', price: 'kostenlos' },
  { item: 'Grünabfälle bis 3 m³ je Anlieferung und Kalenderwoche', price: 'kostenlos' },
  { item: 'Sperrmüll und Möbelholz mit Sperrmüllgutschein (bis 3 m³)', price: 'kostenlos' },
  { item: 'Pauschalgebühr für Kleinstmengen bis 0,2 m³', price: '15,00 € je Vorgang' },
  { item: 'Pauschalgebühr für Kleinmengen bis 1 m³ und max. 200 kg', price: '35,00 € je Vorgang' },
  { item: 'Sortierter Restmüll', price: '295,00 € je Tonne' },
  { item: 'Altholz und Möbelholz', price: '100,00 € je Tonne' },
  { item: 'Grünabfälle und Landschaftspflegeabfälle (ab 3 m³)', price: '50,00 € je Tonne' },
  { item: 'Wurzelstöcke', price: '125,00 € je Tonne' },
  { item: 'Flachglas', price: '150,00 € je Tonne' },
  { item: 'Baustyropor ohne gefährliche Stoffe', price: '25,00 € je m³' },
  { item: 'Baustyropor HBCD-haltig', price: '85,00 € je m³' },
  { item: 'Bauschutt zur Verwertung', price: '45,00 € je Tonne' },
  { item: 'Nicht verwertbare Bau- und Abbruchabfälle', price: '150,00 € je Tonne' },
  { item: 'Verunreinigter Erdaushub bis Deponieklasse 2', price: '80,00 € je Tonne' },
  { item: 'Gebundenes Asbestmaterial', price: '160,00 € je Tonne' },
  { item: 'Asbesthaltige Dachpappe', price: '330,00 € je Tonne' },
  { item: 'Mineralwolle-Dämmstoff', price: '495,00 € je Tonne' },
  { item: 'Pkw- und Motorradreifen ohne / mit Felge', price: '7,00 € / 9,00 € pro Stück' },
  { item: 'Lkw- und Traktorreifen ohne / mit Felge', price: '40,00 € / 110,00 € pro Stück' },
  { item: 'Nachtspeicheröfen / unverpackte Speichersteine', price: '170,00 € / 10,00 € pro Stück' },
  { item: 'Zusätzlicher Personaleinsatz bei Selbstanlieferung', price: '51,00 € je Einsatz' },
];
const EA_ACC = {
  restafval: 'Sortierter Restmüll 295,00 € je Tonne; Kleinstmengen bis 0,2 m³ pauschal 15,00 €',
  'grof-restafval': 'Mit Sperrmüllgutschein aus dem Abfallkalender bis 3 m³ kostenlos, sonst gebührenpflichtig',
  hout: 'Altholz und Möbelholz 100,00 € je Tonne (Möbelholz mit Sperrmüllgutschein kostenlos)',
  puin: 'Bauschutt zur Verwertung 45,00 € je Tonne',
  'bouw-sloopafval': 'Nicht verwertbare Bau- und Abbruchabfälle 150,00 € je Tonne',
  grond: '',
  tuinafval: 'Bis 3 m³ je Anlieferung und Kalenderwoche kostenlos, darüber 50,00 € je Tonne',
  vlakglas: '150,00 € je Tonne',
  piepschuim: 'Baustyropor 25,00 € je m³, HBCD-haltig 85,00 € je m³',
  banden: 'Nur Pkw- und Lkw-Reifen; Pkw 7,00 € ohne bzw. 9,00 € mit Felge',
  glas: 'kostenlos',
  papier: 'kostenlos',
  'harde-kunststof': 'kostenlos',
  pmd: 'kostenlos',
  metaal: 'kostenlos',
  elektrisch: 'kostenlos, inkl. Leuchten',
  'koel-vries': 'kostenlos',
  textiel: 'kostenlos',
  batterijen: 'Haushalts- und Gerätebatterien und Akkus kostenlos',
  cd: 'kostenlos',
  kurk: 'kostenlos',
  frituurvet: 'kostenlos',
  cartridges: 'kostenlos',
};
const EA_ONLY_BENGELBRUCK = {
  'c-hout': 'Altholz A IV nur nach vorheriger Terminabstimmung',
  asbest: '160,00 € je Tonne; nur nach vorheriger Terminabstimmung',
  dakleer: 'Asbesthaltige Dachpappe 330,00 € je Tonne',
  mineralwolle: '495,00 € je Tonne; nur nach vorheriger Terminabstimmung',
  boomstronken: '125,00 € je Tonne',
  zonnepanelen: 'kostenlos; ab fünf Modulen vorherige Anmeldung',
};
const EA_COMMON = {
  kreis: '08237', operator: OP, phone: PHONE, appointment: 'none',
  appointment_note: 'Anlieferungen ab 4 m³ Gesamtmenge sowie Asbest, Mineralfasern, Altholz A IV und Nachtspeicheröfen nur nach Terminabstimmung per E-Mail (anlieferung@awb-fds.de).',
  appointment_url: BAU,
  access: 'Privat- und Gewerbekunden. Gewerbliche Bauschutt-Anlieferungen nur mit Anliefererklärung; mit dem Sperrmüllgutschein aus dem aktuellen Abfallkalender bis 3 m³ Sperrmüll und Möbelholz kostenlos.',
  fees: EA_FEES, fees_year: 2027, fees_source_url: GEB,
  accepts_source_url: EA_PAGE,
  limits: 'Grünabfälle bis 3 m³ je Anlieferung und Kalenderwoche kostenlos; Anlieferungen ab 4 m³ nur nach Terminabstimmung; über 20 t Sonderregelung.',
  payment: 'Bar oder EC-Karte.',
  none: ['holidays'],
  exceptions_source_url: JW,
  checked_at: '2026-12-18',
};

const RC_NOTES = [
  'Angenommen: Gartenabfälle (max. 1 m³ je Woche gebührenfrei), Papier/Pappe, Glas, Gelber Sack, Metallschrott, Hartplastik, Altkleider, CDs, Toner, Korken, Speiseöle, Elektro-Kleingeräte bis 50 cm, Batterien, Leuchten.',
  'Kein Restmüll, Sperrmüll, Bauschutt, Altholz und keine Schadstoffe.',
];
const RS_NOTES = [
  'Angenommen: Gartenabfälle (max. 1 m³ je Woche gebührenfrei), Papier (max. 0,5 m³ je Woche), Glas, Gelber Sack, Metallschrott, Hartplastik, Altkleider, CDs, Toner, Korken, Speiseöle.',
  'Keine Elektrogeräte, Batterien und Leuchten (ab 2027), kein Restmüll, Sperrmüll, Bauschutt, Altholz und keine Schadstoffe.',
];
const RC_ACC = A({
  glas: 'kostenlos', cd: '', papier: '', 'harde-kunststof': 'kostenlos', pmd: 'max. 3 Säcke pro Woche', metaal: '',
  tuinafval: 'kostenlos, max. 1 m³ je Anlieferung und Kalenderwoche', elektrisch: 'Geräte bis 50 cm bzw. 50 Zoll, inkl. Leuchten',
  textiel: '', batterijen: 'Haushalts- und Gerätebatterien und Akkus bis 500 g', kurk: '', frituurvet: '', cartridges: '',
});
const RS_ACC = A({
  glas: '', papier: 'max. 0,5 m³ je Anlieferung und Woche', 'harde-kunststof': 'kostenlos', pmd: 'max. 100 l je Anlieferung und Woche',
  metaal: '', tuinafval: 'kostenlos, max. 1 m³ je Anlieferung und Kalenderwoche', textiel: '', cd: '', cartridges: '', kurk: '', frituurvet: '',
});
const NOT_BOTH = ['restafval', 'gft', 'puin', 'hout', 'grof-restafval', 'kca'];
const site = (kind, id, city, slug, address, lat, lng, o = {}) => L({
  kreis: '08237', city, site: slug,
  name: `${kind === 'RC' ? 'RecyclingCenter' : 'RecyclingStation'} ${o.label || city}`,
  operator: OP, address, phone: PHONE,
  hours: H('fr 14:00-17:00; sa 09:00-13:00'),
  appointment: 'none',
  hours_note: 'Zeiten ab 01.01.2027; bis 19.12.2026 noch Fr 13:00–17:00 und Sa 09:00–12:00 Uhr. Nach dem Jahreswechsel wieder ab 08.01.2027 geöffnet.',
  exceptions: X(HOL), exceptions_source_url: JW,
  notes: kind === 'RC' ? RC_NOTES : RS_NOTES,
  accepts: kind === 'RC' ? RC_ACC : RS_ACC,
  not_accepted: kind === 'RC' ? [...NOT_BOTH, 'vlakglas'] : [...NOT_BOTH, 'elektrisch', 'batterijen'],
  accepts_source_url: kind === 'RC' ? RC_PAGE : RS_PAGE,
  fees: [{ item: 'Gartenabfälle (bis 1 m³ je Woche), Hartplastik und die übrigen angenommenen Wertstoffe', price: 'kostenlos' }],
  fees_source_url: NEU,
  limits: kind === 'RC'
    ? 'Gartenabfälle max. 1 m³ je Anlieferung und Kalenderwoche; Gelber Sack max. 3 Säcke pro Woche; Elektrogeräte bis 50 cm; Batterien und Akkus bis 500 g.'
    : 'Gartenabfälle max. 1 m³ je Anlieferung und Kalenderwoche; Altpapier max. 0,5 m³ und Gelber Sack max. 100 l je Anlieferung und Woche.',
  hazardous: false,
  none: ['payment', 'access', 'holidays'],
  checked_at: '2026-12-18',
  lat, lng,
  ...(o.district ? { district: o.district } : {}),
  source_url: SV(id),
});
const EXTRA = (dates) => [R('09:00-12:30,14:00-16:00', { dates, label: 'Zusätzliche Öffnung zwischen den Jahren' })];
export default [
  L({
    ...EA_COMMON,
    city: 'Freudenstadt', site: 'bengelbruck', name: 'Entsorgungsanlage Bengelbruck',
    address: 'An der B 294 (zwischen Freudenstadt und Seewald-Besenfeld), 72250 Freudenstadt',
    hours: H('mo,do 09:00-12:30,14:00-16:00; fr 09:00-12:30,14:00-17:00; sa 09:00-14:00'),
    rules: EXTRA(['2026-12-22', '2026-12-29', '2027-01-05']),
    hours_note: 'Zwischen den Jahren zusätzlich geöffnet am 22.12., 29.12.2026 und 05.01.2027 (9:00–12:30, 14:00–16:00 Uhr). Am 24., 25., 26. und 31.12. sowie 1., 2. und 6.1. geschlossen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, ...HOL }),
    accepts: A({ ...EA_ACC, ...EA_ONLY_BENGELBRUCK }),
    notes: [
      'Nur hier: Altholz A IV, Asbest, KMF, Nachtspeicheröfen, Wurzelstöcke, belasteter Bodenaushub, PV-Module.',
      'Mit dem Sperrmüllgutschein aus dem Abfallkalender bis 3 m³ Sperrmüll und Möbelholz kostenlos.',
    ],
    lat: 48.5274, lng: 8.42965,
    source_url: SV('2352743001'),
  }),
  L({
    ...EA_COMMON,
    city: 'Horb am Neckar', district: 'Rexingen', site: 'rexingen', name: 'Entsorgungsanlage Rexingen',
    address: 'Zwischen Rexingen und Horb am Neckar, südlich der L 370, 72160 Horb am Neckar',
    hours: H('di 09:00-12:30,14:00-16:00; fr 09:00-12:30,14:00-17:00; sa 09:00-14:00'),
    rules: EXTRA(['2026-12-21', '2026-12-28', '2027-01-04']),
    hours_note: 'Zwischen den Jahren zusätzlich geöffnet am 21.12., 28.12.2026 und 04.01.2027 (9:00–12:30, 14:00–16:00 Uhr). Am 24., 25., 26. und 31.12. sowie 1., 2. und 6.1. geschlossen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, ...HOL }),
    accepts: A(EA_ACC),
    not_accepted: ['c-hout', 'asbest', 'mineralwolle', 'boomstronken', 'zonnepanelen', 'kca'],
    accepts_source_url: BAU,
    hazardous: false,
    notes: [
      'Angenommen werden Bauschutt, Restabfälle, Wertstoffe sowie Holz der Klassen A I bis A III. Keine Schad- und Problemstoffe.',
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
