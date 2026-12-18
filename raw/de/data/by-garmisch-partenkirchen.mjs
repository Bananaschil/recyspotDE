import { H, L, A, X } from '../lib.mjs';
// Landkreis Garmisch-Partenkirchen: Wertstoffhöfe and Müllumladestationen run by the Landkreis (Kommunale Abfallwirtschaft).
// Hours/addresses from the overview sheet "Wertstoffhöfe auf einen Blick" (Stand 12/2026); Wertstoffhof Ettal closed for good on 23.11.2026.
const page = 'https://www.lra-gap.de/de/wertstoffhoefe-und-muellumladestationen.html';
const all = 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/Infoblatt_alle_WSH_12_2026.pdf';
const OP = 'Landkreis Garmisch-Partenkirchen (Kommunale Abfallwirtschaft)';
const WSH_NOTES = [
  'Wertstoffe nur in haushaltsüblichen Kleinmengen; kein Sperrmüll (dafür Müllumladestationen).',
  'Grünabfälle nur während der Grüngut-Aktionen im Frühjahr und Herbst.',
  'Keine Akkus von E-Bikes/E-Scootern (Fachhandel oder Müllumladestation Schwaiganger).',
];
const w = (city, address, hours, phone, extra = {}) => L({
  kreis: '09180', city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`, operator: OP, address, hours: H(hours), phone,
  appointment: 'none', notes: WSH_NOTES, source_url: all, checked_at: '2026-12-16', ...extra,
});
const LIST = [
  w('Bad Bayersoien', 'Am Bauhof 1, Bad Bayersoien', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2395337'),
  w('Bad Kohlgrub', 'Kehrerstraße 18, Bad Kohlgrub', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2412438'),
  w('Eschenlohe', 'Blauänger 4, Eschenlohe', 'mi 16:00-18:00; sa 09:00-12:00', '0174 2412774'),
  w('Farchant', 'Setzerweg 30, Farchant', 'mi,fr 15:00-17:30; sa 09:00-12:00', '0172 5353572'),
  w('Grainau', 'Parkweg 13, Grainau', 'mi,fr 16:00-18:00; sa 09:30-12:00', '0174 2412638'),
  w('Großweil', 'Sindelsdorfer Straße 1a, Großweil', 'di 16:00-18:00; sa 09:00-12:00', '0174 2357925'),
  w('Krün', 'Am Stausee 10, 82494 Krün (Gewerbegebiet Krün-Süd)', 'di,fr 16:00-18:00; sa 09:00-12:00', '0174 2414538',
    { source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/Info_Kruen_2026.pdf',
      notes: [...WSH_NOTES, 'Haushaltsgroßgeräte nur gegen Transportpauschale; keine Kühl- und Bildschirmgeräte, keine Nachtspeicheröfen.'] }),
  w('Mittenwald', 'Am Horn 1a, 82481 Mittenwald', 'di,fr 14:00-17:00; sa 09:00-12:00', '08823 3837'),
  w('Murnau a. Staffelsee', 'Seehauser Straße 15, Murnau a. Staffelsee', 'mo,mi,fr 16:00-18:00; sa 09:00-12:00', '0172 2132441'),
  w('Oberau', 'Am Gießenbach 3, Oberau', 'mi 15:00-17:00; sa 08:00-11:30', '0174 2384032'),
  w('Ohlstadt', 'Badstraße 36 / Ecke Boschetstraße, Ohlstadt', 'mi 15:00-18:00; sa 09:00-12:00', '0174 2403372'),
  w('Saulgrub', 'Am Mühlbach 12, Saulgrub', 'di,fr 16:00-18:00; sa 10:00-12:00', '0174 2406458'),
  w('Schwaigen', 'Stroblhofweg 8, Schwaigen', 'sa 09:00-12:00', '0174 2375564'),
  w('Uffing a. Staffelsee', 'Schöngrubstraße 18, Uffing a. Staffelsee', 'mi 16:00-18:00; sa 09:00-12:00', '0151 17808911'),
  w('Unterammergau', 'Scherenauer Straße 15, Unterammergau', 'di,fr 15:00-17:00; sa 09:00-12:00', '0174 2404768'),
  w('Wallgau', 'An der Isarstraße, Wallgau', 'di 15:00-17:00; fr 15:00-17:30; sa 09:00-11:30', '0174 2402698'),
  w('Oberammergau', 'Feldiglgasse 28, 82487 Oberammergau (beim Klärwerk)', 'mo,mi,fr 15:00-18:00; sa 10:00-13:00', '08822 3636', {
    name: 'Wertstoffhof und Müllumladestation Oberammergau',
    fees: [{ item: 'Sperrmüll, Bau- und Sanierungsabfälle, Altholz A I–A III, Reifen, Grasschnitt, Restmüll', price: 'kostenpflichtig nach Abfallgebührensatzung' }],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Oberammergau_Info_11-2024.pdf',
    notes: ['Wertstoffhof mit Müllumladestation: dort auch Sperrmüll, Bau- und Sanierungsabfälle (auch KMF und Asbest verpackt), Altholz, Reifen (max. 4, bis 65 cm) gegen Gebühr.', 'Grünabfälle nur während der Grüngut-Aktionen; Grasschnitt stets gebührenpflichtig.'],
  }),
  L({
    kreis: '09180', city: 'Mittenwald', site: 'muellumladestation', name: 'Müllumladestation Mittenwald', operator: OP,
    address: 'Am Horn 1a, 82481 Mittenwald', phone: '08823 3837', appointment: 'none',
    hours: H('mo-fr 09:00-17:00; sa 09:00-12:00'),
    fees: [{ item: 'Sperrmüll, Bau- und Sanierungsabfälle, Restmüll, Reifen, Grasschnitt', price: 'kostenpflichtig nach Abfallgebührensatzung' }, { item: 'Bauschutt und Altholz A I–A IV', price: 'kostenpflichtig über die Firma Veolia' }],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Mittenwald_Info_11-2024.pdf',
    notes: ['Gebührenpflichtige Anlieferung von Sperrmüll, Bau- und Sanierungsabfällen (auch KMF und Asbest verpackt), Bauschutt, Altholz, Reifen (max. 4, bis 65 cm).', 'Kostenlose Wertstoffe nur zu den Zeiten des Wertstoffhofs Mittenwald (Grünabfälle ausgenommen).'],
    source_url: 'https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/MUS_Mittenwald_Info_11-2024.pdf', checked_at: '2026-12-16',
  }),
  L({
    kreis: '09180', city: 'Ohlstadt', district: 'Schwaiganger', site: 'schwaiganger', name: 'Müllumladestation Schwaiganger', operator: OP,
    address: 'Schnaiter Holz 1, Ohlstadt', phone: '08841 2646', appointment: 'none',
    hours: H('mo-mi,fr 09:00-12:00,13:00-16:45; do 09:00-12:00'),
    fees: [
      { item: 'Sperrmüll, Restmüll, Holz, Reifen (max. 4, bis 65 cm), Grasschnitt', price: 'kostenpflichtig' },
      { item: 'Grünabfälle von Privathaushalten (max. 3 m³, außer Grasschnitt)', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.lra-gap.de/media/files/lra_abfall_deponie/MUS_Schwaiganger_Info_2025.pdf',
    limits: 'Wertstoffe nur in Kleinmengen bis 0,5 m³ pro Anlieferung (alle Stoffe zusammen).',
    notes: ['Müllumladestation mit eingeschränkter Wertstoffannahme: Bau- und Sanierungsabfälle, Schrott, Elektrogeräte inkl. Kühl- und Bildschirmgeräte, PV-Module, Flachglas, Leichtverpackungen, Glas, Lampen, Batterien, Kfz-Batterien.', 'Keine E-Bike-Akkus.', 'Keine Transport- und Umverpackungen aus Gewerbe.'],
    source_url: all, checked_at: '2026-12-16',
  }),
  L({
    kreis: '09180', city: 'Garmisch-Partenkirchen', site: 'loisachauen', name: 'Recyclinghof Garmisch-Partenkirchen', operator: 'Gemeindewerke Garmisch-Partenkirchen',
    address: 'Loisachauen 9, 82467 Garmisch-Partenkirchen', phone: '08821 2886',
    hours: H('mo-fr 14:00-17:00; sa 08:00-12:00'), appointment: 'none',
    access: 'Für alle privaten Haushalte der Marktgemeinde Garmisch-Partenkirchen; Betriebe nur mit Verkaufsverpackungen (DSD).',
    fees: [{ item: 'Wertstoffe (Papier, Glas, Elektrogeräte, Metall, Kunststoffe u. a.)', price: 'kostenlos' }],
    fees_source_url: 'https://www.gw-gap.de/muellentsorgung/recyclinghof',
    limits: 'Wertstoffe in haushaltsüblichen Mengen; Flachglas max. 10 kg; Altfett nur in geschlossenen Gebinden bis 10 l.',
    notes: ['Der Markt Garmisch-Partenkirchen entsorgt eigenständig über die Gemeindewerke (nicht über die Wertstoffhöfe des Landkreises).', 'Grüngut nimmt die Fa. Spichtinger zu den Öffnungszeiten gegen Gebühr an.'],
    source_url: 'https://www.gw-gap.de/muellentsorgung/recyclinghof', checked_at: '2026-12-16',
  }),
];
// Round 8 (2026-12-18). Wertstoffhöfe: accepted items from each Hof's own LRA leaflet ("Zum Wertstoffhof können gebracht werden",
// newest version linked on the LRA page), incl. the 0.5 m³ rule and the exclusion of commercial packaging.
// Müllumladestationen: accepts from the existing MUS notes; closures on 24.12. and 31.12.2026 from the LRA page.
// Recyclinghof Garmisch-Partenkirchen: list and "Annahme kostenlos" from the Gemeindewerke page.
const PDF = (n) => `https://www.lra-gap.de/media/files/lra_abfall_wertstoffhoefe/${n}.pdf`;
const WSH_ACC = {
  'Bad Bayersoien': { pdf: 'info_BadBayersoien_Jul_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Bad Kohlgrub': { pdf: 'Info_BadKohlgrub_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'gebührenpflichtig; kostenlos nur bei der Sonderaktion im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Eschenlohe': { pdf: 'Info_Eschenlohe_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' }, no: ['koel-vries'] },
  'Farchant': { pdf: 'info_Farchant11-2024', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' } },
  'Grainau': { pdf: 'info_Grainau11-2024', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'gebührenpflichtig; kostenlos nur bei der Sonderaktion im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)' } },
  'Großweil': { pdf: 'Info_Grossweil_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Krün': { pdf: 'Info_Kruen_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Mittenwald': { pdf: 'Info_Mittenwald_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Klein- und Großgeräte', 'koel-vries': '', glas: 'farbgetrennt, ohne Deckel', vlakglas: '', tuinafval: 'ganzjährig für Privathaushalte bis 3 m³ gebührenfrei; Grasschnitt gebührenpflichtig', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)', banden: 'Pkw/Motorrad, gebührenpflichtig, max. 4 Stück', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' } },
  'Murnau a. Staffelsee': { pdf: 'Info_Murnau_04_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', vlakglas: '', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)', banden: 'Pkw/Motorrad, gebührenpflichtig, max. 4 Stück' }, no: ['koel-vries'] },
  'Oberammergau': { pdf: 'info_Oberammergau11-2024', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', elektrisch: 'Klein- und Großgeräte', 'koel-vries': '', glas: 'farbgetrennt, ohne Deckel', vlakglas: '', tuinafval: 'ganzjährig für Privathaushalte bis 3 m³ gebührenfrei; Grasschnitt gebührenpflichtig', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)', banden: 'Pkw/Motorrad, gebührenpflichtig, max. 4 Stück', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' } },
  'Oberau': { pdf: 'info_Oberau11-2024', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', frituurvet: 'nur aus Privathaushalten, lose in die Sammeltonne', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' } },
  'Ohlstadt': { pdf: 'Info_Ohlstadt_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Saulgrub': { pdf: 'Info_Saulgrub_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', pmd: 'Übermengen der Gelben Tonne', piepschuim: 'Styropor-Verpackungsteile' }, no: ['koel-vries'] },
  'Schwaigen': { pdf: 'Info_Schwaigen_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Uffing a. Staffelsee': { pdf: 'Info_Uffing_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten', puin: 'max. 50 Liter (z. B. Fliesen, Porzellan, Waschbecken)' }, no: ['koel-vries'] },
  'Unterammergau': { pdf: 'Info_Unterammergau_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
  'Wallgau': { pdf: 'Info_Wallgau_2026', a: { batterijen: 'keine Akkus von E-Bikes/E-Scootern', metaal: 'Eisen, Schrott und Buntmetall', cd: 'CDs/DVDs ohne Hülle', cartridges: '', elektrisch: 'Kleingeräte bis 50 cm; Großgeräte nur gegen Transportpauschale', glas: 'farbgetrennt, ohne Deckel', tuinafval: 'nur während der Grüngut-Aktionen im Frühjahr und Herbst', textiel: 'saubere, tragbare Kleidung und Schuhe', kurk: 'Naturkork', 'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', lampen: 'nur unbeschädigt; keine Glüh- oder Halogenlampen', papier: 'nur aus Privathaushalten' }, no: ['koel-vries'] },
};
const MUS_X = X({ '2026-12-24': 0, '2026-12-31': 0 });
const OTHER = {
  'Mittenwald|muellumladestation': { accepts: A({ 'grof-restafval': 'gebührenpflichtig', restafval: 'gebührenpflichtig', 'bouw-sloopafval': 'Bau- und Sanierungsabfälle, gebührenpflichtig',
    asbest: 'verpackt', mineralwolle: 'KMF verpackt', puin: 'über die Firma Veolia, kostenpflichtig', hout: 'A I–A IV über die Firma Veolia, kostenpflichtig', banden: 'max. 4 Stück bis 65 cm, gebührenpflichtig',
    tuinafval: 'Grasschnitt gebührenpflichtig' }), exceptions: MUS_X, exceptions_source_url: page, none: ['limits', 'payment', 'access', 'holidays'] },
  'Ohlstadt|schwaiganger': { accepts: A({ 'grof-restafval': 'kostenpflichtig', restafval: 'kostenpflichtig', hout: 'kostenpflichtig', banden: 'max. 4 Stück bis 65 cm, kostenpflichtig',
    tuinafval: 'Privathaushalte bis 3 m³ kostenlos, außer Grasschnitt', 'bouw-sloopafval': 'Bau- und Sanierungsabfälle', metaal: 'Schrott', elektrisch: '', 'koel-vries': '', zonnepanelen: 'PV-Module',
    vlakglas: '', pmd: 'Leichtverpackungen', glas: '', lampen: '', batterijen: 'auch Kfz-Batterien; keine E-Bike-Akkus' }),
    exceptions: MUS_X, exceptions_source_url: page, none: ['payment', 'access', 'holidays'] },
  'Garmisch-Partenkirchen|loisachauen': { accepts: A({ papier: 'Papier und Kartonagen', glas: 'nach Farben getrennt', vlakglas: 'max. 10 kg', textiel: 'Kleidung und Schuhe',
    elektrisch: 'Klein- und Großgeräte', 'koel-vries': '', frituurvet: 'in geschlossenen Gebinden bis 10 Liter', kurk: 'Naturkork', metaal: 'Eisen, Schrott, Buntmetall',
    'harde-kunststof': 'Gebrauchsgegenstände aus PE/PP', pmd: 'nur in Gelben Säcken', piepschuim: 'nicht lose', cd: 'ohne Hülle', batterijen: 'keine E-Mobilitäts-Akkus', lampen: 'keine Glüh- oder Halogenlampen' }),
    accepts_source_url: 'https://www.gw-gap.de/muellentsorgung/recyclinghof', none: ['payment', 'exceptions', 'holidays'] },
};
export default LIST.map((r) => {
  const key = r.city + '|' + r.site;
  let o = OTHER[key];
  if (!o) {
    const w = WSH_ACC[r.city];
    if (!w) throw new Error('no accepts for ' + key);
    const hasFees = (r.fees || []).length;
    o = { accepts: A(w.a), ...(w.no ? { not_accepted: w.no } : {}), accepts_source_url: PDF(w.pdf),
      limits: 'Wertstoffe nur in haushaltsüblichen Kleinmengen: max. 0,5 m³ pro Anlieferung (alle Stoffe zusammen).',
      access: 'Haushalte; Transport- und Umverpackungen aus dem Gewerbe werden nicht angenommen.',
      none: [...(hasFees ? [] : ['fees']), 'payment', 'exceptions', 'holidays'] };
  }
  return { ...r, ...o, checked_at: '2026-12-18' };
});
