import { A, H, L, X } from '../lib.mjs';
// AWV Isar-Inn, Landkreis Dingolfing-Landau part. Hours, phone and accepted materials from the AWV's AWIDO app
// (awido.cubefour.de/Customer/awv-isar-inn/v2/Recycling.aspx, detail service getRecyclingDetails), embedded on the
// AWV "Anlagen & Öffnungszeiten" page. Fees: Gebührensatzung ab 01.01.2027. Bauschutt rules: Infobroschüre 06b (Stand 01.11.2026).
const src = 'https://www.awv-isar-inn.de/informationen/anlagen-oeffnungszeiten/';
const awido = 'https://awido.cubefour.de/Customer/awv-isar-inn/v2/Recycling.aspx';
const geb = 'https://www.awv-isar-inn.de/download/vorlaeufige-gebuehrensatzung/?wpdmdl=9749';
const bs06b = 'https://www.awv-isar-inn.de/download/06b-annahme-von-bauschutt-an-bestimmten-wertstoffhoefen/?wpdmdl=5702';
// AWIDO material names -> WASTE keys
const MAP = [
  [/Altkleider/, 'textiel'], [/Altspeise/, 'frituurvet'], [/Bauschutt/, 'puin'], [/glas/, 'glas'], [/CDs/, 'cd'],
  [/Druckerzeugnisse|Kartonagen|Papier/, 'papier'], [/Elektrokleingeräte/, 'elektrisch-klein'], [/Elektro- und Elektronikschrott/, 'elektrisch'],
  [/Energiesparlampen|Leuchtstoffröhren/, 'lampen'], [/Kork/, 'kurk'], [/Kühlgeräte/, 'koel-vries'], [/Metall/, 'metaal'],
  [/Nichtverpackungskunststoffe/, 'harde-kunststof'], [/Toner/, 'cartridges'], [/batterien/, 'batterijen'], [/Grüngut/, 'tuinafval'], [/Sper+müll/, 'grof-restafval'],
];
const PRICE = {
  puin: '€ 5,00 je angefangene AWV-Wanne (ca. 72 x 41 x 31 cm); max. 1 m³ pro Woche',
  gips: 'nur Gipskartonplatten; zusammen mit Bauschutt max. 1 m³ pro Woche',
  tuinafval: '€ 4,00 je angefangenem AWV-Big-Bag (ca. 87 x 87 x 67 cm)',
  'grof-restafval': '€ 255,00 je t; bis 100 kg € 20,00',
  'elektrisch-klein': 'nur Elektrokleingeräte bis 25 cm Kantenlänge',
};
const FEES = {
  puin: [{ item: 'Bauschutt', price: '€ 5,00 je angefangene AWV-Wanne (ca. 72 x 41 x 31 cm)' }, { item: 'Bauschutt an Wertstoffhöfen mit Waage', price: '€ 50,00 je t, bis 100 kg € 5,00' }],
  tuinafval: [{ item: 'Grüngut', price: '€ 4,00 je angefangenem AWV-Big-Bag (ca. 87 x 87 x 67 cm)' }],
  'grof-restafval': [{ item: 'Sperrmüll', price: '€ 255,00 je t, bis 100 kg € 20,00' }],
};
const common = {
  checked_at: '2026-12-18', kreis: '09279', operator: 'Abfallwirtschaftsverband Isar-Inn (AWV Isar-Inn)', source_url: src,
  accepts_source_url: awido, phone: '08721 9612-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: awido,
  appointment: 'none',
  appointment_note: 'Das Zutrittsticket-System des AWV ist derzeit für keine Anlage aktiv; Anlieferung zu den Öffnungszeiten.',
  none: ['holidays'],
};
const w = (city, site, address, hours, materials, extra = {}) => {
  const keys = [...new Set(materials.split(';').map((m) => MAP.find(([re]) => re.test(m))?.[1]).filter(Boolean))];
  if (keys.includes('elektrisch') && keys.includes('elektrisch-klein')) keys.splice(keys.indexOf('elektrisch-klein'), 1);
  const bs = keys.includes('puin');
  if (bs) keys.splice(keys.indexOf('puin') + 1, 0, 'gips');
  const acc = {};
  for (const k of keys) acc[k === 'elektrisch-klein' ? 'elektrisch' : k] = PRICE[k] || '';
  const fees = keys.flatMap((k) => FEES[k] || []);
  const lim = [
    ...(bs ? ['Bauschutt und Gipskartonplatten zusammen max. 1 m³ je privatem Anlieferer und Woche'] : []),
    ...(keys.includes('elektrisch-klein') ? ['Elektrogeräte nur bis 25 cm Kantenlänge'] : []),
    'Wertstoffe nur in haushaltsüblichen Mengen',
  ];
  return L({
    ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours),
    accepts: A(acc),
    not_accepted: ['pmd', 'mineralwolle', ...(bs ? ['asbest', 'dakleer', 'grond'] : [])],
    ...(fees.length ? { fees, fees_year: 2027, fees_source_url: geb } : {}),
    limits: lim.join('; ') + '.',
    ...(bs ? { payment: 'Bauschuttgebühr bar beim Platzpersonal' } : {}),
    access: 'Für Abfälle aus Haushalten in haushaltsüblichen Mengen' + (bs ? '; größere oder gewerbliche Bauschuttmengen an Bauschuttrecyclinganlagen oder der Deponie Asbach.' : '.'),
    notes: [
      ...(extra.komp ? ['Wertstoffhof mit Kompostplatz.'] : []),
      ...(bs ? ['Bauschutt nur sauber und ausgehärtet; kein Asbest, keine Mineralwolle, keine Teerpappe, kein Erdaushub (Infobroschüre 06b).'] : []),
      'Verkaufsverpackungen (Gelbe Tonne) werden nicht angenommen.',
      'Problemabfälle nur bei der mobilen Problemmüllsammlung (Termine auf awv-isar-inn.de).',
    ],
    none: [...common.none, ...(fees.length ? [] : ['fees']), ...(bs ? [] : ['payment'])],
    ...(extra.alt_hours ? { alt_hours: extra.alt_hours } : {}),
  });
};
const alt = (label, from, to, h) => [{ label, hours: H(h), period: { from, to } }];
const KLEIN = 'Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien';
const GROSS = 'Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien';
const BS = '; Bauschutt < 1 m³ (kostenpflichtig)';
const GG = '; Grüngut (kostenpflichtig)';
export default [
  w('Dingolfing', 'bauhofstrasse', 'Bauhofstr. 4, 84130 Dingolfing', 'di 08:00-12:00,13:00-17:00; mi-do 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00', GROSS + BS),
  w('Landau an der Isar', 'klaerwerkstrasse', 'Klärwerkstr. 4, 94405 Landau an der Isar', 'mo 09:00-12:00; di-mi 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00', GROSS + BS),
  w('Marklkofen', 'reisbacher-strasse', 'Reisbacherstr. 50, 84163 Marklkofen', 'di 13:00-17:00; fr 14:00-17:00; sa 09:00-12:00', KLEIN + BS),
  w('Pilsting', 'landshuter-strasse', 'Landshuter Str. 24, 94431 Pilsting', 'mi 16:30-18:30; fr 14:00-17:00; sa 08:00-12:00', GROSS),
  w('Reisbach', 'schreinerstrasse', 'Schreinerstraße 9, 94419 Reisbach', 'mo 09:00-12:00; mi 15:00-18:00; fr 14:00-18:00; sa 09:00-12:00', GROSS),
  w('Eichendorf', 'uferweg', 'Uferweg 12, 94428 Eichendorf', 'mo 16:00-18:00; do 09:00-12:00; fr 13:00-17:00; sa 09:00-12:00', GROSS + BS + GG, { komp: true }),
  w('Loiching', 'isarstrasse', 'Isarstraße 20, 84180 Loiching', 'mi 09:00-12:00; fr 14:00-17:00; sa 09:00-12:00', KLEIN + BS + GG,
    { komp: true, alt_hours: alt('1. April bis 31. Oktober', '04-01', '10-31', 'mi 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00') }),
  w('Mamming', 'rosenauer-strasse', 'Rosenauerstr. 21, 94437 Mamming', 'mo 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00', KLEIN + GG,
    { komp: true, alt_hours: alt('1. Dezember bis Ende Februar', '12-01', '02-28', 'fr 14:00-17:00; sa 09:00-12:00') }),
  w('Mengkofen', 'esterthaler-strasse', 'Esterthaler Str. 20, 84152 Mengkofen', 'mi 09:00-12:00; fr 13:00-17:00; sa 08:00-12:00', KLEIN + BS + GG, { komp: true }),
  w('Moosthenning', 'auenweg', 'Auenweg 22, 84164 Moosthenning', 'fr 14:00-17:00; sa 09:00-12:00', KLEIN + BS + GG,
    { komp: true, alt_hours: alt('1. April bis 31. Oktober', '04-01', '10-31', 'di 16:00-19:00; fr 14:00-17:00; sa 09:00-12:00') }),
  w('Niederviehbach', 'gummeringer-strasse', 'Gummeringer Str. 26, 84183 Niederviehbach', 'fr 14:00-17:00; sa 09:00-12:00', KLEIN + BS + GG, { komp: true }),
  w('Simbach bei Landau', 'bach', 'Bach 29 1/2, 94436 Simbach bei Landau', 'di,fr 14:00-17:00; sa 09:00-12:00', GROSS + GG,
    { komp: true, alt_hours: alt('1. April bis 31. Oktober', '04-01', '10-31', 'di 15:00-18:00; fr 14:00-17:00; sa 09:00-12:00') }),
  w('Wallersdorf', 'auf-der-oed', 'Auf der Oed 42, 94522 Wallersdorf', 'mo 16:00-18:00; mi 09:00-12:00; fr 14:00-17:30; sa 09:00-12:00', GROSS + BS + GG, { komp: true }),
];
