import { H, L, R, A } from '../lib.mjs';
// Landkreis Bayreuth: no Kreis-wide Wertstoffhof network (Bringsystem über Schrotthändler, Kompostanlagen, Sammelstellen);
// the LRA leaflets list most former Gemeinde-Wertstoffhöfe as "ehem. Wertstoffhof". Only the Wertstoffhof Pegnitz remains.
const src = 'https://www.pegnitz.de/burgerservice/abfall.html';
export default [
  L({
    checked_at: '2026-12-18', kreis: '09472', city: 'Pegnitz', site: 'kleiner-johannes', name: 'Wertstoffhof Pegnitz',
    operator: 'Veolia Umweltservice Süd GmbH & Co. KG', address: 'Kleiner Johannes 4-6, 91257 Pegnitz', phone: '09241 988-156', appointment: 'none',
    hours: H('do 14:00-20:00'), rules: [R('sa 08:00-12:00', { nth: [-1] })],
    hours_note: 'Zusätzlich jeden letzten Samstag im Monat 08:00–12:00 Uhr. Letzte Anlieferung 15 Minuten vor Schließung.',
    fees: [
      { item: 'Altkleider, Altfett, Altmetall, Druckerpatronen, Elektroaltgeräte, PU-Schaumdosen, CDs/DVDs, Naturkorken, Gartenabfall, Altpapier, Altglas', price: 'kostenlos' },
      { item: 'Altholz (Kat. I–III), Bauschutt, Flachglas, Reifen, Rigipsplatten', price: 'gebührenpflichtig' },
    ],
    fees_source_url: src,
    accepts: A({
      textiel: 'kostenlos', frituurvet: 'kostenlos', metaal: 'kostenlos', cartridges: 'kostenlos', elektrisch: 'kostenlos', cd: 'kostenlos', kurk: 'Naturkorken, kostenlos',
      tuinafval: 'kostenlos', papier: 'kostenlos', glas: 'kostenlos',
      hout: 'Kategorie I–III, gebührenpflichtig', puin: 'gebührenpflichtig', vlakglas: 'gebührenpflichtig', banden: 'gebührenpflichtig', gips: 'Rigipsplatten, gebührenpflichtig',
    }),
    none: ['limits', 'payment', 'access', 'exceptions', 'holidays'],
    source_url: src,
    notes: ['Betreiber laut Landratsamt Bayreuth (Abgabestellen, Annahmestelle Pegnitz): Veolia Umweltservice Süd GmbH & Co. KG.'],
  }),
];
