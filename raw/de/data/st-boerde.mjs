import { H, X, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): Gebührensätze für Kleinanlieferer ab 01.01.2025 (Anlage 2 AGS, inkl. Stückgut-Liste). Keine 2027-Sätze veröffentlicht.
// Schließtage laut Seite nur 11.12. (früher Schluss) und 30.12.2026; für 24./31.12. und die Feiertage nennt KsB nichts.
const v = (a, b, c, d) => `bis 0,03 m³ ${a} / bis 0,25 m³ ${b} / bis 0,5 m³ ${c} / bis 1 m³ ${d} Euro, jeder weitere m³ ${d} Euro`;
const baseAcc = {
  papier: 'gebührenfrei', metaal: 'Schrott/Metalle gebührenfrei', elektrisch: 'gebührenfrei', textiel: 'Bekleidung gebührenfrei',
  tuinafval: 'Ast- und Heckenschnitt aus Privathaushalten bis 3 m³ je Anlieferung gebührenfrei (darüber 5 Euro/m³); Rasen, Laub: ' + v('1,00', '3,50', '6,00', '10,00'),
  'grof-restafval': 'aus Privathaushalten gebührenfrei', restafval: v('2,50', '8,00', '16,00', '30,00'),
  puin: 'Bauschutt: ' + v('4,00', '12,00', '23,00', '45,00') + '; Toilette/Waschbecken 4 Euro/Stück', 'bouw-sloopafval': v('4,00', '12,00', '23,00', '45,00'),
  grond: 'Boden und Steine: ' + v('3,00', '10,00', '23,00', '38,00'), gips: v('2,00', '7,00', '14,00', '27,00'), hout: v('2,00', '7,00', '13,00', '23,00'),
  gasflessen: 'Gasflaschen/Feuerlöscher nur ohne Ventil, 3 Euro/Stück', banden: 'Pkw-Reifen 4 Euro (ohne Felge) bzw. 5 Euro (mit Felge)', batterijen: 'Bleibatterie 9 Euro/Stück',
};
const fees = [
  { item: 'Papier, Pappe, Schrott, Metalle, E-Geräte, Bekleidung, Sperrmüll aus Privathaushalten', price: 'gebührenfrei' },
  { item: 'Ast- und Heckenschnitt aus Privathaushalten', price: 'bis 3 m³ je Anlieferung gebührenfrei, jeder weitere m³ 5,00 Euro' },
  { item: 'Grünabfälle krautig (Rasen, Laub)', price: v('1,00', '3,50', '6,00', '10,00') },
  { item: 'Gemischte Siedlungsabfälle', price: v('2,50', '8,00', '16,00', '30,00') },
  { item: 'Bauschutt, gemischte Bau- und Abbruchabfälle', price: v('4,00', '12,00', '23,00', '45,00') },
  { item: 'Boden und Steine', price: v('3,00', '10,00', '23,00', '38,00') },
  { item: 'Baustoffe auf Gipsbasis, Gasbeton', price: v('2,00', '7,00', '14,00', '27,00') },
  { item: 'Holz', price: v('2,00', '7,00', '13,00', '23,00') },
  { item: 'BigBag für Asbestplatten / Asbestbruch', price: '12,00 / 8,00 Euro' },
  { item: 'Badewanne/Duschtasse, Kunststofftank (restentleert, zerschnitten)', price: '15,50 Euro/Stück' },
];
const post = (r) => {
  const acc = { ...baseAcc };
  const waage = ['elbeu', 'wanzleben'].includes(r.site);
  if (waage) {
    acc.banden += '; Lkw-Reifen 16 Euro, Traktorreifen 40 Euro (ohne Felge)';
    acc.asbest = 'von Privatanlieferern nur über die LKW-Waage (Mo-Fr); BigBag 12 Euro (Platten) bzw. 8 Euro (Bruch)';
    acc.dakleer = 'von Privatanlieferern nur über die LKW-Waage (Mo-Fr)';
  }
  if (r.site === 'elbeu') acc['c-hout'] = 'Holz mit gefährlichen Stoffen: ' + v('3,00', '10,00', '19,00', '35,00') + ', nur Kleinmengen bis 1 m³';
  return { ...r, accepts: A(acc), ...(waage ? {} : { not_accepted: ['asbest', 'dakleer'] }) };
};
// Kommunalservice Landkreis Börde AöR (KsB): five Kleinannahmestellen.
const src = 'https://www.ks-boerde.de/kleinannahmestellen';
const common = {
  kreis: '15083', operator: 'Kommunalservice Landkreis Börde AöR (KsB)', appointment: 'none',
  access: 'Für Bürgerinnen und Bürger des Landkreises Börde.',
  limits: 'Kleinmengen bis 200 kg; keine gefährlichen Abfälle (Asbest und Dachpappe von Privatanlieferern nur an den LKW-Waagen Elbeu und Wanzleben).',
  hours_note: 'Annahmeschluss 15 Minuten vor Ende der Öffnungszeit.',
  fees_source_url: 'https://www.ks-boerde.de/fileadmin/docs/satzungen/Gebuehrensaetze_fuer_Kleinanlieferer_ab_01.01.2025.pdf',
  exceptions_source_url: src,
  fees, phone: '039201 7033200 (KsB Bürger- und Servicetelefon)', none: ['payment', 'holidays'], checked_at: '2026-12-18',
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
].map(post);
