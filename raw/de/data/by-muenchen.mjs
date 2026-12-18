import { H, L, X, A } from '../lib.mjs';
const base = 'https://www.awm-muenchen.de/abfall-entsorgen/abgabestellen/wertstoffhoefe/detail/';
const fees = 'https://www.awm-muenchen.de/fileadmin/Dateien_pdfs/WSH_Preisliste.pdf';
const flyer = 'https://www.awm-muenchen.de/fileadmin/Dateien_pdfs/WSH_Flyer.pdf';
const overview = 'https://www.awm-muenchen.de/abfall-entsorgen/abgabestellen/wertstoffhoefe';
// Round 8 (2026-12-18): accepts from Hof page + WSH-Flyer, fees from WSH_Preisliste (no year stated), closures from the Wertstoffhöfe overview.
const common = {
  kreis: '09162', city: 'München', operator: 'Abfallwirtschaftsbetrieb München (AWM)', appointment: 'none',
  hours: H('mo 10:30-19:00; di-fr 08:00-18:00; sa 07:30-15:00'),
  hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung. Ist am Montag ein Feiertag, öffnet der Wertstoffhof am Dienstag erst um 10:30 Uhr.',
  access: 'Nur für Münchnerinnen und Münchner. Nachweis über Wohn- oder Firmensitz in München mitbringen (Personalausweis, Reisepass, Abfallgebührenbescheid oder Meldebescheinigung). Keine Abfälle aus gewerblicher Tätigkeit; Hausmeister brauchen eine Anliefergenehmigung.',
  limits: 'Einmal pro Tag insgesamt max. 2 m³ (etwa ein Pkw-Kombi); bei Überschreitung keine Teilabladung. Gartenabfälle max. 1 m³, Problemabfälle max. 25 kg pro Tag. Bauschutt und größere Mengen nur an den Wertstoffhöfen plus (Freimann, Langwied, Steinhausen).',
  payment: 'Nur Kartenzahlung, kein Bargeld.',
  fees: [
    { item: 'Sperrmüll und Holz (bis 2 m³)', price: 'kostenlos' },
    { item: 'Gartenabfälle (max. 1 m³)', price: 'kostenlos' },
    { item: 'Kartonagen und Metalle (max. 2 m³)', price: 'kostenlos' },
    { item: 'Problemstoffe (bis 25 kg)', price: 'kostenlos' },
    { item: 'Gas-Einwegflaschen (haushaltsübliche Menge)', price: 'kostenlos' },
    { item: 'HBCDD-haltige Abfälle (bis 100 Liter)', price: 'kostenlos' },
    { item: 'Altöl', price: '€ 3,00 pro Liter' },
  ],
  fees_source_url: fees,
  accepts_source_url: flyer,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  exceptions_source_url: overview,
  none: ['holidays'],
  checked_at: '2026-12-18',
};
const plusFees = [
  { item: 'Sperrmüll und Holz (größere Mengen)', price: '€ 177,06 pro 1.000 kg; € 26,00 pauschal unter 200 kg' },
  { item: 'Bauschutt (max. 1 m³)', price: '€ 2,46 pro Eimer (ca. 10 kg, bis 10 Eimer); € 36,87 pauschal bis 200 kg; darüber € 245,82 pro 1.000 kg anteilig' },
  { item: 'Gartenabfälle (max. 3 m³)', price: '€ 81,12 pro 1.000 kg; € 15,00 pauschal unter 200 kg' },
  { item: 'Kartonagen (max. 5 m³) und Metalle', price: 'kostenlos' },
  { item: 'Altöl', price: '€ 3,00 pro Liter' },
  { item: 'Dispersionsfarbe (über 25 kg)', price: '€ 1,00 pro Liter' },
  { item: 'Problemstoffe (über 25 kg)', price: '€ 3,00 pro kg' },
  { item: 'Feuerlöscher', price: '€ 10,00 pro Stück' },
  { item: 'HBCDD-haltige Abfälle (max. 2.000 Liter)', price: '€ 100 ab 110 Liter' },
  { item: 'Gas-Pfandflaschen', price: '€ 5,00 bis 5 Liter; € 20,00 bis 15 Liter; € 40,00 über 15 Liter (je Stück)' },
  { item: 'Gas-Einwegflaschen', price: 'kostenlos' },
];
// Waste streams every AWM Wertstoffhof takes (Hof page "Annahme" + Flyer "Das können Sie anliefern").
const accBase = {
  'grof-restafval': 'bis 2 m³ kostenlos', matrassen: 'als Sperrmüll', tapijt: 'als Sperrmüll', hout: 'unbehandelt, bis 2 m³ kostenlos',
  tuinafval: 'max. 1 m³ kostenlos', papier: 'Kartonagen max. 2 m³ kostenlos', metaal: 'max. 2 m³ kostenlos', textiel: 'paarweise, in Tüten',
  elektrisch: '', 'koel-vries': '', lampen: '', batterijen: '', cd: '', kurk: 'Flaschenkorken', 'harde-kunststof': '', piepschuim: '', folie: '',
  gasflessen: 'Einwegflaschen kostenlos', kringloop: 'gut erhaltene Gegenstände für die Halle 2',
};
const accProb = { kca: 'bis 25 kg pro Tag kostenlos', altolie: '€ 3,00 pro Liter', asbest: 'max. 2 Einzelteile bis 70 cm Kantenlänge, staubdicht verpackt', mineralwolle: 'max. ein 70-Liter-Kunststoffsack, staubdicht verpackt' };
const accPlus = {
  'grof-restafval': 'bis 2 m³ kostenlos; größere Mengen € 177,06 pro 1.000 kg', hout: 'größere Mengen € 177,06 pro 1.000 kg', 'c-hout': '',
  puin: 'max. 1 m³ gegen Gebühr', tuinafval: 'max. 3 m³ gegen Gebühr', papier: 'Kartonagen max. 5 m³ kostenlos', metaal: 'kostenlos',
  zonnepanelen: 'ab 20 Modulen nur mit Voranmeldung', kca: 'bis 25 kg kostenlos, darüber € 3,00 pro kg',
  gasflessen: 'Einwegflaschen kostenlos; Pfandflaschen gegen Gebühr',
};
const GIPS = ['plus-in-freimann', 'plus-in-langwied', 'plus-in-steinhausen', 'in-perlach', 'in-englschalking', 'in-thalkirchen'];
const P = {
  even: 'Problemabfälle nur in geraden Kalenderwochen.',
  odd: 'Problemabfälle nur in ungeraden Kalenderwochen.',
  all: 'Problemabfälle zu den regulären Öffnungszeiten.',
  none: 'Keine Annahme von Problemabfällen.',
};
const hof = (slug, title, address, phone, lat, lng, prob, plus = false, extra = {}) => {
  const acc = { ...accBase, ...(prob !== 'none' ? accProb : {}), ...(plus ? accPlus : {}), ...(GIPS.includes(slug) ? { gips: 'Rigips, Ytong' } : {}) };
  if (extra.hazardous === false) for (const k of Object.keys(accProb)) delete acc[k]; // Problemstoffannahme temporarily closed
  const not = ['restafval', 'pmd', 'glas', ...(plus ? [] : ['puin', 'c-hout']), ...(GIPS.includes(slug) ? [] : ['gips']), ...(prob === 'none' ? ['kca', 'altolie'] : [])];
  return L({
    ...common, site: slug.replace(/^(plus-)?in-/, ''), name: `Wertstoffhof ${plus ? 'plus ' : ''}${title}`, address, phone, lat, lng,
    hazardous: prob !== 'none', notes: [P[prob]], ...(plus ? { fees: plusFees } : {}),
    ...(prob === 'none' ? { fees: common.fees.filter((f) => !/Altöl|Problemstoffe/.test(f.item)) } : {}),
    accepts: A(acc), not_accepted: not, source_url: base + 'wertstoffhof-' + slug, ...extra,
  });
};
export default [
  hof('in-allach', 'Allach', 'Am Neubruch 23, 80997 München', '089 233 772401', 48.192879, 11.49239, 'even'),
  hof('in-englschalking', 'Englschalking', 'Savitsstraße 79, 81929 München', '089 233 772406', 48.162792, 11.649281, 'even'),
  hof('in-feldmoching', 'Feldmoching', 'Lerchenstraße 13, 80995 München', '089 233 772404', 48.202858, 11.543413, 'odd'),
  hof('in-grosshadern', 'Großhadern', 'Tischlerstraße 3, 81377 München', '089 233 772408', 48.10397, 11.475825, 'odd'),
  hof('in-nymphenburg', 'Nymphenburg', 'Arnulfstraße 290, 80639 München', '089 233 772402', 48.153641, 11.51443, 'none'),
  hof('in-perlach', 'Perlach', 'Bayerwaldstraße 33, 81737 München', '089 233 772403', 48.088139, 11.63007, 'odd'),
  hof('in-sendling-westpark', 'Sendling-Westpark', 'Tübinger Straße 13, 80686 München', '089 233 772410', 48.132072, 11.526337, 'all'),
  hof('in-thalkirchen', 'Thalkirchen', 'Thalkirchner Straße 260, 81371 München', '089 233 772407', 48.108318, 11.545622, 'all'),
  hof('in-trudering', 'Trudering', 'Mauerseglerstraße 9, 81827 München', '089 233 772405', 48.117729, 11.6906, 'even'),
  hof('plus-in-freimann', 'Freimann', 'Lindberghstraße 8a, 80939 München', '089 233 772411', 48.191097, 11.600079, 'all', true),
  hof('plus-in-langwied', 'Langwied', 'Mühlangerstraße 100, 81245 München', '089 233 772412', 48.170952, 11.442382, 'all', true),
  hof('plus-in-steinhausen', 'Steinhausen', 'Truderinger Straße 2a, 81677 München', '089 233 772409', 48.136761, 11.62077, 'all', true, {
    hazardous: false, notes: ['Problemstoffannahme wegen Umbau- und Nachrüstungsarbeiten derzeit geschlossen; sonst Problemabfälle zu den regulären Öffnungszeiten.'],
    verify: '[neu] Problemstoffannahme wegen Umbau derzeit geschlossen, Wiedereröffnung ohne Datum; danach Annahme zu den Öffnungszeiten.',
  }),
];
