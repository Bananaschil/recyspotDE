import { H, L } from '../lib.mjs';
// Landkreis Nordhausen (Fachgebiet Abfallwirtschaft und Deponie) with Südharzwerke Nordhausen as service company.
const src = 'https://abfall-nordhausen.de/standorte/';
export default [
  L({
    checked_at: '2026-12-16', kreis: '16062', city: 'Kleinfurra', district: 'Hain', site: 'awz-nentzelsrode', name: 'Abfallwirtschaftszentrum Nentzelsrode (Kleinanlieferstation)',
    operator: 'Landkreis Nordhausen', address: 'An der B 4, 99735 Kleinfurra, OT Hain', phone: '03631 9116406', appointment: 'none',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
    access: 'Private und gewerbliche Anlieferer; Ausweis (Personalausweis, Führerschein o. ä.) vorzeigen. Alle Fahrzeuge werden bei Ein- und Ausfahrt gewogen.',
    fees: [
      { item: 'Sperrmüll privater Haushalte bis 600 kg pro Anlieferung', price: 'kostenlos' },
      { item: 'Grünabfall', price: 'gegen Vorlage der Grünabfallkarte' },
      { item: 'Andere Abfälle (u. a. Restabfall, Bauabfälle, Asbest, Altholz)', price: 'nach Gebührensatzung (GSAWZ); unter 200 kg Pauschale 10 % der Gebühr, Mindestgebühr 15,00 € je Anlieferung' },
    ],
    fees_source_url: 'https://abfall-nordhausen.de/standorte/awz-nentzelsrode/',
    notes: [
      'Annahme u. a. von Restabfall, Sperrmüll, Grünabfall, Metallschrott, Elektrogeräten, Leuchtmitteln, Glas, Papier, Bauabfällen, Asbest, Dämmmaterial, Altholz, Teerpappe und gipshaltigen Abfällen.',
      'Asbest und Dämmmaterial nur staubdicht verpackt (Big Bags/Plattenjumbos, vor Ort erhältlich).',
    ],
    source_url: src,
  }),
  L({
    checked_at: '2026-12-16', kreis: '16062', city: 'Nordhausen', site: 'abfallservicestation', name: 'Abfallservicestation der Südharzwerke',
    operator: 'Südharzwerke Nordhausen', address: 'Robert-Blum-Straße 1, 99734 Nordhausen', phone: '03631 639150', appointment: 'none',
    hours: H('mo 07:00-15:30; di 07:00-18:00; mi-do 07:00-15:30; fr 07:00-14:30; sa 09:00-12:00'),
    alt_hours: [{ label: 'Dezember bis März', hours: H('mo 07:00-15:30; di 07:00-18:00; mi-do 07:00-15:30; fr 07:00-14:30'), period: { from: '12-01', to: '03-31' } }],
    hours_note: 'Samstags nur von April bis November geöffnet.',
    access: 'Kleinanlieferungen von Grünabfällen, Sperrmüll, Leichtverpackungen und Papier/Pappe.',
    notes: ['Verkauf von Grünabfallkarten (20,00 €; ohne Hauptwohnsitz im Landkreis 50,00 €), Restabfallsäcken, Laubsäcken und Kompost; Ausgabe gelber Säcke.'],
    source_url: src,
  }),
];
