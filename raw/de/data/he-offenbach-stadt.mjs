import { H, X, L, A } from '../lib.mjs';
// Offenbach am Main, Stadt (06413). Wertstoffhof Dieselstraße, run by the Stadtwerke Offenbach group (Stadtservice / ESO).
const src = 'https://www.offenbach.de/stadtwerke/stadtservice/Entsorgung/Wertstoffhof/wertstoffhof.php';
export default [
  L({
    kreis: '06413', city: 'Offenbach am Main', site: 'dieselstrasse', name: 'Wertstoffhof Offenbach',
    operator: 'Stadtwerke Offenbach (Stadtservice)', address: 'Dieselstraße 37, 63071 Offenbach am Main',
    hours: H('mo-fr 08:30-17:00; sa 08:30-14:00'), appointment: 'none',
    access: 'Für Offenbacher Haushalte kostenfrei (Ausweis, Gebührenbescheid oder Meldebestätigung als Herkunftsnachweis). Anlieferer aus anderen Kommunen zahlen.',
    limits: 'Max. 1 m³ pro Woche und Haushalt kostenlos (Grünschnitt, Bauschutt, andere Abfälle); gelbe Säcke und Papier ohne Begrenzung. 4 Pkw-Reifen pro Jahr kostenlos.',
    fees: [{ item: 'Bis 1 m³ pro Woche und Offenbacher Haushalt', price: 'kostenlos (über Abfallgebühren abgegolten)' },
      { item: 'Mengen über 1 m³ pro Woche, Anlieferer aus anderen Kommunen', price: 'kostenpflichtig' }],
    fees_source_url: src,
    hazardous: true,
    hours_note: 'Schadstoffannahme (z. B. Farben und Lacke) jeden Samstag 08:30-14:00 Uhr.',
    notes: ['Annahme u. a. von Altmetall, Altreifen, Bauschutt (mineralisch), Glas/Flachglas, Sperrmüll-Kleinteilen, Styropor, Textilien und Batterien.'],
    phone: '069 840004545', checked_at: '2026-12-18', none: ['payment', 'holidays', 'exceptions'],
    accepts: A({ batterijen: 'Akkus bis 500 g, Auto- und Haushaltsbatterien', metaal: '', banden: '4 Pkw-Reifen pro Jahr kostenlos', puin: 'nur mineralisch, unbelastet', gips: '', elektrisch: '', tuinafval: '', hout: '', papier: 'ohne Mengenbegrenzung',
      glas: '', vlakglas: '', kca: 'samstags 08:30-14:00 Uhr', 'grof-restafval': 'kleine Sperrmüllteile', piepschuim: 'nur Formteile aus Verpackungen', textiel: '', pmd: 'ohne Mengenbegrenzung',
      asbest: 'gebührenpflichtig', mineralwolle: 'gebührenpflichtig', 'c-hout': 'gebührenpflichtig' }), not_accepted: ['restafval', 'grond'],
    source_url: src,
  }),
];
