import { H, X, L } from '../lib.mjs';
const base = 'https://www.avl-ludwigsburg.de/privatkunden/annahmestellen/wertstoffhoefe/';
const common = {
  kreis: '08118', operator: 'AVL Abfallverwertungsgesellschaft des Landkreises Ludwigsburg mbH', appointment: 'none', phone: '07141 / 6890 900',
  access: 'Für Privathaushalte aus dem Landkreis Ludwigsburg. Kleingewerbe aus dem Landkreis teilweise zugelassen, mit eigenen Regeln und Preisen.',
  limits: 'Nur Fahrzeuge bis max. 3,5 t.',
  fees_source_url: 'https://www.avl-ludwigsburg.de/fileadmin/Files/Infoblaetter_Privatkunden/AVL-Preisliste-Privatkunden_2026_-_ab_01.02.26.pdf',
  notes: [
    'Restsperrmüll und Kunststoffe mit Wertstoffhof-Karte, ggf. gebührenpflichtig.',
    'Gebührenpflichtig u. a. Außenholz, Renovierungsholz, Renovierungsrestmüll, Bauschutt und Autoreifen.',
    'Kostenlos u. a. Altmetall, Elektroaltgeräte, Papier, Glas, Verpackungsabfälle (Gelbe Tonne), Möbelholz, Alttextilien, Batterien, Lampen.',
  ],
};
const std = (closed) => H(['mo', 'di', 'mi', 'do', 'fr'].filter((d) => d !== closed).join(',') + ' 08:45-12:30,13:30-17:00; sa 08:45-13:00');
const hof = (slug, r, ex) => L({ ...common, ...r, source_url: base + slug + '/', exceptions: X(ex), exceptions_source_url: base + slug + '/' });
const xmas = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 };
export default [
  hof('asperg', { city: 'Asperg', site: 'lehenfeld', name: 'Wertstoffhof LEHENFELD Plus', address: 'Lehenfeld 20, 71679 Asperg', hours: std('mi'), lat: 48.91921, lng: 9.1334615 },
    { '2026-12-15': '12:30', ...xmas, '2026-12-23': 0, '2026-12-30': 0 }),
  hof('bietigheim-bissingen', { city: 'Bietigheim-Bissingen', site: 'ellental', name: 'Wertstoffhof ELLENTAL', address: 'Fischerpfad 21, 74321 Bietigheim-Bissingen', hours: std('do'), lat: 48.9516142, lng: 9.126155 },
    { '2026-12-15': '12:30', ...xmas }),
  hof('boennigheim', { city: 'Bönnigheim', site: 'lauffener-feld', name: 'Wertstoffhof LAUFFENER FELD Plus', address: 'Margarete-Steiff-Str. 15, 74357 Bönnigheim', hours: std('di'),
    limits: 'Nur Fahrzeuge bis max. 7,5 t (Lkw).' },
    { ...xmas }),
  hof('korntal-muenchingen', { city: 'Korntal-Münchingen', site: 'hofgut-mauer', name: 'Wertstoffhof HOFGUT MAUER', address: 'Hofgut Mauer (zwischen Schöckingen und Münchingen), Korntal-Münchingen',
    hours: H('mo 14:00-17:00; di 09:00-12:00; mi 14:00-17:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-13:00'), lat: 48.8494265, lng: 9.0630923 },
    { '2026-12-15': 0, ...xmas }),
  hof('ludwigsburg-neckarweihingen', { city: 'Ludwigsburg', district: 'Neckarweihingen', site: 'neckartal', name: 'Wertstoffhof NECKARTAL', address: 'Neckartalstraße 10, 71642 Ludwigsburg-Neckarweihingen', hours: std('do'), lat: 48.9074389, lng: 9.222132 },
    { '2026-12-15': '12:30', ...xmas }),
  hof('steinheim', { city: 'Steinheim an der Murr', site: 'bottwartal', name: 'Wertstoffhof BOTTWARTAL', address: 'Autenbachstraße 13, 71711 Steinheim a. d. Murr', hours: std('mi'), lat: 48.9646215, lng: 9.2661743 },
    { '2026-12-15': '12:30', ...xmas, '2026-12-23': 0, '2026-12-30': 0 }),
  hof('vaihingenenz-horrheim', { city: 'Vaihingen an der Enz', district: 'Horrheim', site: 'burghof', name: 'Wertstoffhof BURGHOF Plus', address: 'Auf dem Deponiegelände an der L1131, 71665 Vaihingen/Enz-Horrheim',
    hours: H('mo-fr 07:45-11:45,12:45-15:45; sa 08:45-13:00'), lat: 48.985909, lng: 8.958945,
    notes: [...common.notes, 'Nachtspeicherheizgeräte nur Mo-Fr (Fachbetriebe mit Vollmacht).', 'Asbest und Mineralwolle bis 1 m³ Mo-Fr (Mineralwolle bis 14:30 Uhr; Asbest Juni-Oktober bis 15:30, November-Mai bis 14:30 Uhr); über 1 m³ nur Di und Do bis 14:30 Uhr.'] },
    { '2026-12-15': '11:45', ...xmas }),
  hof('schwieberdingen', { city: 'Schwieberdingen', site: 'am-froschgraben', name: 'Bauwertstoffhof AM FROSCHGRABEN', address: 'An der B10, 71701 Schwieberdingen',
    hours: H('mo-fr 07:45-11:45,12:45-15:45'), lat: 48.88437, lng: 9.06029,
    notes: ['Nur Bauabfälle: Außenholz, Renovierungsholz, Altmetall aus der Renovierung, Renovierungsrestmüll (Dachbahnen bis 1 m³) und mineralische Abfälle, jeweils gebührenpflichtig.',
      'Asbest bis 1 m³ Mo-Fr (Juni-Oktober bis 15:30, November-Mai bis 14:30 Uhr), über 1 m³ nur mittwochs bis 14:30 Uhr. Mineralwolle nur bis 1 m³ und bis 14:30 Uhr.'] },
    { '2026-12-15': '11:45', '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 }),
];
