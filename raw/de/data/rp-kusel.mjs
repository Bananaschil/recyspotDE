import { H, L, A } from '../lib.mjs';
// Landkreis Kusel: no Wertstoffhof as such; the Kreismülldeponie Schneeweiderhof takes Wertstoffe, Sperrmüll and more.
// (E-Schrott/Papier-Sammelstellen at private firms and Grünschnitt-Sammelstellen listed on the same page are not included.)
const SRC = 'https://www.landkreis-kusel.de/buergerservice-und-verwaltung/themen/abfallwirtschaft/anlieferstellen/';
export default [
  L({
    kreis: '07336', city: 'Eßweiler', site: 'schneeweiderhof', name: 'Kreismülldeponie Schneeweiderhof',
    operator: 'Kreisverwaltung Kusel', address: 'Kreismülldeponie Schneeweiderhof, 67754 Eßweiler',
    hours: H('mo-fr 07:30-16:30'),
    appointment: 'none',
    fees: [
      { item: 'Elektroaltgeräte (nicht ausgeschlachtet), Grünschnitt, Papier/Pappe/Kartonagen', price: 'kostenlos' },
      { item: 'Altholz, Altmetall, Restsperrmüll, Restmüll, Asbest, Flachglas, Autoreifen u. a.', price: 'kostenpflichtig (Preisliste)' },
      { item: 'Kompost aus eigener Herstellung', price: '€ 25,00 pro Tonne (Mindestgebühr € 2,50)' },
    ],
    fees_source_url: SRC,
    notes: ['Auch Annahme von unbelastetem Bauschutt und Erdaushub (kostenpflichtig).', 'Samstags geschlossen.'],
    accepts: A({ elektrisch: 'kostenlos (nicht ausgeschlachtet)', tuinafval: 'kostenlos', papier: 'kostenlos', hout: 'kostenpflichtig', metaal: 'kostenpflichtig', 'grof-restafval': 'kostenpflichtig', restafval: 'kostenpflichtig',
      asbest: 'kostenpflichtig', vlakglas: 'kostenpflichtig (keine Glasverpackungen)', banden: 'kostenpflichtig', puin: 'unbelastet, kostenpflichtig', grond: 'kostenpflichtig' }),
    phone: '06304 9212-0', source_url: SRC, checked_at: '2026-12-18',
  }),
];
