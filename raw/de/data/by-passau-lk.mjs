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
  kreis: '09275', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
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
z('Aicha v.W.', 'aicha-v-w', 'Recyclinghof Aicha v.W.', 'Dreiburgenstr. 6 a, 94529 Aicha v.W.', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 854491353', 'recyclinghof-aicha-v-w'),
  z('Aidenbach', 'aidenbach', 'Recyclinghof Aidenbach', 'Am Gewerbepark 1, 94501 Aidenbach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85434618', 'recyclinghof-aidenbach'),
  z('Aldersbach', 'aldersbach', 'Recyclinghof Aldersbach', 'Kammerer-Weiher-Str. 2a, 94501 Aldersbach', 'di,sa 09:00-12:00; mi,fr 13:00-16:00', '+49 85434600', 'recyclinghof-aldersbach'),
  z('Bad Füssing', 'bad-fuessing', 'Recyclinghof Bad Füssing', 'Wies 13, 94072 Bad Füssing', 'di,fr 13:00-16:00; mi,sa 09:00-12:00', '+49 85371486', 'recyclinghof-bad-fuessing'),
  z('Bad Griesbach', 'bad-griesbach', 'Recyclinghof und Grüngutannahmestelle Bad Griesbach', 'Jahnstr. 5, 94086 Bad Griesbach', 'di,sa 09:00-12:00; mi 13:00-16:00; fr 09:00-16:00', '+49 8532920338', 'recyclinghof-bad-griesbach', { sperr: true, card: true }),
  z('Breitenberg', 'breitenberg', 'Recyclinghof Breitenberg', 'Schulstr. 27, 94139 Breitenberg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85847066', 'recyclinghof-breitenberg'),
  z('Fürstenstein', 'fuerstenstein', 'Recyclinghof Fürstenstein', 'Brunnenweg 1, 94538 Fürstenstein', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85044343', 'recyclinghof-fuerstenstein'),
  z('Fürstenzell', 'fuerstenzell', 'Recyclinghof Fürstenzell', 'Bahnhofstr. 57, 94081 Fürstenzell', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8502922164', 'recyclinghof-fuerstenzell'),
  z('Haarbach', 'haarbach', 'Recyclinghof Haarbach', 'Ortenburger Str. 20 a, 94542 Haarbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85351397', 'recyclinghof-haarbach'),
  z('Hauzenberg', 'hauzenberg', 'Recyclinghof Hauzenberg', 'Steinmetzstr. 6, 94051 Hauzenberg', 'di,mi,fr 09:00-16:00; sa 09:00-12:00', '+49 85866408', 'recyclinghof-hauzenberg', { sperr: true, card: true }),
  z('Hofkirchen', 'hofkirchen', 'Recyclinghof Hofkirchen', 'Gewerbegebiet 6, 94544 Hofkirchen', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85451698', 'recyclinghof-hofkirchen'),
  z('Hutthurm', 'hutthurm-buechlberg', 'Recyclinghof Hutthurm/Büchlberg', 'Goldener Steig 41, 94116 Hutthurm', 'di,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85053036', 'recyclinghof-hutthurm-buechlberg', { sperr: true, card: true }),
  z('Kirchham', 'kirchham', 'Recyclinghof Kirchham', 'Gewerbering 2, 94148 Kirchham', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85333314', 'recyclinghof-kirchham'),
  z('Kößlarn', 'koesslarn', 'Recyclinghof Kößlarn', 'Malgertsham 16 a, 94149 Kößlarn', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85361629', 'recyclinghof-koesslarn'),
  z('Malching', 'malching', 'Recyclinghof Malching', 'Lagerhausstr. 8, 94094 Malching', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8573913250', 'recyclinghof-malching'),
  z('Neuhaus', 'neuhaus', 'Recyclinghof Neuhaus', 'Passauer Str. 5, 94152 Neuhaus', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8503625', 'recyclinghof-neuhaus'),
  z('Neukirchen v.W.', 'neukirchen-v-w', 'Recyclinghof Neukirchen v.W.', 'Gewerbepark 3, 94154 Neukirchen v.W.', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85045108', 'recyclinghof-neukirchen-v-w'),
  z('Obernzell', 'obernzell', 'Recyclinghof Obernzell', 'Industriestr. 1, 94130 Obernzell', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8591565', 'recyclinghof-obernzell'),
  z('Ortenburg', 'ortenburg', 'Recyclinghof Ortenburg', 'Bahnhofstr. 20, 94496 Ortenburg', 'mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 8542919883', 'recyclinghof-ortenburg', { sperr: true, card: true }),
  z('Rotthalmünster', 'rotthalmuenster', 'Recyclinghof Rotthalmünster', 'Bahnhofstr. 14, 94094 Rotthalmünster', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85332432', 'recyclinghof-rotthalmuenster'),
  z('Ruderting', 'ruderting', 'Recyclinghof Ruderting', 'Passauer Str. 38, 94161 Ruderting', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85093926', 'recyclinghof-ruderting'),
  z('Ruhstorf', 'ruhstorf', 'Recyclinghof Ruhstorf', 'Bachanger 22 a, 94099 Ruhstorf', 'mo,mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85313786', 'recyclinghof-ruhstorf'),
  z('Salzweg', 'salzweg', 'Recyclinghof Salzweg', 'Am Schmidfeld 5, 94121 Salzweg', 'di,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85146103', 'recyclinghof-salzweg', { sperr: true, card: true }),
  z('Sonnen', 'sonnen', 'Recyclinghof Sonnen', 'Dr.-Vogt-Str. 7a, 94164 Sonnen', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85841702', 'recyclinghof-sonnen'),
  z('Tettenweis', 'tettenweis', 'Recyclinghof Tettenweis', 'Hauptstr. 59, 94167 Tettenweis', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8534969630', 'recyclinghof-tettenweis'),
  z('Thyrnau', 'thyrnau', 'Recyclinghof Thyrnau', 'Abteistr. 14 a, 94136 Thyrnau', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85018525', 'recyclinghof-thyrnau'),
  z('Tiefenbach', 'tiefenbach', 'Recyclinghof Tiefenbach', 'Grubmühlenweg 2, 94113 Tiefenbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85092913', 'recyclinghof-tiefenbach'),
  z('Tittling', 'tittling', 'Recyclinghof Tittling', 'Hörmannsdorf 26, 94104 Tittling', 'mo,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85044272', 'recyclinghof-tittling', { sperr: true }),
  z('Untergriesbach', 'untergriesbach', 'Recyclinghof Untergriesbach', 'Langer Str. 10, 94107 Untergriesbach', 'di 09:00-16:00; fr 13:00-16:00; sa 09:00-12:00', '+49 85938382', 'recyclinghof-untergriesbach', { sperr: true }),
  z('Wegscheid', 'wegscheid', 'Recyclinghof Wegscheid', 'Raiffeisenstr. 6, 94110 Wegscheid', 'mi 09:00-16:00; fr 13:00-16:00; sa 09:00-12:00', '+49 85928131', 'recyclinghof-wegscheid', { sperr: true }),
  z('Windorf', 'windorf', 'Recyclinghof Windorf', 'Passauer Str. 39 Am Sportzentrum, 94575 Windorf', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8541910689', 'recyclinghof-windorf'),
  z('Neuburg', 'neuburg-pfenningbach', 'Recyclingzentrum Neuburg-Pfenningbach', 'Hauptstr. 90, 94127 Neuburg', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 85023531', 'recyclingzentrum-neuburg-pfenningbach', { sperr: true, card: true, rz: true }),
  z('Pocking', 'pocking', 'Recyclingzentrum Pocking', 'Hartkirchner Str. 34, 94060 Pocking', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8531130490', 'recyclingzentrum-pocking', { sperr: true, card: true, rz: true }),
  z('Vilshofen', 'vilshofen', 'Recyclingzentrum Vilshofen', 'Allinger Str. 21, 94474 Vilshofen', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8541910772', 'recyclingzentrum-vilshofen', { sperr: true, card: true, rz: true }),
];
