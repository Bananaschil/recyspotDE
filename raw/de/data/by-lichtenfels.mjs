import { H, L, R, A } from '../lib.mjs';
// Landkreis Lichtenfels: 8 Wertstoffhöfe of the Landkreis (Lichtenfels itself = Wertstoffzentrum of Fa. Panzer & Kraus).
const src = 'https://www.lkr-lif.de/landratsamt/umwelt/abfallwirtschaft/abfallwirtschaft/262.Wertstoffhoefe---Kompostplaetze.html';
// All dates from..to (inclusive) as closed exceptions
const closed = (from, to) => {
  const out = [];
  for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) out.push({ date: d.toISOString().slice(0, 10), closed: true });
  return out;
};
const MERK = 'https://www.lkr-lif.de/media/www.lkr-lif.de/org/med_214/29347_merkblatt_wertstoffe.pdf';
// Merkblatt "Folgende Wertstoffe aus Privathaushalten werden an den Wertstoffhöfen angenommen" (Landkreis Lichtenfels).
const acc = {
  metaal: 'Alteisen, Schrott, Aluminium, Metalldosen; keine Kfz-Teile und landwirtschaftlichen Geräte', frituurvet: 'ohne Gefäße; kein Mineralöl',
  hout: 'z. B. Bretter, Fensterrahmen ohne Glas, Holzkisten, Paletten', banden: 'nur ganze Pkw-Reifen ohne Felgen, haushaltsübliche Mengen',
  batterijen: 'Gerätebatterien und Akkus; keine Autobatterien', puin: 'Kleinmengen bis 50 Liter, auch Waschbecken und Toiletten aus Keramik',
  cd: 'ohne Hüllen', elektrisch: 'Kleingeräte bis 50 cm ohne Batterien, Fernseher und Monitore', lampen: 'Energiesparlampen und LED-Lampen',
  vlakglas: 'ohne Fensterkitt, auch Spiegelglas; keine Kfz-Scheiben', glas: 'nach Farben sortiert', tuinafval: 'nur kompostierbar, Äste max. 1,50 m',
  kurk: 'Naturkorken', gft: 'Speiseabfälle ohne Verpackung', cartridges: 'ohne Karton und Umverpackung',
};
const common = {
  accepts: A(acc), accepts_source_url: MERK,
  not_accepted: ['gips', 'asbest', 'restafval', 'papier', 'pmd'],
  none: ['payment', 'holidays'],
  kreis: '09478', operator: 'Landkreis Lichtenfels', appointment: 'none',
  access: 'Nur Wertstoffe aus Privathaushalten in haushaltsüblichen Mengen; keine Anlieferungen von Gewerbebetrieben.',
  fees: [{ item: 'Wertstoffe aus Privathaushalten (haushaltsübliche Mengen)', price: 'kostenlos' }],
  limits: 'Bauschutt nur Kleinmengen bis 50 Liter; Altreifen nur ganze Pkw-Reifen ohne Felgen.',
  notes: ['Merkblatt der angenommenen Wertstoffe: https://www.lkr-lif.de/media/www.lkr-lif.de/org/med_214/29347_merkblatt_wertstoffe.pdf'],
  phone: '09571 189030',
  source_url: src, exceptions_source_url: src, checked_at: '2026-12-18',
};
const WINTER3 = 'mi 14:00-16:00; fr 14:00-16:00; sa 10:00-14:00';
const SUMMER3 = 'mi 16:00-18:00; fr 15:00-17:00; sa 11:00-15:00';
const mayOct = (h) => [{ label: 'Mai bis Oktober', hours: H(h), period: { from: '05-01', to: '10-31' } }];
export default [
  L({ ...common, city: 'Altenkunstadt', site: 'wertstoffhof', name: 'Wertstoffhof Altenkunstadt',
    address: 'An der Straße Richtung Prügel, ca. 1 km nach Ortsausgang, Altenkunstadt',
    hours: H(WINTER3), alt_hours: mayOct(SUMMER3), exceptions: closed('2026-12-21', '2027-01-11') }),
  L({ ...common, city: 'Burgkunstadt', site: 'wertstoffhof', name: 'Wertstoffhof Burgkunstadt',
    address: 'An der Straße Richtung Kirchlein, ca. 1 km nach Ortsausgang, Burgkunstadt',
    hours: H(WINTER3), alt_hours: mayOct(SUMMER3), exceptions: closed('2026-12-21', '2027-01-07') }),
  L({ ...common, city: 'Weismain', site: 'wertstoffhof', name: 'Wertstoffhof Weismain',
    address: 'Neben neuer Kläranlage, Abfahrt bei Bernreuther Brücke, Weismain',
    hours: H(WINTER3), alt_hours: mayOct(SUMMER3), exceptions: closed('2026-12-24', '2027-01-07') }),
  L({ ...common, city: 'Bad Staffelstein', site: 'wertstoffhof', name: 'Wertstoffhof Bad Staffelstein',
    address: 'Pferdsfelder Weg, neben Schützenhaus, Bad Staffelstein',
    hours: H('fr 13:00-17:00; sa 10:00-14:00'),
    alt_hours: [{ label: 'April bis Oktober (zusätzlich Mittwoch)', hours: H('mi 16:00-18:00; fr 13:00-17:00; sa 10:00-14:00'), period: { from: '04-01', to: '10-31' } }],
    exceptions: closed('2026-12-21', '2027-01-07') }),
  L({ ...common, city: 'Ebensfeld', site: 'wertstoffhof', name: 'Wertstoffhof Ebensfeld',
    address: 'Ortsausgang, am Flurbereinigungsweg nach Unterneuses, Ebensfeld',
    hours: H('fr 13:00-17:00; sa 08:00-12:00'), exceptions: closed('2026-12-21', '2027-01-07') }),
  L({ ...common, city: 'Lichtenfels', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Lichtenfels (Fa. Panzer & Kraus)',
    operator: 'Fa. Panzer & Kraus im Auftrag des Landkreises Lichtenfels',
    accepts: A({ ...acc, lampen: 'Energiesparlampen, LED-Lampen und Leuchtstoffröhren (Leuchtstoffröhren nur hier)' }),
    address: 'Krappenrother Str. 15, 96215 Lichtenfels',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'April bis November (Samstag länger)', hours: H('mo-fr 07:00-17:00; sa 07:00-16:00'), period: { from: '04-01', to: '11-30' } }],
    exceptions: [...closed('2026-12-24', '2026-12-27'), ...closed('2026-12-31', '2027-01-03')] }),
  L({ ...common, city: 'Michelau', site: 'wertstoffhof', name: 'Wertstoffhof Michelau',
    address: 'An der Bachfuhre, nach dem Damm, Michelau',
    hours: H('fr 14:00-16:00; sa 09:00-13:00'),
    alt_hours: mayOct('mi 16:00-18:00; fr 14:00-17:00; sa 09:00-14:00'), exceptions: closed('2026-12-21', '2027-01-07') }),
  L({ ...common, city: 'Redwitz a.d. Rodach', site: 'wertstoffhof', name: 'Wertstoffhof Redwitz',
    address: 'An der Kläranlage, neben Bauhof und Feuerwehrhaus, Redwitz',
    hours: H('fr 14:00-17:00; sa 10:00-14:00'),
    rules: [R('mi 17:00-19:00', { nth: [1, 3], period: { from: '03-01', to: '10-31' }, label: 'März bis Oktober' }),
      R('10:00-14:00', { dates: ['2026-12-05', '2026-12-12', '2027-01-09', '2027-02-13', '2027-02-20'], label: 'Winter 2026/27' })],
    hours_note: 'März bis Oktober zusätzlich am 1. und 3. Mittwoch im Monat 17:00–19:00 Uhr. Dezember bis Februar nur an einzelnen Samstagen 10:00–14:00 Uhr geöffnet (Winter 2026/27: 05.12., 12.12.2026, 09.01., 13.02., 20.02.2027).',
    source_url: 'https://www.redwitz.de/buergerservice-politik/ver-und-entsorgung/abfall-wertstoffe', checked_at: '2026-12-18', none: ['payment', 'holidays', 'exceptions'],
    alt_hours: [
      { label: 'Dezember (nur einzelne Samstage, siehe Hinweis)', hours: H(''), period: { from: '12-01', to: '12-31' } },
      { label: 'Januar und Februar (nur einzelne Samstage, siehe Hinweis)', hours: H(''), period: { from: '01-01', to: '02-29' } },
    ] }),
];
