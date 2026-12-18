import { H, L, X, A } from '../lib.mjs';
// Landkreis Miesbach: 18 Wertstoffhöfe of the VIVO Kommunalunternehmen (all Gemeinden except Tegernsee; Schliersee and Warngau have two).
// Each Gemeinde page on vivowarngau.de/<Gemeinde> has a "Wertstoffhof" block with hours, address and phone.
// Closures 24.12./31.12. on every page; Faschingsdienstag (09.02.2027) only where the page says so.
const op = 'VIVO Kommunalunternehmen für Abfall-Vermeidung, Information und Verwertung im Oberland';
const base = 'https://www.vivowarngau.de/';
const XMAS = { '2026-12-24': 0, '2026-12-31': 0 };
const FASCHING = { ...XMAS, '2027-02-09': 0 };
const WINTER = { wintertime: true, offset_days: 0 };
const w = (city, page, name, address, phone, hours, closures, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09182', city, site: page.toLowerCase(), name, operator: op,
  address, phone, appointment: 'none', hours: H(hours),
  exceptions: X(closures), exceptions_source_url: base + page,
  source_url: base + page, ...extra,
});
const LIST = [
  w('Bad Wiessee', 'Bad-Wiessee', 'Wertstoffhof Bad Wiessee', 'Rohbognerweg 17, 83707 Bad Wiessee', '08022 986362', 'mo 07:00-12:30; mi 12:00-18:00; do 07:00-12:30; fr 12:00-18:00; sa 07:00-13:00', XMAS),
  w('Bayrischzell', 'Bayrischzell', 'Wertstoffhof Bayrischzell', 'Alpenstraße 68, 83735 Bayrischzell', '08023 1383', 'mi 14:00-18:00; fr 14:00-17:00; sa 08:00-13:00', XMAS),
  w('Fischbachau', 'Fischbachau', 'Wertstoffhof Fischbachau', 'Sandbichl 31 a, 83730 Fischbachau', '01520 7855296', 'mo 08:00-12:00; mi 13:00-18:00; fr 13:00-18:00; sa 08:00-13:00', XMAS),
  w('Gmund am Tegernsee', 'Gmund', 'Wertstoffhof Gmund', 'Finsterwalder Straße 32, 83703 Gmund', '08022 76589', 'di 09:00-12:30; do-fr 09:00-12:30,14:00-18:00; sa 09:00-13:00', FASCHING),
  w('Hausham', 'Hausham', 'Wertstoffhof Hausham', 'Am Brenten, 83734 Hausham', '08026 922671', 'mo-fr 08:00-12:00,13:00-16:30; sa 08:00-13:00', FASCHING),
  w('Holzkirchen', 'Holzkirchen', 'Wertstoffhof Holzkirchen', 'Thanner Straße (gegenüber Haus 12), 83607 Holzkirchen', '08024 8636', 'mo-di 08:00-12:00,13:00-17:00; do 08:00-12:00,13:00-17:00; fr 08:00-12:00,13:00-18:00; sa 08:00-13:00', FASCHING),
  w('Irschenberg', 'Irschenberg', 'Wertstoffhof Irschenberg', 'Buchbichl - Sperlasberg, 83737 Irschenberg', '01520 7275783', 'mo 09:00-12:00; mi 16:00-18:00; fr 15:00-18:00; sa 09:00-12:00', XMAS),
  w('Kreuth', 'Kreuth', 'Wertstoffhof Kreuth', 'Im Steinbruch 4 (gegenüber Brunnbichl), 83708 Kreuth', '08029 327', 'di-mi 13:00-18:00; fr 08:00-12:00,13:00-18:00; sa 08:00-13:00', FASCHING),
  w('Miesbach', 'Miesbach', 'Wertstoffhof Miesbach', 'Birkenstraße 46, 83714 Miesbach', '08025 999605', 'di-do 08:00-17:00; fr 08:00-18:00; sa 08:00-13:00', FASCHING),
  w('Otterfing', 'Otterfing', 'Wertstoffhof Otterfing', 'Argeter Weg 17, 83624 Otterfing', '08024 49644', 'mi 09:00-12:00,13:00-17:00; do 09:00-12:00,14:00-18:00; fr 09:00-12:00,13:00-17:00; sa 08:00-13:00', XMAS),
  w('Rottach-Egern', 'Rottach-Egern', 'Wertstoffhof Rottach-Egern', 'Feichterweg 6, 83700 Rottach-Egern', '08022 67840', 'mo 08:00-12:00,13:00-18:00; mi 08:00-12:00,13:00-18:00; do 13:00-18:00; fr 08:00-12:00,13:00-18:00; sa 08:00-13:00', XMAS),
  w('Schliersee', 'Schliersee', 'Wertstoffhof Schliersee', 'Bahnhofstraße 15 a, 83727 Schliersee', '08026 94752', 'mo 08:00-12:00; mi 15:00-18:00; fr 13:00-17:00; sa 09:00-13:00', XMAS),
  w('Schliersee', 'Schliersee', 'Wertstoffhof Neuhaus', 'Wendelsteinstraße 8, 83727 Schliersee', '0171 7316291', 'di 08:00-13:00,14:00-18:00; do 08:00-13:00; fr 08:00-13:00,14:00-18:00; sa 08:00-13:00', FASCHING,
    { site: 'neuhaus', district: 'Neuhaus' }),
  w('Valley', 'Valley', 'Wertstoffhof Valley', 'Am Höllgraben 2, 83626 Valley', '0151 17753941', 'di 14:00-18:00; fr 14:00-18:00; sa 09:00-13:00', FASCHING,
    { alt_hours: [{ label: 'Winterzeit', hours: H('di 14:00-17:00; fr 14:00-17:00; sa 09:00-13:00'), period: WINTER }] }),
  w('Waakirchen', 'Waakirchen', 'Wertstoffhof Hauserdörfl', 'Moosrainerweg 35, Hauserdörfl', '08021 8943', 'mo 14:00-18:00; di 14:00-19:00; mi 08:00-12:00,14:00-18:00; fr 14:00-18:00; sa 07:30-13:00', FASCHING,
    { district: 'Hauserdörfl', alt_hours: [{ label: 'Winterzeit', hours: H('mo-di 14:00-18:00; mi 08:00-12:00,14:00-18:00; fr 14:00-18:00; sa 07:30-13:00'), period: WINTER }] }),
  w('Warngau', 'Warngau', 'Wertstoffhof im Wertstoffzentrum Warngau', 'Valleyer Straße 60, 83627 Warngau', '08024 9038-38', 'di-fr 08:00-16:30; sa 08:00-13:00', FASCHING,
    { hazardous: true, notes: ['Problemmüllannahme (besonders gefährliche Problemstoffe) nur mittwochs 08:00–12:30 Uhr im Wertstoffzentrum; dort auch Flohmarkt.'] }),
  w('Warngau', 'Warngau', 'Wertstoffhof Wall', 'Lehner 1, 83627 Warngau', '08025 4754', 'di 13:00-16:30; fr 13:00-17:00; sa 08:00-13:00', FASCHING,
    { site: 'wall', district: 'Wall' }),
  w('Weyarn', 'Weyarn', 'Wertstoffhof Weyarn', 'Brucker Feld 1, 83629 Weyarn', '0171 4455981', 'mo 08:00-12:00; do-fr 14:00-18:00; sa 09:00-13:00', XMAS),
];
// Gemeinde Tegernsee has no own Wertstoffhof (vivowarngau.de/Tegernsee points to the nearest ones).
// Round 8 (2026-12-18): accepted items per Hof from the "Entsorgungsmöglichkeiten" list in each Hof block on the VIVO Gemeinde page;
// prices and weekly limits from the same list (identical for all Höfe that take the item).
const KEYS = {
  'Wertstoffhof Bad Wiessee': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'banden', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Bayrischzell': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Fischbachau': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Gmund': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Hausham': ['glas', 'hout', 'c-hout', 'textiel', 'metaal', 'papier', 'banden', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'vlakglas', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Holzkirchen': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Irschenberg': ['glas', 'hout', 'textiel', 'papier', 'tuinafval', 'pmd', 'grof-restafval'],
  'Wertstoffhof Kreuth': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Miesbach': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'vlakglas', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Otterfing': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Rottach-Egern': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'banden', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'vlakglas', 'folie', 'tuinafval', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Schliersee': ['glas', 'textiel', 'metaal', 'papier', 'frituurvet', 'cd', 'folie', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Neuhaus': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Valley': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Hauserdörfl': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof im Wertstoffzentrum Warngau': ['glas', 'hout', 'c-hout', 'textiel', 'metaal', 'papier', 'banden', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'vlakglas', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Wall': ['glas', 'textiel', 'metaal', 'papier', 'frituurvet', 'cd', 'folie', 'pmd', 'kurk', 'grof-restafval', 'piepschuim'],
  'Wertstoffhof Weyarn': ['glas', 'hout', 'textiel', 'metaal', 'papier', 'frituurvet', 'puin', 'cd', 'elektrisch', 'koel-vries', 'lampen', 'vlakglas', 'folie', 'tuinafval', 'harde-kunststof', 'pmd', 'kurk', 'kca', 'batterijen', 'grof-restafval', 'piepschuim'],
};
const VAL = {
  hout: 'nur Holz aus dem Innenbereich; je angefangene ½ m³ € 7,50, Kleinmenge bis 100 Liter € 2,00; max. 2 m³ pro Woche',
  'c-hout': 'Holz aus dem Außenbereich; je angefangene ½ m³ € 15,00, Kleinmenge bis 50 Liter € 2,50',
  'grof-restafval': 'nicht verwertbarer Sperrmüll; je angefangene ½ m³ € 15,00, Kleinmenge bis 50 Liter € 2,50; max. 2 m³ pro Woche',
  puin: 'nur saubere mineralische Stoffe aus Haushalten; max. 1 m³ pro Woche', tuinafval: 'max. 1 m³ pro Woche', metaal: 'max. 2 m³ pro Woche',
  banden: 'Pkw-Reifen mit oder ohne Felge, € 4,80 pro Stück', vlakglas: 'je angefangene ¼ m³ € 10,00, Kleinmenge bis 50 Liter € 2,50',
  glas: 'nur Behälterglas, farbsortiert', kca: 'weniger gefährliche Problemstoffe in Haushaltsmengen kostenlos', batterijen: 'Haushaltsbatterien',
  elektrisch: 'aus Haushalten; keine Nachtspeicheröfen', piepschuim: 'nur saubere weiße Styroporverpackungen', folie: 'größer als DIN A4', cd: 'ohne Hülle',
};
const FEES = {
  hout: { item: 'Altholz aus dem Innenbereich', price: 'je angefangene ½ m³ € 7,50; bis 100 Liter € 2,00' },
  'c-hout': { item: 'Altholz aus dem Außenbereich', price: 'je angefangene ½ m³ € 15,00; bis 50 Liter € 2,50; Einzelstücke € 2,50–10,00' },
  'grof-restafval': { item: 'Sperrmüll (nicht verwertbar)', price: 'je angefangene ½ m³ € 15,00; bis 50 Liter € 2,50; Einzelstücke groß € 10,00, mittel € 5,00, klein € 2,50' },
  banden: { item: 'Altreifen Pkw (mit/ohne Felge)', price: '€ 4,80 pro Stück' },
  vlakglas: { item: 'Flachglas', price: 'je angefangene ¼ m³ € 10,00; bis 50 Liter € 2,50' },
  frituurvet: { item: 'Pfand Öli-Sammelbehälter', price: '€ 1,00' },
};
export default LIST.map((r) => {
  const ks = KEYS[r.name];
  if (!ks) throw new Error('no accepts for ' + r.name);
  const fees = ks.filter((k) => FEES[k]).map((k) => FEES[k]);
  if (r.name === 'Wertstoffhof im Wertstoffzentrum Warngau') fees.push({ item: 'Kaminsteine', price: 'je ½ m³ € 140,00; bis 10 Liter € 3,00' });
  const lim = [ks.some((k) => ['hout', 'metaal', 'grof-restafval'].includes(k)) && 'Altholz, Altmetall und Sperrmüll je max. 2 m³ pro Woche', ks.some((k) => ['puin', 'tuinafval'].includes(k)) && 'Bauschutt und Grüngut je max. 1 m³ pro Woche'].filter(Boolean);
  return { ...r, accepts: A(Object.fromEntries(ks.map((k) => [k, VAL[k] || '']))), accepts_source_url: r.source_url, fees, fees_source_url: r.source_url,
    ...(lim.length ? { limits: lim.join('; ') + '.' } : {}),
    none: [...(lim.length ? [] : ['limits']), 'payment', 'access', 'holidays'], checked_at: '2026-12-18' };
});
