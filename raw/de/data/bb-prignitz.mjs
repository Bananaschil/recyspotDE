import { H, X, L } from '../lib.mjs';
// Landkreis Prignitz: three Kleinannahmestellen of the Landkreis (Abfälle bis 2 m³). Pritzwalk hours aligned with the others since 1 May 2026.
const page = 'https://www.landkreis-prignitz.de/de/landkreis-verwaltung/Landkreis/Sprechzeiten/sprechzeiten_gb_2_kleinannahme.php';
const flyer = 'https://www.landkreis-prignitz.de/globalcontent/documents/wirtschaft/abfallwirtschaft/prignitz_flyer_kleinanlieferungen_2026__webansicht.pdf';
const common = {
  kreis: '12070', operator: 'Landkreis Prignitz',
  hours: H('mo-fr 08:30-12:00,12:30-16:30; sa 08:30-12:00'), appointment: 'unknown',
  fees: [
    { item: 'Elektrogeräte, Schrott, Altpapier/Kartonagen, Alttextilien, Batterien, CDs/DVDs, Druckerpatronen', price: 'kostenlos' },
    { item: 'Sperrmüll: Sack/Kübel bis 120 l / Kofferraum bis 0,5 m³ / Anhänger bis 1 m³ / bis 2 m³', price: '€ 2,00 / € 10,00 / € 20,00 / € 40,00' },
    { item: 'Sperrmüll bis 2 m³ einmal pro Jahr', price: 'in den Müllgebühren enthalten' },
    { item: 'Grünabfall (gleiche Staffel)', price: '€ 1,00 / € 5,00 / € 10,00 / € 20,00' },
    { item: 'Mineralische Bauabfälle (gleiche Staffel)', price: '€ 1,00 / € 5,50 / € 11,00 / € 22,00' },
    { item: 'Gemischte Bau- und Abbruchabfälle (gleiche Staffel)', price: '€ 4,00 / € 12,00 / € 24,00 / € 48,00' },
    { item: 'Altholz Kat. II-III (gleiche Staffel)', price: '€ 0,50 / € 3,00 / € 6,00 / € 12,00' },
    { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 4,00 / € 6,00' },
    { item: 'Asbestplatte (ca. 1 x 2 m)', price: '€ 5,00' },
  ],
  fees_source_url: flyer,
  limits: 'Abfälle bis 2 m³.',
  payment: 'Bar oder mit Karte, direkt vor Ort.',
  exceptions: X({ '2026-12-18': '12:00', '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: page,
  notes: ['Asbest und Dämmstoffe staubdicht verpackt anliefern.', 'Schadstoffmobil hält viermal im Jahr an den Kleinannahmestellen.', 'Verkauf von Restabfallsäcken und Ausgabe Gelber Säcke.'],
  source_url: page,
};
export default [
  L({ ...common, city: 'Wittenberge', site: 'wahrenberger-chaussee', name: 'Kleinannahmestelle Wittenberge',
    address: 'Wahrenberger Chaussee 1, 19322 Wittenberge', phone: '03877 403685' }),
  L({ ...common, city: 'Perleberg', site: 'zum-gewerbepark', name: 'Kleinannahmestelle Perleberg',
    address: 'Zum Gewerbepark 16, 19348 Perleberg', phone: '03876 306621' }),
  L({ ...common, city: 'Pritzwalk', site: 'hermann-graebke-strasse', name: 'Kleinannahmestelle Pritzwalk',
    address: 'Hermann-Graebke-Straße 5, 16928 Pritzwalk', phone: '03395 4011025' }),
];
