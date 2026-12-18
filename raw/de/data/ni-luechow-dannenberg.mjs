import { H, L, X, A } from '../lib.mjs';
// Landkreis Lüchow-Dannenberg: Entsorgungszentrum Woltersdorf (run by the Landkreis). The 13 Grüngutplätze are not listed.
const src = 'https://www.luechow-dannenberg.de/umwelt-wirtschaft/abfallwirtschaft/';
// Round 8: Gebührenliste 2026 Entsorgungszentrum Woltersdorf; Abfallbroschüre 2027 (Ablauf, keine Schadstoffe); Meldung 18.12.2026 zu Weihnachten/Jahreswechsel.
const feeUrl = 'https://www.luechow-dannenberg.de/downloads/datei/MmIyZTcwOThlOGZmMzFhYTFJM3VLOEJkODA1Q1BCMDVzeUhuSEZ6cHZTa2pRcVNyTlJiVUFnZml4WnIyZit4dityay9CRUZNSXpyTjI1VHRsN212cjFmcmVNQmV0MWpxc25FTGZqdXI5d2FYWjNJUXhMcWtsNFFLNEFiRXB5VkVrWmFKcHVrOUphNjlnRnU5L1ZiejkrQ2FPQlZjWVYwSkxFNWxhQT09';
const xUrl = 'https://www.luechow-dannenberg.de/portal/meldungen/weihnachtstage-und-jahreswechsel-wann-das-kreishaus-und-seine-nebenstellen-geschlossen-sind-900000986-38100.html?rubrik=900000001';
const brochure = 'https://www.luechow-dannenberg.de/downloads/datei/ODcyOGQyZTk1NGM4ZmJiOFVvY2hKQlhYZ1hnODdJeng5U0RZYkhhNWlZZzA0N20wZWRXcUcrOC96NHZLZ1o4QTZHaEQ0MllDeE1LMFRQR2hMRVRCbTA4UUc2WmFVS2t3SHpmc2dRWVZxMTdNdVFxVEhPTzYzR0Ivc1owVURMUWhwS1l0Z3Bvd0Z3WnZmU0Z1V3BHUzlvZ2dPNnh6dGNHZFBxYU8yZz09';
export default [
  L({ kreis: '03354', city: 'Woltersdorf', site: 'oerenburger-strasse', name: 'Entsorgungszentrum Woltersdorf', operator: 'Landkreis Lüchow-Dannenberg',
    address: 'Oerenburger Str. 5, 29497 Woltersdorf', phone: '05841 70276',
    hours: H('mo-do 07:30-15:30; fr-sa 07:30-11:30'), appointment: 'none',
    hours_note: 'Asbesthaltige Abfälle nur Mo-Do 7:30-15:00 Uhr, in zugelassenen Kunststoffsäcken.',
    fees: [
      { item: 'Altmetall, Altpapier, Elektrogeräte, Energiesparlampen/Leuchtstoffröhren', price: 'kostenlos' },
      { item: 'Altholz A I–III', price: '1 € bis 60 l, 4 € bis 200 kg, 40 € je t' }, { item: 'Altholz A IV', price: '3 € bis 60 l, 12 € bis 200 kg, 120 € je t' },
      { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '4 € / 7 € je Stück' },
      { item: 'Asbestzement (gebunden)', price: '4 € bis 60 l, 23 € bis 200 kg, 225 € je t' }, { item: 'Bauschutt, Beton, Ziegel, Fliesen', price: '5 € bis 200 kg, 50 € je t' },
      { item: 'Flachglas ohne Rahmen', price: '9 € bis 200 kg, 85 € je t' }, { item: 'Dämmmaterial (Glas-/Steinwolle)', price: '7 € bis 60 l, 62 € bis 200 kg, 680 € je t' },
      { item: 'Grünabfälle (Aststärke bis 15 cm)', price: 'privat bis 3 m³ kostenlos, sonst 9 € bis 200 kg, 90 € je t' },
      { item: 'Hartkunststoffe, Hausmüll', price: '7 € bis 60 l, 26 € bis 200 kg, 260 € je t' },
      { item: 'Baustellenabfälle (z. B. Gipskarton, Kunststofffenster)', price: '7 € bis 60 l, 34 € bis 200 kg, 340 € je t; vermischt mit Wertstoffen 78 € / 780 € je t' },
      { item: 'Styropor (Leichtabfälle)', price: '2 € bis 60 l, 30 € bis 200 kg, 600 € je t' },
      { item: 'Sperrmüll', price: '6 € bis 60 l, 30 € bis 200 kg, 300 € je t; jährliche Erstanlieferung bis 3 m³ mit Sperrmüllkarte kostenlos' },
      { item: 'Bituminöse Abfälle', price: '12 € bis 60 l, 52 € bis 200 kg, 520 € je t' }, { item: 'Nachtspeicheröfen (verpackt)', price: '50 € bis 200 kg, 500 € je t' },
    ],
    fees_source_url: feeUrl, fees_year: 2026, accepts_source_url: feeUrl,
    accepts: A({ metaal: 'kostenlos', papier: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', batterijen: 'Akkus/Bleiakkus kostenlos', cartridges: 'kostenlos', cd: 'Annahme laut Broschüre',
      hout: 'A I–III: 40 € je t', 'c-hout': 'A IV: 120 € je t', banden: 'Pkw ohne Felge 4 €, mit Felge 7 €', asbest: 'gebunden, nur Mo–Do bis 15 Uhr in zugelassenen Säcken; 225 € je t', puin: '50 € je t',
      vlakglas: 'ohne Rahmen, 85 € je t', mineralwolle: '680 € je t', tuinafval: 'privat bis 3 m³ kostenlos', 'harde-kunststof': '260 € je t', restafval: '260 € je t', 'bouw-sloopafval': '340 € je t',
      piepschuim: '600 € je t', 'grof-restafval': '300 € je t; einmal jährlich bis 3 m³ mit Sperrmüllkarte kostenlos', dakleer: 'bituminöse Abfälle 520 € je t', textiel: 'Altkleider-Container' }),
    not_accepted: ['kca', 'altolie'], hazardous: false,
    limits: 'Sperrmüll: einmal im Jahr bis 3 m³ je angemeldetem Haushalt kostenlos (mit Sperrmüllkarte); Grünabfälle privat bis 3 m³ kostenlos.',
    access: 'Anmeldung im Büro an der Waage; Sperrmüll wird immer angemeldet und eingewogen. Gebührenfreie Sperrmüll-Anlieferung nur mit ausgefüllter Sperrmüllkarte.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: xUrl, holidays: 'closed',
    verify: '[quelle] Meldung vom 18.12.2026: Kreishaus und Nebenstellen an Heiligabend, Silvester und Feiertagen zu, im Entsorgungszentrum "zusätzlich" der Samstag 02.01.2027; Schließung 24./31.12. für Woltersdorf daraus abgeleitet.',
    none: ['payment'], checked_at: '2026-12-18',
    notes: ['Anmeldung im Büro an der Waage; Sperrmüll wird immer eingewogen.', 'Keine Schadstoffe (Farben, Lacke, Öle) – nur über die mobile oder stationäre Schadstoffsammlung in Lüchow.', 'Altkleider-Container während der Öffnungszeiten.'],
    source_url: src }),
];
