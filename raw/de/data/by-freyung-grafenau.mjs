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
  kreis: '09272', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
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
z('Eppenschlag', 'eppenschlag', 'Recyclinghof Eppenschlag', 'Florianstr. 9a, 94536 Eppenschlag', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99289035468', 'recyclinghof-eppenschlag'),
  z('Freyung', 'freyung', 'Recyclinghof Freyung', 'Am Bahnhof 17, 94078 Freyung', 'di,fr 09:00-16:00; mi 13:00-16:00; sa 09:00-12:00', '+49 85511722', 'recyclinghof-freyung', { sperr: true }),
  z('Grainet', 'grainet', 'Recyclinghof Grainet', 'Fürholz-Kurzsäge 13, 94143 Grainet', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85851216', 'recyclinghof-grainet'),
  z('Haidmühle', 'haidmuehle', 'Recyclinghof Haidmühle', 'Hammerstr. 148, 94145 Haidmühle', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8556440', 'recyclinghof-haidmuehle'),
  z('Hinterschmiding', 'hinterschmiding', 'Recyclinghof Hinterschmiding', 'Vorderschm. - Freyunger Str. 67, 94146 Hinterschmiding', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85517310', 'recyclinghof-hinterschmiding'),
  z('Hohenau', 'hohenau', 'Recyclinghof Hohenau', 'Kirchl 28, 94545 Hohenau', 'di,fr 14:00-17:00; sa 09:00-12:00', '+49 85582870', 'recyclinghof-hohenau', {
    notes: ['Öffnungszeiten laut Gemeinde Hohenau: Di und Fr 14–17 Uhr, in den Wintermonaten 13–16 Uhr; Sa 9–12 Uhr. Wechsel mit der Zeitumstellung laut ZAW Donau-Wald. Freitag auf awg.de fehlerhaft ("13:00 bis 09:00 Uhr").'],
    unset: ['verify'],
    rec: {
      alt_hours: [{ label: 'Winteröffnungszeiten (ab Zeitumstellung Ende Oktober)', hours: H('di,fr 13:00-16:00; sa 09:00-12:00'), period: { wintertime: true, offset_days: 1 } }],
      hours_note: 'Sommer Di und Fr 14–17 Uhr, Winter (ab Zeitumstellung Ende Oktober bis Ende März) 13–16 Uhr; Sa 9–12 Uhr. Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
      hours_source_url: 'https://www.hohenau.de/verzeichnis/visitenkarte.php?mandat=103704',
    } }),
  z('Innernzell', 'innernzell', 'Recyclinghof Innernzell', 'Schulstr. 43, 94548 Innernzell', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85541388', 'recyclinghof-innernzell'),
  z('Jandelsbrunn', 'jandelsbrunn', 'Recyclinghof Jandelsbrunn', 'Helmut-Knaus-Str. 2, 94118 Jandelsbrunn', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85832862', 'recyclinghof-jandelsbrunn'),
  z('Mauth', 'mauth', 'Recyclinghof Mauth', 'Schachtelau 4, 94151 Mauth', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85571679', 'recyclinghof-mauth'),
  z('Neureichenau', 'neureichenau', 'Recyclinghof Neureichenau', 'Gern 20, 94089 Neureichenau', 'mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85832499', 'recyclinghof-neureichenau', { sperr: true, card: true }),
  z('Neuschönau', 'neuschoenau', 'Recyclinghof Neuschönau', 'Hochfeldstr. 23, 94556 Neuschönau', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85582740', 'recyclinghof-neuschoenau'),
  z('Perlesreut', 'perlesreut', 'Recyclinghof Perlesreut', 'Friedhofstr. 7, 94157 Perlesreut', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85558727', 'recyclinghof-perlesreut'),
  z('Philippsreut', 'philippsreut', 'Recyclinghof Philippsreut', 'Hauptstr. 44, 94158 Philippsreut', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85501764', 'recyclinghof-philippsreut'),
  z('Ringelai', 'ringelai', 'Recyclinghof Ringelai', 'Auweg 2, 94160 Ringelai', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 8555344', 'recyclinghof-ringelai'),
  z('Röhrnbach', 'roehrnbach', 'Recyclinghof Röhrnbach', 'Passauer Str. 47, 94133 Röhrnbach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85828671', 'recyclinghof-roehrnbach'),
  z('Saldenburg', 'saldenburg', 'Recyclinghof Saldenburg', 'Hauptstr. 2, 94163 Saldenburg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85044320', 'recyclinghof-saldenburg'),
  z('St. Oswald-Riedlhütte', 'sankt-oswald', 'Recyclinghof Sankt Oswald', 'Goldener Steig 42, 94568 St. Oswald-Riedlhütte', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85524776', 'recyclinghof-sankt-oswald'),
  z('Schöfweg', 'schoefweg', 'Recyclinghof Schöfweg', 'Herzog-Wilhelm-Str. 17, 94572 Schöfweg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9908332', 'recyclinghof-schoefweg'),
  z('Schönberg', 'schoenberg', 'Recyclinghof Schönberg', 'Regener Str. 100, 94513 Schönberg', 'mo,mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8554943704', 'recyclinghof-schoenberg', { sperr: true }),
  z('Spiegelau', 'spiegelau', 'Recyclinghof Spiegelau', 'Industriestr. 9 a, 94518 Spiegelau', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85536682', 'recyclinghof-spiegelau'),
  z('Thurmansbang', 'thurmansbang', 'Recyclinghof Thurmansbang', 'Schelmberg 12, 94169 Thurmansbang', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85041078', 'recyclinghof-thurmansbang'),
  z('Zenting', 'zenting', 'Recyclinghof Zenting', 'St. Jakobus-Weg 1, 94579 Zenting', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99071294', 'recyclinghof-zenting'),
  z('Grafenau', 'grafenau', 'Recyclingzentrum Grafenau', 'Wilhelm-Sedlbauer-Str. 7, 94481 Grafenau', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8552785', 'recyclingzentrum-grafenau', { sperr: true, card: true, rz: true }),
  z('Waldkirchen', 'waldkirchen', 'Recyclingzentrum Waldkirchen', 'Oberleinbach 35, 94065 Waldkirchen', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 85813408', 'recyclingzentrum-waldkirchen', { sperr: true, card: true, rz: true, notes: ['Anlieferungen mit Container- und Kippfahrzeugen nur Montag bis Freitag.'] }),
];
