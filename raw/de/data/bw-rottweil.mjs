import { H, L, A } from '../lib.mjs';
// Landkreis Rottweil (Eigenbetrieb Abfallwirtschaft): the only Entsorgungszentrum is Bochingen; plus the Problemstoff-
// Sammelstelle Dunningen, which also takes Elektrogeräte, Altmetall, Batterien. Grüngutsammelstellen are out of scope.
const EZ = 'https://www.landkreis-rottweil.de/2506';
const PS = 'https://www.landkreis-rottweil.de/eigenbetrieb-abfallwirtschaft/Sammelstellen/Problemstoffe-Elektrogeraete';
const SATZ = 'https://www.landkreis-rottweil.de/ceasy/resource/15691';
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
      { item: 'Sperrmüll/Möbelholz aus Privathaushalten mit Berechtigungsschein (Anmeldung, max. 5 m³, max. 2x pro Jahr)', price: 'kostenlos' },
      { item: 'Beseitigungsabfall (Hausmüll, Sperrmüll, Baustellenabfälle)', price: '252 Euro je Tonne; doppelte Gebühr, wenn verwertbare Abfälle enthalten sind' },
      { item: 'Kleinmengen unter 200 kg: bis 0,1 m³ / bis 0,5 m³ / über 0,5 m³', price: '5 / 15 / 30 Euro je Anlieferung' },
      { item: 'Altholz A I-A III aus Privathaushalten', price: '92 Euro je Tonne; unter 200 kg 10 Euro' },
      { item: 'Altholz A IV aus Privathaushalten', price: '183 Euro je Tonne; unter 200 kg 20 Euro' },
      { item: 'Altreifen bis 16 Zoll / über 16 Zoll', price: '5 / 30 Euro je Stück' },
      { item: 'Grünabfälle nicht aus Privathaushalten', price: '223 Euro je Tonne; unter 200 kg 20 Euro' },
    ],
    fees_source_url: SATZ, fees_year: 2026,
    accepts: A({
      elektrisch: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', batterijen: 'kostenlos', tuinafval: 'aus Privathaushalten kostenlos', cd: 'kostenlos', cartridges: 'kostenlos',
      hout: 'A I-A III 92 Euro/t, unter 200 kg 10 Euro; Möbelholz mit Anmeldung kostenlos', 'c-hout': '183 Euro/t, unter 200 kg 20 Euro',
      'grof-restafval': 'mit Berechtigungsschein kostenlos, sonst 252 Euro/t bzw. Kleinmengenpauschale', restafval: '252 Euro/t; unter 200 kg 5, 15 oder 30 Euro',
      'bouw-sloopafval': 'Baustellenabfälle 252 Euro/t', banden: 'bis 16 Zoll 5 Euro, darüber 30 Euro je Stück',
    }),
    accepts_source_url: EZ,
    access: 'Kostenlose Sperrmüll-Selbstanlieferung nur für Privathaushalte mit Berechtigungsschein (nicht für Gewerbe und nicht für Abfälle aus Bau- und Umbaumaßnahmen).',
    limits: 'Angemeldete Sperrmüll-Selbstanlieferung max. 5 m³, höchstens zwei Anmeldungen pro Jahr; angemeldeter Sperrmüll nur Mo, Di, Do, Fr 10:00-11:30 und 13:00-16:30 Uhr.',
    none: ['payment', 'phone', 'exceptions', 'holidays'],
    checked_at: '2026-12-18',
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
    accepts: A({ kca: 'Problemstoffe aus Haushalten', elektrisch: '', batterijen: '', cd: '', cartridges: '', metaal: '' }),
    access: 'Nur gefährliche Abfälle aus Haushalten.',
    none: ['fees', 'limits', 'payment', 'phone', 'exceptions', 'holidays'],
    checked_at: '2026-12-18',
    notes: ['Annahme von Problemstoffen aus Haushalten sowie Elektrogeräten, Batterien, CDs, Druckerpatronen und Altmetall.'],
    source_url: PS,
  }),
];
