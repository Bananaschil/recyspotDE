import { H, L, A } from '../lib.mjs';
const elek = 'https://www.stadt-brandenburg.de/fileadmin/pdf/31/Entsorgung/Flyer_Elektro_Cfoe_02_2026.pdf';
const garten = 'https://www.stadt-brandenburg.de/fileadmin/pdf/31/Entsorgung/Muster_Flyer_Gartenabfall_2026.pdf';
// Stadt Brandenburg an der Havel: one Kommunaler Wertstoffhof, run on behalf of the Stadt by the Märkische Entsorgungsgesellschaft Brandenburg (MEBRA).
const page = 'https://service.stadt-brandenburg.de/dienstleistungen/-/egov-bis-detail/dienstleistung/10123/show';
const fees = 'https://www.stadt-brandenburg.de/fileadmin/pdf/31/Entsorgung/Abfallgebuehrensatzung_2026.pdf';
export default [
  L({ kreis: '12051', city: 'Brandenburg an der Havel', site: 'august-sonntag-strasse', name: 'Kommunaler Wertstoffhof',
    operator: 'Märkische Entsorgungsgesellschaft Brandenburg (MEBRA) im Auftrag der Stadt Brandenburg an der Havel',
    address: 'August-Sonntag-Straße 3, 14770 Brandenburg an der Havel',
    hours: H('mo-fr 08:00-18:00; sa 08:00-14:00'),
    // Gebührentarif Ziffer 8 der Abfallgebührensatzung 2026; Elektro- and Gartenabfall-Flyer 2026.
    accepts: A({
      'grof-restafval': 'haushaltsübliche Mengen 2-mal pro Jahr kostenlos; sonst 146,95 € pro t (unter 100 kg 7,34 €)',
      restafval: 'gemischte Siedlungsabfälle 191,13 € pro t (unter 100 kg 10,32 €)',
      'bouw-sloopafval': '205,77 € pro t (unter 100 kg 11,52 €)',
      dakleer: 'teerhaltige Dachpappe 940,83 € pro t; mit Nachweis der Asbestfreiheit 686,95 € pro t',
      kca: 'bis 50 kg 2-mal pro Jahr kostenlos; darüber Gebühr je kg nach Abfallart',
      batterijen: 'Batterien und Akkus; über der Freimenge 1,60 € pro kg', elektrisch: 'Elektroaltgeräte', lampen: 'Energiesparlampen, Leuchtstoffröhren, LED-Lampen',
      tuinafval: 'kostenpflichtig', kringloop: 'Tauschmarkt-Container am Eingang zur Waage',
    }),
    accepts_source_url: fees,
    phone: '03381 583101 (Amt für Abfallwirtschaft der Stadt)',
    none: ['payment', 'access', 'appointment', 'exceptions', 'holidays'],
    checked_at: '2026-12-18',
    hazardous: true,
    fees: [
      { item: 'Sperrmüll in haushaltsüblichen Mengen, 2-mal pro Jahr', price: 'kostenlos' },
      { item: 'Gefährliche Abfälle bis 50 kg, 2-mal pro Jahr', price: 'kostenlos' },
      { item: 'Sonstige Abfälle', price: 'nach Abfallart und Gewicht; unter 100 kg Pauschale je Anlieferung' },
    ],
    fees_source_url: fees,
    limits: 'Keine Anlieferung mit Fahrzeugen über 7,5 t Gesamtgewicht oder über 9 m Länge.',
    notes: ['Tauschmarkt-Container am Eingang zur Waage: gut erhaltene Gegenstände abgeben oder kostenlos mitnehmen.'],
    source_url: page }),
];
