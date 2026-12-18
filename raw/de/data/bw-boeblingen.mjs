import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.awb-bb.de/start/entsorgen/wertstoffhofliste.html';
const wsh = 'https://www.awb-bb.de/start/entsorgen/Wertstoffhoefe.html';
// Fees: Abfallwirtschaftssatzung 2026 (no 2027 Satzung or fee list online on 18.12.2026); per-Hof services from the legend icons on the Wertstoffhofliste.
const satzung = 'https://www.lrabb.de/site/LRA-BB-Internet-2025/get/params_E-2145430631/25316449/Abfallwirtschaftssatzung%202026.pdf';
const common = {
  kreis: '08115', operator: 'Abfallwirtschaftsbetrieb des Landkreises Böblingen (AWB)', appointment: 'none', phone: '07031 663-1550',
  access: 'Für Privathaushalte; Gewerbe nur in haushaltsüblichen Mengen (ausgenommen Verkaufsverpackungen).',
  payment: 'Gebühren (z. B. für Bauschutt) werden über Gebührenmarken bezahlt, die vor der Anlieferung auf dem Wertstoffhof gekauft werden.',
  notes: [
    'Angenommen werden u. a. Papier und Kartonage, Glas, Dosen, Aluminium, Schrott, Kork, Alttextilien, Kunststofffolie, Kunststoffflaschen und Hartkunststoff.',
    'Elektro-Großgeräte, Schadstoffe und Altreifen nur auf einem Teil der Wertstoffhöfe (siehe Legende auf der AWB-Seite).',
  ],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: src,
  accepts_source_url: wsh,
  fees_year: 2026,
  fees_source_url: satzung,
  not_accepted: ['gasflessen', 'altolie'],
  none: ['holidays'],
  source_url: src,
  checked_at: '2026-12-18',
};
const reifen = 'Pkw- und Motorradreifen € 2,50 pro Stück; Lkw-/Mehrzweckreifen bis 20 Zoll € 15,00, über 20 bis 24 Zoll € 25,00';
// f: E = große E-Schrott-Annahme, R = Altreifen, S = Schadstoffannahme, B = Bauschutt bis 2 m³, A = Altakten (laut Legende/Satzung).
function extras(f = '') {
  const a = {
    papier: f.includes('A') ? 'auch Altakten in Ordnern' : '', glas: 'Behälterglas', metaal: 'Dosen, Aluminium und Schrott (mind. 60 % Metall); kostenlos', kurk: 'nur Flaschenkorken',
    textiel: '', folie: 'nur saubere Folie größer DIN A4', pmd: 'Kunststoffflaschen, Getränkekartons und sonstige Kunststoffverpackungen (kein Gelber Sack im Landkreis)',
    'harde-kunststof': '', piepschuim: 'nur Verpackungsstyropor', 'grof-restafval': 'kostenlos', matrassen: 'als Sperrmüll, kostenlos', tapijt: 'lose Teppiche als Sperrmüll, kostenlos',
    elektrisch: f.includes('E') ? 'Klein- und Großgeräte, kostenlos' : 'nur Kleingeräte, kostenlos', cd: '', cartridges: 'unbeschädigt, ohne Kartonverpackung',
    batterijen: 'Haushaltsbatterien, keine Autobatterien',
    puin: 'bis 30 Liter: € 1,00 je angefangene 10 Liter' + (f.includes('B') ? '; über 30 Liter bis 2 m³: € 78,00 je angefangenem m³' : ''),
  };
  if (f.includes('E')) Object.assign(a, { 'koel-vries': 'kostenlos', lampen: 'Energiesparlampen und Leuchtstoffröhren' });
  if (f.includes('R')) a.banden = reifen;
  if (f.includes('S')) Object.assign(a, { kca: 'nur Privathaushalte, kostenlos, max. 10 Liter bzw. 10 kg, in verschlossenen und beschrifteten Behältern', gips: 'max. 30 Liter, € 1,00 je 10 Liter' });
  const fees = [
    { item: 'Wertstoffe, Sperrmüll, Schrott, Elektrogeräte (Privathaushalte)', price: 'kostenlos' },
    { item: 'Bauschutt bis 30 Liter', price: '€ 1,00 je angefangene 10 Liter' },
    ...(f.includes('B') ? [{ item: 'Bauschutt über 30 Liter bis 2 m³', price: '€ 78,00 je angefangenem m³' }] : []),
    ...(f.includes('R') ? [{ item: 'Altreifen', price: reifen }] : []),
    ...(f.includes('S') ? [{ item: 'Schadstoffe (Privathaushalte)', price: 'kostenlos' }, { item: 'Gipshaltige Abfälle (max. 30 Liter)', price: '€ 1,00 je 10 Liter' },
      { item: 'Feuerlöscher', price: '€ 5,00 bis 6 kg Füllmenge; € 10,00 bis 12 kg' }] : []),
  ];
  const limits = 'Haushaltsübliche Mengen. Sperrmüllteile max. 60 kg und 2,00 × 1,20 × 0,80 m; Schrottteile max. 4 m und 100 kg; Bauschutt max. ' + (f.includes('B') ? '2 m³' : '30 Liter') + ' pro Anlieferung.';
  return { accepts: A(a), fees, limits, hazardous: f.includes('S') };
}
const SA = 'sa 09:00-15:00';
const R = (city, site, address, h, extra = {}) => L({ ...common, ...extras(extra.f), city, site, name: `Wertstoffhof ${extra.label || city}`, address, hours: H(`${h}; ${SA}`), ...extra, label: undefined, f: undefined });
const small = 'mi,fr 15:00-18:00';
export default [
  R('Aidlingen', 'tannenweg', 'Tannenweg 32, Aidlingen', small),
  R('Altdorf', 'schulstrasse', 'Schulstraße 41, Altdorf', 'mi 15:00-18:00'),
  R('Böblingen', 'hulb', 'Hanns-Klemm-Straße 31, Böblingen', 'mo-fr 10:00-18:00', { district: 'Hulb', label: 'Böblingen-Hulb', f: 'ERAS' }),
  R('Böblingen', 'schoenaicher-strasse', 'Schönaicher Straße 71, Böblingen', 'mo-fr 10:00-18:00', { f: 'EB' }),
  R('Bondorf', 'boschstrasse', 'Boschstraße 22, Bondorf', small, { f: 'E' }),
  R('Deckenpfronn', 'porschestrasse', 'Porschestraße 1, Deckenpfronn', 'mi 15:00-18:00', { f: 'E' }),
  R('Ehningen', 'steinwerkstrasse', 'Steinwerkstraße 4, Ehningen', small),
  R('Gärtringen', 'steingrubenweg', 'Steingrubenweg (neben Schwarzwaldhalle), Gärtringen', small),
  R('Gäufelden', 'nebringen', 'Etzwiesenallee 30, Gäufelden-Nebringen', small, { district: 'Nebringen', label: 'Gäufelden-Nebringen' }),
  R('Grafenau', 'doeffingen', 'Stegmühle 17/1, Grafenau-Döffingen', small, { district: 'Döffingen', label: 'Grafenau-Döffingen' }),
  R('Herrenberg', 'kreidlerstrasse', 'Kreidlerstraße 5, Herrenberg', 'mo-fr 10:00-18:00', { f: 'E' }),
  R('Herrenberg', 'kayh', 'Gipswerkstraße 19, Herrenberg-Kayh', 'mi,fr 10:00-18:00', { district: 'Kayh', label: 'Herrenberg-Kayh', f: 'RASB' }),
  R('Hildrizhausen', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 4, Hildrizhausen', 'mi 15:00-18:00'),
  R('Holzgerlingen', 'carl-benz-strasse', 'Carl-Benz-Straße 16, Holzgerlingen', 'mi,fr 10:00-18:00', { f: 'E' }),
  R('Jettingen', 'hohenrainstrasse', 'Hohenrainstraße 15, Jettingen', small),
  R('Leonberg', 'hertichstrasse', 'Hertichstraße 79, Leonberg', 'mo-fr 09:00-18:00', { f: 'EAR' }),
  R('Leonberg', 'hoefingen', 'Röntgenstraße 39, Leonberg-Höfingen', small, { district: 'Höfingen', label: 'Leonberg-Höfingen' }),
  R('Magstadt', 'rudolf-diesel-strasse', 'Rudolf-Diesel-Straße 2, Magstadt', small, { f: 'E' }),
  R('Mötzingen', 'oeschelbronner-strasse', 'Öschelbronner Straße 53, Mötzingen', small),
  R('Nufringen', 'carl-benz-strasse', 'Carl-Benz-Straße 25, Nufringen', small, { f: 'E' }),
  R('Renningen', 'benzstrasse', 'Benzstraße 11, Renningen', 'mo,do,fr 10:00-18:00', { f: 'E' }),
  R('Renningen', 'malmsheim', 'Bei der Erddeponie (an der K 1013), Renningen-Malmsheim', 'mo-fr 07:30-12:00,13:00-16:00', { district: 'Malmsheim', label: 'Renningen-Malmsheim', f: 'RB' }),
  R('Rutesheim', 'im-bonholz', 'Im Bonholz 1, Rutesheim', 'mo 15:00-18:00; mi-fr 15:00-18:00', { f: 'E' }),
  R('Schönaich', 'robert-bosch-strasse', 'Robert-Bosch-Straße 3, Schönaich', small, { f: 'E' }),
  R('Sindelfingen', 'schwertstrasse', 'Schwertstraße 9, Sindelfingen', 'mo-fr 10:00-18:00', { f: 'ER' }),
  R('Sindelfingen', 'darmsheim', 'Dagersheimer Straße 23, Sindelfingen-Darmsheim', small, { district: 'Darmsheim', label: 'Sindelfingen-Darmsheim' }),
  R('Sindelfingen', 'maichingen', 'Talstraße 46, Sindelfingen-Maichingen', 'mo,fr 15:00-18:00; di,mi 10:00-18:00', { district: 'Maichingen', label: 'Sindelfingen-Maichingen' }),
  R('Steinenbronn', 'umgehungsstrasse', 'Umgehungsstraße 100, 71144 Steinenbronn', 'mi,fr 13:00-18:00', { label: 'Waldenbuch/Steinenbronn', f: 'ER', source_url: 'https://www.waldenbuch.de/start/buergerservice/wertstoffhof+waldenbuch-steinenbronn.html' }),
  R('Weil der Stadt', 'josef-beyerle-strasse', 'Josef-Beyerle-Straße 33, Weil der Stadt', 'mo-fr 10:00-18:00', { f: 'E' }),
  R('Weil im Schönbuch', 'carl-zeiss-strasse', 'Carl-Zeiss-Straße 9, Weil im Schönbuch', small, { f: 'E' }),
];
