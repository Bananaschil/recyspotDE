import { A, H, L, X } from '../lib.mjs';
// AWV Isar-Inn, Landkreis Rottal-Inn part. Hours, phone, coordinates and accepted materials from the AWV's AWIDO app
// (awido.cubefour.de/Customer/awv-isar-inn/v2/Recycling.aspx, detail service getRecyclingDetails), embedded on the
// AWV "Anlagen & Öffnungszeiten" page. Fees: Gebührensatzung ab 01.01.2027. Bauschutt rules: Infobroschüre 06b (Stand 01.11.2026).
const src = 'https://www.awv-isar-inn.de/informationen/anlagen-oeffnungszeiten/';
const awido = 'https://awido.cubefour.de/Customer/awv-isar-inn/v2/Recycling.aspx';
const geb = 'https://www.awv-isar-inn.de/download/vorlaeufige-gebuehrensatzung/?wpdmdl=9749';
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
  checked_at: '2026-12-18', kreis: '09277', operator: 'Abfallwirtschaftsverband Isar-Inn (AWV Isar-Inn)', source_url: src,
  accepts_source_url: awido, 
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: awido,
  appointment: 'none',
  appointment_note: 'Das Zutrittsticket-System des AWV ist derzeit für keine Anlage aktiv; Anlieferung zu den Öffnungszeiten.',
  none: ['holidays'],
};
const w0 = (city, site, address, hours, materials, extra = {}) => {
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
    ...(keys.includes('grof-restafval') ? ['Sperrmüll nur aus Privathaushalten, Teile max. 2 m lang'] : []),
    'Wertstoffe nur in haushaltsüblichen Mengen',
  ];
  return L({
    ...common, city, site, name: extra.name || `Wertstoffhof ${city}`, address, hours: H(hours),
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
    ...(extra.alt_hours ? { alt_hours: extra.alt_hours } : {}), ...(extra.district ? { district: extra.district } : {}), phone: extra.phone, lat: extra.lat, lng: extra.lng, ...(extra.noX ? { exceptions: undefined, exceptions_source_url: undefined, none: [...common.none, ...(fees.length ? [] : ['fees']), ...(bs ? [] : ['payment']), 'exceptions'] } : {}),
  });
};
// old positional signature kept: (city, site, address, hours, lat, lng, phone, accepted, cat, extra)
const w = (city, site, address, hours, lat, lng, phone, accepted, cat, extra = {}) =>
  w0(city, site, address, hours, accepted, { ...extra, lat, lng, phone, komp: /Kompost/.test(cat), ...(extra.alt_hours ? { alt_hours: extra.alt_hours } : {}) });
