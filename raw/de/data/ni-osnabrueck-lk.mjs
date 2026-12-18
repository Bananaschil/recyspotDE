import { H, L, X, A } from '../lib.mjs';
// AWIGO Abfallwirtschaft Landkreis Osnabrück GmbH: six Recyclinghöfe, all on one page.
const src = 'https://www.awigo.de/haushalt/entsorgung/recyclinghoefe';
const feePdf = (n) => `https://www.awigo.de/fileadmin/media/downloads/Recyclinghoefe-Gebuehren/AWIGO_Gebuehrenuebersicht_2026_${n}.pdf`;
// Round 8: Gebührenübersichten je Hof (Dateiname 2026, im Dokument "Stand 01/2025"); News 14.12.2026 zu Weihnachten/Silvester.
const xUrl = 'https://www.awigo.de/aktuelles/weihnachten-und-silvester-oeffnungszeiten-und-muellabfuhr-im-ueberblick';
const F = {
  free: { item: 'Altkleider, Altmetall, Altpapier, PP-/PE-Kunststoffe, Elektronikschrott, CDs, Korken, Batterien, Kühl- und Haushaltsgroßgeräte (nicht Dissen)', price: 'gebührenfrei' },
  holz: { item: 'Altholz A I–III', price: '3,75 € je 0,25 m³; ab 200 kg 50,00 € je t' },
  holz4: { item: 'Altholz A IV', price: 'bis 0,25 m³ 8,25 €; ab 200 kg 110,00 € je t' },
  rest: { item: 'Restabfall, Bau- und Abbruchabfälle', price: '4,50 € bis 0,1 m³, 11,25 € je 0,25 m³; ab 200 kg 257,14 € je t' },
  sperr: { item: 'Sperrmüll', price: '3,30 € bis 0,1 m³, 8,25 € je 0,25 m³; ab 200 kg 188,57 € je t' },
  puin: { item: 'Bauschutt', price: '5,00 € je 0,1 m³' },
  gruen: { item: 'Grünabfall', price: 'bis 2 m³ gebührenfrei, je weitere 0,5 m³ 7,50 €' },
  kmf: { item: 'KMF-/Dämmwolle (im Big Bag, 5,00 € je Stück)', price: '18,00 € bis 0,1 m³, 45,00 € je 0,25 m³' },
  asb: { item: 'Asbesthaltige Abfälle (ordnungsgemäß verpackt)', price: '65,00 € je 0,25 m³; ab 200 kg 236,36 € je t' },
  reifen: { item: 'Altreifen Pkw ohne / mit Felge, Lkw, Traktor', price: '2,50 € / 5,00 €, 18,75 €, 37,50 € je Stück' },
};
const AC = {
  free: { textiel: 'gebührenfrei', metaal: 'gebührenfrei', papier: 'gebührenfrei', 'harde-kunststof': 'PP-/PE-Kunststoffe (z. B. Regentonnen, Wäschekörbe) gebührenfrei', elektrisch: 'gebührenfrei', cd: 'gebührenfrei', kurk: 'gebührenfrei', batterijen: 'Trocken- und Autobatterien gebührenfrei' },
  big: { 'koel-vries': 'gebührenfrei' },
  holz: { hout: 'A I–III: 3,75 € je 0,25 m³, 50 € je t' }, holz4: { 'c-hout': 'A IV: ab 8,25 €, 110 € je t' },
  rest: { restafval: '4,50 € bis 0,1 m³, 11,25 € je 0,25 m³', 'bouw-sloopafval': '257,14 € je t ab 200 kg' }, sperr: { 'grof-restafval': '3,30 € bis 0,1 m³, 8,25 € je 0,25 m³' },
  puin: { puin: '5,00 € je 0,1 m³' }, gruen: { tuinafval: 'bis 2 m³ gebührenfrei' }, kmf: { mineralwolle: 'nur im Big Bag; 45,00 € je 0,25 m³' }, asb: { asbest: 'verpackt; 65,00 € je 0,25 m³' }, reifen: { banden: 'Pkw 2,50 € / 5,00 €' },
};
const set = (keys, extra = {}) => ({ fees: ['free', ...keys].map((k) => F[k]), accepts: A(Object.assign({}, AC.free, ...keys.map((k) => AC[k]), extra)) });
const fees = [F.free];
const common = {
  kreis: '03459', operator: 'AWIGO Abfallwirtschaft Landkreis Osnabrück GmbH', appointment: 'none', phone: '05401 365555',
  hours: H('mo-fr 08:00-18:00; sa 08:00-13:30'), fees, source_url: src, accepts_source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: xUrl, holidays: 'closed',
  access: 'Gebühren gelten nur für private Anlieferungen von Bürgerinnen und Bürgern aus dem Landkreis Osnabrück.',
  limits: 'Sperrige Abfälle max. 1 m lang und 1 m breit; Folien zerteilt, Netze/Bänder max. 1 m; Grünabfall bis 2 m³ gebührenfrei.',
  hazardous: false, not_accepted: ['kca', 'altolie', 'gasflessen'], none: ['payment'], checked_at: '2026-12-18',
  notes: ['Keine Annahme von Schadstoffen, Altöl und Gasflaschen (Schadstoffmobil nutzen).', 'Sperrige Abfälle max. 1 m lang und 1 m breit.'],
};
export default [
  L({ ...common, city: 'Ankum', site: 'recyclinghof', name: 'Recyclinghof Ankum', address: 'Bippener Straße 32, 49577 Ankum', fees_source_url: feePdf('ANKUM'), ...set(['holz', 'holz4', 'rest', 'sperr', 'puin', 'gruen', 'kmf', 'asb', 'reifen'], AC.big) }),
  L({ ...common, city: 'Dissen am Teutoburger Wald', site: 'recyclinghof', name: 'Recyclinghof Dissen', address: 'Industriestraße, gegenüber Nr. 19, 49201 Dissen a.T.W.',
    hours: H('mo 10:00-18:00; mi 08:15-18:00; fr 10:00-18:00'), fees_source_url: feePdf('DISSEN'), ...set(['holz', 'rest', 'puin', 'reifen']), not_accepted: ['kca', 'altolie', 'gasflessen', 'grof-restafval', 'koel-vries'],
    notes: [...common.notes, 'Keine Annahme von Sperrmüll, Kühlgeräten und Haushaltsgroßgeräten.'] }),
  L({ ...common, city: 'Georgsmarienhütte', site: 'recyclinghof', name: 'Recyclinghof Georgsmarienhütte', address: 'Niedersachsenstr. 19 (Zufahrt über Osterheide 16), 49124 Georgsmarienhütte',
    hours_note: 'Ins Navigationsgerät "Osterheide 16" eingeben. Wegen einer Baustelle Zu- und Ausfahrt derzeit nur aus bzw. in Richtung Niedersachsenstraße.',
    lat: 52.2180395, lng: 8.0575169, fees_source_url: feePdf('GMH'), ...set(['holz', 'holz4', 'rest', 'sperr', 'puin', 'kmf', 'reifen'], { ...AC.big, tuinafval: 'laut Standortseite; kein Preis in der Gebührenübersicht' }) }),
  L({ ...common, city: 'Melle', district: 'Gesmold', site: 'recyclinghof', name: 'Recyclinghof Melle', address: 'Im Gewerbepark 19, 49326 Melle-Gesmold', fees_source_url: feePdf('MELLE'), ...set(['holz', 'holz4', 'rest', 'sperr', 'puin', 'gruen', 'kmf', 'asb', 'reifen'], AC.big) }),
  L({ ...common, city: 'Ostercappeln', site: 'recyclinghof', name: 'Recyclinghof Ostercappeln', address: 'Schwagstorfer Eue 8, 49179 Ostercappeln', fees_source_url: feePdf('OSTERCAPPELN'), ...set(['holz', 'holz4', 'rest', 'sperr', 'puin', 'gruen', 'kmf', 'asb', 'reifen'], AC.big) }),
  L({ ...common, city: 'Wallenhorst', site: 'recyclinghof', name: 'Recyclinghof Wallenhorst', address: 'Schwarzer See 17, 49134 Wallenhorst', fees_source_url: feePdf('WALLENHORST'), ...set(['holz', 'holz4', 'rest', 'sperr', 'puin', 'gruen', 'kmf', 'reifen'], AC.big) }),
];
