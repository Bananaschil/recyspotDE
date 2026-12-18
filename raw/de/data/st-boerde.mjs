import { H, X, L } from '../lib.mjs';
// Kommunalservice Landkreis Börde AöR (KsB): five Kleinannahmestellen.
const src = 'https://www.ks-boerde.de/kleinannahmestellen';
const common = {
  kreis: '15083', operator: 'Kommunalservice Landkreis Börde AöR (KsB)', appointment: 'none',
  access: 'Für Bürgerinnen und Bürger des Landkreises Börde.',
  limits: 'Kleinmengen bis 200 kg; keine gefährlichen Abfälle (Asbest und Dachpappe von Privatanlieferern nur an den LKW-Waagen Elbeu und Wanzleben).',
  hours_note: 'Annahmeschluss 15 Minuten vor Ende der Öffnungszeit.',
  fees_source_url: 'https://www.ks-boerde.de/fileadmin/docs/satzungen/Gebuehrensaetze_fuer_Kleinanlieferer_ab_01.01.2025.pdf',
  exceptions_source_url: src,
  source_url: src,
};
const winter = (spec) => [{ label: 'Winterzeiten (November bis Februar)', hours: H(spec), period: { from: '11-01', to: '02-29' } }];
const x = (early) => X({ '2026-12-11': early, '2026-12-30': 0 });
export default [
  L({ ...common, city: 'Haldensleben', site: 'bornsche-strasse', name: 'Kleinannahmestelle Haldensleben', address: 'Bornsche Strasse an der B71 (ehemalige Mülldeponie), 39340 Haldensleben',
    hours: H('di 09:00-12:00,12:30-18:00; mi 09:00-12:00,12:30-15:00; do 09:00-12:00,12:30-17:00; fr 09:00-12:00,12:30-16:00; sa 08:00-12:00'),
    alt_hours: winter('di,do 09:00-12:00,12:30-17:00; mi 09:00-12:00,12:30-15:00; fr 09:00-12:00,12:30-16:00; sa 08:00-12:00'),
    exceptions: x('12:00') }),
  L({ ...common, city: 'Wolmirstedt', district: 'Elbeu', site: 'elbeu', name: 'Kleinannahmestelle Wolmirstedt OT Elbeu', address: 'Meitzendorfer Strasse 2, 39326 Wolmirstedt OT Elbeu',
    hours: H('mo 08:30-12:00,12:30-16:00; di 08:30-12:00,12:30-18:00; mi 08:30-12:00,12:30-15:00; do 08:30-12:00,12:30-17:00; fr 08:30-12:00,12:30-16:00; sa 08:00-12:00'),
    alt_hours: winter('mo,fr 08:30-12:00,12:30-16:00; di,do 08:30-12:00,12:30-17:00; mi 08:30-12:00,12:30-15:00'),
    notes: ['LKW-Waage Elbeu für gewerbliche Anlieferungen sowie Asbest und Dachpappe von Privatanlieferern: Mo-Do 07:00-12:00, 12:30-15:00; Fr 07:00-12:00, 12:30-14:00.'],
    exceptions: x('12:00') }),
  L({ ...common, city: 'Oebisfelde-Weferlingen', district: 'Oebisfelde', site: 'oebisfelde', name: 'Kleinannahmestelle Oebisfelde', address: 'Breiter Weg 4, 39646 Oebisfelde',
    hours: H('di,do 08:30-12:30,13:00-17:00; mi,fr 08:30-12:30,13:00-16:00; sa 08:30-12:00'),
    exceptions: x('11:30') }),
  L({ ...common, city: 'Wanzleben-Börde', district: 'Wanzleben', site: 'wanzleben', name: 'Kleinannahmestelle Wanzleben', address: 'An der Alten Tonkuhle 9, 39164 Wanzleben',
    hours: H('mo 08:30-12:00,12:30-16:00; di 08:30-12:00,12:30-18:00; mi 08:30-12:00,12:30-15:00; do 08:30-12:00,12:30-17:00; fr 08:30-12:00,12:30-16:00; sa 08:00-12:00'),
    alt_hours: winter('mo,fr 08:30-12:00,12:30-16:00; di,do 08:30-12:00,12:30-17:00; mi 08:30-12:00,12:30-15:00'),
    notes: ['LKW-Waage Wanzleben für gewerbliche Anlieferungen sowie Asbest und Dachpappe von Privatanlieferern: Mo-Do 07:00-12:00, 12:30-15:00; Fr 07:00-12:00, 12:30-14:00.'],
    exceptions: x('12:00') }),
  L({ ...common, city: 'Oschersleben (Bode)', site: 'am-pappelwald', name: 'Kleinannahmestelle Oschersleben', address: 'Am Pappelwald 7, 39387 Oschersleben',
    hours: H('di 08:00-12:00,13:00-18:00; mi 08:00-12:00,13:00-15:00; do 08:00-12:00,13:00-17:00; fr 08:00-12:00,13:00-16:00; sa 08:00-12:00'),
    alt_hours: winter('di,do 08:00-12:00,13:00-17:00; mi 08:00-12:00,13:00-15:00; fr 08:00-12:00,13:00-16:00; sa 08:00-12:00'),
    exceptions: x('11:30') }),
];
