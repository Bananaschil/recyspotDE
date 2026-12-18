import { A, H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
// Round 8: Annahmeliste je Hof ("Was kann ich hier sonst noch entsorgen?" auf der Hof-Seite); Preise aus der Preisliste
// Recyclinghöfe/-zentren (gültig ab 1.1.2026; Sperrmüllgebühr laut Sperrmüll-Faltblatt gültig bis Ende 2027); Liste der
// Sperrmüllsammelstellen und Anlagen mit Kartenzahlung (*) auf Seite 4 der Preisliste; Ausschlüsse beim Bauschutt aus der
// Recyclinghof-Broschüre; Zugang aus Abfallwirtschaftssatzung (§ 11), Verbandssatzung (§ 2) und Betriebsordnung des ZAW.
// Hours on awg.de are the Winteröffnungszeiten (since 26.10.2026); summer hours are only published from the March clock change.
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const PL = 'https://www.awg.de/fileadmin/user_upload/10_formulare_downloads/preise/recyclinghoefe_zentren_allgemein.pdf';
const FREE = 'kostenlos';
const ACC_RH = {
  papier: FREE, glas: FREE, pmd: 'kostenlos; Verkaufsverpackungen sauber und restentleert (auch Getränkekartons, Hohlkörper ab 5 l)',
  piepschuim: 'nur Verpackungsstyropor, kostenlos', folie: 'Folien größer DIN A4, kostenlos', metaal: 'kostenlos (auch Dosen, Kabelreste, Verpackungsaluminium)',
  textiel: 'kostenlos; sauber, tragfähig, in Säcken', frituurvet: 'kostenlos; im Öli-Eimer', kurk: FREE, cartridges: FREE,
  elektrisch: 'nur Elektrokleingeräte, kostenlos', lampen: 'Energiesparlampen und LED-Lampen kostenlos; Leuchtstoffröhren nur an Sperrmüllsammelstellen',
  batterijen: 'Gerätebatterien und Hochenergiebatterien, kostenlos',
  tuinafval: '1 Big Bag frei, darüber € 9,00 je Big Bag',
  puin: '2 Wannen frei, darüber € 11,00 je Big Bag; max. 1 Big Bag je Anlieferer und Öffnungstag',
  kca: 'max. 20 kg bzw. 20 l je Anlieferer und Öffnungstag; meist 1 kg frei, darüber € 2,00 je kg (Einzelpreise siehe Gebühren)',
  altolie: 'Gebinde bis 20 l; verunreinigte Altöle € 0,50 je Liter, Ölfilter € 1,00 je Stück',
};
const ACC_SP = {
  'grof-restafval': 'bis 100 kg pauschal € 12,50; darüber € 2,43 je angefangene 10 kg ab dem ersten kg',
  matrassen: 'als Sperrmüll, gebührenpflichtig', tapijt: 'Bodenbeläge als Sperrmüll, gebührenpflichtig',
  elektrisch: 'kostenlos (Haushaltsgroß- und -kleingeräte, Bildschirmgeräte)', 'koel-vries': 'kostenlos; nur haushaltsübliche Geräte',
  lampen: 'kostenlos (Energiesparlampen, LED-Lampen, Leuchtstoffröhren)', batterijen: 'kostenlos (Gerätebatterien, Hochenergie- und Kfz-Batterien)',
  vlakglas: 'ohne Rahmen; 2 Stück frei, bis 100 kg pauschal € 10,00, darüber € 1,00 je angefangene 10 kg', cd: 'kostenlos, ohne Hülle',
};
const ACC_HOLZ = { hout: 'Möbel-/Sperrmüllaltholz wie Sperrmüll, gebührenpflichtig; kein A-IV-Holz' };
const ACC_RZ = {
  banden: 'Pkw-/Motorradreifen € 5,00 (mit Felge € 7,00), Leicht-Lkw-/Traktorreifen unter 24 Zoll € 8,00 (€ 12,00), Lkw-/Traktorreifen 24–36 Zoll € 33,00 (€ 119,00) je Stück',
  'harde-kunststof': 'Nichtverpackungs-Kunststoffe, kostenlos',
};
const NA_BAU = ['asbest', 'mineralwolle', 'gips', 'dakleer', 'grond', 'c-hout'];
const NA_RH = ['grof-restafval', 'matrassen', 'hout', 'koel-vries', 'vlakglas', 'cd', 'banden', 'harde-kunststof'];
const FEES_RH = [
  { item: 'Wertstoffe, Verpackungen, Elektrokleingeräte, Batterien, Energiesparlampen, Alttextilien, Speisefette', price: 'kostenlos' },
  { item: 'Grüngut, Gartenabfälle (Freimenge 1 Big Bag)', price: '€ 9,00 je Big Bag' },
  { item: 'Bauschutt (Freimenge 2 Wannen, max. 1 Big Bag je Tag)', price: '€ 11,00 je Big Bag' },
  { item: 'Styroporsack', price: '€ 4,00 je 2-m³-Sack' },
  { item: 'Lösemittelhaltige Stoffe, nicht ausgehärtete Farben/Lacke, Pflanzenschutzmittel, Säuren und Laugen (je 1 kg frei)', price: '€ 2,00 je kg' },
  { item: 'Fotochemikalien', price: '€ 2,00 je kg' },
  { item: 'Nicht identifizierbare Problemabfälle', price: '€ 5,00 je kg' },
  { item: 'Feuerlöscher klein (bis 2 kg) / mittel und groß (bis 12 kg)', price: '€ 5,00 / € 10,00 je Stück' },
  { item: 'Spraydosen mit schädlichen Restinhalten, PU-Schaumdosen (3 Stück frei)', price: '€ 0,50 je Stück' },
  { item: 'Altöle verunreinigt', price: '€ 0,50 je Liter' },
  { item: 'Ölfilter', price: '€ 1,00 je Stück' },
  { item: 'Kondensatoren PCB-haltig bis 1 kg (1 kg frei)', price: '€ 3,00 je kg' },
  { item: 'Quecksilber metallisch', price: '€ 12,00 je kg' },
];
const FEES_SP = [
  { item: 'Sperrmüll aus Privathaushalten bis 100 kg', price: '€ 12,50 pauschal' },
  { item: 'Sperrmüll über 100 kg (Gewicht ab dem ersten kg)', price: '€ 2,43 je angefangene 10 kg' },
  { item: 'Flachglas ohne Rahmen bis 100 kg (2 Stück frei)', price: '€ 10,00 pauschal' },
  { item: 'Flachglas über 100 kg', price: '€ 1,00 je angefangene 10 kg' },
  { item: 'Elektro-Großgeräte, Kühlgeräte, Bildschirmgeräte, Leuchtstoffröhren, CDs, Kfz-Batterien', price: 'kostenlos' },
];
const FEES_RZ = [
  { item: 'Porenbeton (max. 1 Wanne je Tag)', price: '€ 8,00 je Wanne' },
  { item: 'Pkw-/Off-Road-/Motorradreifen ohne / mit Felge', price: '€ 5,00 / € 7,00 je Stück' },
  { item: 'Leicht-Lkw-/Industrie-/Traktorreifen unter 24 Zoll ohne / mit Felge', price: '€ 8,00 / € 12,00 je Stück' },
  { item: 'Lkw-/Traktorreifen 24–36 Zoll ohne / mit Felge', price: '€ 33,00 / € 119,00 je Stück' },
  { item: 'Nichtverpackungs-Kunststoffe', price: 'kostenlos' },
];
const KMF = { mineralwolle: 'nur Privathaushalte, staubdicht im KMF-Sack; bis 100 kg (bis 5 Säcke) € 13,00 je KMF-Sack, darüber € 6,00 je angefangene 10 kg' };
const FEES_KMF = [
  { item: 'Künstliche Mineralfaserabfälle aus Privathaushalten bis 100 kg (bis 5 KMF-Säcke)', price: '€ 13,00 je KMF-Sack' },
  { item: 'Künstliche Mineralfaserabfälle über 100 kg', price: '€ 6,00 je angefangene 10 kg' },
];
const ETERNIT = { asbest: 'nur Asbestzement („Eternit“) aus Privathaushalten, staubdicht verpackt; bis 100 kg € 12,00, darüber € 1,50 je angefangene 10 kg' };
const FEES_ETERNIT = [
  { item: 'Sonstige Inertabfälle (z. B. Eternit) aus Privathaushalten bis 100 kg', price: '€ 12,00 pauschal' },
  { item: 'Sonstige Inertabfälle über 100 kg', price: '€ 1,50 je angefangene 10 kg' },
];
const common = {
  kreis: '09271', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Winteröffnungszeiten (seit 26.10.2026, bis zur Zeitumstellung Ende März). Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  holidays: 'closed',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0,
    '2027-03-26': 0, '2027-03-29': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0, '2027-05-27': 0, '2027-11-01': 0 }),
  exceptions_source_url: 'https://www.awg.de/unternehmen/aktuelle-termine/verschiebung-der-leerungstage-bei-der-muellabfuhr-1',
  appointment: 'none',
  access: 'Für Abfallbesitzer im Verbandsgebiet des ZAW Donau-Wald (Landkreise Deggendorf, Freyung-Grafenau, Passau, Regen und Stadt Passau) in haushaltsüblichen Mengen. Abfälle getrennt anliefern und selbst abladen; Kinder nur mit Aufsichtsperson, Haustiere bleiben im Fahrzeug.',
  hazardous: true,
  fees_source_url: PL, fees_year: 2026,
  checked_at: '2026-12-18',
  verify: '[saison] Nur Winteröffnungszeiten auf awg.de; Sommerzeiten (ab Zeitumstellung 28.03.2027, nachmittags oft länger) erst im Frühjahr veröffentlicht.',
};
const PAY_CARD = 'Bar oder mit Karte; für Beträge unter € 30,00, die nicht bar bezahlt werden, fallen € 3,00 Bearbeitungsgebühr an.';
const PAY_CASH = 'Barzahlung; Kartenzahlung ist laut Preisliste nur an den dort markierten Sperrmüllsammelstellen und Recyclingzentren möglich.';
const LIM = 'Haushaltsübliche Mengen je Anlieferer und Öffnungstag; Problemabfälle max. 20 kg bzw. 20 l (Gebinde max. 20 l); Bauschutt max. 1 Big Bag.';
// extra: sperr = Sperrmüllsammelstelle, card = Kartenzahlung (* in der Preisliste; diese Höfe nehmen auch Altholz), rz = Recyclingzentrum,
// acc / na / fees / notes = per-Hof additions, drop = keys missing from the Hof page.
const z = (city, site, name, address, hours, phone, slug, extra = {}) => {
  const acc = { ...ACC_RH, ...(extra.sperr ? ACC_SP : {}), ...(extra.card && extra.sperr ? ACC_HOLZ : {}), ...(extra.rz ? ACC_RZ : {}), ...(extra.acc || {}) };
  for (const k of extra.drop || []) delete acc[k];
  const na = [...(extra.sperr ? [] : NA_RH), ...(extra.rz ? [] : ['banden', 'harde-kunststof']), ...NA_BAU].filter((k, i, a) => !(k in acc) && a.indexOf(k) === i);
  const r = L({
    ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
    accepts: A(acc), not_accepted: [...na, ...(extra.na || [])],
    fees: [...FEES_RH, ...(extra.sperr ? FEES_SP : []), ...(extra.rz ? FEES_RZ : []), ...(extra.fees || [])],
    payment: extra.card ? PAY_CARD : PAY_CASH,
    limits: LIM + (extra.sperr ? ' Sperrmüllteile max. ca. 2 m lang.' : '') + (extra.rz ? ' Porenbeton max. 1 Wanne.' : ''),
    notes: [...(extra.sperr ? ['Sperrmüllsammelstelle: Sperrmüll wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
    source_url: base + slug,
    ...(extra.rec || {}),
  });
  for (const k of extra.unset || []) delete r[k];
  return r;
};
export default [
z('Aholming', 'aholming', 'Recyclinghof Aholming', 'Sportplatzstr. 27, 94527 Aholming', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9938490', 'recyclinghof-aholming'),
  z('Auerbach', 'auerbach', 'Recyclinghof Auerbach', 'Am Lehmhügel 1, 94530 Auerbach', 'sa 09:00-12:00', '+49 99012730', 'recyclinghof-auerbach'),
  z('Außernzell', 'aussernzell', 'Entsorgungs- und Recyclingzentrum Außernzell', 'Eginger Str. 40, 94532 Außernzell', 'mo-fr 09:00-16:00; sa 09:00-14:00', '+49 9903920300', 'recyclinghof-aussernzell', { sperr: true, card: true, rz: true,
    acc: { ...KMF, ...ETERNIT, gips: 'Baustoffe auf Gipsbasis ohne schädliche Verunreinigungen; bis 100 kg € 12,00, darüber € 1,50 je angefangene 10 kg (netto)' },
    fees: [...FEES_KMF, ...FEES_ETERNIT, { item: 'Baustoffe auf Gipsbasis bis 100 kg (Preisliste Inertabfälle, netto)', price: '€ 12,00 pauschal' }, { item: 'Baustoffe auf Gipsbasis über 100 kg (netto)', price: '€ 1,50 je angefangene 10 kg' }],
    notes: ['Inert- und Bauabfälle für die Deponie Außernzell Mo–Fr 9–16 Uhr, größere Mengen nach Anmeldung (Preisliste Inertabfälle ERZ Außernzell, gültig ab 1.5.2026).'], rec: { not_accepted: ['c-hout'] }  }),
  z('Bernried', 'bernried', 'Recyclinghof Bernried', 'Kaltecker Str. 33, 94505 Bernried', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 9905705974', 'recyclinghof-bernried'),
  z('Buchhofen', 'buchhofen', 'Recyclinghof Buchhofen', 'Manndorf 1 a, 94533 Buchhofen', 'sa 09:00-12:00', '+49 99328184', 'recyclinghof-buchhofen'),
  z('Grafling', 'grafling', 'Recyclinghof Grafling', 'Dattinger Str. 14, 94539 Grafling', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 991286029', 'recyclinghof-grafling'),
  z('Grattersdorf', 'grattersdorf', 'Recyclinghof Grattersdorf', 'Lanzinger Str. 1, 94551 Grattersdorf', 'sa 09:00-12:00', '+49 99047598', 'recyclinghof-grattersdorf'),
  z('Hengersberg', 'hengersberg', 'Recyclinghof Hengersberg', 'Industriestr. 3, 94491 Hengersberg', 'di,fr 13:00-16:00; mi 09:00-16:00; sa 09:00-12:00', '+49 99012562', 'recyclinghof-hengersberg', { sperr: true, card: true }),
  z('Iggensbach', 'iggensbach', 'Recyclinghof Iggensbach', 'Lagerhausstr. 2 a, 94547 Iggensbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99032805', 'recyclinghof-iggensbach'),
  z('Künzing', 'kuenzing', 'Recyclinghof Künzing', 'Schulstr. 25, 94550 Künzing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8549508', 'recyclinghof-kuenzing'),
  z('Lalling', 'lalling', 'Recyclinghof Lalling', 'Waldstr. 1, 94551 Lalling', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 9904469', 'recyclinghof-lalling', { sperr: true }),
  z('Metten', 'metten', 'Recyclinghof und Grüngutannahmestelle Metten', 'Jahnstr. 18, 94526 Metten', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 9919883', 'recyclinghof-metten'),
  z('Moos', 'moos', 'Recyclinghof Moos', 'Aufeldstr. 26, 94554 Moos', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99388330', 'recyclinghof-moos'),
  z('Niederalteich', 'niederalteich', 'Recyclinghof Niederalteich', 'Scheibenstr. 7, 94557 Niederalteich', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99015024', 'recyclinghof-niederalteich'),
  z('Oberpöring', 'oberpoering', 'Recyclinghof Oberpöring', 'Wallersdorfer Str. 16, 94562 Oberpöring', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99371418', 'recyclinghof-oberpoering'),
  z('Offenberg', 'offenberg', 'Recyclinghof Offenberg', 'Moosgasse 17 Neuhausen, 94560 Offenberg', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99191121', 'recyclinghof-offenberg'),
  z('Osterhofen', 'osterhofen-gergweis', 'Recyclinghof Osterhofen-Gergweis', 'Auweg 18 an der Kläranlage, 94486 Osterhofen', 'fr 13:00-16:00; sa 09:00-12:00', '+49 854791021', 'recyclinghof-osterhofen-gergweis'),
  z('Osterhofen', 'osterhofen', 'Recyclinghof Osterhofen', 'Am Stadtwald 34, 94486 Osterhofen', 'di,fr 09:00-16:00; mi 13:00-16:00; sa 09:00-12:00', '+49 9932400118', 'recyclinghof-osterhofen', { sperr: true, card: true }),
  z('Otzing', 'otzing', 'Recyclinghof Otzing', 'Arndorfer Str. 2, 94563 Otzing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9931920397', 'recyclinghof-otzing'),
  z('Plattling', 'plattling', 'Recyclinghof und Grüngutannahmestelle Plattling', 'Nicolausstr. 8, 94447 Plattling', 'di,fr 09:00-16:00; mi 09:00-12:00; sa 09:00-14:00', '+49 993173720', 'recyclinghof-plattling', { sperr: true, card: true }),
  z('Schöllnach', 'schoellnach', 'Recyclinghof Schöllnach', 'Oblfinger Str. 3, 94508 Schöllnach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99032191', 'recyclinghof-schoellnach'),
  z('Stephansposching', 'stephansposching', 'Recyclinghof Stephansposching', 'Friedhofstr. 5, 94569 Stephansposching', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9935903991', 'recyclinghof-stephansposching', { drop: ['altolie'], acc: { kca: 'laut Hof-Seite nur Spraydosen/Aerosole' } }),
  z('Wallerfing', 'wallerfing', 'Recyclinghof Wallerfing', 'Oberpöringer Str. 16, 94574 Wallerfing', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99361098', 'recyclinghof-wallerfing'),
  z('Winzer', 'winzer', 'Recyclinghof Winzer', 'Ottach 4, 94577 Winzer', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8545255', 'recyclinghof-winzer'),
  z('Deggendorf', 'deggendorf', 'Recyclingzentrum Deggendorf', 'Hauptstr. 32, 94469 Deggendorf', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 991342921', 'recyclingzentrum-deggendorf', { sperr: true, card: true, rz: true, acc: { kringloop: 'Flohmarkthalle: gebrauchsfähige Gegenstände, keine Elektrogeräte' } }),
];
