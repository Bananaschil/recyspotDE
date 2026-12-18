import { H, X, L } from '../lib.mjs';
// Stadtkreis Heidelberg: 5 Recyclinghöfe der Abfallwirtschaft, Stadtreinigung und Zentralwerkstätten (ASZ).
const SRC = 'https://asz.heidelberg.de/start/abfall+entsorgen/standorte+und+oeffnungszeiten.html';
const FEES = 'https://asz.heidelberg.de/start/abfall+entsorgen/gebuehren+und+entgelte.html';
const LIST = 'https://www.heidelberg.de/english/Home/City+Hall/heidelberg_s+recycling+yards.html';
const LOAD = '4,00 € je Lastenrad, 6,00 € je PKW-Kofferraumladung, 12,00 € je PKW mit Anhänger oder Kleintransporter';
const base = (o) => L({
  kreis: '08221', city: 'Heidelberg',
  operator: 'Stadt Heidelberg, Abfallwirtschaft, Stadtreinigung und Zentralwerkstätten (ASZ)',
  appointment: 'none',
  access: 'Nur für Abfälle aus Heidelberger Haushalten; bei auswärtigem Kennzeichen Herkunft nachweisen (z. B. Personalausweis, Mietvertrag oder Abfallgebührenbescheid).',
  fees: [
    { item: 'Sperrgut, Holz, Bauschutt (recyclingfähig), Flachglas, Gipskarton, Teppichboden', price: LOAD },
    { item: 'Bauschutt (nicht recyclingfähig)', price: '16,70 € je PKW-Kofferraumladung (Höchstmenge)' },
    { item: 'Altreifen PKW (max. 4)', price: '7,90 € je Stück' },
    { item: 'Papier/Pappe, Schadstoffe (haushaltsübliche Mengen)', price: 'gebührenfrei' },
  ],
  fees_source_url: FEES,
  payment: 'Kartenzahlung ab 10 € nur in Wieblingen und Kirchheim; in Kirchheim derzeit nur Barzahlung.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0, '2027-02-09': 0, '2027-03-27': '12:00' }),
  exceptions_source_url: SRC,
  notes: ['Kein Restmüll und kein Bioabfall.'],
  source_url: SRC,
  ...o,
});
export default [
  base({
    district: 'Kirchheim', site: 'kirchheim', name: 'Recyclinghof Kirchheim',
    address: 'Oftersheimer Weg 8, 69124 Heidelberg', phone: '06221 141050',
    hours: H('mo-fr 08:00-16:00; sa 08:00-15:00'), hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    hazardous: true,
    notes: ['Kein Restmüll und kein Bioabfall.', 'Sperrgut, große Elektrogeräte und Schadstoffe werden angenommen.', 'Recyclingkaufhaus „Die Möbelhalle“ am Hof (Tel. 06221 141054).'],
    lat: 49.390963, lng: 8.661604,
  }),
  base({
    district: 'Wieblingen', site: 'wieblingen', name: 'Recyclinghof Wieblingen (Kompostwerk)',
    address: 'Mittelgewannweg 2a, Heidelberg', phone: '06221 58-29602',
    hours: H('mo-fr 08:00-16:00; sa 08:00-15:00'), hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    hazardous: true,
    notes: ['Kein Restmüll und kein Bioabfall.', 'Sperrgut, große Elektrogeräte und Schadstoffe werden angenommen; nicht recyclingfähiger Bauschutt auch in größeren Mengen (nach Gewicht).'],
    lat: 49.435183, lng: 8.641895,
  }),
  base({
    district: 'Emmertsgrund', site: 'emmertsgrund', name: 'Recyclinghof Emmertsgrund',
    address: 'Zentrale der ehemaligen Müllsauganlage, Zufahrt über Jaspersstraße, Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    notes: ['Kein Restmüll und kein Bioabfall.', 'Sperrgut wird angenommen; keine Schadstoffe und keine großen Elektrogeräte.'],
    lat: 49.364863, lng: 8.700238,
  }),
  base({
    district: 'Handschuhsheim', site: 'handschuhsheim', name: 'Recyclinghof Handschuhsheim',
    address: 'Östlich des Erzeugergroßmarktes, Zufahrt nur über B 3 und Autobahnzubringer Dossenheim (L 531), Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    notes: ['Kein Restmüll und kein Bioabfall.', 'Kein Sperrgut, keine Schadstoffe und keine großen Elektrogeräte.'],
    lat: 49.442016, lng: 8.676801,
  }),
  base({
    district: 'Ziegelhausen', site: 'ziegelhausen', name: 'Recyclinghof Ziegelhausen',
    address: 'Parkplatz Stiftsmühle, In der Neckarhelle (Nähe Hausnummer 129), Heidelberg',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-15:00'),
    notes: ['Kein Restmüll und kein Bioabfall.', 'Kein Sperrgut, keine Schadstoffe und keine großen Elektrogeräte.'],
    lat: 49.417798, lng: 8.740952,
  }),
];
