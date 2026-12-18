import { H, L } from '../lib.mjs';
// Stadt Rosenheim: one Wertstoffhof, run by the Stadtwerke Rosenheim.
export default [
  L({
    kreis: '09163', city: 'Rosenheim', site: 'innlaende', name: 'Wertstoffhof Rosenheim',
    operator: 'Stadtwerke Rosenheim', address: 'Innlände 25, 83022 Rosenheim',
    hours: H('mo-sa 08:00-17:00'), appointment: 'none', phone: '08031 365-2390',
    access: 'Schadstoffhaltige Stoffe (Öle, Farben u. Ä.) und die Sperrmüllpauschale nur für Rosenheimer Haushalte: Ausweis und ggf. Meldebescheinigung (nicht älter als 6 Monate) mitbringen.',
    fees: [
      { item: 'Sperrmüll Rosenheimer Haushalte (bis 300 kg pro Jahr, max. 6 Anlieferungen)', price: '€ 10,00 einmalig pro Jahr' },
      { item: 'Haus- und Sperrmüll, Altholz, Wand- und Fassadenfarben, Altreifen, Bau- und Gewerbeabfälle', price: 'kostenpflichtig laut Preisliste' },
    ],
    fees_source_url: 'https://www.swro.de/de/entsorgung/wertstoffhof',
    limits: 'Sperrmüllpauschale: max. 300 kg pro Haushalt und Kalenderjahr in bis zu 6 Anlieferungen.',
    hazardous: true,
    notes: ['Auch für Gewerbe (kostenpflichtig).', 'Volle Windelsäcke (mit Berechtigungsschein) werden hier kostenlos angenommen.', 'Kostenlose Sammelstelle für Prunus-Schnittgut (Asiatischer Moschusbockkäfer).'],
    source_url: 'https://www.swro.de/de/entsorgung/wertstoffhof',
    checked_at: '2026-12-08',
  }),
];
