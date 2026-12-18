import { H, X, L, A } from '../lib.mjs';
const base = 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-mannheim/abfallwirtschaft/recyclinghoefe/';
const feesUrl = 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-mannheim/abfallwirtschaft/abfallgebuehren/gebuehren-auf-den-recyclinghoefen';
const flyer = 'https://www.mannheim.de/sites/default/files/2026-01/MH_flyer_recyclinghoefe_digital_1.pdf';
const xmas = 'https://www.mannheim.de/de/nachrichten/feiertagsoeffnungszeiten-202627';
// Gebühren laut Gebührenseite und Flyer "Serviceleistungen der Recyclinghöfe" (Januar 2026); Verbrennungsgebühr ab 1. Januar 2026.
const fees = [
  { item: 'Wertstoffe (Altglas, Altkleider, Hartkunststoffe, Korken, Papier, CDs/DVDs, Tonerkartuschen, Verpackungen), Elektrogeräte, Batterien, Metallschrott', price: 'kostenlos' },
  { item: 'Problemstoffe aus Haushalten', price: 'kostenlos' },
  { item: 'Grünschnitt bis 1 m³ pro Anlieferung', price: 'kostenlos' },
  { item: 'Sperrmüll bis 0,5 m³ (Pkw-Kofferraum)', price: '7,60 € pauschal' },
  { item: 'Sperrmüll bis 4 m³ pro Tag', price: '15,20 € / m³' },
  { item: 'Sperrmüll über 4 m³ (nur ABG-Recyclinghof, Verwiegung)', price: '259,00 € / Tonne' },
  { item: 'Altholz bis 0,5 m³', price: '7,00 € pauschal' },
  { item: 'Altholz bis 4 m³ pro Tag', price: '14 € / m³' },
  { item: 'Altholz größere Mengen (nur ABG-Recyclinghof, Verwiegung): A I–A III / A IV', price: '80,00 € / Tonne / 100,00 € / Tonne' },
  { item: 'Mineralische Baureststoffe bis 120 Liter / bis 240 Liter', price: '7,00 € / 15,00 € pauschal' },
  { item: 'Mineralische Baureststoffe über 240 Liter (nur ABG-Recyclinghof, Verwiegung)', price: '75,00 € / Tonne' },
  { item: 'Brennbare Baureststoffe bis 0,5 m³ / bis 1 m³', price: '7,00 € pauschal / 14 € je m³' },
  { item: 'Brennbare Baureststoffe über 1 m³ (nur ABG-Recyclinghof, Verwiegung)', price: '259,00 € / Tonne' },
  { item: 'Autoreifen mit oder ohne Felge (max. 10 Stück)', price: '6,00 € / Stück' },
  { item: 'Asbesthaltige Kleinstmengen bis 15 kg (nur ABG-Recyclinghof, in Folie verpackt)', price: 'kostenlos' },
  { item: 'Künstliche Mineralfaser, Kleinstmengen in 120-Liter-Säcken (max. 10, nur ABG-Recyclinghof)', price: '5,00 € je Sack' },
];
const acc = {
  glas: 'kostenlos', textiel: 'kostenlos', papier: 'kostenlos', 'harde-kunststof': 'kostenlos, sauber und ohne Restinhalte', kurk: 'kostenlos',
  cd: 'kostenlos', cartridges: 'kostenlos', pmd: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos',
  batterijen: 'kostenlos', metaal: 'kostenlos', kca: 'aus Haushalten kostenlos',
  banden: '6,00 € je Stück, mit oder ohne Felge (max. 10)',
  'grof-restafval': 'bis 0,5 m³ 7,60 € pauschal; bis 4 m³ pro Tag 15,20 € / m³',
  hout: 'bis 0,5 m³ 7,00 € pauschal; bis 4 m³ pro Tag 14 € / m³',
  puin: 'bis 120 Liter 7,00 € pauschal; bis 240 Liter 15,00 € pauschal',
  'bouw-sloopafval': 'brennbare Baureststoffe: bis 0,5 m³ 7,00 € pauschal; bis 1 m³ 14 € je m³',
  tapijt: 'als brennbare Baureststoffe: bis 0,5 m³ 7,00 € pauschal; bis 1 m³ 14 € je m³',
};
const common = {
  kreis: '08222', city: 'Mannheim', appointment: 'none', hazardous: true, fees, fees_year: 2026, fees_source_url: feesUrl,
  accepts_source_url: flyer,
  access: 'Nur Abfälle aus Mannheimer Haushalten. Nachweis des Wohnsitzes unaufgefordert vorzeigen (Personalausweis, aktueller Abfallgebührenbescheid oder Meldebescheinigung). Wer im Auftrag anliefert, braucht eine Vollmacht und eine Kopie des Nachweises. Problemstoffe aus Gewerbebetrieben nur am ABG-Recyclinghof.',
  payment: 'Kartenzahlung möglich',
  phone: '115',
  hours_note: 'Letzte Einfahrt 15:45 Uhr.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: xmas,
  none: ['holidays'],
  checked_at: '2026-12-18',
};
export default [
  L({
    ...common, site: 'morchhof', district: 'Neckarau', name: 'Recyclinghof Im Morchhof', operator: 'Stadt Mannheim, Stadtraumservice',
    address: 'Im Morchhof 37, 68199 Mannheim', hours: H('mo-sa 08:00-16:00'),
    accepts: A({ ...acc, tuinafval: 'bis 1 m³ pro Anlieferung kostenlos' }),
    not_accepted: ['asbest', 'mineralwolle'],
    limits: 'Sperrmüll und Altholz max. 4 m³ pro Tag, brennbare Baureststoffe max. 1 m³, mineralische Baureststoffe max. 240 Liter, Altreifen max. 10 Stück, Grünschnitt max. 1 m³ pro Anlieferung; größere Mengen nur am ABG-Recyclinghof. Teilentladungen sind nicht erlaubt.',
    notes: [
      'Auch Medikamente und Zigarettenkippen werden angenommen.',
      'Grünschnitt von März bis November kostenlos an der ausgelagerten Annahmestelle Im Morchhof 47.',
    ],
    lat: 49.4557338, lng: 8.5092566,
    source_url: base + 'recyclinghof-im-morchhof',
  }),
  L({
    ...common, site: 'abg-friesenheimer-insel', district: 'Friesenheimer Insel', name: 'ABG-Recyclinghof Friesenheimer Insel', operator: 'ABG im Auftrag der Stadt Mannheim',
    address: 'Max-Born-Straße 28, 68169 Mannheim', hours: H('mo 13:00-16:00; di-sa 08:00-16:00'),
    appointment_note: 'Samstags Anlieferung größerer Mengen (ab 4 m³ Sperrmüll und Holz oder ab 1 m³ brennbare Baureststoffe) nur mit Termin.',
    appointment_url: 'https://www.abg-terminbuchung.de/',
    accepts: A({
      ...acc,
      'grof-restafval': 'bis 0,5 m³ 7,60 € pauschal; bis 4 m³ pro Tag 15,20 € / m³; größere Mengen nach Verwiegung 259,00 € / Tonne',
      hout: 'bis 0,5 m³ 7,00 € pauschal; bis 4 m³ pro Tag 14 € / m³; größere Mengen nach Verwiegung 80,00 € / Tonne',
      'c-hout': 'nach Verwiegung 100,00 € / Tonne',
      puin: 'bis 120 Liter 7,00 € pauschal; bis 240 Liter 15,00 € pauschal; größere Mengen nach Verwiegung 75,00 € / Tonne',
      'bouw-sloopafval': 'brennbare Baureststoffe: bis 0,5 m³ 7,00 € pauschal; bis 1 m³ 14 € je m³; größere Mengen 259,00 € / Tonne (außer HBCD)',
      asbest: 'nur Kleinstmengen aus Haushalten bis 15 kg und 1 m Kantenlänge, in Folie verpackt, kostenlos',
      mineralwolle: 'nur Kleinstmengen in reißfesten 120-Liter-Säcken (max. 10), 5,00 € je Sack',
    }),
    not_accepted: ['tuinafval'],
    limits: 'Altreifen max. 10 Stück, Mineralfaser max. 10 Säcke, Asbest max. 15 kg; größere Mengen Sperrmüll, Holz und Baureststoffe nach Verwiegung. Teilentladungen sind nicht erlaubt.',
    notes: [
      'Auch Medikamente und Zigarettenkippen werden angenommen.',
      'Grünschnitt nicht hier, sondern am ABG-Kompostplatz (Ölhafenstraße).',
    ],
    source_url: 'https://www.mannheim.de/de/service-bieten/umwelt/stadtraumservice-mannheim/abfallwirtschaft/recyclinghoefe/abg-recyclinghof-friesenheimer-insel',
  }),
];
