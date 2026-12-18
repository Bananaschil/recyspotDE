import { H, L } from '../lib.mjs';
// Landkreis Lüchow-Dannenberg: Entsorgungszentrum Woltersdorf (run by the Landkreis). The 13 Grüngutplätze are not listed.
const src = 'https://www.luechow-dannenberg.de/umwelt-wirtschaft/abfallwirtschaft/';
const brochure = 'https://www.luechow-dannenberg.de/downloads/datei/ODcyOGQyZTk1NGM4ZmJiOFVvY2hKQlhYZ1hnODdJeng5U0RZYkhhNWlZZzA0N20wZWRXcUcrOC96NHZLZ1o4QTZHaEQ0MllDeE1LMFRQR2hMRVRCbTA4UUc2WmFVS2t3SHpmc2dRWVZxMTdNdVFxVEhPTzYzR0Ivc1owVURMUWhwS1l0Z3Bvd0Z3WnZmU0Z1V3BHUzlvZ2dPNnh6dGNHZFBxYU8yZz09';
export default [
  L({ kreis: '03354', city: 'Woltersdorf', site: 'oerenburger-strasse', name: 'Entsorgungszentrum Woltersdorf', operator: 'Landkreis Lüchow-Dannenberg',
    address: 'Oerenburger Str. 5, 29497 Woltersdorf', phone: '05841 70276',
    hours: H('mo-do 07:30-15:30; fr-sa 07:30-11:30'), appointment: 'none',
    hours_note: 'Asbesthaltige Abfälle nur Mo-Do 7:30-15:00 Uhr, in zugelassenen Kunststoffsäcken.',
    fees: [
      { item: 'Altpapier, Grüngut, Elektroklein- und -großgeräte, Metallschrott, Akkus, Glühbirnen, Druckerkartuschen, leere PU-Schaumdosen', price: 'kostenlos' },
      { item: 'Sperrmüll: einmal im Jahr 3 m³ pro angemeldetem Haushalt (statt Abholung)', price: 'kostenlos' },
      { item: 'Übrige Abfälle (Sperrmüll, Restmüll, Renovierungsabfälle)', price: 'nach Gebührensatzung' },
    ],
    fees_source_url: brochure,
    notes: ['Anmeldung im Büro an der Waage; Sperrmüll wird immer eingewogen.', 'Keine Schadstoffe (Farben, Lacke, Öle) – nur über die mobile oder stationäre Schadstoffsammlung in Lüchow.', 'Altkleider-Container während der Öffnungszeiten.'],
    source_url: src }),
];
