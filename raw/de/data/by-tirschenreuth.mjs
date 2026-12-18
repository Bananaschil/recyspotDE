import { H, L } from '../lib.mjs';
// Landkreis Tirschenreuth: one central Wertstoffsammelstelle at the Abfallwirtschaftszentrum (AWZ) Steinmühle.
export default [
  L({
    kreis: '09377', city: 'Mitterteich', district: 'Steinmühle', site: 'steinmuehle',
    name: 'Wertstoffsammelstelle AWZ Steinmühle', operator: 'Landkreis Tirschenreuth (Abfallwirtschaftszentrum Steinmühle)',
    address: 'Steinmühle 33, 95666 Mitterteich',
    hours: H('mo-fr 08:00-11:45,12:30-15:45'),
    appointment: 'none',
    access: 'Für Privathaushalte im Landkreis; bei jeder Anlieferung wird die Müllmarkennummer der Restmülltonne benötigt.',
    fees: [{ item: 'Sperrmüll, Elektroaltgeräte und Wertstoffe aus Privathaushalten', price: 'kostenlos' }],
    phone: '09633 923193-20',
    notes: [
      'Angenommen: Sperrmüll, Elektroaltgeräte, Metalle, Papier/Kartonagen, Styropor, Glas, Scherben (Kleinmengen), Alttextilien, Weißblech, Tonerkartuschen, CDs/DVDs.',
      'Sperrmüll selbst sortiert in die Container einlegen; mit Rest- oder Bauabfall vermischte Anlieferungen werden nicht angenommen.',
      'Photovoltaikmodule und Nachtspeicheröfen nur nach telefonischer Anmeldung.',
      'Gemischte, brennbare Abfälle gebührenpflichtig an der benachbarten Müllumladestation (ZMS).',
    ],
    source_url: 'https://www.awz-tir.de/wss',
    checked_at: '2026-12-08',
  }),
];
