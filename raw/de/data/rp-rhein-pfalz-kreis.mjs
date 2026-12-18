import { H, L, R, A } from '../lib.mjs';
const acc = (oil) => A({ tuinafval: 'kostenlos (max. 1 m³ pro Woche)', puin: 'kostenlos (verwertbar, max. eine Kofferraumladung pro Woche)', elektrisch: 'kostenlos (max. 4 Großgeräte pro Woche, keine Kühlgeräte)', batterijen: 'kostenlos', lampen: 'kostenlos',
  metaal: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', kurk: 'kostenlos', ...(oil ? { altolie: 'kostenlos (max. 10 l pro Woche)' } : {}) });
// Eigenbetrieb Abfallwirtschaft Rhein-Pfalz-Kreis: 16 Wertstoffhöfe (Hanhofen = nur Grünschnitt, nicht aufgenommen).
const SRC = 'https://www.rhein-pfalz-kreis.de/verwaltung-region/eigenbetrieb-abfallwirtschaft/wertstoffhoefe/';
const P = (label, from, to, spec) => ({ label, hours: H(spec), period: { from, to } });
const noOil = 'Kein Altöl und keine ölverschmutzten Betriebsmittel.';
const hof = (city, site, address, hours, extra = {}) => L({
  kreis: '07338', city, site, name: `Wertstoffhof ${city}`, operator: 'Eigenbetrieb Abfallwirtschaft Rhein-Pfalz-Kreis', address, appointment: 'none',
  hours: H(hours),
  access: 'Für Einwohner des Rhein-Pfalz-Kreises; haushaltsübliche Mengen.',
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }],
  limits: 'Grünabfälle max. 1 m³ pro Woche; mineralischer Bauschutt max. eine Kofferraumladung pro Woche; Elektrogeräte max. 4 Großgeräte pro Woche; Altöl max. 10 l pro Woche.',
  notes: ['Annahme von Grünabfällen, verwertbarem Bauschutt, Elektrogeräten (keine Kühlgeräte), Batterien, Energiesparlampen, Metallschrott, CDs/DVDs, Druckerpatronen, Korken und Bauschaumdosen.'],
  phone: '0621 5909-5555', source_url: SRC, accepts: acc(true), not_accepted: ['koel-vries'], none: ['payment', 'holidays', 'exceptions'], checked_at: '2026-12-18', ...extra,
});
const n = (...x) => ({ notes: [hof('x', 'x', 'x', 'sa 08:00-09:00').notes[0], ...x], accepts: acc(false), not_accepted: ['koel-vries', 'altolie'] });
export default [
  hof('Altrip', 'altrip', 'Am Waldpark 6 (hinter dem Bauhofgelände), Altrip', 'sa 08:00-12:00', {
    alt_hours: [P('März bis Juni', '03-01', '06-30', 'mi 16:00-18:00; sa 08:00-12:00'), P('September bis November', '09-01', '11-30', 'mi 16:00-18:00; sa 08:00-12:00')], ...n(noOil) }),
  hof('Bobenheim-Roxheim', 'bobenheim-roxheim', 'Industriestraße 12 (Bauhofgelände), Bobenheim-Roxheim', 'sa 08:00-12:30', {
    alt_hours: [P('April bis Oktober', '04-01', '10-31', 'mi 16:00-18:00; sa 08:00-12:30')] }),
  hof('Böhl-Iggelheim', 'boehl-iggelheim', 'An der L 528 (Bauhofgelände / Kläranlage), Böhl-Iggelheim', 'sa 08:00-12:00', {
    alt_hours: [P('April bis Juni', '04-01', '06-30', 'di 16:00-18:00; sa 08:00-12:00'), P('September bis November', '09-01', '11-30', 'di 16:00-18:00; sa 08:00-12:00')], ...n(noOil) }),
  hof('Dannstadt-Schauernheim', 'dannstadt-schauernheim', 'Am Rathausplatz (Bauhofgelände), Dannstadt-Schauernheim', 'mi 16:30-18:30; sa 09:00-12:00', n(noOil)),
  hof('Dudenhofen', 'dudenhofen', 'Jahnstraße 12 (Bauhofgelände), Dudenhofen', 'do 14:30-18:00', {
    hours_note: 'Zusätzlich mittwochs vor Feiertagen, die auf einen Donnerstag fallen, 14:30-18:00 Uhr.', ...n(noOil) }),
  hof('Harthausen', 'harthausen', 'Raiffeisenstraße 6 (Bauhofgelände), Harthausen', '', {
    rules: [R('sa 08:00-12:00', { nth: [2, 4, 5] })], hours_note: 'Nur am 2., 4. und 5. Samstag im Monat geöffnet (8:00-12:00 Uhr).', ...n(noOil) }),
  hof('Heßheim', 'hessheim', 'Willersinnstraße 1 (neben Süd-Müll-Betriebsgelände), Heßheim', 'sa 08:00-12:00', {
    alt_hours: [P('April bis Oktober', '04-01', '10-31', 'mi 16:00-18:00; sa 08:00-12:00')], ...n(noOil) }),
  hof('Lambsheim', 'lambsheim', 'Am Holzacker (Neuweide), Lambsheim', 'sa 08:00-12:00', {
    alt_hours: [P('April bis Oktober', '04-01', '10-31', 'mi 16:00-18:00; sa 08:00-12:00')] }),
  hof('Maxdorf', 'maxdorf', 'Heideweg / Vor dem Pfingstberg (am Kreishallenbad), Maxdorf', 'sa 08:00-12:00', {
    alt_hours: [P('März bis November', '03-01', '11-30', 'mi 16:00-17:00; sa 08:00-12:00')], ...n(noOil) }),
  hof('Mutterstadt', 'mutterstadt', 'In der Schlicht 6 (neben Betriebsgelände der Firma Zeller), Mutterstadt', 'mo-fr 08:00-17:00; sa 08:00-12:00', n(noOil)),
  hof('Neuhofen', 'neuhofen', 'Bachstadenweg (Gelände im Außenbereich), Neuhofen', 'sa 09:00-14:00', {
    alt_hours: [P('März bis Mai', '03-01', '05-31', 'mi 15:00-17:00; sa 09:00-14:00'), P('September bis Oktober', '09-01', '10-31', 'mi 15:00-17:00; sa 09:00-14:00'), P('November', '11-01', '11-30', 'mi 14:30-16:30; sa 09:00-14:00')], ...n(noOil) }),
  hof('Otterstadt', 'otterstadt', 'Schulstraße 15 (Bauhofgelände), Otterstadt', '', {
    rules: [R('sa 10:00-12:00', { nth: [1], period: { from: '12-01', to: '02-29' }, label: 'Dezember bis Februar' })],
    hours_note: 'März bis November jeden Samstag; Dezember bis Februar nur am 1. Samstag im Monat geöffnet (10:00-12:00 Uhr).',
    alt_hours: [P('März', '03-01', '03-31', 'sa 10:00-12:00'), P('April bis Oktober', '04-01', '10-31', 'mi 17:00-18:00; sa 10:00-12:00'), P('November', '11-01', '11-30', 'sa 10:00-12:00')],
    notes: ['Annahme von Grünabfällen, Bauschutt, CDs/DVDs, Druckerpatronen und Korken.', 'Kein Altöl, kein Metallschrott, keine Elektrogeräte.'],
    accepts: A({ tuinafval: 'kostenlos', puin: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', kurk: 'kostenlos' }), not_accepted: ['altolie', 'metaal', 'elektrisch'] }),
  hof('Römerberg', 'roemerberg', 'Philippsburger Straße (Kläranlagengelände), Römerberg', 'sa 08:00-13:00', {
    alt_hours: [P('März bis November', '03-01', '11-30', 'mi 16:00-18:00; sa 08:00-13:00')],
    hours_note: 'Mittwochs ausschließlich Grünabfall-Annahme.' }),
  hof('Schifferstadt', 'kreisbauschuttdeponie', 'An der L 454 / Kreuzung Langgasse (Gelände der Kreisbauschuttdeponie), Schifferstadt', 'mo-fr 08:00-11:45,12:30-16:45; sa 08:00-12:15', {
    alt_hours: [P('1. April bis 30. September', '04-01', '09-30', 'mo-fr 07:30-11:45,12:30-16:45; sa 07:30-12:15')] }),
  hof('Waldsee', 'waldsee', 'In den Fahrgärten 14 (Bauhofgelände), Waldsee', 'sa 10:00-12:00', {
    alt_hours: [P('April bis Oktober', '04-01', '10-31', 'mi 16:00-18:00; sa 10:00-12:00')] }),
];
