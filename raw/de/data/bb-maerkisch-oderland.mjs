import { H, L } from '../lib.mjs';
// Entsorgungsbetrieb Märkisch-Oderland (EMO): Abfallumschlagstation Rüdersdorf + Annahme auf dem ALBA-Betriebshof Wriezen.
// The Landkreis has no other Wertstoffhöfe for self-delivery (Abfallratgeber 2026).
const base = 'https://www.maerkisch-oderland.de/entsorgungsbetrieb/informationen/';
const access = 'Nur überlassungspflichtige Abfälle, die im Landkreis Märkisch-Oderland angefallen sind (Privathaushalte; Kleingewerbe in Kleinmengen).';
export default [
  L({
    kreis: '12064', city: 'Rüdersdorf bei Berlin', site: 'abfallumschlagstation', name: 'Abfallumschlagstation Rüdersdorf',
    operator: 'Entsorgungsbetrieb Märkisch-Oderland (EMO)',
    address: 'Horst-Wilhelm-Otto-Weg, 15562 Rüdersdorf bei Berlin',
    location_hint: 'Direkt an der B1/B5 (Frankfurter Chaussee) zwischen Tasdorf und Herzfelde.',
    hours: H('mo-fr 07:00-17:00; sa 08:00-13:00'),
    appointment: 'none', access, phone: '033638 8964-31',
    fees: [
      { item: 'Altpapier/Pappe, CDs/DVDs, Elektrogeräte, Leuchtmittel, Batterien, PU-Schaumdosen, Metallschrott, Leichtverpackungen, Verpackungsglas, Alttextilien', price: 'kostenlos' },
      { item: 'Bauschutt (Beton, Fliesen, Ziegel, Porenbeton)', price: '72,78 € pro t; unter 40 kg 3,00 €' },
      { item: 'Schamottsteine, Ofenkacheln, Ofenschutt', price: '283,13 € pro t; unter 40 kg 11,00 €' },
      { item: 'Gipskarton, Baustoffe auf Gipsbasis', price: '178,46 € pro t; unter 40 kg 7,00 €' },
      { item: 'Gemischte Bau- und Abbruchabfälle', price: '245,88 € pro t; unter 40 kg 10,00 €' },
      { item: 'Altholz', price: '113,38 € pro t; unter 40 kg 5,00 €' },
      { item: 'Sperrmüll, Siedlungsabfälle', price: '245,88 € pro t; unter 40 kg 10,00 €' },
      { item: 'Grünabfälle (Äste bis 10 cm)', price: '118,26 € pro t; unter 40 kg 5,00 €' },
      { item: 'Asbest (verpackt)', price: '228,01 € pro t; unter 40 kg 9,00 €' },
      { item: 'Teer-/Bitumenpappe (nur private Kleinmengen)', price: '834,24 € pro t; unter 40 kg 33,00 €' },
      { item: 'Mineralwolle/KMF (verpackt)', price: '667,36 € pro t; unter 40 kg 27,00 €' },
      { item: 'Baustyropor/Styrodur (HBCD-frei, max. 2 m³)', price: '1.121,65 € pro t; unter 40 kg 45,00 €' },
      { item: 'Fensterglas', price: '101,26 € pro t; unter 40 kg 4,00 €' },
      { item: 'Altreifen ohne Felge', price: '6,00 € pro Stück' },
    ],
    fees_source_url: base + 'abfallumschlagstation-ruedersdorf',
    payment: 'Bar, EC-/Girocard oder Kreditkarte',
    limits: 'Fahrzeuge bis 6 t Gesamtgewicht; sperrige Teile max. 2 x 1 m; Baustyropor max. 2 m³ pro Tag.',
    notes: ['Selbst entladen, keine Entladehilfe.', 'Keine flüssigen Abfälle und keine Schadstoffe (außer an Terminen des Schadstoffmobils).', 'Asbest und Mineralwolle nur staubdicht verpackt.'],
    source_url: base + 'abfallumschlagstation-ruedersdorf',
  }),
  L({
    kreis: '12064', city: 'Wriezen', site: 'betriebshof-alba', name: 'Annahmestelle Betriebshof ALBA Wriezen',
    operator: 'ALBA Berlin GmbH im Auftrag des Entsorgungsbetriebs Märkisch-Oderland',
    address: 'Schulzendorfer Str. 13, 16269 Wriezen',
    hours: H('mo-do 07:00-17:00; fr 07:00-16:00'),
    appointment: 'none', access, phone: '033456 479 11',
    fees: [
      { item: 'Elektrogeräte, Metallschrott, Photovoltaikmodule', price: 'kostenlos' },
      { item: 'Sperrmüll', price: '245,88 € pro t; bis 200 kg Pauschale 50,00 €' },
      { item: 'Grünabfälle', price: '118,26 € pro t; bis 200 kg Pauschale 25,00 €' },
    ],
    fees_source_url: base + 'betriebshof-wriezen',
    limits: 'Fahrzeuge bis 7,5 t Gesamtgewicht; sperrige Teile max. 2 x 1 m; Äste bis 10 cm Durchmesser.',
    notes: ['Nur Sperrmüll, Grünabfälle, Elektrogeräte, Metallschrott und PV-Module.'],
    source_url: base + 'betriebshof-wriezen',
  }),
];
