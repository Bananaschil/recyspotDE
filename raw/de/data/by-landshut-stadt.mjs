import { H, L } from '../lib.mjs';
// Stadt Landshut: Wertstoff- und Entsorgungszentrum (WEZ) der Bauamtlichen Betriebe.
const src = 'https://landshut.de/umwelt/abfall/entsorgungseinrichtungen';
export default [
  L({
    kreis: '09261', city: 'Landshut', site: 'wez',
    name: 'Wertstoff- und Entsorgungszentrum (WEZ)', operator: 'Stadt Landshut, Bauamtliche Betriebe',
    address: 'Äußere Parkstr. 1, 84032 Altdorf',
    hours: H('di,mi,fr 09:00-12:00,13:00-17:45; do 13:00-17:45; sa 08:30-13:30'),
    hours_note: 'An Brückentagen, Karsamstag, Heiligabend, Silvester und Faschingsdienstag kann das WEZ geschlossen sein (Ankündigung in Medien, Webseite und Abfall-App).',
    appointment: 'none',
    access: 'Nur private Haushalte der Stadt Landshut; Ausweis als Herkunftsnachweis mitbringen. Bürger des Landkreises Landshut dürfen nur Problemabfälle anliefern.',
    serves: ['09274'],
    hazardous: true,
    fees: [{ item: 'Sperrmüll bis ca. 3 m³ pro Haushalt und Jahr sowie Wertstoffe', price: 'kostenlos (in der Restabfallgebühr enthalten)' }],
    fees_source_url: 'https://landshut.de/sites/default/files/filemanager/Benutzerdaten/La10/Entsorgung/Flyer_PDFs/Flyer_WEZ.pdf',
    limits: 'Ca. 3 m³ nicht verwertbarer Sperrmüll pro Haushalt und Jahr; größere Mengen kostenpflichtig zur Müllumladestation Wörth a.d. Isar.',
    notes: [
      'Keine Bau- und Renovierungsabfälle, kein Bauschutt.',
      'Abfälle selbst entladen; bei schweren Teilen Hilfsperson mitbringen.',
      'Beauftragte Dritte dürfen Sperrmüll mit Herkunftsnachweis (Formular des WEZ) anliefern.',
      'Problemabfallsammelstelle (Prosa) im WEZ.',
    ],
    source_url: src,
    verify: '[quelle] landshut.de nennt für WEZ und Bauamtliche Betriebe durchweg "Äußere Parkstr. 1 (b), 84032 Altdorf"; ob das Gelände damit in der Gemeinde Altdorf (Kreis 09274) statt im Stadtgebiet liegt, sagt keine offizielle Seite ausdrücklich.',
    checked_at: '2026-12-18',
  }),
];
