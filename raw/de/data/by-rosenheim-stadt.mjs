import { H, L, X, A } from '../lib.mjs';
const PL = 'https://www.swro.de/sites/default/files/documents/2026-04/preisliste-wertstoffhof-01-01-2026.pdf';
const P = 'kostenpflichtig laut Preisliste';
// Stadt Rosenheim: one Wertstoffhof, run by the Stadtwerke Rosenheim.
export default [
  L({
    kreis: '09163', city: 'Rosenheim', site: 'innlaende', name: 'Wertstoffhof Rosenheim',
    operator: 'Stadtwerke Rosenheim', address: 'Innlände 25, 83022 Rosenheim',
    hours: H('mo-sa 08:00-17:00'), appointment: 'none', phone: '08031 365-2390',
    access: 'Schadstoffhaltige Stoffe (Öle, Farben u. Ä.) und die Sperrmüllpauschale nur für Rosenheimer Haushalte: Ausweis und ggf. Meldebescheinigung (nicht älter als 6 Monate) mitbringen.',
    fees: [
      { item: 'Sperrmüll Rosenheimer Haushalte (bis 300 kg pro Jahr, max. 6 Anlieferungen)', price: '€ 10,00 einmalig pro Jahr' },
      { item: 'Haus- und Sperrmüll, Altholz, Wand- und Fassadenfarben, Altreifen, Bau- und Gewerbeabfälle', price: 'kostenpflichtig laut Preisliste (Preise je Tonne)' },
    ],
    fees_source_url: 'https://www.swro.de/de/entsorgung/wertstoffhof',
    limits: 'Sperrmüllpauschale: max. 300 kg pro Haushalt und Kalenderjahr in bis zu 6 Anlieferungen.',
    hazardous: true,
    notes: ['Auch für Gewerbe (kostenpflichtig).', 'Volle Windelsäcke (mit Berechtigungsschein) werden hier kostenlos angenommen.', 'Kostenlose Sammelstelle für Prunus-Schnittgut (Asiatischer Moschusbockkäfer).'],
    source_url: 'https://www.swro.de/de/entsorgung/wertstoffhof',
    // Round 8: accepts from the Hof page and the Preisliste ab 01.01.2026 (amounts per tonne; table layout not reliably readable, so no per-item amounts).
    accepts: A({ papier: '', pmd: 'Verkaufsverpackungen', piepschuim: 'Verpackungen aus Styropor', metaal: 'Altmetalle und Kabelabfälle', glas: 'Hohlglas nach Farben getrennt', vlakglas: 'Kfz-Gläser, Fensterglas', frituurvet: '', 'koel-vries': '', lampen: '',
      tuinafval: 'kompostierbare Stoffe, ' + P, 'grof-restafval': 'Rosenheimer Haushalte: Pauschale € 10,00 pro Jahr für bis zu 300 kg', restafval: P, hout: P, 'c-hout': 'Altholz A IV, ' + P,
      banden: P, gips: 'Gipskartonplatten, ' + P, puin: 'asbestfrei, ' + P, dakleer: P, mineralwolle: P, batterijen: 'Bleiakkus und Trockenbatterien', elektrisch: '', zonnepanelen: '',
      kca: 'Öle, Farben u. Ä. nur aus Rosenheimer Haushalten', luiers: 'volle Windelsäcke mit Berechtigungsschein kostenlos' }),
    accepts_source_url: PL, fees_year: 2026,
    payment: 'Bar oder EC-Karte; Anlieferung auf Rechnung möglich (Rechnungspauschale).',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: 'https://www.swro.de/de/entsorgung/wertstoffhof',
    none: ['holidays'],
    checked_at: '2026-12-18',
  }),
];
