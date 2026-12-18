import { H, L, R } from '../lib.mjs';
// Vogelsbergkreis (06535). The Zweckverband Abfallwirtschaft Vogelsbergkreis (ZAV) runs the Entsorgungszentrum Vogelsberg
// (EZV) at the Deponie Bastwald; it is the central drop-off for Elektroaltgeräte and bulky/household waste.
const src = 'https://www.zav-online.de/entsorgungszentrum-vogelsberg.html';
export default [
  L({
    kreis: '06535', city: 'Schwalmtal', district: 'Brauerschwend', site: 'ezv', name: 'Entsorgungszentrum Vogelsberg (EZV)',
    operator: 'Zweckverband Abfallwirtschaft Vogelsbergkreis (ZAV)', address: 'Alte Frankfurter Straße, 36318 Schwalmtal-Brauerschwend',
    phone: '06638 - 12 49', appointment: 'none',
    hours: H('mo-fr 08:00-12:15,13:00-16:00'), rules: [R('sa 09:00-12:00', { nth: [1] })],
    hours_note: 'Letzter Einlass 15:30 Uhr. Zusätzlich jeden ersten Samstag im Monat 09:00-12:00 Uhr (Ausnahmen an Feiertagswochenenden, siehe Aktuelles).',
    fees: [{ item: 'Abfälle bis 100 kg', price: 'Pauschalen laut Preisliste; ab 100 kg nach Gewicht' }], fees_source_url: src,
    notes: [
      'Angenommen u. a.: Restmüll, Papier/Pappe, Batterien, Sperrmüll, Baustellenabfälle, mineralischer Bauschutt in kleinen Mengen, alle Elektroaltgeräte (privat), Altreifen, Grünabfall, Mineralfasern und Asbest (luftdicht verpackt), A4-Holz, Altmetall.',
      'Nicht angenommen: Sonderabfälle (bis auf Ausnahmen), Erdaushub, Gelber-Sack-Abfall, Altglas.',
    ],
    source_url: src,
  }),
];
