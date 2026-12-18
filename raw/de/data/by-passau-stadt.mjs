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
  kreis: '09262', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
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
z('Passau', 'auerbach', 'Recyclinghof Passau Auerbach', 'Regensburger Str. 68 a, 94032 Passau', 'di,sa 09:00-12:00; fr 09:00-16:00', '+49 851751731', 'recyclinghof-passau-auerbach'),
  z('Passau', 'grubweg', 'Recyclinghof Passau Grubweg', 'Georg-Phillip-Wörlen-Str. 6, 94034 Passau', 'di,mi,sa 09:00-12:00; fr 13:00-16:00', '+49 85142392', 'recyclinghof-passau-grubweg'),
  z('Passau', 'haibach', 'Recyclinghof Passau Haibach', 'Kapuzinerstr. 57 (am P+R-Parkplatz), 94032 Passau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85130700', 'recyclinghof-passau-haibach', { drop: ['altolie'], acc: { kca: 'laut Hof-Seite nur Spraydosen/Aerosole und PU-Schaumdosen; Farben, Lösemittel und Altöl sind nicht aufgeführt', batterijen: 'Gerätebatterien, kostenlos' } }),
  z('Passau', 'heining', 'Recyclinghof Passau Heining', 'Alte Poststr. 77 a, 94036 Passau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85183804', 'recyclinghof-passau-heining'),
  z('Passau', 'hellersberg', 'Entsorgungs- und Recyclingzentrum Passau Hellersberg', 'Hellersberg 10, 94034 Passau', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8519562116', 'recyclingzentrum-passau-hellersberg', { sperr: true, card: true, rz: true,
    acc: { ...KMF, ...ETERNIT, zonnepanelen: '',
      kca: ACC_RH.kca + '; Laborchemikalien € 5,00 je kg nur nach Voranmeldung (Tel. 0851 95621-17 oder -18); größere Mengen Problemabfälle nach Anmeldung',
      'c-hout': 'separat, gebührenpflichtig; bis 100 kg € 18,00, darüber € 2,25 je angefangene 10 kg (netto)',
      gips: 'Baustoffe auf Gipsbasis ohne schädliche Verunreinigungen; bis 100 kg € 12,00, darüber € 1,50 je angefangene 10 kg (netto)',
      'bouw-sloopafval': 'brennbar, ohne schädliche Verunreinigungen; bis 100 kg € 15,00, darüber € 2,19 je angefangene 10 kg (netto)',
      grond: 'Boden und Steine mit Verunreinigungen; bis 100 kg € 6,00, darüber € 0,75 je angefangene 10 kg (netto)',
      kringloop: 'Flohmarkthalle für gebrauchsfähige Gegenstände (keine Elektrogeräte); wegen Bodensanierung seit 8.10.2026 vorübergehend eingestellt, laut ZAW bis voraussichtlich Mitte Dezember' },
    fees: [...FEES_KMF, ...FEES_ETERNIT,
      { item: 'Laborchemikalien (nach Voranmeldung)', price: '€ 5,00 je kg' }, { item: 'Laugenakkumulatoren', price: '€ 2,50 je kg' },
      { item: 'Ölfilter / ölverschmutzte Betriebsmittel je 120-l-Fass', price: '€ 35,00 je Stück' },
      { item: 'Altholz A IV bis 100 kg / je weitere angefangene 10 kg (Preisliste Bauabfälle, netto)', price: '€ 18,00 / € 2,25' },
      { item: 'Baustoffe auf Gipsbasis bis 100 kg / über 100 kg je angefangene 10 kg (netto)', price: '€ 12,00 / € 1,50' },
      { item: 'Gemischte Bau- und Abbruchabfälle bis 100 kg / über 100 kg je angefangene 10 kg (netto)', price: '€ 15,00 / € 2,19' },
      { item: 'Boden und Steine mit Verunreinigungen bis 100 kg / über 100 kg je angefangene 10 kg (netto)', price: '€ 6,00 / € 0,75' },
      { item: 'Nachverpacken von Nachtspeicherheizgeräten', price: '€ 35,00 je Gerät' }],
    notes: ['Bauabfälle (Preisliste Bauabfälle ERZ Passau-Hellersberg, gültig ab 1.5.2026) Mo–Fr 8–16 Uhr, größere Mengen nach Anmeldung.', 'Nachtspeicherheizgeräte nur ordnungsgemäß verpackt; das Personal entscheidet vor Ort.'],
    rec: { not_accepted: [], appointment_note: 'Laborchemikalien und größere Mengen Problemabfälle nur nach Voranmeldung (Tel. 0851 95621-17 oder -18).' }  }),
];
