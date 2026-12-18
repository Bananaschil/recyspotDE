import { H, X, L, R, A } from '../lib.mjs';
// GAB Umweltservice (Gesellschaft für Abfallwirtschaft und Abfallbehandlung mbH) runs the Recyclinghöfe of Kreis Pinneberg and Kreis Steinburg.
// Coordinates from the Google Maps "Navigieren" links on each official page.
const base = 'https://www.gab-umweltservice.de/recyclinghoefe/';
const hol = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
const op = 'GAB Umweltservice';

// --- Kreis Pinneberg ---
const piFeesUrl = 'https://www.gab-umweltservice.de/wp-content/uploads/2025/12/Preistabelle-Kreis-Pinneberg-0126.pdf';
const pi = {
  kreis: '01056', operator: op, appointment: 'none',
  access: 'Für Privatpersonen aus dem Kreis Pinneberg (Fahrzeuge bis 3,5 t); private Mengen und gewerbliche Kleinmengen aus dem Kreis.',
  phone: '04120 / 709-0', exceptions: hol, fees_source_url: piFeesUrl,
  hours_note: 'An allen Feiertagen sowie Karsamstag, Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-03-27': 0 }),
  holidays: 'closed', fees_year: 2026, accepts_source_url: piFeesUrl, none: ['payment'], checked_at: '2026-12-18',
};
const piAcc = {
  'grof-restafval': 'kostenfrei (max. 5 m³ pro Anlieferung, max. 4x pro Jahr)', elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei', glas: 'Behälterglas, kostenfrei', papier: 'kostenfrei', cd: 'kostenfrei',
  restafval: '€ 4,50 bis 100 l … € 27,00 bis 900 l', banden: 'Pkw € 12,50 Pauschale bis 4 Stück',
  puin: 'mineralisch € 45,00 pro 0,5 m³; € 90,00 pro m³', 'bouw-sloopafval': '€ 12,70 bis 100 l … € 114,30 bis 900 l',
  tuinafval: 'ohne Erdanhaftung € 2,00 bis 100 l … € 12,00 bis 900 l', boomstronken: 'mit Erdanhaftung/Stubben € 3,00 bis 100 l … € 33,00 bis 900 l',
};
const piFree = { item: 'Sperrmüll, Elektroaltgeräte, Papier/Pappe, Glas, CDs/DVDs', price: 'kostenlos' };
const piRest = { item: 'Restmüll', price: '€ 4,50 bis 100 l; € 9,00 bis 300 l; € 18,00 bis 600 l; € 27,00 bis 900 l' };
const piBau = { item: 'Bauabfälle', price: '€ 12,70 bis 100 l; € 38,10 bis 300 l; € 76,20 bis 600 l; € 114,30 bis 900 l' };
const piSchutt = { item: 'Bauschutt (mineralisch)', price: '€ 45,00 pro 0,5 m³; € 90,00 pro m³' };
const piReifen = { item: 'Pkw-Reifen', price: '€ 12,50 Pauschale bis 4 Stück' };
const piGruen = { item: 'Grünabfälle ohne Erdanhaftung', price: '€ 2,00 bis 100 l; € 6,00 bis 300 l; € 9,00 bis 600 l; € 12,00 bis 900 l' };

