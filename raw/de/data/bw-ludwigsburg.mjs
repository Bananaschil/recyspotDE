import { H, X, L, A } from '../lib.mjs';
// Wertstoffhof WASSERTURM Plus in Kornwestheim (Am Wasserturm) is closed for rebuilding since 13.04.2026 "bis voraussichtlich Ende des Jahres";
// no record yet (no reopening date or hours published, checked 2026-12-18).
const base = 'https://www.avl-ludwigsburg.de/annahmestellen/wertstoffhoefe/';
const abc = 'https://www.avl-ludwigsburg.de/infothek/wertstoff-abc/von-a-bis-z/';
const preis = 'https://www.avl-ludwigsburg.de/fileadmin/Files/Ressourcen-Logistik/Infoblaetter-Privathaushalte/AVL-Preisliste-Privatkunden_2026_-_ab_01.02.26.pdf';
// Prices: Wertstoff-ABC pages (some marked "2027"), rest from the Preisliste 2026.
const P = {
  sperr: 'mit Wertstoffhof-Karte kostenlos (insgesamt 10 m³ pro Kartenjahr, max. 5 m³ je Anlieferung); sonst € 42,72 je m³ oder € 244,05 je t (2027)',
  kunst: 'mit Wertstoffhof-Karte kostenlos, sonst gebührenpflichtig',
  reifen: 'Pkw-Reifen ohne Felge € 3,61, mit Felge € 6,61 je Stück',
  aussen: '€ 23,60 je m³ oder € 112,34 je t (2027)',
  renoholz: 'Renovierungsholz € 15,44 je m³ oder € 73,48 je t (2027); Möbelholz (zerlegt) kostenlos',
  renorest: '€ 53,44 je m³ oder € 305,38 je t (2027)',
  schutt: 'bis 200 kg pauschal € 13,50, sonst € 65,50 je t; Kleinpauschale bis 60 l € 8,50',
  asbest: 'bis 200 kg pauschal € 24,50, sonst € 119,00 je t; nur verpackt',
  kmf: 'bis 200 kg pauschal € 50,00, sonst € 690,20 je t; nur verpackt',
  gips: 'bis 200 kg pauschal € 19,50, sonst € 95,20 je t',
  boden: 'bis 200 kg pauschal € 12,50, sonst € 61,88 je t',
  dach: 'bis 200 kg pauschal € 50,00, sonst € 485,00 je t; nur bis 1 m³',
};
const FEES = [
  { item: 'Wertstoffe (Altmetall, Elektroaltgeräte, Papier, Glas, Verpackungen, Möbelholz, Textilien, Batterien, Lampen u. a.)', price: 'kostenlos' },
  { item: 'Restsperrmüll mit Wertstoffhof-Karte (10 m³ pro Kartenjahr)', price: 'kostenlos' },
  { item: 'Restsperrmüll ohne Wertstoffhof-Karte (2027)', price: '€ 42,72 je m³ oder € 244,05 je t' },
  { item: 'Außenholz (2027)', price: '€ 23,60 je m³ oder € 112,34 je t' },
  { item: 'Renovierungsholz (2027)', price: '€ 15,44 je m³ oder € 73,48 je t' },
  { item: 'Renovierungsrestmüll (2027)', price: '€ 53,44 je m³ oder € 305,38 je t' },
  { item: 'Restmüll (Preisliste 2026)', price: '€ 53,96 je m³ oder € 308,30 je t' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 3,61 / € 6,61 je Stück' },
  { item: 'Lkw- und Traktorreifen (nur Burghof Plus)', price: '€ 22,71 je Stück oder € 344,08 je t' },
  { item: 'Bauschutt bis DK I', price: 'pauschal € 13,50 bis 200 kg, sonst € 65,50 je t' },
  { item: 'Bauschutt Kleinpauschale bis 60 l (Preisliste 2026)', price: '€ 8,50' },
  { item: 'Asbest', price: 'pauschal € 24,50 bis 200 kg, sonst € 119,00 je t' },
  { item: 'Künstliche Mineralfasern (Mineralwolle)', price: 'pauschal € 50,00 bis 200 kg, sonst € 690,20 je t' },
  { item: 'Asphalt (unbelastet)', price: 'pauschal € 19,00 bis 200 kg, sonst € 91,63 je t' },
  { item: 'Boden und Erde', price: 'pauschal € 12,50 bis 200 kg, sonst € 61,88 je t' },
  { item: 'Gips', price: 'pauschal € 19,50 bis 200 kg, sonst € 95,20 je t' },
  { item: 'Dachbahnen (2026)', price: 'pauschal € 50,00 bis 200 kg, sonst € 485,00 je t' },
  { item: 'Minipauschale kleine Einzelstücke / gefährliche Abfälle / mineralische Einzelstücke (Preisliste 2026)', price: '€ 5,00 / € 12,00 / € 5,00 je Stück' },
];
const ACC_BASE = {
  metaal: '', textiel: '', banden: P.reifen, batterijen: '', cd: '', elektrisch: 'groß und klein, kostenlos', lampen: '', kurk: '',
  hout: 'Möbelholz (zerlegt), kostenlos', papier: '', glas: '', pmd: '', 'grof-restafval': P.sperr,
};
const PLUS = { 'c-hout': P.aussen, hout: P.renoholz, 'bouw-sloopafval': P.renorest, puin: P.schutt };
const common = {
  kreis: '08118', operator: 'AVL Abfallverwertungsgesellschaft des Landkreises Ludwigsburg mbH', appointment: 'none', phone: '07141 / 6890 900',
  access: 'Für Privathaushalte aus dem Landkreis Ludwigsburg. Wertstoffhof-Karte (kommt mit dem Gebührenbescheid) für Restsperrmüll und Kunststoffe mitbringen. Kleingewerbe aus dem Landkreis teilweise zugelassen, mit eigenen Regeln und Preisen.',
  limits: 'Nur Fahrzeuge bis max. 3,5 t. Restsperrmüll max. 5 m³ je Anlieferung.',
  payment: 'Gebühren werden bei der Anlieferung bar bezahlt (z. B. Restsperrmüll ohne Wertstoffhof-Karte).',
  fees: FEES, fees_source_url: abc + 'mineralische-abfaelle-von-privat/',
  accepts_source_url: abc,
  hours_note: 'Bei großem Andrang sind frühere Schließungen möglich.',
  notes: [
    'Restsperrmüll und Kunststoffe mit Wertstoffhof-Karte kostenlos, sonst gebührenpflichtig.',
    'PU-Schaumdosen werden kostenlos angenommen. Schadstoffe nur beim Schadstoffmobil.',
    `Restmüll-, Minipauschalen- und Kleinpauschalenpreise aus der Preisliste 2026: ${preis}`,
  ],
  none: ['holidays'],
  checked_at: '2026-12-18',
};
const std = (closed) => H(['mo', 'di', 'mi', 'do', 'fr'].filter((d) => d !== closed).join(',') + ' 08:45-12:30,13:30-17:00; sa 08:45-13:00');
const xmas = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 };
const hof = (slug, r, ex = xmas) => L({ ...common, ...r, source_url: base + slug + '/', exceptions: X(ex), exceptions_source_url: base + slug + '/' });
export default [
  hof('asperg', { city: 'Asperg', site: 'lehenfeld', name: 'Wertstoffhof LEHENFELD Plus', address: 'Lehenfeld 20, 71679 Asperg', hours: std('mi'), lat: 48.91921, lng: 9.1334615,
    accepts: A({ ...ACC_BASE, ...PLUS, 'harde-kunststof': P.kunst, kringloop: 'gut erhaltene Gebrauchtwaren (Warenwandel-Container)' }) }),
  hof('bietigheim-bissingen', { city: 'Bietigheim-Bissingen', site: 'ellental', name: 'Wertstoffhof ELLENTAL', address: 'Fischerpfad 21, 74321 Bietigheim-Bissingen', hours: std('do'), lat: 48.9516142, lng: 9.126155,
    accepts: A(ACC_BASE) }),
  hof('boennigheim', { city: 'Bönnigheim', site: 'lauffener-feld', name: 'Wertstoffhof LAUFFENER FELD Plus', address: 'Margarete-Steiff-Str. 15, 74357 Bönnigheim', hours: std('di'),
    limits: 'Nur Fahrzeuge bis max. 7,5 t (Lkw). Restsperrmüll max. 5 m³ je Anlieferung.',
    accepts: A({ ...ACC_BASE, ...PLUS, 'harde-kunststof': P.kunst, kringloop: 'gut erhaltene Gebrauchtwaren (Warenwandel-Container)' }) }),
  hof('korntal-muenchingen', { city: 'Korntal-Münchingen', site: 'hofgut-mauer', name: 'Wertstoffhof HOFGUT MAUER', address: 'Hofgut Mauer (zwischen Schöckingen und Münchingen), Korntal-Münchingen',
    hours: H('mo 14:00-17:00; di 09:00-12:00; mi 14:00-17:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-13:00'), lat: 48.8494265, lng: 9.0630923,
    accepts: A(ACC_BASE) }),
  hof('ludwigsburg-neckarweihingen', { city: 'Ludwigsburg', district: 'Neckarweihingen', site: 'neckartal', name: 'Wertstoffhof NECKARTAL', address: 'Neckartalstraße 10, 71642 Ludwigsburg-Neckarweihingen', hours: std('do'), lat: 48.9074389, lng: 9.222132,
    accepts: A({ ...ACC_BASE, 'harde-kunststof': P.kunst, kringloop: 'gut erhaltene Gebrauchtwaren' }) }),
  hof('steinheim', { city: 'Steinheim an der Murr', site: 'bottwartal', name: 'Wertstoffhof BOTTWARTAL', address: 'Autenbachstraße 13, 71711 Steinheim a. d. Murr', hours: std('mi'), lat: 48.9646215, lng: 9.2661743,
    accepts: A({ ...ACC_BASE, 'harde-kunststof': P.kunst, kringloop: 'gut erhaltene Gebrauchtwaren' }) }),
  hof('vaihingenenz-horrheim', { city: 'Vaihingen an der Enz', district: 'Horrheim', site: 'burghof', name: 'Wertstoffhof BURGHOF Plus', address: 'Auf dem Deponiegelände an der L1131, 71665 Vaihingen/Enz-Horrheim',
    hours: H('mo-fr 07:45-11:45,12:45-15:45; sa 08:45-13:00'), lat: 48.985909, lng: 8.958945,
    access: 'Private Anlieferungen nur für Bürgerinnen und Bürger des Landkreises Ludwigsburg. Wertstoffhof-Karte für Restsperrmüll und Kunststoffe mitbringen. Für Kleingewerbe gelten eigene Regeln und Preise.',
    limits: 'Nur Fahrzeuge bis max. 3,5 t. Restsperrmüll max. 5 m³ je Anlieferung. Asbest und Mineralwolle bis 1 m³ Mo-Fr, größere Mengen nur Di und Do bis 14:30 Uhr. Dachbahnen nur bis 1 m³.',
    accepts: A({ ...ACC_BASE, ...PLUS, banden: P.reifen + '; Lkw- und Traktorreifen € 22,71 je Stück (nur hier)', 'grof-restafval': P.sperr,
      'harde-kunststof': P.kunst, restafval: '€ 53,96 je m³ oder € 308,30 je t (Preisliste 2026)', asbest: P.asbest, mineralwolle: P.kmf, gips: P.gips, grond: P.boden, dakleer: P.dach }),
    notes: [...common.notes, 'Ab 200 kg wird verwogen.', 'Nachtspeicherheizgeräte nur Mo-Fr (Fachbetriebe mit Vollmacht).', 'Asbest bis 1 m³ Juni-Oktober bis 15:30 Uhr, November-Mai bis 14:30 Uhr; Mineralwolle bis 14:30 Uhr.'] }),
  hof('schwieberdingen', { city: 'Schwieberdingen', site: 'am-froschgraben', name: 'Bauwertstoffhof AM FROSCHGRABEN', address: 'An der B10, 71701 Schwieberdingen',
    hours: H('mo-fr 07:45-11:45,12:45-15:45'), lat: 48.88437, lng: 9.06029,
    access: 'Für Privathaushalte aus dem Landkreis Ludwigsburg. Für Kleingewerbe gelten eigene Regeln und Preise.',
    limits: 'Asbest bis 1 m³ Mo-Fr, größere Mengen nur mittwochs bis 14:30 Uhr. Mineralwolle nur bis 1 m³ und bis 14:30 Uhr. Dachbahnen nur bis 1 m³.',
    accepts: A({ 'c-hout': P.aussen, hout: 'Renovierungsholz € 15,44 je m³ oder € 73,48 je t (2027)', metaal: 'nur Altmetall aus der Renovierung', 'bouw-sloopafval': P.renorest, dakleer: P.dach,
      puin: P.schutt + '; sortenreiner Betonbruch und Dachziegel zur Verwertung günstiger (neu ab 2027)', asbest: P.asbest, mineralwolle: P.kmf, gips: P.gips, grond: P.boden,
      boomstronken: 'große Wurzelstöcke: bis 200 kg pauschal € 21,50, sonst € 105,91 je t' }),
    not_accepted: ['grof-restafval', 'elektrisch', 'harde-kunststof', 'banden'],
    notes: ['Nur Bau- und Renovierungsabfälle, alles gebührenpflichtig außer Altmetall. Ab 200 kg wird verwogen.',
      'Neu ab 2027: sortenreiner Betonbruch (ab € 2,50 bis 200 kg) und Dachziegel/Ziegelsteine (€ 1,50 bis 200 kg) zur Verwertung.',
      'Asbest bis 1 m³ Juni-Oktober bis 15:30 Uhr, November-Mai bis 14:30 Uhr.'] },
    { '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 }),
];
