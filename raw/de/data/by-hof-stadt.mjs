import { H, L, X, A } from '../lib.mjs';
// Stadt Hof: Wertstoffhof Hof at the AbfallServiceZentrum (ASZ) Silberberg of the Abfallzweckverband Stadt und Landkreis Hof (AZV Hof).
// The other AZV Höfe (Münchberg, Naila, Rehau, ...) lie in Landkreis Hof (09475) and are not covered here.
const fees27 = 'https://www.azv-hof.de/fileadmin/user_upload/Dateien/PDF/Privat/Gebuehren/Entgelt-und-Gebuehrenliste-AZV-Hof_ab_01-01-27.pdf';
const wsh = 'https://www.azv-hof.de/privat/sammeleinrichtungen/wertstoffhoefe.html';
const asz = 'https://www.azv-hof.de/privat/sammeleinrichtungen/abfallservicezentrum-silberberg.html';
export default [
  L({
    kreis: '09464', city: 'Hof', site: 'silberberg', name: 'Wertstoffhof Hof (AbfallServiceZentrum Silberberg)',
    operator: 'Abfallzweckverband Stadt und Landkreis Hof (AZV Hof)', address: 'Am Silberberg 1a, 95030 Hof',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'),
    appointment: 'none', phone: '09281 628354', hazardous: true,
    fees: [
      { item: 'Wertstoffe aus Privathaushalten in haushaltsüblichen Mengen (Verpackungen, Papier, Kartonagen, Altkleider, CDs, Toner, Metalle, Kabel, Elektro- und Kühlgeräte, Styropor, Speisefett)', price: 'kostenlos; darüber hinaus laut Entgeltliste' },
      { item: 'Restmüll-Kleinmengen bis 30 kg / 300 Liter', price: '€ 6,00' },
      { item: 'Restmüll-Kleinmengen bis 60 kg / 600 Liter', price: '€ 11,00' },
      { item: 'Altholz A I–A III', price: '€ 60,00 /t' },
      { item: 'Altholz A IV (ohne Bahnschwellen)', price: '€ 140,00 /t' },
      { item: 'Bahnschwellen', price: '€ 170,00 /t' },
      { item: 'Holzfenster mit Glas', price: '€ 150,00 /t' },
      { item: 'Bauschutt (unbelastet, verwertbar)', price: '€ 22,50 je 0,25 m³ bzw. € 130,00 /t' },
      { item: 'Flachglas', price: '€ 76,00 /t' },
      { item: 'Hartkunststoffe (kein PVC, keine Verpackungen)', price: '€ 10,00 je 0,5 m³' },
      { item: 'Rigips', price: '€ 135,00 /t' },
      { item: 'Asbesthaltige Abfälle (Kunstschiefer, Wellplatten)', price: '€ 230,00 /t' },
      { item: 'KMF-Abfälle (künstliche Mineralfasern)', price: '€ 680,00 /t' },
      { item: 'Erdaushub unbelastet', price: '€ 40,00 /t' },
      { item: 'Pkw-/Motorradreifen ohne / mit Felge', price: '€ 5,00 / € 10,00 pro Stück' },
      { item: 'Altlacke/Altfarben', price: '€ 2,10 /kg' },
      { item: 'Dispersionsfarben', price: '€ 0,40 /kg' },
      { item: 'Spraydosen', price: '€ 3,80 /kg' },
      { item: 'Batterien, Lampen, PU-Schaumdosen, Autobatterien', price: 'kostenlos' },
      { item: 'Aktenvernichtung / Datenträgervernichtung', price: '€ 0,45 /kg / € 2,00 /kg' },
    ],
    fees_year: 2027,
    accepts: A({
      pmd: 'kostenlos', papier: 'kostenlos', textiel: 'Altkleider, Schuhe, Federbetten; kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', metaal: 'Schrott, Aluminium, NE-Metalle, Kabel; kostenlos',
      elektrisch: 'kostenlos', 'koel-vries': 'aus Privathaushalten kostenlos', lampen: 'kostenlos', batterijen: 'auch E-Bike-Akkus; kostenlos', piepschuim: 'sauber, kostenlos', frituurvet: 'kostenlos',
      glas: '', kurk: '', tuinafval: '', restafval: 'bis 30 kg/300 l € 6,00; bis 60 kg/600 l € 11,00',
      hout: 'A I–A III € 60,00 /t (haushaltsübliche Mengen privat kostenlos)', 'c-hout': 'A IV € 140,00 /t, Bahnschwellen € 170,00 /t',
      puin: '€ 22,50 je 0,25 m³ bzw. € 130,00 /t (Kleinmengen privat kostenlos)', vlakglas: '€ 76,00 /t', 'harde-kunststof': '€ 10,00 je 0,5 m³ (kein PVC)',
      gips: 'Rigips € 135,00 /t', asbest: '€ 230,00 /t (Kunstschiefer, Wellplatten)', mineralwolle: '€ 680,00 /t', grond: 'unbelastet € 40,00 /t',
      dakleer: 'teerfrei € 530,00 /t, teerhaltig € 720,00 /t', banden: 'Pkw/Motorrad ohne Felge € 5,00, mit Felge € 10,00 pro Stück',
      kca: 'Problemabfallsammelstelle; Preise je Stoff (z. B. Altlacke € 2,10 /kg)', altolie: '',
    }),
    accepts_source_url: wsh,
    payment: 'Bar, Girocard (EC-Karte) oder Kreditkarte.',
    access: 'Nur Abfälle aus dem Verbandsgebiet des AZV (Stadt und Landkreis Hof); Wertstoffe aus Privathaushalten in haushaltsüblichen Mengen kostenlos, Gewerbe grundsätzlich gebührenpflichtig.',
    limits: 'Wertstoffe nur in haushaltsüblichen Mengen kostenlos; Restmüll-Kleinmengen max. 60 kg / 600 Liter am Wertstoffhof.',
    none: ['holidays'],
    fees_source_url: fees27,
    notes: [
      'Mit Problemabfallsammelstelle (gebührenpflichtig je nach Stoff).',
      'Am Standort außerdem Restmüllannahme und Servicebereich für mineralische Abfälle, Altholz, Reifen, Flachglas (gebührenpflichtig).',
      'Elektroaltgeräte werden über eine Theke angenommen.',
    ],
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:00', '2027-06-07': '13:30', '2027-07-05': 0, '2027-12-06': '13:30', '2027-12-24': 0, '2027-12-31': 0 }),
    hours_note: 'Letzte Einfahrt 10 Minuten vor Betriebsende. Ostersamstag (27.03.2027) geöffnet.',
    exceptions_source_url: wsh,
    source_url: 'https://www.azv-hof.de/privat/sammeleinrichtungen/wertstoffhoefe.html',
    checked_at: '2026-12-18',
  }),
];
