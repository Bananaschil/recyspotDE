import { H, L } from '../lib.mjs';
// Landkreis Rottweil (Eigenbetrieb Abfallwirtschaft): the only Entsorgungszentrum is Bochingen; plus the Problemstoff-
// Sammelstelle Dunningen, which also takes Elektrogeräte, Altmetall, Batterien. Grüngutsammelstellen are out of scope.
const EZ = 'https://www.landkreis-rottweil.de/2506';
const PS = 'https://www.landkreis-rottweil.de/eigenbetrieb-abfallwirtschaft/Sammelstellen/Problemstoffe-Elektrogeraete';
const DIRECT = 'https://www.landkreis-rottweil.de/de/service-verwaltung/aemter/Eigenbetrieb-Abfallwirtschaft/Muellarten/Direktanlieferung-Deponie';
export default [
  L({
    kreis: '08325', city: 'Oberndorf am Neckar', district: 'Bochingen', site: 'bochingen',
    name: 'Entsorgungszentrum und Deponie Bochingen',
    operator: 'Landkreis Rottweil, Eigenbetrieb Abfallwirtschaft',
    address: 'Im Vogelloch 17, 78727 Oberndorf am Neckar (Gewerbegebiet Vogelloch, bei der Autobahnauffahrt)',
    hours: H('mo,di,do,fr 10:00-12:00,13:00-16:30; sa 10:00-13:00'),
    appointment: 'none',
    hours_note: 'Mittwochs geschlossen. Grüngut März bis November Mo, Di, Do, Fr wie oben und Sa 10:00–15:00 Uhr; Dezember bis Februar nur Sa 10:00–13:00 Uhr.',
    fees: [
      { item: 'Elektrogeräte, Altmetall, Papier/Kartonagen, Batterien, Grüngut, CDs, Druckerpatronen', price: 'kostenlos' },
      { item: 'Altholz, Sperrmüll', price: 'gebührenpflichtig; kostenlos nach vorheriger Anmeldung (Direktanlieferung)' },
      { item: 'Restmüll', price: 'gebührenpflichtig' },
    ],
    fees_source_url: EZ,
    appointment_note: 'Für die kostenlose Anlieferung von Sperrmüll oder Altholz vorher anmelden.',
    appointment_url: DIRECT,
    source_url: EZ,
  }),
  L({
    kreis: '08325', city: 'Dunningen', site: 'problemstoffe',
    name: 'Problemstoff-Sammelstelle Dunningen (ALBA-Zwischenlager)',
    operator: 'ALBA Süd GmbH & Co. KG im Auftrag des Landkreises Rottweil',
    address: 'Emil-Maier-Str. 9, 78655 Dunningen',
    hours: H('mi,fr 13:30-17:00'),
    appointment: 'none',
    hazardous: true,
    notes: ['Annahme von Problemstoffen aus Haushalten sowie Elektrogeräten, Batterien, CDs, Druckerpatronen und Altmetall.'],
    source_url: PS,
  }),
];
