import { H, L } from '../lib.mjs';
// Ennepe-Ruhr-Kreis: AHE GmbH runs the Kreis Wertstoffzentren Gevelsberg and Witten plus Wertstoffhof Herdecke (Wetter = Gewerbe only).
// Stadt Hattingen and TBS Schwelm run their own small Höfe for their residents.
const k = '05954';
const ahe = 'https://www.ahe.de/wertstoffhof-p/';
const kreisFees = 'https://www.ahe.de/downloads/anlieferpreise/infoblatt_haushalte.pdf';
const fees = [
  { item: 'Elektrogeräte, Kühlgeräte, Metallschrott, Papier/Pappe, Verpackungsstyropor, Problemabfall, Hartkunststoffe', price: 'kostenlos' },
  { item: 'Restmüll oder Sperrmüll: Pkw pauschal / Pkw mit Anhänger oder Kleintransporter unter 200 kg / ab 200 kg', price: '€ 29,00 / € 35,00 / € 240,00 pro t' },
  { item: 'Bio- und Grünabfall: Pkw pauschal / 5er-Karte / Anhänger oder Kleintransporter unter 200 kg / ab 200 kg', price: '€ 7,00 / € 25,00 / € 15,00 / € 130,00 pro t' },
  { item: 'Pkw-Altreifen (auch mit Felge, max. 4)', price: '€ 8,00 pro Stück' },
  { item: 'Altholz A I–A III: Pkw pauschal / Anhänger unter 200 kg / ab 200 kg', price: '€ 15,00 / € 15,00 / € 145,00 pro t' },
  { item: 'Altholz A IV: Pkw pauschal / Anhänger unter 200 kg / ab 200 kg', price: '€ 25,00 / € 25,00 / € 155,00 pro t' },
  { item: 'Bauschutt: Pkw pauschal / Anhänger unter 200 kg / ab 200 kg', price: '€ 10,00 / € 13,00 / € 70,00 pro t' },
  { item: 'Flachglas: Pkw pauschal / Anhänger unter 200 kg / ab 200 kg', price: '€ 10,00 / € 10,00 / € 100,00 pro t' },
  { item: 'Asbestabfall (Pkw pauschal)', price: '€ 68,00' },
  { item: 'Mineralfaserabfall (Pkw pauschal)', price: '€ 30,00' },
];
const common = { kreis: k, operator: 'AHE GmbH im Auftrag des Ennepe-Ruhr-Kreises', appointment: 'none', checked_at: '2026-12-16', hazardous: true,
  access: 'Für Privathaushalte aus dem Ennepe-Ruhr-Kreis; Gewerbe zu eigenen Zeiten.',
  payment: 'Pauschalen vor Ort bar oder mit EC-Karte; über 200 kg Gebührenbescheid des Kreises.',
  limits: 'Pkw mit über 800 kg Zuladung werden immer gewogen; ab 200 kg Abrechnung nach Gewicht.',
  notes: ['Gasflaschen und Gasdruckpatronen werden nicht mehr kostenlos angenommen.'],
  source_url: ahe };
