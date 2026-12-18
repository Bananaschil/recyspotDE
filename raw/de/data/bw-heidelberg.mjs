import { H, X, L, A } from '../lib.mjs';
// Stadtkreis Heidelberg: 5 Recyclinghöfe der Abfallwirtschaft, Stadtreinigung und Zentralwerkstätten (ASZ).
const SRC = 'https://asz.heidelberg.de/start/abfall+entsorgen/standorte+und+oeffnungszeiten.html';
const FEES = 'https://asz.heidelberg.de/start/abfall+entsorgen/gebuehren+und+entgelte.html';
const ACC = 'https://asz.heidelberg.de/start/abfall+entsorgen/abgabemoeglichkeiten.html';
const LOAD = '4,00 € je Lastenrad, 6,00 € je PKW-Kofferraumladung, 12,00 € je PKW mit Anhänger oder Kleintransporter';
const FREE = 'gebührenfrei';
// Recyclinghöfe sind an Sonntagen und gesetzlichen Feiertagen geschlossen; dazu die auf SRC genannten Schließtage 2026/2027.
const EXC = X({
  '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0,
  '2027-02-09': '12:00', '2027-03-26': 0, '2027-03-27': 0, '2027-03-29': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0,
  '2027-05-27': 0, '2027-11-01': 0, '2027-12-24': 0, '2027-12-25': 0, '2027-12-31': 0,
});
// Gebührentabelle "Gebühren ab 1. Januar 2026" (Privathaushalte); für 2027 noch keine neue Tabelle veröffentlicht.
const fees = [
  { item: 'Altglas, Altkleider, Aluminium, Metalle, Batterien, CDs/DVDs, Korken, Papier/Pappe, Gelbe Säcke, Gartenabfälle', price: FREE },
  { item: 'Elektrogeräte (groß und klein), Telekommunikationsgeräte, Energiesparlampen, Leuchtstoffröhren', price: FREE },
  { item: 'Schadstoffe (haushaltsübliche Mengen)', price: FREE },
  { item: 'Sperrgut (einschließlich Hartplastik), Holz A I–A III, Teppichboden, Flachglas, Gipskartonplatten, recyclingfähiger Bauschutt, Baumstämme/Wurzeln', price: LOAD },
  { item: 'Bauschutt (nicht recyclingfähig)', price: '16,70 € je PKW-Kofferraumladung (Höchstmenge); 139,40 € je Tonne (nur Wieblingen)' },
  { item: 'Altreifen PKW (max. 4)', price: '7,90 € je Stück' },
  { item: 'Altreifen LKW (max. 4)', price: '27,00 € je Stück' },
  { item: 'Asbesthaltige Abfälle (nur Wieblingen)', price: '292,50 € je Tonne (35,10 € je Anlieferung bis 10 Tonnen, 117,00 € ab 10 Tonnen); Asbestsack 10 € je Stück' },
  { item: 'Mineralfaserabfälle (nur Wieblingen)', price: '4,25 € je 120-Liter-Sack' },
  { item: 'Tierkadaver (nur Kirchheim)', price: '12,00 € je Kadaver, 10,00 € jeder weitere' },
];
// Annahme an allen fünf Höfen (Tabelle "Abgabemöglichkeiten").
const ALL = {
  glas: FREE, textiel: FREE, banden: 'PKW-Reifen 7,90 € je Stück (max. 4)', metaal: FREE, cd: FREE,
  lampen: FREE, tuinafval: FREE, pmd: FREE, hout: LOAD, kurk: FREE, papier: FREE,
};
const BIG = {
  ...ALL, banden: 'PKW-Reifen 7,90 € je Stück, LKW-Reifen 27,00 € je Stück (je max. 4)', batterijen: FREE,
  puin: `recyclingfähig: ${LOAD}; nicht recyclingfähig: 16,70 € je PKW-Kofferraumladung`, elektrisch: FREE,
  vlakglas: LOAD, gips: LOAD, kca: 'gebührenfrei, haushaltsübliche Mengen, kein Gewerbe', 'grof-restafval': LOAD,
  'harde-kunststof': `als Sperrgut: ${LOAD}`, tapijt: LOAD,
};
const base = (o) => L({
  kreis: '08221', city: 'Heidelberg',
  operator: 'Stadt Heidelberg, Abfallwirtschaft, Stadtreinigung und Zentralwerkstätten (ASZ)',
  appointment: 'none',
  access: 'Nur für Abfälle aus Heidelberger Haushalten; Anlieferungen von außerhalb sind nicht zulässig. Bei auswärtigem Kennzeichen Herkunft nachweisen (z. B. Personalausweis mit Heidelberger Adresse, Mietvertrag oder Abfallgebührenbescheid). Für Gewerbebetriebe gelten eigene Gebühren.',
  fees, fees_year: 2026, fees_source_url: FEES,
  accepts_source_url: ACC,
  limits: 'Altreifen max. 4 Stück; Schadstoffe nur in haushaltsüblichen Mengen; nicht recyclingfähiger Bauschutt max. eine PKW-Kofferraumladung (in Wieblingen auch nach Gewicht).',
  phone: '06221 58-29999',
  holidays: 'closed',
  exceptions: EXC,
  exceptions_source_url: SRC,
  notes: ['Kein Restmüll, kein Bioabfall und kein A-IV-Holz.', 'Kurpfälzer Erden können an jedem Recyclinghof gekauft werden.'],
  source_url: SRC,
  checked_at: '2026-12-18',
  ...o,
});
const CARD = 'EC-Kartenzahlung ab 10 € möglich, sonst bar.';
const CASH = 'Keine Kartenzahlung (EC-Karte ab 10 € nur in Kirchheim und Wieblingen).';
export default [
  base({
    district: 'Kirchheim', site: 'kirchheim', name: 'Recyclinghof Kirchheim',
    address: 'Oftersheimer Weg 8, 69124 Heidelberg', phone: '06221 141050',
    hours: H('mo-fr 08:00-16:00; sa 08:00-15:00'), hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    hazardous: true, payment: CARD,
    accepts: A({ ...BIG, 'c-hout': 'nur über die Firma Süd-Müll (Schadstoffzwischenlager), Abrechnung direkt mit Süd-Müll' }),
    not_accepted: ['restafval', 'gft'],
    notes: ['Kein Restmüll und kein Bioabfall.', 'A-IV-Holz nur über die Firma Süd-Müll am Schadstoffzwischenlager.', 'Tierkadaver werden angenommen (gebührenpflichtig).', 'Recyclingkaufhaus „Die Möbelhalle“ am Hof (Tel. 06221 141054).'],
    lat: 49.390963, lng: 8.661604,
  }),
  base({
    district: 'Wieblingen', site: 'wieblingen', name: 'Recyclinghof Wieblingen (Kompostwerk)',
    address: 'Mittelgewannweg 2a, Heidelberg', phone: '06221 58-29602',
    hours: H('mo-fr 08:00-16:00; sa 08:00-15:00'), hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    hazardous: true, payment: CARD,
    accepts: A({
      ...BIG, puin: `recyclingfähig: ${LOAD}; nicht recyclingfähig: 16,70 € je PKW-Kofferraumladung oder 139,40 € je Tonne`,
      asbest: '292,50 € je Tonne (35,10 € je Anlieferung bis 10 Tonnen); Asbestsack 10 €; kein Gewerbe',
      mineralwolle: '4,25 € je 120-Liter-Sack; kein Gewerbe', boomstronken: LOAD,
    }),
    not_accepted: ['restafval', 'gft', 'c-hout'],
    notes: ['Kein Restmüll, kein Bioabfall und kein A-IV-Holz.', 'Einziger Hof für Asbest, Mineralfasern, Baumstämme und Wurzeln; nicht recyclingfähiger Bauschutt auch in größeren Mengen (nach Gewicht).'],
    lat: 49.435183, lng: 8.641895,
  }),
  base({
    district: 'Emmertsgrund', site: 'emmertsgrund', name: 'Recyclinghof Emmertsgrund',
    address: 'Zentrale der ehemaligen Müllsauganlage, Zufahrt über Jaspersstraße, Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    hazardous: false, payment: CASH,
    accepts: A({ ...ALL, lampen: 'nur Energiesparlampen', 'grof-restafval': LOAD, 'harde-kunststof': `als Sperrgut: ${LOAD}`, tapijt: LOAD }),
    not_accepted: ['restafval', 'gft', 'c-hout', 'batterijen'],
    notes: ['Kein Restmüll, kein Bioabfall und kein A-IV-Holz.', 'Sperrgut wird angenommen; keine Schadstoffe und keine Elektrogeräte.', 'Batterien und Leuchtstoffröhren seit 9. Dezember 2026 nur noch in Kirchheim und Wieblingen.'],
    lat: 49.364863, lng: 8.700238,
  }),
  base({
    district: 'Handschuhsheim', site: 'handschuhsheim', name: 'Recyclinghof Handschuhsheim',
    address: 'Östlich des Erzeugergroßmarktes, Zufahrt nur über B 3 und Autobahnzubringer Dossenheim (L 531), Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    hazardous: false, payment: CASH,
    accepts: A({ ...ALL, lampen: 'nur Energiesparlampen' }),
    not_accepted: ['restafval', 'gft', 'c-hout', 'batterijen'],
    notes: ['Kein Restmüll, kein Bioabfall und kein A-IV-Holz.', 'Kein Sperrgut, keine Schadstoffe und keine Elektrogeräte.', 'Batterien und Leuchtstoffröhren seit 9. Dezember 2026 nur noch in Kirchheim und Wieblingen.'],
    lat: 49.442016, lng: 8.676801,
  }),
  base({
    district: 'Ziegelhausen', site: 'ziegelhausen', name: 'Recyclinghof Ziegelhausen',
    address: 'Parkplatz Stiftsmühle, In der Neckarhelle (Nähe Hausnummer 129), Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    hazardous: false, payment: CASH,
    accepts: A({ ...ALL, lampen: 'nur Energiesparlampen' }),
    not_accepted: ['restafval', 'gft', 'c-hout', 'batterijen'],
    notes: ['Kein Restmüll, kein Bioabfall und kein A-IV-Holz.', 'Kein Sperrgut, keine Schadstoffe und keine Elektrogeräte.', 'Batterien und Leuchtstoffröhren seit 9. Dezember 2026 nur noch in Kirchheim und Wieblingen.'],
    lat: 49.417798, lng: 8.740952,
  }),
];
