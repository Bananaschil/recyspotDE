import { H, X, L, A } from '../lib.mjs';
// Source: Landkreis Erding, Recyclinghöfe in the official AWIDO Abfall-App/web (client "erding"); access rule from LRA press release.
const src = 'https://awido.cubefour.de/Customer/erding/v3/Recycling.aspx';
const accessSrc = 'https://www.landkreis-erding.de/presse-aktuelles/pressemitteilungen-archiv/neuer-recyclinghof-erding-geht-in-betrieb/';
const sum = (from, to, hours, label) => [{ label, hours: H(hours), period: { from, to } }];
const hof = (city, district, street, lat, lng, hours, extra = {}) => L({
  kreis: '09177', city, ...(district ? { district } : {}), site: district ? district.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/[^a-z]+/g, '-') : 'recyclinghof',
  name: `Recyclinghof ${district || city}`, operator: 'Landkreis Erding (Abfallwirtschaft)',
  address: `${street}, ${city}${district ? '-' + district : ''}`, hours: H(hours), appointment: 'none',
  access: 'Alle Recyclinghöfe im Landkreis können von allen Bürgerinnen und Bürgern des Landkreises Erding genutzt werden.',
  lat, lng, source_url: src, ...extra,
});
const LIST = [
  hof('Berglern', null, 'Eittinger Straße', 48.383736, 11.918386, 'mi 15:00-17:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'mi 16:00-18:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Bockhorn', null, 'Untere Hauptstraße', 48.317162, 11.984082, 'mi 14:00-17:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'mi 15:00-18:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Buch a.Buchrain', null, 'Am Hammerbach 3 (bei Kläranlage)', 48.22067, 11.99471, 'sa 09:30-12:00', { alt_hours: sum('03-01', '11-30', 'di 16:00-18:00; sa 09:00-12:00', 'März bis November') }),
  hof('Dorfen', null, 'Gewerbering', 48.27852, 12.158621, 'mi,fr 14:00-17:00; sa 10:00-15:00', { alt_hours: sum('03-01', '10-31', 'mi,fr 14:00-18:00; sa 10:00-15:00', 'März bis Oktober') }),
  hof('Moosinning', 'Eichenried', 'Zengerstraße', 48.280642, 11.782163, 'di 15:30-18:00; fr 15:00-18:00', { alt_hours: sum('04-01', '10-31', 'di 15:30-18:00; fr 14:00-18:00', 'April bis Oktober') }),
  hof('Eitting', null, 'Reisener Straße', 48.355034, 11.887514, 'mi 16:00-18:00; sa 09:00-12:00'),
  hof('Erding', null, 'Franz-Xaver-Empl-Ring 9', 48.30426, 11.89057, 'mo,di 10:00-18:00; mi 14:00-18:00; do 10:00-18:00; fr 14:00-18:00; sa 09:00-14:00', {
    phone: '08122/58-1317',
    exceptions: X({ '2026-12-10': '14:00', '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
    notes: ['Annahme auch von Sperrmüll, Sperrholz und Hartkunststoffen.'],
  }),
  hof('Erding', 'Altenerding', 'Wendelsteinstraße', 48.290393, 11.900653, 'mi,fr 15:00-18:00; sa 09:00-12:00'),
  hof('Erding', 'Langengeisling', 'Kapellenstraße', 48.330597, 11.927742, 'mi,fr 15:00-18:00; sa 09:00-12:00', { notes: ['Keine Sperrmüllannahme.'] }),
  hof('Finsing', null, 'Am Steinfeld', 48.216255, 11.80873, 'mi 16:00-17:30; sa 09:00-12:00', { alt_hours: sum('03-01', '10-31', 'mi 17:00-19:00; sa 09:00-13:00', 'März bis Oktober') }),
  hof('Forstern', null, 'Hirschbachweg', 48.184913, 11.977968, 'di 16:00-18:00; sa 10:00-12:00', { alt_hours: sum('03-01', '10-31', 'di 16:00-19:00; sa 10:00-13:00', 'März bis Oktober') }),
  hof('Hohenpolding', null, 'Gewerbestraße', 48.384936, 12.129051, 'do 15:30-17:00; sa 09:30-12:00'),
  hof('Wörth', 'Hörlkofen', 'Wörther Straße', 48.241843, 11.930512, 'di,fr 16:00-18:00; sa 09:30-12:00', { alt_hours: sum('04-01', '10-31', 'di 17:00-19:00; fr 16:00-18:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Inning am Holz', null, 'nach dem Feuerwehrhaus', 48.34622, 12.06829, 'sa 10:00-13:00', { alt_hours: sum('03-01', '11-30', 'mi 17:00-19:00; sa 10:00-13:00', 'März bis November') }),
  hof('Isen', null, 'Baumgartner-Bogen 1 (Müllumladestation)', 48.22359, 12.074713, 'mo,di 08:00-12:00,13:00-17:00; mi 08:00-12:00; do,fr 08:00-12:00,13:00-17:00; sa 08:00-13:00', {
    name: 'Recyclinghof und Müllumladestation Isen',
    exceptions: X({ '2026-12-23': '17:00', '2026-12-24': 0, '2026-12-30': '17:00', '2026-12-31': '12:00', '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: src,
    hours_note: 'Am 23.12. und 30.12.2026 (Mittwoch) zusätzlich 13:00-17:00 Uhr geöffnet.',
    fees: [
      { item: 'Verwiegbare Siedlungsabfälle (Restmüll, Sperrmüll, behandelte Hölzer u. a.)', price: '€ 215 je 1.000 kg' },
      { item: 'Asbesthaltige Abfälle (nur mit Voranmeldung)', price: '€ 300 je 1.000 kg' },
      { item: 'Künstliche Mineralfasern, z. B. Glas- und Steinwolle (nur mit Voranmeldung)', price: '€ 550 je 1.000 kg' },
    ],
    fees_source_url: src,
    notes: ['Asbest und Mineralwolle nur nach Voranmeldung mit Termin (anlieferung-isen@lra-ed.de, 08122/58-1552).'],
  }),
  hof('Kirchberg', null, 'Froschbach ED2', 48.414417, 12.094266, 'do 16:00-18:00; sa 09:00-11:00'),
  hof('Langenpreising', null, 'Deutlmooser Straße', 48.4241, 11.96072, 'di 15:00-17:00; sa 09:00-12:00', { alt_hours: sum('03-01', '10-31', 'di 16:00-18:00; sa 09:00-12:00', 'März bis Oktober') }),
  hof('Lengdorf', null, 'Isener Straße', 48.253504, 12.048805, 'mi 16:00-18:00; sa 09:00-12:00'),
  hof('Fraunberg', 'Maria Thalheim', 'Kleinthalheimer Str.', 48.365507, 12.028762, 'sa 09:00-12:00', { alt_hours: sum('03-01', '10-31', 'di 16:30-18:00; sa 09:00-12:00', 'März bis Oktober') }),
  hof('Moosinning', null, 'Am Angergraben 1', 48.28552, 11.84277, 'mi 16:00-18:00; sa 10:00-13:00', { alt_hours: sum('04-01', '10-31', 'mi 16:00-18:00; sa 10:00-14:00', 'April bis Oktober') }),
  hof('Neuching', null, 'Hauptstraße', 48.244392, 11.852374, 'mi 15:00-18:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'mi 16:00-19:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Oberding', null, 'Hauptstraße', 48.329168, 11.842912, 'fr 13:00-17:00; sa 09:00-12:00', { alt_hours: sum('05-01', '10-31', 'mi 16:00-18:00; fr 14:00-18:00; sa 09:00-14:00', 'Mai bis Oktober') }),
  hof('Ottenhofen', null, 'Raiffeisenstraße', 48.218275, 11.881513, 'mi 16:00-18:00; sa 13:00-15:00', {
    alt_hours: [...sum('03-01', '04-30', 'mi 15:00-18:00; sa 13:00-16:00', 'März und April'), ...sum('10-01', '11-30', 'mi 15:00-18:00; sa 13:00-16:00', 'Oktober und November')],
  }),
  hof('Pastetten', null, 'Hauptstraße', 48.198919, 11.944264, 'mi 15:00-17:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'mi 15:00-18:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Fraunberg', 'Reichenkirchen', 'Felixanger 6', 48.35691, 11.96939, 'sa 09:00-12:00', { alt_hours: sum('03-01', '10-31', 'mi 17:00-19:00; sa 09:00-12:00', 'März bis Oktober') }),
  hof('St. Wolfgang', null, 'Raiffeisenstraße', 48.219984, 12.131961, 'do,fr 15:00-17:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'do 16:00-18:00; fr 15:00-17:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Steinkirchen', null, 'Hofstarringer Str.', 48.376247, 12.083178, 'mi 17:00-19:00; sa 09:00-12:00'),
  hof('Taufkirchen (Vils)', null, 'Brunnholzring', 48.350616, 12.137818, 'mo,mi,fr 14:00-17:00; sa 09:00-13:30', { name: 'Recyclinghof Taufkirchen/Vils', alt_hours: sum('05-01', '10-31', 'mo,mi,fr 14:00-18:00; sa 09:00-13:30', 'Mai bis Oktober') }),
  hof('Walpertskirchen', null, 'Auer Straße', 48.256156, 11.975748, 'di 17:00-18:00; sa 09:00-12:00', { alt_hours: sum('04-01', '10-31', 'di,fr 18:00-19:00; sa 09:00-12:00', 'April bis Oktober') }),
  hof('Wartenberg', null, 'Thenner Straße (bei Sportplatz)', 48.39975, 11.97124, 'mo,mi,fr 15:00-17:00; sa 10:00-13:00', { alt_hours: sum('03-01', '10-31', 'mo,mi,fr 15:00-18:00; sa 09:00-13:00', 'März bis Oktober') }),
  hof('Dorfen', 'Wasentegernbach', 'Bei Kläranlage', 48.280312, 12.224287, 'di 16:00-17:00; sa 09:00-12:00'),
];
// Round 8 (2026-12-18): accepted streams per Hof from the letter codes in the Abfallfibel 2026 (pp. 7-9), fees from its fee table / Sperrmüll page.
const FIBEL = 'https://www.landkreis-erding.de/media/26541/i_2026_abfallfibel.pdf';
const SP = '€ 5,00 je angefangene 1/4 m³, bar vor Ort';
const CODE = { A: ['textiel', 'Altkleider und Schuhe'], AB: ['batterijen', 'auch Kfz-Batterien'], Ae: ['metaal', 'Alteisen'], B: ['puin', ''], Bat: ['batterijen', ''], CD: ['cd', ''],
  E1: ['elektrisch', ''], E2: ['koel-vries', ''], E3: ['elektrisch', ''], E4: ['lampen', ''], E5: ['elektrisch', ''], E6: ['zonnepanelen', 'ab 10 Modulen nur nach Terminabsprache'],
  F: ['folie', 'Kunststofffolien'], G: ['glas', 'in 3 Farben'], GG: ['tuinafval', ''], H: ['hout', 'Holz aus Innenbereichen: ' + SP], H4: ['c-hout', 'Holz aus Außenbereichen, gegen Gebühr'],
  HKS: ['harde-kunststof', ''], Kab: ['metaal', 'Alteisen, Kabel und Buntmetalle'], LED: ['lampen', 'Energiesparlampen, LED'], K: ['kurk', 'Naturkorken'], P: ['papier', ''], 'Ö': ['frituurvet', 'Speiseöle'],
  S: ['grof-restafval', SP], T: ['cartridges', ''] };
const BASIC = 'A Ae Bat CD F G GG Kab LED W K P Ö T';
const SPERR = 'A AB Ae B Bat CD F G GG H HKS Kab LED W K P Ö S T';
const EL = 'A AB Ae B Bat CD E1 E2 E3 E4 E5 F G GG H HKS Kab LED W K P PU Ö S T';
const CODES = {
  'Berglern|': 'A AB Ae Bat CD F G GG Kab LED W K P Ö T', 'Bockhorn|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Buch a.Buchrain|': BASIC, 'Dorfen|': EL,
  'Dorfen|Wasentegernbach': BASIC, 'Eitting|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Erding|': EL, 'Erding|Altenerding': BASIC,
  'Erding|Langengeisling': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Forstern|': 'A Ae B Bat CD F G GG Kab LED W K P Ö T', 'Fraunberg|Reichenkirchen': BASIC,
  'Fraunberg|Maria Thalheim': 'A Ae B Bat CD F G GG Kab LED W K P Ö T', 'Kirchberg|': BASIC, 'Wörth|Hörlkofen': 'A AB Ae B Bat CD E3 E4 E5 F G GG H HKS Kab LED W K P PU Ö S T',
  'Hohenpolding|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Inning am Holz|': 'A Ae B Bat CD F G GG Kab LED W K P Ö T', 'Langenpreising|': BASIC,
  'Lengdorf|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Isen|': 'A AB Ae B Bat CD E1 E2 E3 E4 E5 E6 F G GG H H4 HKS Kab LED W K P PU Ö S T',
  'Moosinning|': SPERR, 'Moosinning|Eichenried': 'A Ae B Bat CD F G GG Kab LED W K P Ö T', 'Finsing|': SPERR, 'Oberding|': SPERR,
  'Neuching|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Ottenhofen|': BASIC, 'Pastetten|': 'A Ae B Bat CD F G GG Kab LED W K P Ö T',
  'Steinkirchen|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'St. Wolfgang|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Taufkirchen (Vils)|': EL,
  'Walpertskirchen|': 'A AB Ae B Bat CD F G GG Kab LED W K P Ö T', 'Wartenberg|': EL,
};
const accOf = (codes) => { const o = {}; for (const c of codes.split(' ')) { const m = CODE[c]; if (m && (!(m[0] in o) || m[1])) o[m[0]] = m[1]; } return A(o); };
const ISEN_FEES = [{ item: 'Sperrmüll (nach Gewicht)', price: '€ 21,50 pro 100 kg, mindestens € 10,00' }, { item: 'Siedlungsabfall (verwiegbar)', price: '€ 215 pro t' },
  { item: 'Mineralfaserabfälle', price: '€ 550 pro t' }, { item: 'Asbestabfälle', price: '€ 300 pro t' }, { item: 'Feuerlöscher', price: '€ 12 (< 6 kg), € 25 (> 6 kg), € 37 (> 12 kg) pro Stück' }];
export default LIST.map((r) => {
  const key = r.city + '|' + (r.district || '');
  const codes = CODES[key]; if (!codes) throw new Error('no codes for ' + key);
  const sperr = / S /.test(' ' + codes + ' ');
  const o = { accepts: accOf(codes), accepts_source_url: FIBEL, checked_at: '2026-12-18', none: [] };
  if (key === 'Isen|') Object.assign(o, { fees: ISEN_FEES, fees_source_url: FIBEL, fees_year: 2026, payment: 'Bar, EC- oder Kreditkarte.',
    accepts: A({ ...Object.fromEntries(accOf(codes).map((a) => [a.type, a.price || ''])), 'grof-restafval': '€ 21,50 pro 100 kg, mindestens € 10,00', restafval: '€ 215 pro t', mineralwolle: '€ 550 pro t', asbest: '€ 300 pro t', banden: 'Pkw-Altreifen in haushaltsüblichen Mengen' }),
    limits: 'Abrechnung nach Gewicht (Fahrzeugwaage, Mindestlast 100 kg); Altreifen nur in haushaltsüblichen Mengen.' });
  else if (sperr) Object.assign(o, { fees: [{ item: 'Sperrmüll und Altholz aus Innenbereichen', price: '€ 5,00 je angefangene 1/4 m³' }], fees_source_url: FIBEL, fees_year: 2026, payment: 'Sperrmüllgebühr bar vor Ort.', not_accepted: ['c-hout'] });
  else { o.not_accepted = ['grof-restafval', 'hout']; o.none.push('fees', 'payment'); }
  if (!r.phone) o.none.push('phone');
  if (!(r.exceptions && r.exceptions.length)) o.none.push('exceptions');
  if (!o.limits) o.none.push('limits');
  o.none.push('holidays');
  return { ...r, ...o, fees: o.fees || r.fees };
});
