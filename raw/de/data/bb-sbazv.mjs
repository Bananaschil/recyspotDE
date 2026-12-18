import { H, L } from '../lib.mjs';
// Südbrandenburgischer Abfallzweckverband (SBAZV): Landkreis Teltow-Fläming + Teile von Dahme-Spreewald. 3 Recyclinghöfe.
const ov = 'https://www.sbazv.de/verband/recyclinghoefe/';
const common = {
  operator: 'Südbrandenburgischer Abfallzweckverband (SBAZV)',
  hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
  appointment: 'none',
  access: 'Nur Abfälle aus dem Verbandsgebiet des SBAZV (Teltow-Fläming und Teile von Dahme-Spreewald); Nachweis über Kfz-Kennzeichen oder auf Nachfrage Ausweis, Miet-/Pachtvertrag, Gebührenbescheid o. ä.',
  hazardous: true,
  fees: [
    { item: 'Elektrogeräte, Batterien, Altmetall, Schadstoffe (haushaltsübliche Mengen), Papier/Kartonagen bis 3 m³, Altglas, Altkleider, transparente Folien, Tonerkartuschen/CDs', price: 'kostenlos' },
    { item: 'Sperrmüll bis 3 m³ und Altreifen (Pkw max. 5, Moped max. 2) mit Abgabekarte', price: 'kostenlos' },
    { item: 'Private Kleinanlieferungen (Sperrmüll ohne Karte, Altholz, Kunststoffe, Mischabfälle u. a.)', price: '5,00 € je 0,25 m³ (20,00 € pro m³); über 1 m³ nach Gewicht' },
    { item: 'Grünabfälle', price: '5,00 € je 0,25 m³ bis 1 m³; darüber 10,00 € je angefangene 0,5 m³' },
    { item: 'Bauschutt/Boden ohne Störstoffe (Kantenlänge bis 30 cm), Gipsabfälle', price: '7,00 € je 0,25 m³' },
    { item: 'Bauschutt mit Störstoffen oder Kantenlänge über 30 cm', price: '11,00 € je 0,25 m³' },
    { item: 'Asbestzementplatten (privat)', price: '4,00 € pro m²' },
    { item: 'Asbestzementabfälle, Bauschutt mit gefährlichen Stoffen', price: '6,00 € je 25 Liter' },
    { item: 'Bitumen, teerhaltige Produkte', price: '15,00 € je 25 Liter' },
    { item: 'Dämmmaterial auf Polystyrolbasis', price: '25,00 € je 0,25 m³' },
  ],
  fees_source_url: ov,
  limits: 'Nur Fahrzeuge bis 7,5 t Gesamtgewicht; Dämmmaterial max. 3 m³ pro Anlieferung und Tag.',
  notes: ['Asbest nur reißfest und staubdicht verpackt; Verpackungen vor Ort erhältlich.'],
};
export default [
  L({ ...common, kreis: '12072', serves: ['12061'], city: 'Luckenwalde', site: 'recyclinghof', name: 'Recyclinghof Luckenwalde', address: 'Brandenburger Str. 43a, 14943 Luckenwalde', phone: '03371 620207',
    source_url: 'https://www.sbazv.de/verband/recyclinghoefe/recyclinghof-luckenwalde/' }),
  L({ ...common, kreis: '12072', serves: ['12061'], city: 'Ludwigsfelde', site: 'recyclinghof', name: 'Recyclinghof Ludwigsfelde', address: 'Löwenbrucher Ring 4, 14974 Ludwigsfelde', location_hint: 'Gewerbegebiet Preußenpark.', phone: '03378 208541',
    source_url: 'https://www.sbazv.de/verband/recyclinghoefe/recyclinghof-ludwigsfelde-1/' }),
  L({ ...common, kreis: '12061', serves: ['12072'], city: 'Königs Wusterhausen', district: 'Niederlehme', site: 'recyclinghof-niederlehme', name: 'Recyclinghof Niederlehme', address: 'Robert-Guthmann-Straße 42, 15713 Königs Wusterhausen', phone: '03375 214484',
    source_url: 'https://www.sbazv.de/verband/recyclinghoefe/recyclinghof-niederlehme-1/' }),
];
