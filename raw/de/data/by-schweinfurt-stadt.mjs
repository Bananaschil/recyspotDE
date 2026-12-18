import { H, L, X } from '../lib.mjs';
// Stadt Schweinfurt: one Wertstoffhof (Oslostraße). Gartenabfall-Sammelplätze are out of scope.
const src = 'https://www.schweinfurt.de/umweltverkehr/abfall--entsorgung';
export default [
  L({
    kreis: '09662', city: 'Schweinfurt', site: 'oslostrasse', name: 'Wertstoffhof Schweinfurt',
    operator: 'Stadt Schweinfurt', address: 'Oslostraße 1, Schweinfurt',
    hours: H('mo-mi 08:00-16:00; do 08:00-17:00; fr 08:00-16:00; sa 08:00-13:00'),
    hours_note: 'Gewerbebetriebe und Großanlieferer: Mo–Do 08:00–15:00, Fr 08:00–13:00 Uhr.',
    appointment: 'none',
    access: 'Nur für Bürgerinnen und Bürger der Stadt Schweinfurt; Annahme nur mit gültigem Herkunftsnachweis (Formblatt kostenlos im Wertstoffhof).',
    notes: ['Bringgüter vorsortiert auf dem Fahrzeug anliefern.', 'Gartenabfall wird ganzjährig angenommen.', 'Restmüllsäcke erhältlich (65 l € 3,50; 110 l € 6,00).'],
    phone: '09721 51-580',
    exceptions: X({ '2026-12-11': '13:00' }),
    exceptions_source_url: 'https://www.schweinfurt.de/rathaus-politik/presse-und-bekanntmachungen/aktuelle-themen--nachrichten/17291.Geaenderte-Oeffnungszeiten-des-Wertstoffhofs-und-der-Kompostanlage-am-11.-Dezember.html',
    source_url: src,
    checked_at: '2026-12-08',
  }),
];
