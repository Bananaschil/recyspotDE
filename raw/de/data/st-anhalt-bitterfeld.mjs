import { H, X, L, R } from '../lib.mjs';
// Anhalt-Bitterfelder Kreiswerke GmbH (ABIKW): Annahmestellen for private Kleinanlieferer.
// Köthen: Annahmestelle Maxdorfer Straße run by PreZero Service Köthen GmbH (listed on abikw.de).
// Not included: Elsdorfer Weg Köthen (Kompostierung / Bauschuttrecycling only, per Anlage 3 Abfallwirtschaftssatzung).
const winter = (spec) => [{ label: 'November bis Februar', hours: H(spec), period: { from: '11-01', to: '02-29' } }];
const common = { kreis: '15082', appointment: 'none', payment: 'Bar oder EC-Karte (bei entgeltpflichtiger Annahme)' };
export default [
  L({ ...common, city: 'Bitterfeld-Wolfen', district: 'Greppin', site: 'greppin', name: 'Annahmestelle an der Umladestation Greppin', operator: 'Anhalt-Bitterfelder Kreiswerke GmbH (ABIKW)',
    address: 'Salegaster Chaussee 10, 06803 Bitterfeld-Wolfen OT Greppin', phone: '03494 79999 40',
    hours: H('mo-fr 06:30-17:00; sa 08:00-12:00'),
    alt_hours: winter('mo-fr 06:30-16:00; sa 08:00-12:00'),
    hazardous: true,
    fees: [
      { item: 'Sperrmüll und Alttextilien (haushaltsübliche Kleinmengen)', price: 'entgeltfrei' },
      { item: 'Elektro- und Elektronikaltgeräte, Altmetall, Altpapier, Alt-CDs', price: 'entgeltfrei' },
      { item: 'Gefährliche Abfälle (haushaltsübliche Kleinmengen)', price: 'im Personengrundentgelt enthalten' },
      { item: 'Gemischte Siedlungsabfälle, Bau- und Abbruchabfälle, Teer- und Bitumendachpappe aus Haushalten', price: 'entgeltpflichtig' },
    ],
    fees_source_url: 'https://www.abikw.de/anfallanlieferung/aust-greppin/',
    notes: ['Große Sperrmüllmengen aus Haushaltsauflösungen oder Entrümpelungen nicht entgeltfrei.', 'Gefährliche Abfälle am Schadstoffzwischenlager Greppin, nur in Originalgebinden.'],
    lat: 51.6409891, lng: 12.2819975, source_url: 'https://www.abikw.de/anfallanlieferung/aust-greppin/' }),
  L({ ...common, city: 'Zerbst/Anhalt', district: 'Straguth', site: 'straguth', name: 'Kleinanlieferannahmestelle Zerbst/Straguth', operator: 'Anhalt-Bitterfelder Kreiswerke GmbH (ABIKW), Niederlassung Zerbst',
    address: 'Am Flugplatz 1, 39264 Zerbst/Anhalt OT Straguth', phone: '039248 94266',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    alt_hours: winter('mo-fr 08:00-16:00; sa 08:00-12:00'),
    hazardous: true,
    fees: [
      { item: 'Altpapier, Alttextilien, Altmetall, Sperrmüll, Elektroaltgeräte, Gasentladungslampen, Batterien, Kleinmengen gefährlicher Abfälle', price: 'entgeltfrei' },
      { item: 'Grün- und Gartenabfälle, Altholz, Asbest, Dämmmaterialien, gemischte Siedlungsabfälle, Bau- und Abbruchabfälle', price: 'gegen Entgelt' },
    ],
    fees_source_url: 'https://www.abikw.de/anfallanlieferung/niederlassung-zerbst-straguth/',
    limits: 'Flüssige gefährliche Abfälle nur in gekennzeichneten oder handelsüblichen Gebinden bis 25 Liter.',
    location_hint: 'Zufahrt über die L57 Zerbst-Dobritz, Abzweig Straguth.',
    lat: 52.003582, lng: 12.169471, source_url: 'https://www.abikw.de/anfallanlieferung/niederlassung-zerbst-straguth/' }),
  L({ ...common, city: 'Köthen (Anhalt)', site: 'maxdorfer-strasse', name: 'Annahmestelle Maxdorfer Straße Köthen', operator: 'PreZero Service Köthen GmbH (im Auftrag der ABIKW)',
    address: 'Maxdorfer Straße 40, 06366 Köthen (Anhalt)',
    hours: H('mo-fr 08:00-12:00,12:30-17:00'), rules: [R('sa 08:00-12:00', { weeks: 'odd' })],
    hours_note: 'Zusätzlich samstags 08:00-12:00 Uhr, aber nur in ungeraden Kalenderwochen.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: 'https://www.abikw.de/anfallanlieferung/anliefern-in-koethen/',
    hazardous: true,
    notes: ['Mit Schadstoffzwischenlager und Annahme von Elektroaltgeräten (laut Anlage 3 der Abfallwirtschaftssatzung).'],
    source_url: 'https://www.abikw.de/anfallanlieferung/anliefern-in-koethen/' }),
];
