import { H, X, L, A } from '../lib.mjs';
// Entsorgungsbetriebe Speyer (EBS): Abfallwirtschaftshof (AWH), run by the Stadtwerke Speyer on behalf of the EBS.
const SRC = 'https://www.stadtwerke-speyer.de/abfallwirtschaftshof';
export default [
  L({
    kreis: '07318', city: 'Speyer', site: 'awh', name: 'Abfallwirtschaftshof Speyer (AWH)',
    operator: 'Stadtwerke Speyer GmbH im Auftrag der Entsorgungsbetriebe Speyer (EBS)', address: 'Am Sonnenberg 1, 67346 Speyer',
    hours: H('di,mi,fr 08:00-12:00,13:00-16:00; do 08:00-12:00,13:00-18:00; sa 08:00-13:00'),
    appointment: 'required_except',
    appointment_note: 'Für jede Anlieferung ist ein Termin nötig; probeweise sind donnerstags 13-18 Uhr Anlieferungen ohne Termin möglich.',
    access: 'Annahmestelle für Abfälle aus Speyerer Haushalten und Gewerbebetrieben.',
    fees: [{ item: 'Anlieferungen', price: 'nach Gebührenliste (Stück-, Pauschal- oder Gewichtsgebühr)' }],
    fees_source_url: 'https://www.stadtwerke-speyer.de/de/Entsorgung/Abfall/Abfallwirtschaftshof1/Gebuehren-Abfallwirtschaftshof.html',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: SRC,
    notes: [
      'Annahme u. a. Grünabfall, Elektrogeräte, Sperrmüll, Energiesparlampen, Altreifen und Dispersionsfarbreste.',
      'Alle fahren über die Fahrzeugwaage; Abfälle nach Sorten getrennt in die Boxen legen.',
      'Karsamstag, Heiligabend und Silvester geschlossen.',
    ],
    accepts: A({ restafval: '6,50 € je Sack (ca. 80 l)', luiers: 'kostenlos', 'grof-restafval': 'bis 200 kg pauschal 2,00 €; darüber 26,40 Cent je kg', tuinafval: 'privat kostenlos', papier: 'kostenlos', glas: 'kostenlos', kurk: 'kostenlos', textiel: 'kostenlos',
      metaal: 'kostenlos', elektrisch: 'kostenlos', banden: '8,50 € je Pkw-Reifen', puin: 'bis 200 kg pauschal 2,00 €; darüber 2,60 Cent je kg', boomstronken: 'Stammholz laub- und erdfrei kostenlos', vlakglas: 'bis 200 kg pauschal 2,00 €; darüber 13,10 Cent je kg', lampen: '' }),
    accepts_source_url: 'https://www.stadtwerke-speyer.de/de/Entsorgung/Abfall/Abfallwirtschaftshof1/Gebuehren-Abfallwirtschaftshof.html',
    phone: '06232 625-3240', source_url: SRC, checked_at: '2026-12-18',
  }),
];
