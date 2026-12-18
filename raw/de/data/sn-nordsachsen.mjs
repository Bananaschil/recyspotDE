import { A, H, X, L, R } from '../lib.mjs';
// Landkreis Nordsachsen (14730). Waste authority: Landkreis via ASG (Abfall- und Servicegesellschaft des Landkreises
// Nordsachsen mbH). Wertstoffhöfe: Kreiswerke Delitzsch (Spröda, Lissa, Bad Düben, Taucha, Schkeuditz/Radefeld) and
// A.TO GmbH (Torgau, Rechau/Zöschau). Stadt Eilenburg has its own waste system (REMONDIS Eilenburg).
// Hours for the KWD sites from the ASG-Kalender 2026 (the live hours sit in an AbfallApp JS widget only).
const asgCal = 'https://asg-nordsachsen.de/images/service/ASG-Kalender-2026.pdf';
const ato = 'https://ato-online.de/';
// Round 8: acceptance from the Wertstoffhof table in the ASG-Kalender 2026 (same in both years; 2027 calendar text lists batteries at
// Spröda, Lissa, Torgau and Rechau-Zöschau). A.TO: Christmas closures and new hours from 04.01.2027 on the ato-online.de start page (16.12.2026).
const asgCal27 = 'https://asg-nordsachsen.de/images/service/ASG-Kalender-2027.pdf';
const ACC = { 'grof-restafval': 'kostenfrei für Gebührenzahler, max. 4 m³', elektrisch: 'kostenfrei', metaal: 'kostenfrei', papier: 'kostenfrei',
  kca: 'kostenfrei, nur zu den Annahmezeiten des Schadstoffsammelcontainers', tuinafval: 'kostenfrei für Privathaushalte, max. 2 m³',
  gft: 'kompostierbare Küchenabfälle, kostenfrei für Privathaushalte', textiel: 'noch tragbar, kostenfrei für Privathaushalte', cartridges: 'leere Tonerkartuschen', cd: 'ohne Hülle' };
const PAID = { banden: 'gegen Entgelt des Betreibers; Pkw-Reifen mit/ohne Felge, Moped-/Motorradreifen', asbest: 'nur verpackt, gegen Entgelt; vorher beim Betreiber anfragen',
  puin: 'unbelastet, gegen Entgelt', grond: 'unbelastet, gegen Entgelt', dakleer: 'gegen Entgelt', mineralwolle: 'nur verpackt, gegen Entgelt; vorher anfragen',
  hout: 'Bauholz, Paletten, Paneele; gegen Entgelt', restafval: 'gegen Entgelt', 'bouw-sloopafval': 'gegen Entgelt', gips: 'auch Gasbeton; gegen Entgelt' };
const acc = (big, batt, noAsbest) => ({ accepts: A({ ...ACC, ...(batt ? { batterijen: 'kostenfrei; Lithium-Akkus an den Polen abkleben' } : {}),
  ...(big ? Object.fromEntries(Object.entries(PAID).filter(([k]) => !(noAsbest && k === 'asbest'))) : {}) }),
  ...(big && noAsbest ? { not_accepted: ['asbest'] } : {}), accepts_source_url: asgCal, checked_at: '2026-12-18' });
