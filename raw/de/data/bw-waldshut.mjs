import { H, X, L, A } from '../lib.mjs';
// Landkreis Waldshut (Eigenbetrieb Abfallwirtschaft): 21 Recyclinghöfe incl. Deponie Lachengraben (Wehr).
// Not included: Recyclinghof Gurtweil (closes for good on 01.01.2027) and RAZ Wutach-Münchingen (no Recyclinghof since 2026).
const DET = 'https://www.abfall-landkreis-waldshut.de/de/recyclinghoefe/recyclinghof.php?id=';
const FEES = 'https://www.abfall-landkreis-waldshut.de/p/gebuehrenpflichtige-entsorgungsmoeglichkeiten';
const BASIS = 'Altbatterien, Altglas, Altkleider, Altpapier, Kartonagen, CDs, Elektrogeräte, Energiesparlampen, Flachglas, Korken, Gelbe Säcke, Hartkunststoffe, Keramik, Möbelholz (A I–A III), Metallschrott, Tonerkartuschen, Baum- und Grünschnitt (bis 2 m³)';
const LACH27 = 'https://www.abfall-landkreis-waldshut.de/eip/media_downloads/1103/3/Deponien_Gebuhren_2027.pdf?fl=53608036&d=b52';
// Annahmeliste der Hof-Seiten (Stand 2026-12-18).
const ACC = {
  batterijen: '', glas: '', textiel: '', papier: 'Altpapier und Kartonagen',
  tuinafval: 'Baum- und Grünschnitt aus Privathaushalten bis 2 m³ pro Woche kostenlos, darüber und gewerblich gebührenpflichtig',
  cd: 'ohne Hüllen', elektrisch: 'Klein- und Großgeräte', lampen: 'Energiesparlampen', vlakglas: '', kurk: 'keine Kunststoffkorken',
  pmd: 'Gelbe Säcke', 'harde-kunststof': '', hout: 'nur Möbelholz A I bis A III', metaal: '', cartridges: 'Tonerkartuschen und Druckerpatronen',
};
const hof = (id, city, site, name, address, hours, o = {}) => {
  const extra = [o.sperr !== false && 'Sperrmüll (bis 4 m³)', o.kuehl && 'Kühlgeräte', o.oel && 'pflanzliche Öle und Fette'].filter(Boolean);
  return L({
    kreis: '08337', city, site, name,
    operator: 'Landkreis Waldshut, Eigenbetrieb Abfallwirtschaft',
    address, hours: H(hours),
    appointment: 'none',
    phone: o.phone || '07751 86-5432',
    accepts: A({ ...ACC, ...(o.sperr !== false ? { 'grof-restafval': 'bis 4 m³ pro Jahr kostenlos, darüber gebührenpflichtig' } : {}), ...(o.kuehl ? { 'koel-vries': '' } : {}), ...(o.oel ? { frituurvet: 'pflanzliche Öle und Fette' } : {}), ...(o.acc || {}) }),
    ...(o.sperr === false ? { not_accepted: ['grof-restafval'] } : {}),
    limits: 'Grünabfälle und Baumschnitt kostenlos bis 2 m³ pro Woche; Sperrmüll kostenlos bis 4 m³ pro Jahr; gewerbliche Anlieferungen bis 2 m³.',
    none: ['payment', 'holidays'],
    checked_at: '2026-12-18',
    access: 'Nur für Privathaushalte und Gewerbebetriebe, die an die öffentliche Müllabfuhr des Landkreises Waldshut angeschlossen sind. Gewerbliche Anlieferungen bis 2 m³.',
    fees: [
      { item: 'Wertstoffe', price: 'kostenlos' },
      { item: 'Grünabfälle aus Privathaushalten', price: 'kostenlos bis 2 m³ pro Woche, darüber gebührenpflichtig' },
      ...(o.sperr !== false ? [{ item: 'Sperrmüll', price: 'kostenlos bis 4 m³ pro Jahr, darüber gebührenpflichtig' }] : []),
      ...(o.fees || []),
    ],
    fees_source_url: o.feesUrl || FEES,
    hours_note: 'Letzte Einfahrt 15 Minuten vor Schließung.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }),
    exceptions_source_url: DET + id,
    notes: [
      `Angenommen: ${BASIS}${extra.length ? ', ' + extra.join(', ') : ''}.`,
      ...(o.sperr === false ? ['Sperrmüll steht hier nicht auf der Annahmeliste.'] : []),
      'Nur begrenzte Zahl an Fahrzeugen gleichzeitig; Werkzeug (Besen, Gabel) und Handschuhe selbst mitbringen.',
      ...(o.notes || []),
    ],
    source_url: DET + id,
    ...(o.district ? { district: o.district } : {}),
  });
};
export default [
  hof(6, 'Bad Säckingen', 'recyclinghof', 'Recyclinghof Bad Säckingen', 'Firma Zimmermann, Trottäcker 42, 79713 Bad Säckingen', 'mo-do 13:00-17:00; fr 08:00-12:00,13:00-17:00; sa 08:00-14:00'),
  hof(7, 'Bonndorf im Schwarzwald', 'recyclinghof', 'Recyclinghof Bonndorf', 'Lindenstr. 17, 79848 Bonndorf', 'mo 16:00-18:00; do 13:00-17:00; sa 09:00-13:00', { oel: true }),
  hof(8, 'Dettighofen', 'recyclinghof', 'Recyclinghof Dettighofen', 'beim Pumpwerk Berwangen, 79802 Dettighofen', 'mi 15:00-17:00; sa 10:00-14:00', { district: 'Berwangen' }),
  hof(9, 'Görwihl', 'recyclinghof', 'Recyclinghof Görwihl', 'Schwärze, 79733 Görwihl', 'mi 14:30-17:30; fr 15:30-17:30; sa 09:00-14:00'),
  hof(10, 'Grafenhausen', 'recyclinghof', 'Recyclinghof Grafenhausen', 'Gewerbestraße (gegenüber Feuerwehrhaus), 79865 Grafenhausen', 'mi 14:00-17:00; sa 09:00-14:00', { kuehl: true }),
  hof(11, 'Höchenschwand', 'recyclinghof', 'Recyclinghof Höchenschwand', 'Zum Loheck, Attlisberg, 79862 Höchenschwand', 'mi 13:00-16:00; sa 09:00-13:00'),
  hof(12, 'Hohentengen am Hochrhein', 'recyclinghof', 'Recyclinghof Hohentengen', 'Industriestr. 2 (beim Autohaus Strittmatter, Gewerbegebiet), 79801 Hohentengen', 'mi 13:00-16:00; fr 13:30-16:30; sa 09:00-13:00'),
  hof(13, 'Jestetten', 'recyclinghof', 'Recyclinghof Jestetten', 'Hohenkrähenstraße, 79798 Jestetten', 'mi 13:00-17:00; sa 09:00-14:00', { sperr: false, kuehl: true }),
  hof(14, 'Klettgau', 'griessen', 'Recyclinghof Klettgau-Grießen', 'Bahnhofstr. 61, 79771 Klettgau-Grießen', 'mo,fr 14:00-17:00; sa 10:00-15:00', { district: 'Grießen' }),
  hof(15, 'Küssaberg', 'ettikon', 'Recyclinghof Küssaberg', 'Untere Riedäcker 25 (Gewerbegebiet Ettikon, bei der Grünkompostierungsanlage), 79790 Küssaberg', 'mo-fr 08:00-12:00,13:00-17:00; sa 09:00-14:00', { kuehl: true, oel: true, district: 'Ettikon' }),
  hof(16, 'Lauchringen', 'recyclinghof', 'Recyclinghof Lauchringen', 'Wiggenbergstr. 3 (Industriegebiet Wiggenberg-West), 79787 Lauchringen', 'mi 13:00-16:00; fr 14:00-17:00; sa 10:00-16:00', { sperr: false }),
  hof(17, 'Laufenburg (Baden)', 'recyclinghof', 'Recyclinghof Laufenburg', 'Steinmatt (im Gewerbegebiet), 79725 Laufenburg', 'mo-fr 13:00-17:00; sa 09:00-14:00', { kuehl: true }),
  hof(18, 'Murg', 'recyclinghof', 'Recyclinghof Murg', 'Weiermattstraße, 79730 Murg', 'mo-fr 13:00-17:00; sa 09:00-14:00', { kuehl: true }),
  hof(19, 'Rickenbach', 'recyclinghof', 'Recyclinghof Rickenbach', 'Murgtalstraße 22 (Hottingen, bei der Firma Gugelberger), 79736 Rickenbach', 'mi 14:00-17:00; fr 15:00-17:00; sa 09:00-13:00', { sperr: false, district: 'Hottingen' }),
  hof(20, 'St. Blasien', 'recyclinghof', 'Recyclinghof St. Blasien', 'Im Füllenplatz (bei der Kläranlage), 79837 St. Blasien', 'mi,fr 14:00-17:00; sa 10:00-14:00', { kuehl: true }),
  hof(21, 'Stühlingen', 'recyclinghof', 'Recyclinghof Stühlingen', 'Im Sulzfeld (im Gewerbegebiet), 79780 Stühlingen', 'mi 14:00-17:00; sa 09:00-13:00', { kuehl: true }),
  hof(22, 'Todtmoos', 'recyclinghof', 'Recyclinghof Todtmoos', 'Im Wehragrund 5 (bei der Kläranlage), 79682 Todtmoos', 'mi 14:00-17:00; fr 15:00-17:00; sa 09:00-14:00'),
  hof(23, 'Ühlingen-Birkendorf', 'recyclinghof', 'Recyclinghof Ühlingen-Birkendorf', 'Gewerbestraße 26, Ühlingen, 79777 Ühlingen-Birkendorf', 'mi,fr 14:00-17:00; sa 09:00-14:00', { district: 'Ühlingen' }),
  hof(24, 'Waldshut-Tiengen', 'bleiche', 'Recyclinghof Waldshut-Tiengen (Bleiche)', 'Kraftwerkstraße (Waldshut-Bleiche, neben Kläranlage), 79761 Waldshut-Tiengen', 'mi,fr 13:00-17:00; sa 09:00-14:00', { district: 'Waldshut' }),
  hof(26, 'Wehr', 'lachengraben', 'Recyclinghof Wehr (Deponie Lachengraben)', 'Lachengraben 1, 79664 Wehr (zwischen Wehr-Brennet und Schwörstadt)', 'mo-fr 08:00-12:00,13:00-16:30; sa 09:00-12:00', {
    kuehl: true, oel: true, phone: '07761 8981',
    acc: { 'c-hout': 'gebührenpflichtig', puin: 'gebührenpflichtig', asbest: 'gebührenpflichtig', mineralwolle: 'gebührenpflichtig', dakleer: 'gebührenpflichtig', banden: 'gebührenpflichtig', restafval: 'gebührenpflichtig' },
    fees: [{ item: 'Deponieabfälle (u. a. Bauschutt, Baustellenabfälle, Altholz A IV, Asbest, Mineralfasern, Reifen)', price: 'nach Preisliste der Deponie Lachengraben, gültig ab 01.01.2027' }],
    feesUrl: LACH27,
    notes: ['Auf der Deponie zusätzlich gebührenpflichtige Annahme u. a. von Bauschutt, Baustellenabfällen und Altholz A IV (Preisliste Deponie Lachengraben).'],
  }),
  hof(28, 'Wutöschingen', 'degernau', 'Recyclinghof Wutöschingen', 'Untere Mühlewiesen 6a (Degernau, Gewerbegebiet, bei der Firma Rehm), 79793 Wutöschingen', 'mi 14:00-17:00; sa 09:00-13:00', { sperr: false, district: 'Degernau' }),
];