// --- Kreis Steinburg ---
const stFeesUrl = 'https://www.gab-umweltservice.de/wp-content/uploads/2025/04/Preistabelle_Kreis-Steinburg_0425.pdf';
const st = {
  kreis: '01061', operator: op, appointment: 'none', exceptions: hol, fees_source_url: stFeesUrl,
  access: 'Für Privat- und Gewerbekunden aus dem Kreis Steinburg.', holidays: 'closed', accepts_source_url: stFeesUrl, none: ['payment'], checked_at: '2026-12-18',
  limits: 'Sperrmüll bis 1 m³ kostenlos (bei mehr als 1 m³ Gebühr ab dem ersten m³).', hazardous: false,
  hours_note: 'An allen Feiertagen sowie Heiligabend und Silvester geschlossen.',
  fees: [
    { item: 'Sperrmüll bis 1 m³', price: 'kostenlos (bei mehr als 1 m³: € 48,00 pro m³ ab dem ersten m³)' },
    { item: 'Elektroschrott, Metalle, Papier/Pappe, Altkleider, Batterien, Leuchtstoffröhren', price: 'kostenlos' },
    { item: 'Gemischte Abfälle', price: '€ 5,00 bis 100 l; € 60,00 pro m³' },
    { item: 'Bauschutt mit Fremdstoffanteil', price: '€ 15,00 bis 100 l; € 160,00 pro m³' },
    { item: 'Bauschutt unbelastet', price: '€ 10,00 bis 100 l; € 80,00 pro m³' },
    { item: 'Grünabfall', price: '€ 2,00 bis 100 l; € 14,00 pro m³' },
    { item: 'Altholz A3', price: '€ 5,00 bis 100 l; € 40,00 pro m³' },
    { item: 'Autoreifen', price: '€ 7,00 pro Stück' },
    { item: 'Baustoffe auf Gipsbasis, Leichtbausteine, Fliesen/Keramik/Glas, Boden unbelastet', price: '€ 10,00 bis 100 l; € 80,00 pro m³' },
    { item: 'Hartkunststoffe', price: '€ 5,00 bis 100 l; € 40,00 pro m³' },
    { item: 'Kunststofffolien', price: '€ 8,00 pro m³' },
    { item: 'Altholz A4', price: '€ 8,00 bis 100 l; € 60,00 pro m³' },
    { item: 'Stubben', price: '€ 48,00 pro m³' },
    { item: 'Asbestzement (in Big Bags)', price: '€ 15,00 bis 100 l; € 120,00 pro m³ bis 2 m³ (nur Hohenlockstedt, Itzehoe)' },
    { item: 'Faserdämmstoffe (staubdicht verpackt)', price: '€ 15,00 bis 100 l; € 128,00 pro m³ bis 2 m³ (nur Hohenlockstedt, Itzehoe)' },
    { item: 'Dachpappe', price: '€ 15,00 bis 100 l; € 280,00 pro m³' },
    { item: 'Aktenvernichtung', price: '€ 4,00 pro Stück' },
  ],
};
const stAccAll = {
  'grof-restafval': 'bis 1 m³ kostenlos, sonst € 48,00 pro m³', textiel: 'kostenlos', elektrisch: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', batterijen: 'kostenlos', lampen: 'kostenlos', cd: 'ohne Hülle, kostenlos', cartridges: 'kostenlos',
  restafval: 'gemischte Abfälle € 5,00 bis 100 l; € 60,00 pro m³', banden: '€ 7,00 pro Stück',
  puin: 'unbelastet € 10,00 bis 100 l, € 80,00 pro m³', 'bouw-sloopafval': 'Bauschutt mit Fremdstoffanteil € 15,00 bis 100 l; € 160,00 pro m³', gips: '€ 10,00 bis 100 l; € 80,00 pro m³',
  grond: 'unbelastet € 10,00 bis 100 l; € 80,00 pro m³', tuinafval: '€ 2,00 bis 100 l; € 14,00 pro m³', boomstronken: '€ 48,00 pro m³',
  'harde-kunststof': '€ 5,00 bis 100 l; € 40,00 pro m³', folie: '€ 8,00 pro m³', hout: 'A3 € 5,00 bis 100 l; € 40,00 pro m³', 'c-hout': 'A4 € 8,00 bis 100 l; € 60,00 pro m³',
  asbest: 'in Big Bags, € 15,00 bis 100 l', mineralwolle: 'staubdicht verpackt, € 15,00 bis 100 l', dakleer: '€ 15,00 bis 100 l; € 280,00 pro m³',
};
const stAccSmall = { accepts: A(Object.fromEntries(Object.entries(stAccAll).filter(([k]) => k !== 'grond'))), not_accepted: ['grond'] };
const maex = 'Digitaler Self-Service: mit der MAEX-App außerhalb der Öffnungszeiten (gebuchte 10-Minuten-Zeitfenster, 6:00-22:00 Uhr) Sperrmüll, Metall, Glas, Papier, Textilien und Kleinelektro abgeben.';
const satAlt = (sat) => [
  { label: 'April (jeden Samstag)', hours: sat, period: { from: '04-01', to: '04-30' } },
  { label: 'Oktober (jeden Samstag)', hours: sat, period: { from: '10-01', to: '10-31' } },
];
// Outside April/October: Saturday only in even or odd calendar weeks.
const satWeeks = (weeks) => [
  R('sa 08:00-14:00', { weeks, period: { from: '11-01', to: '03-31' } }),
  R('sa 08:00-14:00', { weeks, period: { from: '05-01', to: '09-30' } }),
];