const lk = {
  kreis: '14730', appointment: 'none', hazardous: true,
  access: 'Kostenfreie Abgabe nur für Abfallgebührenzahler im Landkreis Nordsachsen (außer Stadt Eilenburg). Herkunft wird geprüft: Personalausweis, Abfallgebührenbescheid o. ä. mitbringen.',
  fees: [
    { item: 'Sperrmüll, Elektroaltgeräte, Metallschrott, Papier, Pappe', price: 'kostenfrei für Gebührenzahler (Haushalte und Gewerbe)' },
    { item: 'Grünschnitt, Rasen, Laub, Alttextilien', price: 'kostenfrei für Privathaushalte' },
    { item: 'Restabfallsack 80 l', price: '5,50 €' },
  ],
  fees_source_url: asgCal,
  limits: 'Max. 2 m³ pro Anlieferung, Sperrmüll max. 4 m³, Grünschnitt max. 2 m³; Asbest max. 2 t jährlich.',
  notes: ['Schadstoffhaltige Haushaltsabfälle nur zu den Annahmezeiten des Schadstoffsammelcontainers.'],
};
const kwd = { ...lk, operator: 'Kreiswerke Delitzsch GmbH (im Auftrag des Landkreises Nordsachsen)', phone: '034202 33510', source_url: asgCal };
const atoBase = {
  ...lk, operator: 'Abfallwirtschaft Torgau-Oschatz GmbH (A.TO, im Auftrag des Landkreises Nordsachsen)', source_url: ato,
  hours: H('mo-mi 08:00-16:00; do 08:00-17:00; fr 08:00-16:00; sa 08:00-12:00'),
  hours_note: 'Ab 04.01.2027 ganzjährig diese Öffnungszeiten (bis Ende 2026: Mo–Fr 08:00–16:00, Sa 08:00–12:00 Uhr im Winter, im Sommer länger).',
  exceptions: X({ '2026-12-24': 0, '2027-01-02': 0 }), exceptions_source_url: ato,
  verify: '[quelle] A.TO-Meldung vom 16.12.2026 nennt Schließung "am 24. und Dezember 2026" – das zweite Datum fehlt (vermutlich 31.12.); nur 24.12. und 02.01.2027 übernommen.',
  none: ['payment', 'holidays'],
  notes: [...lk.notes, 'Gegen Entgelt des Betreibers u. a. Altreifen, Asbest (verpackt), Bauschutt, Bodenaushub, Dachpappe, mineralische Dämmstoffe, Holz, gemischte Abfälle, Gips.'],
};
const kwdBig = { notes: [...lk.notes, 'Gegen Entgelt des Betreibers u. a. Altreifen, Bauschutt, Bodenaushub, Dachpappe, Holz, gemischte Abfälle, Gips; Verkauf von Kompost und Betonschotter.'] };
const WIN = { from: '12-01', to: '02-29' };
const SUM = { from: '03-01', to: '11-30' };
const satWin = (weeks) => [R('sa 09:00-12:00', { weeks, period: WIN })];
const satAll = (weeks) => [R('sa 09:00-12:00', { weeks, period: WIN }), R('sa 08:30-14:00', { weeks, period: SUM })];
const sprSummer = [{ label: 'März bis November', hours: H('mo-fr 07:00-17:00; sa 08:30-14:00'), period: { from: '03-01', to: '11-30' } }];
export default [
  L({ ...kwd, ...kwdBig, city: 'Delitzsch', district: 'Spröda', site: 'sproeda', ...acc(true, true), none: ['payment', 'exceptions', 'holidays'], name: 'Wertstoffhof Spröda', address: 'An der B183a, 04509 Delitzsch OT Spröda',
    hours: H('mo-fr 07:00-15:00'), alt_hours: sprSummer, rules: satWin('odd'),
    hours_note: 'Öffnungszeiten Dezember bis Februar; dann samstags nur in ungeraden Kalenderwochen 09:00-12:00 Uhr. März bis November jeden Samstag.' }),
  L({ ...kwd, ...kwdBig, city: 'Wiedemar', district: 'Lissa', site: 'lissa', ...acc(true, true, true), none: ['payment', 'exceptions', 'holidays'], name: 'Wertstoffhof Lissa', address: 'Kattersnaundorfer Straße, 04509 Wiedemar OT Lissa',
    hours: H('mo-fr 07:00-15:00'), alt_hours: sprSummer, rules: satWin('even'),
    hours_note: 'Öffnungszeiten Dezember bis Februar; dann samstags nur in geraden Kalenderwochen 09:00-12:00 Uhr. März bis November jeden Samstag.' }),
  L({ ...kwd, city: 'Bad Düben', site: 'steinlache', ...acc(false, false), none: ['payment', 'exceptions', 'holidays'], name: 'Wertstoffhof Bad Düben', address: 'Steinlache 7a, 04849 Bad Düben',
    hours: H('di,do 09:00-16:00'), alt_hours: [{ label: 'März bis November', hours: H('di,do 09:00-17:00'), period: { from: '03-01', to: '11-30' } }], rules: satAll('even'),
    hours_note: 'Zusätzlich samstags in geraden Kalenderwochen: Dezember bis Februar 09:00-12:00 Uhr, März bis November 08:30-14:00 Uhr.' }),
  L({ ...kwd, city: 'Taucha', site: 'jubischstrasse', ...acc(false, false), none: ['payment', 'exceptions', 'holidays'], name: 'Wertstoffhof Taucha', address: 'Jubischstraße 9, 04425 Taucha',
    hours: H('di 08:30-12:00,12:30-17:00; mi-fr 09:00-12:00,12:30-16:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'März bis November', hours: H('di 08:30-12:00,12:30-18:00; mi-fr 09:00-12:00,12:30-17:00; sa 08:30-14:00'), period: { from: '03-01', to: '11-30' } }] }),
  L({ ...kwd, kreis: '14713', serves: ['14730'], city: 'Leipzig', district: 'GVZ Radefeld', site: 'radefeld-seilerweg', ...acc(false, false), none: ['payment', 'holidays'], name: 'Wertstoffhof Schkeuditz/Radefeld', address: 'Seilerweg 2, 04158 Leipzig (im GVZ Leipzig)',
    hours: H('mi,fr 09:00-16:00'), alt_hours: [{ label: 'März bis November', hours: H('mi,fr 09:00-17:00'), period: { from: '03-01', to: '11-30' } }], rules: satAll('odd'),
    hours_note: 'Zusätzlich samstags in ungeraden Kalenderwochen: Dezember bis Februar 09:00-12:00 Uhr, März bis November 08:30-14:00 Uhr. Laut Standort-Widget der KWD (gelesen 18.12.2026) sind Samstag 19.12.2026 und 02.01.2027 geschlossen; geöffnet 09.01. und 23.01.2027. Vom 21.12.2026 bis 03.01.2027 ganz geschlossen.',
    exceptions: X({ '2026-12-19': 0, '2026-12-23': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.kwdz.de/entsorgung/entsorgungsstandorte.html',
    notes: [...lk.notes, 'Wertstoffhof des Landkreises Nordsachsen auf Leipziger Stadtgebiet; nur für Gebührenzahler aus Nordsachsen.', 'Winterzeiten (Mi und Fr 09:00-16:00 Uhr, Sa 09:00-12:00 Uhr) im Standort-Widget auf kwdz.de bestätigt (Wochen 14.12.2026 bis 24.01.2027); Sommerzeiten laut ASG-Kalender.'] }),
  L({ ...atoBase, city: 'Torgau', site: 'gewerbering', ...acc(true, true), name: 'Betriebshof/Wertstoffhof Torgau', address: 'Gewerbering 51, 04860 Torgau', phone: '03421 77300-0', lat: 51.55782302, lng: 12.96659292 }),
  L({ ...atoBase, city: 'Oschatz', district: 'Rechau/Zöschau', site: 'rechau-zoeschau', ...acc(true, true), name: 'Betriebshof/Wertstoffhof Rechau/Zöschau', address: 'Am Blauen Berg 1, 04758 Oschatz', phone: '03435 921359', lat: 51.2796507, lng: 13.1559961 }),
  L({ kreis: '14730', city: 'Eilenburg', site: 'remondis-wurzener-landstrasse', name: 'REMONDIS Wertstoffhof Eilenburg', operator: 'REMONDIS Eilenburg GmbH (Entsorger der Stadt Eilenburg)',
    address: 'Wurzener Landstraße 9, 04838 Eilenburg', phone: '03423 690130', appointment: 'none',
    hours: H('mo 08:00-12:00,13:00-16:00; di 08:00-12:00,13:00-17:00; mi-fr 08:00-12:00,13:00-16:00'), rules: [R('sa 08:00-12:00', { nth: [2, 4] })],
    hours_note: 'Winteröffnungszeiten (1.11.-31.3.); zusätzlich jeden 2. und 4. Samstag im Monat 08:00-12:00 Uhr. Sommerzeiten nicht auf der Seite der Stadt angegeben.',
    access: 'Für Haushalte der Stadt Eilenburg (eigenes Abfallsystem, nicht die Wertstoffhöfe des Landkreises).',
    fees: [{ item: 'Sperrmüll aus privaten Haushalten', price: 'kostenfrei' }],
    fees_source_url: 'https://www.eilenburg.de/rathaus/buergerservice/abfallwirtschaft/',
    limits: 'Sperrmüll-Einzelteile max. 75 kg und max. 1 m x 2 m.',
    accepts: A({ 'grof-restafval': 'kostenfrei; Möbel, Matratzen, Teppiche, Federbetten u. ä. aus Privathaushalten',
      kca: 'nur bei der Schadstoffsammlung am 25.06.2027 (13:00–17:00 Uhr) und 26.06.2027 (08:00–11:30 Uhr); für Eilenburger kostenlos' }),
    accepts_source_url: 'https://www.eilenburg.de/rathaus/buergerservice/abfallwirtschaft/',
    none: ['payment', 'exceptions', 'holidays'], checked_at: '2026-12-18',
    source_url: 'https://www.eilenburg.de/rathaus/buergerservice/abfallwirtschaft/' }),
];
