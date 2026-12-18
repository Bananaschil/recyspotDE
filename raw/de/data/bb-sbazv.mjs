import { H, L, X, A } from '../lib.mjs';
const go27 = 'https://www.sbazv.de/fileadmin/Dokumente/PDF/Ordnungen/Gebuehrenordnung_RH_2027.pdf';
const bo = 'https://www.sbazv.de/fileadmin/Dokumente/PDF/Ordnungen/Benutzungsordnung_RH_2023.pdf';
// Südbrandenburgischer Abfallzweckverband (SBAZV): Landkreis Teltow-Fläming + Teile von Dahme-Spreewald. 3 Recyclinghöfe.
const ov = 'https://www.sbazv.de/verband/recyclinghoefe/';
const common = {
  operator: 'Südbrandenburgischer Abfallzweckverband (SBAZV)',
  hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
  appointment: 'none',
  access: 'Nur Abfälle aus dem Verbandsgebiet des SBAZV (Teltow-Fläming und Teile von Dahme-Spreewald); Nachweis über Kfz-Kennzeichen oder auf Nachfrage Ausweis, Miet-/Pachtvertrag, Gebührenbescheid o. ä.',
  hazardous: true,
  // Gebührenordnung für die Recyclinghöfe, gültig ab 01.01.2027 (beschlossen 08.12.2026).
  fees: [
    { item: 'Elektrogeräte, Batterien, Altmetall, Schadstoffe (haushaltsübliche Mengen), Papier/Kartonagen bis 3 m³, Altglas, Altkleider, transparente Folien, Tonerkartuschen/CDs', price: 'kostenlos' },
    { item: 'Sperrmüll bis 3 m³ und Altreifen (Pkw max. 5, Moped max. 2) mit Abgabekarte', price: 'kostenlos' },
    { item: 'Private Kleinanlieferungen bis 1 m³ (Sperrmüll ohne Karte, Altholz, Kunststoffe, Mischabfälle u. a.)', price: '7,00 € je 0,25 m³ (28,00 € pro m³); darüber nach Gewicht, Mindestgebühr 28,00 €' },
    { item: 'Sperrmüll (verwogen)', price: '232,00 € pro t' },
    { item: 'Gemischte Bau- und Abbruchabfälle, Siedlungsabfälle, Kunststoffabfälle (verwogen)', price: '202,00 € pro t' },
    { item: 'Altholz ohne gefährliche Stoffe / Bau- und Abbruchholz / Holzfenster (verwogen)', price: '23,00 € / 41,00 € / 160,00 € pro t' },
    { item: 'Grünabfälle', price: '5,00 € je 0,25 m³ bis 1 m³; darüber 10,00 € je angefangene 0,5 m³' },
    { item: 'Bauschutt/Boden ohne gefährliche Stoffe, Gipsabfälle (privat)', price: '10,00 € je 0,25 m³ (40,00 € pro m³); darüber 63,00 € (Bauschutt) bzw. 92,00 € (Gips) pro t' },
    { item: 'Asbestzementplatten (privat)', price: '4,00 € pro m²; sonst 207,00 € pro t' },
    { item: 'Asbestzementabfälle, Bauschutt mit gefährlichen Stoffen unter 100 kg', price: '6,00 € je 25 Liter' },
    { item: 'Bitumen, teerhaltige Produkte unter 100 kg', price: '10,00 € je 25 Liter; sonst 580,00 € pro t' },
    { item: 'Dämmmaterial auf Polystyrolbasis', price: '25,00 € je 0,25 m³' },
    { item: 'Mineralwolle', price: '11,00 € je 0,25 m³' },
    { item: 'Reifen ohne Abgabekarte', price: 'Moped 1,30 €, Pkw 2,00 € ohne / 3,40 € mit Felge, Lkw 10,00 € / 16,50 €' },
  ],
  fees_source_url: go27, fees_year: 2027,
  limits: 'Nur Fahrzeuge bis 7,5 t; höchstens 10 m³ je Anlieferung. Dämmmaterial max. 5 m³ pro Anlieferer und Tag; gefährliche Abfälle max. 2.000 kg je Erzeuger und Jahr; Schadstoff-Gebinde bis 40 kg bzw. 60 l, über 0,5 m³ vorher abstimmen; PV-Module max. 20 Stück.',
  limits_source_url: go27,
  payment: 'Kartenzahlung (Giro-, Debit- oder Kreditkarte); Gewerbe per Lastschrift möglich', payment_source_url: go27,
  holidays: 'closed', holidays_source_url: bo,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: ov,
  accepts: A({
    elektrisch: 'kostenlos', batterijen: 'kostenlos', metaal: 'Altmetall kostenlos', kca: 'Schadstoffe in haushaltsüblichen Mengen kostenlos; Gebinde bis 40 kg/60 l',
    papier: 'sauber, bis 3 m³ je Anlieferung kostenlos', glas: 'Hohl- und Behälterglas kostenlos', textiel: 'tragbare Altkleider kostenlos', folie: 'transparente, saubere Folien kostenlos',
    cartridges: 'kostenlos', cd: 'kostenlos',
    'grof-restafval': 'mit Abgabekarte bis 3 m³ kostenlos; sonst 7,00 € je 0,25 m³ bzw. 232,00 € pro t',
    banden: 'mit Abgabekarte bis 5 Pkw- oder 2 Mopedreifen kostenlos; sonst ab 1,30 € pro Stück',
    puin: '10,00 € je 0,25 m³ (privat); 63,00 € pro t', grond: '10,00 € je 0,25 m³ (privat); 63,00 € pro t', gips: '10,00 € je 0,25 m³ (privat); 92,00 € pro t',
    hout: 'Altholz ohne gefährliche Stoffe 23,00 € pro t', 'c-hout': 'Bau- und Abbruchholz 41,00 €, Holzfenster 160,00 € pro t',
    dakleer: 'Teerpappe/Bitumen 10,00 € je 25 l; 580,00 € pro t', asbest: 'reißfest und staubdicht verpackt; Platten 4,00 € pro m², 207,00 € pro t',
    tuinafval: '5,00 € je 0,25 m³ bis 1 m³', 'harde-kunststof': 'Kunststoffabfälle 202,00 € pro t', restafval: 'gemischte Siedlungsabfälle 202,00 € pro t',
    'bouw-sloopafval': '202,00 € pro t', piepschuim: 'Dämmmaterial auf Polystyrolbasis 25,00 € je 0,25 m³, max. 5 m³ pro Tag', mineralwolle: 'staubdicht verpackt; 11,00 € je 0,25 m³',
    zonnepanelen: 'max. 20 Stück je Abfallerzeuger',
  }),
  accepts_source_url: go27,
  checked_at: '2026-12-18',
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
