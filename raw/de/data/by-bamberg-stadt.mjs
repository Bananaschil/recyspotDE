import { H, L, A } from '../lib.mjs';
const src = 'https://www.stadt.bamberg.de/B%C3%BCrgerservice/%C3%84mter/Bamberg-Service-/Abfallwirtschaft/Entsorgungsarten/Recycling-Wertstoffhof/';
// Gebührenordnung für den Wertstoffhof (Auszug Abfallgebührensatzung, Stand 01.01.2021); private Anlieferer.
const feesPdf = 'https://stadt.bamberg.de/media/custom/1829_5080_1.PDF?1611136366';
export default [
  L({
    kreis: '09461', city: 'Bamberg', site: 'rheinstrasse',
    name: 'Recycling- und Wertstoffhof Bamberg', operator: 'Stadt Bamberg',
    address: 'Rheinstraße 8, 96052 Bamberg',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    hours_note: 'Die Sondermüllannahme ist Montag bis Freitag von 12:00 bis 12:30 Uhr geschlossen.',
    appointment: 'none',
    appointment_note: 'Nachtspeicheröfen und asbesthaltige Materialien nur nach vorheriger telefonischer Anmeldung.',
    access: 'Für Bamberger Bürgerinnen und Bürger sowie ortsansässige Firmen; Abfälle sortenrein getrennt anliefern.',
    hazardous: true,
    phone: '0951 6030250',
    accepts: A({
      papier: '', glas: '', vlakglas: '', pmd: '', cd: '', kurk: '', metaal: '', textiel: '',
      elektrisch: '', 'koel-vries': 'Kühlgeräte in Haushaltsgröße', lampen: '', zonnepanelen: 'max. 1,00 x 2,00 Meter',
      batterijen: '', cartridges: '', kca: 'Privat kostenlos', altolie: '',
      puin: 'Bauschutt I (Beton, Steine, Ziegel) bis 500 kg pro Tag kostenlos, ab 500 kg € 16,50 /t; Bauschutt II (Putz, Keramik, Fliesen) € 55,00 /t, Pauschale bis 200 kg € 11,00',
      asbest: 'Faserzement € 260,00 /t; nur nach telefonischer Anmeldung, luftdicht verpackt',
      gips: 'Gipskarton, Holzwolle-Leichtbauplatten € 250,00 /t',
      mineralwolle: '€ 405,00 /t',
      banden: 'Pkw-Reifen ohne Felgen € 2,00 /St.; sonstige Altreifen (max. 1,2 x 0,4 m) € 237,00 /t',
    }),
    accepts_source_url: feesPdf,
    fees: [
      { item: 'Papier, Glas, Verpackungen, CDs/DVDs, Metalle, Elektrogeräte, Leuchtmittel, Korken, Problemabfälle (privat)', price: 'kostenlos' },
      { item: 'Bauschutt I (Beton, Steine, Ziegel in reiner Form) bis 500 kg je Anfahrt und Tag', price: 'kostenlos' },
      { item: 'Bauschutt I ab 500 kg (gesamte Menge)', price: '€ 16,50 /t' },
      { item: 'Bauschutt II (Putz, Keramik, Fliesen, Gips u. Ä.)', price: '€ 55,00 /t; Pauschale bis 200 kg € 11,00' },
      { item: 'Faserzement (Eternit, asbesthaltig)', price: '€ 260,00 /t' },
      { item: 'Gipskarton, Holzwolle-Leichtbauplatten', price: '€ 250,00 /t' },
      { item: 'Dämmmaterial (Stein- und Glaswolle)', price: '€ 405,00 /t' },
      { item: 'Altreifen (max. 1,2 x 0,4 m)', price: '€ 237,00 /t' },
      { item: 'Altreifen Pkw ohne Felgen', price: '€ 2,00 /St.' },
    ],
    fees_source_url: feesPdf,
    limits: 'Bauschutt I kostenlos bis 500 kg (eine Anfahrt pro Tag). Mindestabrechnungsmenge 200 kg (Fahrzeugwaage) bzw. 4 kg (Palettenwaage). Photovoltaikmodule max. 1,00 x 2,00 m.',
    notes: ['Für einige Abfälle fallen Gebühren nach der Gebührenordnung des Wertstoffhofs an.', 'Asbesthaltige Materialien und Dämmstoffe luftdicht verpackt anliefern.'],
    none: ['payment', 'exceptions', 'holidays'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
