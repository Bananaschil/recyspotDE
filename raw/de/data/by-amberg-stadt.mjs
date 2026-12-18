import { H, L } from '../lib.mjs';
// Stadt Amberg: two Wertstoffhöfe run for the city by Schmid & Zweck GmbH (amberg.de/abfallberatung).
// "Sommerzeit"/"Winterzeit" = clock-change based.
const src = 'https://amberg.de/abfallberatung';
const common = {
  kreis: '09361', city: 'Amberg', operator: 'Stadt Amberg (Betreiber: Schmid & Zweck GmbH)', phone: '09621 61084', appointment: 'none',
  fees: [{ item: 'Wertstoffe aus Privathaushalten (Metall, Elektrogeräte, Glas, Kartonagen, Lampen, Styropor, Grüngut u. a.)', price: 'kostenlos' }],
  fees_source_url: src,
  limits: 'Sperrmüll nur ein sperriges Einzelteil, das in einen normalen Pkw-Kofferraum passt; Mischglas nur in Kleinmengen.',
  source_url: src, checked_at: '2026-12-16',
};
const WINTER = (spec) => [{ label: 'Winterzeit', hours: H(spec), period: { wintertime: true, offset_days: 0 } }];
export default [
  L({ ...common, site: 'gailoh', district: 'Gailoh', name: 'Wertstoffhof Gailoh', address: 'Im Frauental 7, Amberg',
    hours: H('mo,mi,fr 10:00-12:00; di,do 16:00-18:00; sa 09:00-12:00'),
    alt_hours: WINTER('mo,mi,fr 10:00-12:00; di,do 15:00-17:00; sa 09:00-12:00'),
    notes: ['Grüngut ohne Mengenbeschränkung aus an die Hausmüllabfuhr angeschlossenen Grundstücken (bei Anlieferung durch Dritte mit Annahmeschein).'] }),
  L({ ...common, site: 'ig-nord', district: 'Industriegebiet Nord', name: 'Wertstoffhof Industriegebiet Nord', address: 'Max-Planck-Str. 25, 92224 Amberg',
    hours: H('mo,mi,fr 16:00-18:00; di,do 10:00-12:00; sa 13:00-16:00'),
    alt_hours: WINTER('mo,mi,fr 15:00-17:00; di,do 10:00-12:00; sa 13:00-16:00'),
    hazardous: true,
    notes: ['Zufahrt über August-Borsig-Straße.', 'Nur hier: Photovoltaikmodule, Nachtspeicherheizgeräte (mit Herkunftsnachweis und Voranmeldung) und Problemmüll (Voranmeldung bei der Abfallberatung; Sammeltermine am letzten Samstag im Februar, Juni und Oktober, 8–12:30 Uhr).', 'Solarthermiekollektoren gegen Entgelt (bis 1 m² € 15, 1–2 m² € 30, 2–3 m² € 45 pro Stück).'] }),
];