export default [
  w("Dietersburg", 'haunberger-str-22', "Haunberger Str. 22, 84378 Dietersburg", 'sa 09:00-12:00', 48.487543, 12.906135, "08721 9612-0", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Eggenfelden", 'im-gewerbepark-26', "Im Gewerbepark 26, 84307 Eggenfelden", 'mo 09:00-12:00; mi 13:30-17:30; do 13:30-17:30; fr 09:00-12:00,13:30-17:30; sa 09:00-13:00', 48.395159, 12.758209, "08721 9612-0", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Bauschutt; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Spermüll; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Falkenberg", 'geigerweg-5', "Geigerweg 5, 84326 Falkenberg", 'mi 15:00-17:00; fr 13:00-17:00; sa 09:00-12:00', 48.465893, 12.732403, "08721 96120", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Gangkofen", 'am-freibad-2', "Am Freibad 2, 84140 Gangkofen", 'mo 15:00-17:00; mi 15:00-17:00; fr 14:00-17:00; sa 09:00-12:00', 48.433009, 12.56145, "08721 9612-0", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Hebertsfelden", 'ponhardsberger-weg-4-a', "Ponhardsberger Weg 4 a, 84332 Hebertsfelden", 'fr 14:00-17:00; sa 09:00-12:00', 48.410802, 12.831967, "08721 96120", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Kirchdorf am Inn", 'bauhofstr-4', "Bauhofstr. 4, Stölln, 84375 Kirchdorf", 'di 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00', 48.249683, 12.979864, "08721 9612-0", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof", { district: "Stölln", name: "Wertstoffhof Kirchdorf" }),
  w("Massing", 'siemensstr-27', "Siemensstr. 27, 84323 Massing", 'mi 13:00-17:00; fr 13:00-17:00; sa 09:00-12:00', 48.394483, 12.615287, "08721 9612-0", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Schönau", 'baron-riederer-str-1', "Baron-Riederer-Str. 1, 84337 Schönau", 'fr 14:00-17:00; sa 09:00-12:00', 48.487096, 12.833737, "08721 96120", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25 cm; Energiesparlampen; Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof", { noX: true }),
  w("Simbach am Inn", 'weites-feld-7', "Weites Feld 7, 84359 Simbach am Inn", 'mo 09:00-12:00; di 13:30-17:30; mi 13:30-17:30; do 13:30-17:30; fr 09:00-12:00,13:30-17:30; sa 09:00-12:00', 48.28007, 13.056648, "08721 9612-0", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien; Sperrmüll", "Wertstoffhof"),
  w("Tann", 'pfarrkirchenerstr-41', "Pfarrkirchenerstr. 41, 84367 Tann", 'mo 13:30-18:00; fr 13:30-17:30; sa 09:00-12:00', 48.322524, 12.884753, "08721 96120", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Wurmannsquick", 'puttinger-str-1', "Puttinger Str. 1, 84329 Wurmannsquick", 'fr 14:00-17:00; sa 09:00-12:00', 48.359097, 12.783585, "08721 96120", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof"),
  w("Arnstorf", 'lohmann-2', "Lohmann 2, 94424 Arnstorf", 'mi 14:00-18:00; fr 14:00-18:00; sa 09:00-12:00', 48.5445, 12.823375, "08721 96120", "Altkleider und -Schuhe; Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Bad Birnbach", 'leithen-bahnhofstr-42', "Leithen Bahnhofstr. 42, 84364 Bad Birnbach", 'di 13:00-17:00; fr 13:00-17:00; sa 08:00-12:00', 48.431384, 13.07871, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe, Steingutverpackungen; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Egglham", 'tiefbach-7', "Tiefbach 7, 84385 Egglham", 'mi 14:00-17:00; fr 13:00-17:00; sa 09:00-12:00', 48.523611, 13.065362, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Ering", 'flurstr-4', "Flurstr. 4, 94140 Ering", 'fr 14:00-17:00; sa 09:00-12:00', 48.297241, 13.162404, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Johanniskirchen", 'bergaecker-1-b', "Bergäcker 1 b, 84381 Johanniskirchen", 'mi 14:00-16:00; fr 14:00-17:00; sa 09:00-12:00', 48.535405, 12.958159, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz", { alt_hours: [{ label: "April - Oktober", hours: H('mi 16:00-18:00; fr 14:00-17:00; sa 09:00-12:00'), period: { from: '04-01', to: '10-31' } }] }),
  w("Mitterskirchen", 'muehlbach-str-7', "Mühlbach Str. 7, 84335 Mitterskirchen", 'fr 14:00-17:00; sa 09:00-12:00', 48.352984, 12.73221, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz", { alt_hours: [{ label: "April - Oktober", hours: H('di 17:30-19:00; fr 14:00-17:00; sa 09:00-12:00'), period: { from: '04-01', to: '10-31' } }] }),
  w("Pfarrkirchen", 'hoeckberg-8', "Höckberg 8, 84347 Pfarrkirchen", 'di 08:00-12:00; mi 13:30-17:30; do 13:30-17:30; fr 09:00-12:00,13:30-17:30; sa 09:00-12:00', 48.432981, 12.963395, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Roßbach", 'osterndorf-40', "Osterndorf 40, 94439 Roßbach", 'mi 15:00-17:00; fr 13:00-17:00; sa 09:00-12:00', 48.593644, 12.914541, "08721 96120", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz", { alt_hours: [{ label: "April - Oktober", hours: H('mi 16:00-18:00; fr 13:00-17:00; sa 09:00-12:00'), period: { from: '04-01', to: '10-31' } }] }),
  w("Triftern", 'voglarn-37', "Voglarn 37, 84371 Triftern", 'di 14:00-18:00; fr 14:00-18:00; sa 08:00-12:00', 48.382521, 13.016567, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Altspeiseöle und -fette (Öli); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektro- und Elektronikschrott, Elektrogroßgeräte; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Kühlgeräte; Leuchtstoffröhren; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Tonerkartuschen, Tintenpatronen; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz"),
  w("Unterdietfurt", 'eggenfeldenerstr-8', "Eggenfeldenerstr. 8, 84339 Unterdietfurt", 'fr 14:00-17:00; sa 09:00-12:00', 48.38852, 12.66979, "08721 96120", "Altkleider und -Schuhe; Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz", { alt_hours: [{ label: "April - Oktober", hours: H('di 17:30-19:30; fr 14:00-17:00; sa 09:00-12:00'), period: { from: '04-01', to: '10-31' } }] }),
  w("Wittibreut", 'holzmuehle-1-a', "Holzmühle 1 a, 84384 Wittibreut - Ulbering", 'mi 14:00-17:00; sa 09:00-12:00', 48.356837, 13.00898, "08721 96120", "Altkleider und -Schuhe; Bauschutt < 1 m³ (kostenpflichtig); Weiß- , Grün- und Braunglas; CDs und DVDs; Druckerzeugnisse, Zeitungen Zeitschriften; Elektrokleingeräte mit einer Kantenlänge bis 25cm; Energiesparlampen; Grüngut (kostenpflichtig); Kartonagen; Kork; Metallschrott, Altmetalle; Nichtverpackungskunststoffe; Papier, Pappe; Trockenbatterien, Gerätebatterien", "Wertstoffhof und Kompostplatz", { district: "Ulbering", name: "Wertstoffhof Wittibreut-Ulbering" }),
];
