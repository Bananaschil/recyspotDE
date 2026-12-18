import { H, L, X, A } from '../lib.mjs';
// Landkreis Aurich: Entsorgungszentrum + Wertstoffhöfe run by MKW Materialkreislauf- und Kompostwirtschaft GmbH & Co. KG (one page).
const src = 'https://mkw-grossefehn.de/selbstanlieferung/wertstoffhoefe-selbstanlieferung.html';
const common = {
  kreis: '03452', operator: 'MKW Materialkreislauf- und Kompostwirtschaft GmbH & Co. KG (Abfallwirtschaft Landkreis Aurich)', appointment: 'none',
  source_url: src, hazardous: true,
  // Round 8: Gebührentabelle "Stand 1. Januar 2025" (no newer list published), so no fees_year.
  fees_source_url: 'https://mkw-grossefehn.de/gebuehren-kosten/gebuehren-bei-selbstanlieferung.html',
  fees: [
    { item: 'Altpapier, Gelbe Säcke, Altmetall, Altglas, Elektroaltgeräte, Batterien, Altkleider', price: 'kostenlos' },
    { item: 'Sperrmüll', price: 'bis 0,25 m³ 4,50 €, bis 1 m³ 18,00 €, bis 2 m³ 36,00 €; nach Gewicht 120,00 €/t (Mindestgebühr 24,00 €)' },
    { item: 'Holz (ohne A IV-Holz)', price: 'bis 0,25 m³ 7,50 €, bis 1 m³ 30,00 €, bis 2 m³ 60,00 €; 120,00 €/t' },
    { item: 'Restabfall (gemischte Siedlungsabfälle)', price: 'bis 0,25 m³ 9,00 €, bis 1 m³ 35,00 €, bis 2 m³ 70,00 €; 250,00 €/t' },
    { item: 'Grünabfälle holzig / sonstige', price: 'holzig bis 1 m³ 6,00 € (60,00 €/t); Gras, Laub bis 1 m³ 18,00 € (90,00 €/t)' },
    { item: 'Bioabfälle', price: 'bis 1 m³ 56,00 €; 140,00 €/t' },
    { item: 'Asbestzement / Mineralfasern (nur in Big Bags)', price: 'Asbest bis 1 m³ 116,00 € (230,00 €/t); Mineralfasern bis 1 m³ 72,00 € (720,00 €/t)' },
    { item: 'Teerpappe/Bitumen', price: 'bis 1 m³ 128,00 €; 320,00 €/t' },
    { item: 'Flachglas', price: 'bis 1 m³ 90,00 €; 100,00 €/t' },
  ],
  payment: 'Kartenzahlung möglich (Girocard, Maestro, Mastercard, VISA, V Pay)',
  limits: 'Bis 2 m³ Abrechnung nach Volumen, ab 200 kg nach Gewicht. Asbestzement und Mineralfasern nur in zugelassenen Big Bags. Größere Mengen E-Schrott aus Gewerbe vorher mit Großefehn abstimmen.',
  accepts: A({
    papier: 'kostenlos', pmd: 'Gelbe Säcke aus Privathaushalten kostenlos', metaal: 'kostenlos', glas: 'Behälterglas kostenlos', elektrisch: 'kostenlos', lampen: 'Energiesparlampen kostenlos',
    batterijen: 'kostenlos', textiel: 'in Säcken, kostenlos', kurk: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos',
    'grof-restafval': 'bis 1 m³ 18,00 €; 120,00 €/t', restafval: 'bis 1 m³ 35,00 €; 250,00 €/t', hout: 'ohne A IV-Holz; bis 1 m³ 30,00 €', tuinafval: 'holzig bis 1 m³ 6,00 €, sonstige bis 1 m³ 18,00 €',
    gft: 'Bioabfälle bis 1 m³ 56,00 €', asbest: 'nur in Big Bags; bis 1 m³ 116,00 €', mineralwolle: 'nur in Big Bags; bis 1 m³ 72,00 €', dakleer: 'Teerpappe/Bitumen bis 1 m³ 128,00 €', vlakglas: 'bis 1 m³ 90,00 €',
  }),
  accepts_source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://mkw-grossefehn.de/',
  none: ['access', 'holidays'], checked_at: '2026-12-18',
};
export default [
  L({ ...common, city: 'Großefehn', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Großefehn', address: 'Holtmeedeweg 6, 26629 Großefehn', phone: '04941 167100',
    hours: H('mo-fr 09:00-12:00,13:00-16:00; sa 08:00-12:00'), hours_note: 'Schadstoffannahme samstags in ungeraden Kalenderwochen 09:00-12:00 Uhr.' }),
  L({ ...common, city: 'Südbrookmerland', district: 'Georgsheil', site: 'wertstoffhof-georgsheil', name: 'Wertstoffhof Georgsheil', address: 'Gewerbestraße 62, 26624 Südbrookmerland', phone: '04941 167084',
    hours: H('mo-fr 09:00-12:00,13:00-16:00; sa 08:00-12:00'), hours_note: 'Schadstoffannahme freitags in geraden Kalenderwochen 13:30-16:00 Uhr.', lat: 53.4632803, lng: 7.2894476 }),
  L({ ...common, city: 'Hage', site: 'wertstoffhof', name: 'Wertstoffhof Hage', address: 'Krumme Sieben 5, 26524 Hage', phone: '04941 167090',
    hours: H('mo-fr 08:00-16:00; sa 08:00-13:00'), hours_note: 'Schadstoffannahme freitags in ungeraden Kalenderwochen 13:30-16:00 Uhr.', lat: 53.6187157, lng: 7.3012425 }),
  L({ ...common, city: 'Norderney', site: 'wertstoffhof', name: 'Wertstoffhof Norderney', address: 'Unnert Diek 3, 26548 Norderney', phone: '04932 81730',
    hours: H('mo,mi,fr 08:00-12:00,14:00-16:00; di,do 08:00-12:00'), hours_note: 'Schadstoffannahme am 1. Freitag im Monat 09:00-11:00 Uhr.' }),
  L({ ...common, city: 'Juist', site: 'wertstoffhof', name: 'Wertstoffhof Juist', address: 'Am Hafen, 26571 Juist', phone: '04935 1520',
    hours: H('mo,fr 09:00-12:00; di-do 14:00-16:00'), hazardous: undefined, notes: ['Schadstoffannahme nur an einzelnen Terminen.'] }),
  L({ ...common, city: 'Baltrum', site: 'wertstoffhof', name: 'Wertstoffhof Baltrum', address: 'Westdorf 276, 26579 Baltrum', phone: '04939 450',
    hours: H('di 14:00-17:00'), hazardous: undefined, notes: ['Schadstoffannahme nur an einzelnen Terminen.'] }),
];