export default [
  L({ ...pi, city: 'Tornesch', district: 'Ahrenlohe', site: 'ahrenlohe', name: 'Recyclinghof Tornesch-Ahrenlohe',
    address: 'Hasenkamp 15, 25436 Tornesch-Ahrenlohe', hours: H('mo-mi,fr 07:30-16:30; do 07:30-18:00; sa 08:00-13:00'),
    fees: [piFree, { item: 'Schadstoffe (Lacke, Farben, Spraydosen; max. 30 kg)', price: 'kostenlos' }, piRest, piBau, piSchutt, piGruen, piReifen,
      { item: 'Asbestzement', price: '€ 16,50 pro 100 l; € 165,00 pro m³' }],
    accepts: A({ ...piAcc, asbest: 'nur staubdicht in Gewebesäcken, € 16,50 pro 100 l', mineralwolle: 'staubdicht verpackt, € 5,00 pro 100 l', dakleer: 'Teerpappe € 29,00 pro 100 l', kca: 'max. 30 kg je Anlieferung, kostenfrei', altolie: '€ 0,50 pro Liter (max. 30 kg)' }),
    not_accepted: ['pmd'],
    limits: 'Sperrmüll max. 5 m³ pro Anlieferung und max. 4x pro Jahr.', hazardous: true,
    notes: ['Einziger GAB-Hof im Kreis Pinneberg für Schadstoffe, Asbestzement, Dämmmaterial, Teerpappe und Altöl.'],
    lat: 53.7058987, lng: 9.7747756, source_url: base + 'recyclinghof-tornesch/' }),
  L({ ...pi, city: 'Quickborn', site: 'guettloh', name: 'Wertstoffannahme Quickborn',
    address: 'Güttloh 1-5, 25451 Quickborn', hours: H('mo,mi,fr 14:00-18:00; di,do 09:00-13:00; sa 09:00-12:00'),
    accepts: A({ 'grof-restafval': 'nur Kleinstmengen unter 1 m³', elektrisch: 'nur Kleinstgeräte, keine Bildschirme', glas: 'kostenfrei', papier: 'kostenfrei', cd: 'kostenfrei', tuinafval: 'nur Kleinstmengen (z. B. ein Sack)' }),
    not_accepted: ['restafval', 'puin', 'bouw-sloopafval', 'pmd'], hazardous: false,
    fees: [piFree], limits: 'Sperrmüll nur Kleinstmengen unter 1 m³; Elektrogeräte nur Kleinstgeräte (keine Bildschirme); Grünabfälle nur Kleinstmengen.',
    notes: ['Kein Restmüll, kein Bauschutt, keine Bauabfälle.', 'Am Wochenende und bei gutem Wetter Wartezeit einplanen.'],
    lat: 53.7214073, lng: 9.9010671, source_url: base + 'wertstoffannahme-quickborn/' }),
  L({ ...pi, city: 'Wedel', site: 'kronskamp', name: 'Recyclinghof Wedel',
    address: 'Kronskamp 107, 22880 Wedel', hours: H('mo-fr 08:00-16:30; sa 08:00-13:00'),
    fees: [piFree, piRest, { ...piBau, item: 'Bauabfälle (nur Steine, Fliesen/Keramik, Rigips, Altholz)' }, piSchutt, piReifen],
    accepts: A({ ...Object.fromEntries(Object.entries(piAcc).filter(([k]) => !['tuinafval', 'boomstronken'].includes(k))), 'bouw-sloopafval': 'nur Steine, Fliesen/Keramik, Rigips und Altholz' }),
    not_accepted: ['tuinafval', 'pmd', 'kca', 'asbest'], hazardous: false,
    limits: 'Sperrmüll max. 5 m³ pro Anlieferung und max. 4x pro Jahr.',
    notes: ['Keine Grünabfälle.'],
    lat: 53.5823163, lng: 9.7281668, source_url: base + 'recyclinghof-wedel/', checked_at: '2026-12-18' }),

  L({ ...st, city: 'Hohenlockstedt', site: 'hungriger-wolf', name: 'Recyclinghof Hohenlockstedt',
    address: 'Hungriger Wolf 100, 25551 Hohenlockstedt', phone: '04826 / 86 86 814', hours: H('mo-fr 08:00-17:00; sa 08:00-14:00'), accepts: A(stAccAll),
    lat: 53.9802759, lng: 9.570819, source_url: base + 'recyclinghof-hohenlockstedt/' }),
  L({ ...st, city: 'Itzehoe', site: 'carl-zeiss-strasse', name: 'Recyclinghof Itzehoe',
    address: 'Carl-Zeiss-Straße 6, 25524 Itzehoe', phone: '04821 / 40 84 350', hours: H('mo-fr 08:00-17:00; sa 08:00-14:00'), accepts: A(stAccAll),
    lat: 53.9222453, lng: 9.5050352, source_url: base + 'recyclinghof-itzehoe/' }),
  L({ ...st, city: 'Glückstadt', site: 'schmiedestrasse', name: 'Recyclinghof Glückstadt',
    address: 'Schmiedestraße 8, 25348 Glückstadt', phone: '04124 / 60 43 85', hours: H('do,fr 08:00-17:00'), ...stAccSmall,
    alt_hours: satAlt(H('do,fr 08:00-17:00; sa 08:00-14:00')), rules: satWeeks('even'),
    hours_note: 'Samstags 8:00-14:00 Uhr nur in geraden Kalenderwochen (April und Oktober jeden Samstag). An allen Feiertagen sowie Heiligabend und Silvester geschlossen.',
    notes: [maex], lat: 53.77448, lng: 9.43998, source_url: base + 'recyclinghof-glueckstadt/' }),
  L({ ...st, city: 'Kellinghusen', site: 'kleiner-kamp', name: 'Recyclinghof Kellinghusen',
    address: 'Kleiner Kamp 2, 25548 Kellinghusen', phone: '04822 / 36 07 22', hours: H('di,mi 08:00-17:00'), ...stAccSmall,
    alt_hours: satAlt(H('di,mi 08:00-17:00; sa 08:00-14:00')), rules: satWeeks('odd'),
    hours_note: 'Samstags 8:00-14:00 Uhr nur in ungeraden Kalenderwochen (April und Oktober jeden Samstag). An allen Feiertagen sowie Heiligabend und Silvester geschlossen.',
    notes: [maex], source_url: base + 'recyclinghof-kellinghusen/',
    checked_at: '2026-12-18' }),
];