export default [
  L({ ...common, city: 'Gevelsberg', site: 'hundeicker-strasse', name: 'Wertstoffzentrum Gevelsberg', address: 'Hundeicker Str. 24–26, 58285 Gevelsberg',
    hours: H('mo-mi 10:00-16:30; do-fr 10:00-17:30; sa 09:00-13:00'), phone: '02335 845 77-46',
    hours_note: 'Zeiten für Privatanlieferungen; Gewerbe Mo–Fr 07:00–20:00, Sa 08:00–13:00.',
    fees, fees_source_url: kreisFees,
    source_url: 'https://www.ahe.de/faq-items/wertstoffzentrum-gevelsberg/', checked_at: '2026-12-18' }),
  L({ ...common, city: 'Witten', district: 'Bebbelsdorf', site: 'bebbelsdorf', name: 'Wertstoffzentrum Witten', address: 'Bebbelsdorf 73, 58454 Witten',
    hours: H('mo-mi 10:00-16:30; do-fr 10:00-17:30; sa 09:00-13:00'), phone: '02302 910 360',
    hours_note: 'Zeiten für Privatanlieferungen; Gewerbe Mo–Mi 07:00–16:30, Do–Fr 07:00–17:30, Sa 08:00–13:00.',
    fees, fees_source_url: kreisFees }),
  L({ ...common, city: 'Herdecke', site: 'nierfeldstrasse', name: 'Wertstoffhof Herdecke (bei Vorberg Recycling)', address: 'Nierfeldstr. 8, 58313 Herdecke',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'),
    hours_note: 'Zeiten für Privatanlieferungen; Gewerbe Mo–Fr 07:00–17:00, Sa 08:00–13:00.',
    notes: ['Gasflaschen und Gasdruckpatronen werden nicht mehr kostenlos angenommen.', 'Die Gebührenübersicht des Kreises nennt nur Witten und Gevelsberg.'] }),
  L({ kreis: k, city: 'Hattingen', site: 'am-walzwerk', name: 'Recyclinghof Hattingen', operator: 'Stadt Hattingen, Stadtbetriebe',
    address: 'Am Walzwerk 45, 45527 Hattingen', appointment: 'none', checked_at: '2026-12-16',
    hours: H('mo 12:00-17:00; fr 12:00-17:00; sa 08:00-13:00'), phone: '02324 31118',
    access: 'Nur für Hattinger Einwohner (Abfälle aus Privathaushalten).',
    fees: [
      { item: 'Sperrmüll, Elektro-Altgeräte, Metallschrott', price: 'kostenlos' },
      { item: 'Grünabfall / Restabfall: Pkw, Kleinwagen', price: '€ 2,00 / € 6,00' },
      { item: 'Grünabfall / Restabfall: Kombi', price: '€ 4,00 / € 8,00' },
      { item: 'Grünabfall / Restabfall: SUV/Van', price: '€ 6,00 / € 12,00' },
      { item: 'Grünabfall / Restabfall: Kleinbus, Transporter, einachsiger Anhänger', price: '€ 10,00 / € 15,00' },
      { item: 'Grünabfall / Restabfall: zweiachsiger Anhänger', price: '€ 15,00 / € 20,00' },
    ],
    fees_source_url: 'https://www.hattingen.de/stadt_hattingen/Rathaus/Fachbereiche/Stadtbetriebe/Abfallentsorgung/Recyclinghof/',
    notes: ['Preise gelten je Kofferraumladung; bei umgeklappter Rückbank gilt die nächsthöhere Fahrzeugkategorie.'],
    source_url: 'https://www.hattingen.de/stadt_hattingen/Rathaus/Fachbereiche/Stadtbetriebe/Abfallentsorgung/Recyclinghof/' }),
  L({ kreis: k, city: 'Schwelm', site: 'wiedenhaufe', name: 'Betriebshof der Technischen Betriebe Schwelm (Selbstanlieferung)', operator: 'Technische Betriebe Schwelm (TBS)',
    address: 'Wiedenhaufe 11, Schwelm', appointment: 'none', checked_at: '2026-12-16',
    hours: H('mi,sa 08:00-12:00'),
    access: 'Sperrige Abfälle, Elektro- und Kühlgeräte aus Privathaushalten.',
    limits: 'Nur Pkw mit max. 800 kg Zuladung und Anhänger bis 450 kg zulässiges Gesamtgewicht; nichts auf dem Dach. Größere Fahrzeuge zum Wertstoffzentrum Gevelsberg.',
    fees: [{ item: 'Sperrgut', price: '€ 15,00' }, { item: 'Grünschnitt', price: '€ 5,00' }, { item: 'Elektrogeräte, Metall, Papier und Korken', price: 'kostenfrei' }],
    fees_source_url: 'https://www.schwelm.de/technischebetriebe/abfall/sperrige-abfaelle/selbstanlieferung',
    source_url: 'https://www.schwelm.de/technischebetriebe/abfall/sperrige-abfaelle/selbstanlieferung' }),
];
