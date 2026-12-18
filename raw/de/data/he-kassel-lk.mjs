import { H, L, A } from '../lib.mjs';
// Landkreis Kassel (06633). Abfallentsorgung Kreis Kassel (Eigenbetrieb des Landkreises) runs Recyclinghöfe at the
// Entsorgungszentren Hofgeismar and Lohfelden. Biokompostierung Fuldatal takes only green/bio waste (out of scope).
const src = 'https://www.abfall-kreis-kassel.de/private-haushalte/annahmestellen';
const adr = 'https://www.abfall-kreis-kassel.de/fileadmin/dateien/externe-dateien/pdf/Schadstoffannahme/Schadstoffe_Annahmetermine.pdf';
const common = {
  kreis: '06633', operator: 'Abfallentsorgung Kreis Kassel (Eigenbetrieb des Landkreises Kassel)', appointment: 'none', source_url: src,
  hours: H('mo-do 07:45-16:00; fr 07:45-14:30'),
  hours_note: 'Zusätzlich an einzelnen Samstagen 07:45-14:30 Uhr geöffnet: 19.12.2026; 2027: 09.01., 13.02., 20.03., 03.04., 08.05., 29.05., 12.06., 10.07., 14.08., 11.09., 16.10., 13.11., 18.12.',
  fees: [
    { item: 'Sperrmüll, Elektrogeräte, Metalle, Papier/Pappe', price: 'kostenlos' },
    { item: 'Restabfälle, Bio- und Gartenabfälle, Bauabfälle, gewerbliche Abfälle', price: 'kostenpflichtig; bis 3 m³ pauschal, darüber nach Gewicht (siehe Preisliste)' },
  ],
  fees_source_url: src,
  payment: 'Bar, EC-, Debit- und Kreditkarte; keine 200-€- und 500-€-Scheine.',
  hazardous: true,
  accepts: A({ 'grof-restafval': 'kostenlos', elektrisch: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', restafval: 'kostenpflichtig, bis 3 m³ pauschal', tuinafval: 'kostenpflichtig, bis 3 m³ pauschal', 'bouw-sloopafval': 'kostenpflichtig, bis 3 m³ pauschal' }),
  limits: 'Kostenpflichtige Abfälle bis 3 m³ pauschal, darüber nach Gewicht.', none: ['phone', 'access', 'holidays', 'exceptions'], checked_at: '2026-12-18',
};
export default [
  L({ ...common, city: 'Hofgeismar', site: 'kirschenplantage', name: 'Recyclinghof Entsorgungszentrum Hofgeismar', address: 'Kirschenplantage 1, 34369 Hofgeismar',
    notes: ['Schadstoffannahme jeden 1. Mittwoch im Monat 13:00-16:00 Uhr (Quelle: ' + adr + ').'] }),
  L({ ...common, city: 'Lohfelden', site: 'sandwiesen', name: 'Recyclinghof Entsorgungszentrum Lohfelden', address: 'Sandwiesen 5, 34253 Lohfelden',
    notes: ['Schadstoffannahme jeden 3. Mittwoch im Monat 13:00-16:00 Uhr (Quelle: ' + adr + ').'] }),
];
