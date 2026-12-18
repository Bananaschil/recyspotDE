import { H, L, X, A } from '../lib.mjs';
const src = 'https://www.aw-landkreis-heilbronn.de/abfall-entsorgen/entsorgungseinrichtungen/entsorgungszentren/';
const rhSrc = 'https://www.aw-landkreis-heilbronn.de/abfall-entsorgen/entsorgungseinrichtungen/recyclinghoefe/';
const bauSrc = 'https://www.aw-landkreis-heilbronn.de/fileadmin/user_upload/Baustellenbrosch%C3%BCre_2026.pdf';
// Round 8 (2026-12-18): accepted waste per Hof from the Kreis Recyclinghöfe page: base list for all 51 Höfe, plus the lists of Höfe
// for Elektro-Kleingeräte (Thekenmodell since April 2026), for große Altmetalle/großvolumigen E-Schrott (no Kühlgeräte) and for Speiseöl/-fett.
// "Bad Friedrichshall-Hasenmühle" on that list is taken to be the Kochendorf/Plattenwald Hof (the town has only that one besides Jagstfeld).
const BASE_ACC = {
  pmd: 'vermischte Leichtverpackungen (Kunststoff, Dosen, Getränkekartons)', folie: 'Verpackungsfolien', piepschuim: 'Verpackungs-Styropor, kein Baustyropor',
  textiel: '', metaal: '', batterijen: 'Haushaltsbatterien, Knopfzellen, Akkus bis 500 g', cd: '', lampen: 'Energiesparlampen', glas: '',
  'harde-kunststof': 'hochwertige Kunststoffe, z. B. Gießkannen, Eimer, Klappboxen', hout: 'nur unbehandeltes Holz', papier: 'Papier und Kartonagen', kurk: '',
};
const SMALL_E = new Set(['Bad Friedrichshall|plattenwald', 'Bad Friedrichshall|saline', 'Bad Rappenau|raiffeisenstrasse', 'Bad Wimpfen|brunnenstubenweg', 'Beilstein|talstrasse',
  'Brackenheim|neipperger-strasse', 'Ellhofen|klaeranlage', 'Eppingen|scheuerlesstrasse', 'Erlenbach|in-den-lachen', 'Flein|dieselstrasse', 'Gemmingen|bahnhof',
  'Güglingen|emil-weber-strasse', 'Gundelsheim|gottlieb-daimler-strasse', 'Ilsfeld|mercedesstrasse', 'Kirchardt|industriestrasse', 'Lauffen am Neckar|forchenwald',
  'Leingarten|maybachstrasse', 'Möckmühl|daimlerstrasse', 'Neckarsulm|roetelstrasse', 'Neckarwestheim|otto-hahn-strasse', 'Neudenau|erddeponie',
  'Neuenstadt am Kocher|schafgasse', 'Nordheim|maybachstrasse', 'Obersulm|robert-bosch-strasse', 'Oedheim|dienerwald', 'Schwaigern|steinhaeldenstrasse',
  'Untergruppenbach|siegfried-levi-strasse', 'Weinsberg|heilbronner-strasse', 'Widdern|autobahnbruecke', 'Wüstenrot|rathaus', 'Zaberfeld|eugen-zipperle-strasse']);
const BIG_E = new Set(['Bad Friedrichshall|saline', 'Bad Rappenau|raiffeisenstrasse', 'Brackenheim|neipperger-strasse', 'Flein|dieselstrasse', 'Güglingen|emil-weber-strasse',
  'Ilsfeld|mercedesstrasse', 'Ittlingen|bahnhofstrasse', 'Leingarten|maybachstrasse', 'Neckarsulm|roetelstrasse', 'Neckarwestheim|otto-hahn-strasse',
  'Neudenau|erddeponie', 'Obersulm|robert-bosch-strasse', 'Oedheim|dienerwald']);
const FETT = new Set(['Abstatt|seestrasse', 'Bad Rappenau|raiffeisenstrasse', 'Beilstein|talstrasse', 'Flein|dieselstrasse', 'Eppingen|scheuerlesstrasse',
  'Ilsfeld|mercedesstrasse', 'Neckarsulm|roetelstrasse', 'Untereisesheim|bauhof', 'Untergruppenbach|siegfried-levi-strasse', 'Weinsberg|heilbronner-strasse']);
const rhExtra = (r) => {
  const k = `${r.city}|${r.site}`, small = SMALL_E.has(k), big = BIG_E.has(k);
  const acc = { ...BASE_ACC };
  if (small || big) acc.elektrisch = [small && 'Elektro-Kleingeräte an der Annahmetheke', big && 'große Haushaltsgeräte (z. B. Waschmaschine, Herd, Trockner)'].filter(Boolean).join('; ');
  if (big) acc.metaal = 'auch große Altmetalle';
  if (FETT.has(k)) acc.frituurvet = '';
  const not = [...(small || big ? [] : ['elektrisch']), ...(big ? ['koel-vries'] : [])];
  return {
    accepts: A(acc), accepts_source_url: rhSrc, ...(not.length ? { not_accepted: not } : {}),
    fees: [{ item: 'Wertstoffe', price: 'kostenlos' }], fees_source_url: rhSrc,
    notes: [...(r.notes || []).filter((n) => !(big && n === NOE)), ...(big && !small ? ['Keine Elektro-Kleingeräte; große Haushaltsgeräte (ohne Kühl- und Gefriergeräte) und große Altmetalle werden angenommen.'] : []),
      ...(k === 'Neckarsulm|roetelstrasse' ? ['Handelsübliche Wandfarben (Dispersionsfarben) werden hier angenommen.'] : []),
      'Nicht angenommen werden u. a. Rohre und Schläuche, Kabelkanäle, Farbeimer mit Resten, Kfz-Teile und Ölkanister.'],
    none: ['payment', 'access', 'limits', 'holidays'], checked_at: '2026-12-18',
  };
};
const EZ_ACC = A({
  ...BASE_ACC, frituurvet: '', elektrisch: 'klein- und großvolumiger Elektroschrott, kostenlos',
  restafval: 'bis max. 800 kg, € 320,00 je t (Mindestgebühr unter 200 kg € 34,00)', 'grof-restafval': 'bis max. 800 kg, € 320,00 je t (Mindestgebühr unter 200 kg € 34,00)',
  'bouw-sloopafval': 'Baustellenabfälle bis 800 kg, € 320,00 je t', puin: 'bis 2 m³, nicht zum Wegebau € 124,00 je t (mind. € 20,00); Kleinstmengen pauschal € 3,00',
  grond: 'unbelasteter Erdaushub bis 2 m³, Erde bis DK 0 € 26,00 je t (mind. € 10,00)', tuinafval: 'Baum-, Strauch- und Heckenschnitt auf dem Häckselplatz',
  hout: 'Holz A I bis A III € 140,00 je t (mind. € 10,00)', 'c-hout': 'Holz A IV € 280,00 je t (mind. € 34,00 unter 200 kg)',
  banden: 'Pkw-Reifen € 4,00 je Stück; Lkw- und AS-Reifen € 15,00 bis € 50,00',
});
// Christmas/New Year closures read from the Abfallkompass week plans (21.12.2026–10.01.2027) on the Lage-Seite; every Hof is
// closed on these days where it would otherwise be open (24./31.12. only matter for Höfe open on Thursdays, 6.1. for Wednesdays).
const lageSrc = 'https://www.aw-landkreis-heilbronn.de/abfall-entsorgen/entsorgungseinrichtungen/lage-der-entsorgungseinrichtungen/';
const XMAS = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
const common = {
  kreis: '08125', operator: 'Abfallwirtschaftsbetrieb des Landkreises Heilbronn', appointment: 'none', phone: '07131 994-360',
  hours: H('di-fr 08:00-12:00,13:00-16:15; sa 08:00-13:15'),
  limits: 'Rest- und Sperrmüll nur in haushaltsüblichen Mengen bis 800 kg; Bauschutt und unbelasteter Erdaushub (Privathaushalte) je bis 2 m³.',
  access: 'Abfälle in haushaltsüblichen Mengen; Erdaushub-Kleinmengen nur von Privathaushalten. Gewerbliche Erdanlieferungen nur Di-Fr bis 12 Uhr (Eberstadt).',
  fees_year: 2026, fees_source_url: bauSrc,
  fees: [
    { item: 'Wertstoffe, Elektroschrott (klein- und großvolumig)', price: 'kostenlos' },
    { item: 'Hausmüll, Sperrmüll, hausmüllähnliche Abfälle, Baustellenabfälle (bis 800 kg)', price: '€ 320,00 je t' },
    { item: 'Abbruchmaterial nicht zum Wegebau (Bauschutt)', price: '€ 124,00 je t' },
    { item: 'Abbruchmaterial zum Wegebau', price: '€ 20,00 je t' },
    { item: 'Erde bis DK 0', price: '€ 26,00 je t' },
    { item: 'Holz A I bis A III', price: '€ 140,00 je t' },
    { item: 'Holz A IV', price: '€ 280,00 je t' },
    { item: 'Gewerbliche Gartenabfälle (Baum- und Heckenschnitt, Laub, Gras)', price: '€ 60,00 je t' },
    { item: 'Pkw-Reifen', price: '€ 4,00 je Stück' },
    { item: 'Lkw-Reifen bis / größer 13 R 22,5', price: '€ 15,00 / € 30,00 je Stück' },
    { item: 'AS-Reifen bis 1,20 m / bis 1,60 m / größer 1,60 m', price: '€ 15,00 / € 30,00 / € 50,00 je Stück' },
    { item: 'Pauschale Anlieferung im Pkw-Kofferraum (Fahrzeughöhe bis 1,65 m)', price: '€ 17,00 je Anlieferung' },
    { item: 'Pauschale Pkw-Anlieferung über den Kofferraum hinaus (Fahrzeughöhe bis 1,65 m)', price: '€ 34,00 je Anlieferung' },
    { item: 'Mindestgebühr Haus-/Sperrmüll, Baustellenabfälle, Holz A IV unter 200 kg', price: '€ 34,00' },
    { item: 'Mindestgebühr Erde, Wegebaumaterial, Holz A I-A III, pflanzliche Abfälle / Abbruchmaterial nicht zum Wegebau', price: '€ 10,00 / € 20,00' },
    { item: 'Kleinstmengen ohne Wiegen (10-l-Eimer, 1 Waschbecken, 1 Toilettenschüssel)', price: '€ 3,00 pauschal' },
  ],
  accepts: EZ_ACC, accepts_source_url: src, not_accepted: ['kca'], hazardous: false,
  none: ['payment', 'holidays'], checked_at: '2026-12-18',
  notes: [
    'Angenommen werden Rest- und Sperrmüll, Wertstoffe (angeschlossener Recyclinghof), groß- und kleinvolumiger Elektroschrott, Wandfarben, Bodenaushub, Bauschutt sowie Baum-, Strauch- und Heckenschnitt (Häckselplatz).',
    'Keine Schadstoffe; diese nur bei den örtlichen Schadstoffsammlungen. Asbestzement und Mineralwolle nur auf der Deponie Vogelsang der Stadt Heilbronn.',
    'Gebühren werden je angefangene 10 kg berechnet (Waage).',
  ],
  exceptions: X(XMAS), exceptions_source_url: lageSrc,
  source_url: src,
};
// Recyclinghöfe: 49 Höfe from the abfall.io places widget ("Recyclinghöfe", Listenansicht) on the Lage-Seite, read in a browser
// 2026-12-16. Week plans 14.12.2026 and Feb. 2027 checked; summer hours not seen.
// Round 7 (2026-12-18): hours checked against the Gemeinde pages / Abfallkalender 2027; OK() = confirmed, S() = summer hours there.
const RV = '[saison] Zeiten nur aus den Winter-Wochenplänen des Abfallkompass (Dez. 2026 bis Feb. 2027); Gemeindeseite ohne Zeiten, Sommerzeiten unbekannt.';
const OK = (source_url, more = {}) => ({ verify: null, source_url, checked_at: '2026-12-18', ...more });
const S = (h, label = '1. April bis 30. September', from = '04-01', to = '09-30') => ({ alt_hours: [{ label, hours: H(h), period: { from, to } }], hours_note: `Zeiten Oktober bis März; ${label} abweichend.` });
const NOE = 'Hier keine Annahme von Elektrogeräten.';
const R = (city, district, site, street, plz, hours, extra = {}) => {
  const { notes = [], verify, ...rest } = extra;
  return L({
    checked_at: '2026-12-16', kreis: '08125', city, ...(district ? { district } : {}), site,
    name: `Recyclinghof ${district || city}`, operator: 'Abfallwirtschaftsbetrieb des Landkreises Heilbronn',
    address: `${street}, ${plz}`, hours: H(hours), appointment: 'none', phone: '07131 994-360',
    exceptions: X(XMAS), exceptions_source_url: lageSrc, ...(verify === null ? {} : { verify: verify || RV }),
    ...(notes.length ? { notes } : {}), source_url: lageSrc, ...rest,
  });
};
const noE = { notes: [NOE] };
const ez = [
  L({ ...common, city: 'Schwaigern', district: 'Stetten', site: 'entsorgungszentrum-stetten', name: 'Entsorgungszentrum Schwaigern-Stetten', address: 'Gurgelsklinge 99, 74193 Schwaigern-Stetten' }),
  L({ ...common, city: 'Eberstadt', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Eberstadt', address: 'Im Röss 2, 74246 Eberstadt' }),
];
const rh = [
  R('Abstatt', null, 'seestrasse', 'Seestraße', '74232 Abstatt', 'di 15:30-18:30; sa 09:00-13:00', noE),
  R('Bad Friedrichshall', 'Jagstfeld', 'saline', 'Saline 3', '74177 Jagstfeld', 'di 16:00-19:00; fr 14:00-17:00; sa 08:30-13:00', OK('https://www.friedrichshall.de/fileadmin/Dateien/Ordner/Abfallwirtschaft/2027_Bad_Friedrichshall_Duttenberg_Hagenbach_Jagstfeld_Untergriesheim.pdf')),
  R('Bad Friedrichshall', 'Kochendorf', 'plattenwald', 'zw. Kochendorf und Plattenwald', '74177 Kochendorf', 'mi 14:00-17:00; fr 14:00-17:00; sa 08:30-13:00', OK('https://www.friedrichshall.de/fileadmin/Dateien/Ordner/Abfallwirtschaft/2027_Bad_Friedrichshall_Duttenberg_Hagenbach_Jagstfeld_Untergriesheim.pdf')),
  R('Bad Rappenau', null, 'raiffeisenstrasse', 'Raiffeisenstraße', '74906 Bad Rappenau', 'di 15:00-18:00; fr 14:00-17:00; sa 09:00-13:00', OK('https://www.badrappenau.de/buergerservice/rathaus-online/oeffnungs-sprechzeiten/recyclinghof', S('di 16:00-19:00; fr 14:00-17:00; sa 09:00-13:00'))),
  R('Bad Wimpfen', null, 'brunnenstubenweg', 'Brunnenstubenweg', '74206 Bad Wimpfen', 'fr 14:00-16:00; sa 09:00-14:00'),
  R('Beilstein', null, 'talstrasse', 'Talstraße, beim Bauhof', '71717 Beilstein', 'mi 17:00-19:00; fr 14:00-17:00; sa 09:00-13:00', OK('https://www.beilstein.de/wohnen/abfall-und-entsorgung/')),
  R('Brackenheim', null, 'neipperger-strasse', 'Neipperger Straße', '74336 Brackenheim', 'di 14:00-16:00; fr 14:00-17:00; sa 09:00-13:00', OK('https://www.brackenheim.de/leben-wohnen/ver-entsorgung/abfallbeseitigung', S('di 16:00-19:00; fr 14:00-17:00; sa 09:00-13:00'))),
  R('Cleebronn', null, 'schuetzenstrasse', 'Schützenstraße', '74389 Cleebronn', 'fr 14:00-16:30; sa 09:00-13:00', { ...noE, ...OK('https://www.cleebronn.de/resources/ecics_1614_dsxih0vl.pdf') }),
  R('Ellhofen', null, 'klaeranlage', 'gegenüber der Kläranlage', '74248 Ellhofen', 'fr 15:00-18:00; sa 09:00-13:00', OK('https://www.ellhofen.de/leben-wohnen/entsorgungsmoeglichkeiten/', { address: 'Erlenbacher Weg 12 (beim Häckselplatz neben der Kläranlage), 74248 Ellhofen' })),
  R('Eppingen', 'Elsenz', 'eichelberger-weg', 'Eichelberger Weg', '75031 Elsenz', 'sa 09:00-13:00', { ...noE, ...OK('https://www.eppingen.de/fileadmin/Website/Dateien/Stadtanzeiger/2026/Ep_Stadtanzeiger_KW28-2026_k.pdf') }),
  R('Eppingen', null, 'scheuerlesstrasse', 'Scheuerlesstraße', '75031 Eppingen', 'di 14:00-18:00; do 14:00-18:00; fr 14:00-18:00; sa 09:00-15:00', OK('https://www.eppingen.de/fileadmin/Website/Dateien/Stadtanzeiger/2026/Ep_Stadtanzeiger_KW28-2026_k.pdf')),
  R('Eppingen', 'Kleingartach', 'pfaffenhofener-weg', 'Pfaffenhofener Weg', '75031 Kleingartach', 'sa 09:00-13:00', { ...noE, ...OK('https://www.eppingen.de/fileadmin/Website/Dateien/Stadtanzeiger/2026/Ep_Stadtanzeiger_KW28-2026_k.pdf') }),
  R('Eppingen', 'Mühlbach', 'langenfeldstrasse', 'Langenfeldstraße', '75031 Mühlbach', 'sa 09:00-13:00', { ...noE, ...OK('https://www.eppingen.de/fileadmin/Website/Dateien/Stadtanzeiger/2026/Ep_Stadtanzeiger_KW28-2026_k.pdf', { address: 'Längenfeldstraße, 75031 Eppingen-Mühlbach' }) }),
  R('Erlenbach', null, 'in-den-lachen', 'Gewerbegebiet "In den Lachen"', '74235 Erlenbach', 'fr 15:00-18:00; sa 09:00-13:00', OK('https://www.erlenbach-hn.de/leben-wohnen/versorgung-entsorgung/abfall')),
  R('Flein', null, 'dieselstrasse', 'Dieselstraße', '74223 Flein', 'do 15:00-18:00; fr 15:00-18:00; sa 09:00-13:00', OK('https://www.flein.de/leben-wohnen/ver-entsorgung/recyclinghof', { address: 'Dieselstraße 9, 74223 Flein', hours_note: 'Die Zeiten gelten ganzjährig.' })),
  R('Gemmingen', null, 'bahnhof', 'beim Bahnhof', '75050 Gemmingen', 'fr 14:00-17:00; sa 09:00-13:00', OK('https://www.gemmingen.eu/fileadmin/dokumente/amtsblatt/2026/Gemm_2026_29_k.pdf', S('fr 14:00-18:00; sa 09:00-13:00'))),
  R('Güglingen', null, 'emil-weber-strasse', 'Emil-Weber-Straße', '74363 Güglingen', 'fr 13:00-17:00; sa 09:00-13:00', OK('https://www.gueglingen.de/resources/ecics_4281.pdf')),
  R('Gundelsheim', null, 'gottlieb-daimler-strasse', 'Gottlieb-Daimler-Str. 26', '74831 Gundelsheim', 'fr 14:00-17:00; sa 09:00-13:00', OK('https://www.gundelsheim.de/leben-wohnen/bauen-wohnen/abfallbeseitigung')),
  R('Hardthausen am Kocher', 'Gochsen', 'buchsmuehle', 'hinter der Buchsmühle', '74239 Gochsen', 'sa 09:00-14:00', { ...noE, ...OK('https://www.hardthausen.de/rathaus/buergerservice/abfall-recycling') }),
  R('Ilsfeld', null, 'mercedesstrasse', 'Mercedesstraße', '74360 Ilsfeld', 'do 14:00-18:00; fr 14:00-18:00; sa 09:00-13:00', OK('https://www.ilsfeld.de/website/de/leben/abfallentsorgung')),
  R('Ittlingen', null, 'bahnhofstrasse', 'Bahnhofstraße 18', '74930 Ittlingen', 'di 15:30-18:00; sa 08:00-12:30', { ...noE, ...OK('https://www.ittlingen.de/leben-wohnen/ver-entsorgung/recyclinghof') }),
  R('Jagsthausen', null, 'klaeranlage', 'L1025, bei der Kläranlage', '74249 Jagsthausen', 'sa 09:00-13:00', { ...noE, ...OK('https://www.jagsthausen.de/leben-wohnen/ver-entsorgung/abfallentsorgung') }),
  R('Kirchardt', null, 'industriestrasse', 'Industriestraße/Ecke Leisenbergweg', '74912 Kirchardt', 'mi 16:00-19:00; sa 08:30-13:00', OK('https://www.kirchardt.de/leben-freizeit/abfall-entsorgung')),
  R('Langenbrettach', null, 'leimengrube', 'Bauhof, bei der Leimengrube', '74243 Langenbrettach', 'sa 09:00-13:00', { ...noE, ...OK('https://www.langenbrettach.de/leben-wohnen/abfallentsorgung/haeckselplatz-recyclinghof-und-schadstoffsammlung', { hours_note: 'Ganzjährig samstags geöffnet.' }) }),
  R('Lauffen am Neckar', null, 'forchenwald', 'Bauhoflagerplatz - Forchenwald', '74348 Lauffen', 'do 15:00-17:00; fr 15:00-17:00; sa 09:00-16:00',
    { exceptions: X({ ...XMAS, '2027-01-02': '13:00' }), source_url: 'https://www.lauffen.de/website/de/wohnen_und_arbeiten/ver__und_entsorgung', checked_at: '2026-12-18',
      hours_note: 'Winterzeiten. Im Sommer Do und Fr 16:00–18:00 Uhr, Samstag ganzjährig 9:00–16:00 Uhr; die Zeiträume gibt die Stadt jeweils im Lauffener Boten bekannt.',
      verify: '[2027] Stadt Lauffen nennt Sommerzeiten (Do/Fr 16–18 Uhr), die Zeiträume werden aber jährlich im Lauffener Boten bekanntgegeben; 2027 noch offen.' }),
  R('Leingarten', null, 'maybachstrasse', 'Maybachstraße', '74211 Leingarten', 'di 14:00-17:00; fr 14:00-17:00; sa 09:00-13:00', OK('https://www.leingarten.de/leben-und-wohnen/ver-und-entsorgung/abfallentsorgung', S('di 16:00-19:00; fr 14:00-17:00; sa 09:00-13:00'))),
  R('Löwenstein', 'Obermühle', 'obermuehle', 'neben ehem. Freibad - Obermühle', '74245 Löwenstein-Teusserbad', 'sa 08:30-13:00',
    { notes: [NOE], source_url: 'https://www.stadt-loewenstein.de/leben-wohnen/recyclinghof-haeckselplatz', checked_at: '2026-12-18',
      verify: '[quelle] Samstag: Wochenplan des Abfallkompass 8:30–13:00 Uhr, Seite der Stadt Löwenstein 9:00–13:00 Uhr.' }),
  R('Massenbachhausen', null, 'robert-bosch-strasse', 'Bauhof, Robert-Bosch-Straße', '74252 Massenbachhausen', 'fr 14:00-17:00; sa 08:30-13:00', { ...noE, ...OK('https://www.massenbachhausen.de/leben-wohnen/ver-entsorgung/abfallentsorgung') }),
  R('Möckmühl', null, 'daimlerstrasse', 'Daimlerstraße neben ALDI', '74219 Möckmühl', 'mi 14:00-18:00; fr 14:00-18:00; sa 08:30-13:00', OK('https://www.moeckmuehl.de/leben-wohnen/ver-entsorgung/recyclinghof-container')),
  R('Neckarsulm', null, 'roetelstrasse', 'Rötelstr. 3', '74172 Neckarsulm', 'di 16:30-19:00; fr 14:00-17:00; sa 08:30-13:00', { source_url: 'https://www.neckarsulm.de/startseite/unsere+dienstleistungen/oeffnungszeiten.html', checked_at: '2026-12-18', verify: '[quelle] Samstag: Wochenplan des Abfallkompass 8:30–13:00 Uhr, Seite der Stadt Neckarsulm 9:00–13:00 Uhr; Di/Fr übereinstimmend, keine Sommerzeiten.' }),
  R('Neckarsulm', 'Obereisesheim', 'binsig', 'Gewerbegebiet "Binsig", Austraße', '74172 Obereisesheim', 'do 14:00-16:30; fr 14:00-16:30; sa 08:30-13:00', { ...noE, ...OK('https://www.neckarsulm.de/startseite/unsere+dienstleistungen/oeffnungszeiten.html', S('do 16:00-19:00; fr 14:00-16:30; sa 08:30-13:00')) }),
  R('Neckarwestheim', null, 'otto-hahn-strasse', 'Otto-Hahn-Straße', '74382 Neckarwestheim', 'fr 14:00-17:00; sa 09:00-13:00', OK('https://www.neckarwestheim.de/leben-wohnen/ver-entsorgung/abfallentsorgung')),
  R('Neudenau', null, 'erddeponie', 'Gelände der ehem. Erddeponie - Richtung Herbolzheim', '74861 Neudenau', 'mi 14:00-17:00; sa 09:00-13:00', OK('https://www.neudenau.de/de/leben-wohnen/ver-entsorgung/abfallentsorgung', { ...S('mi 16:30-19:00; sa 09:00-13:00', 'April bis September'), address: 'Herbolzheimer Straße (bei der ehem. Erddeponie), 74861 Neudenau' })),
  R('Neuenstadt am Kocher', null, 'schafgasse', 'Bauhof, Schafgasse 9', '74196 Neuenstadt', 'mi 16:00-18:30; fr 13:30-18:30; sa 08:30-13:30', { source_url: 'https://www.neuenstadt.de/wohnen-leben/ver-entsorgung/recyclinghoefe', checked_at: '2026-12-18', verify: '[quelle] Hausnummer: Abfallkompass nennt Schafgasse 9, die Stadt Neuenstadt "Schafgasse 8, beim Bauhof"; Zeiten ganzjährig bestätigt.' }),
  R('Nordheim', null, 'maybachstrasse', 'Maybachstraße', '74226 Nordheim', 'di 17:00-19:00; fr 14:00-18:00; sa 09:00-13:00', OK('https://www.nordheim.de/website/de/leben/versorgung/abfall_recycling_muellabfuhr')),
  R('Obersulm', 'Willsbach', 'robert-bosch-strasse', 'Robert-Bosch-Straße', '74182 Willsbach', 'do 15:00-19:00; fr 14:00-18:00; sa 09:00-14:00', OK('https://www.obersulm.de/de/leben-wohnen/abfallentsorgung', { address: 'Robert-Bosch-Straße 13, 74182 Obersulm-Willsbach' })),
  R('Oedheim', null, 'dienerwald', 'im Dienerwald, Zufahrt zum Freizeitpark', '74229 Oedheim', 'fr 14:00-16:30; sa 08:30-13:00', OK('https://www.oedheim.de/leben-wohnen/abfallentsorgung/abfall', S('fr 14:00-18:00; sa 08:30-13:00'))),
  R('Offenau', null, 'talweg', 'Bauhof, Talweg 1', '74254 Offenau', 'fr 14:00-17:00; sa 09:00-13:00', { ...noE, ...OK('https://www.offenau.de/buergerservice/abfall-recycling-und-haeckselplatz/standorte') }),
  R('Pfaffenhofen', null, 'blumenstrasse', 'Blumenstraße', '74397 Pfaffenhofen', 'sa 09:00-13:00', { ...noE, ...OK('https://www.pfaffenhofen-wuertt.de/website/de/freizeit_kultur/ver_und_entsorgung') }),
  R('Roigheim', null, 'bittelbronner-strasse', 'Bittelbronner Straße', '74255 Roigheim', 'sa 08:30-13:00', noE),
  R('Schwaigern', null, 'steinhaeldenstrasse', 'Steinhäldenstraße', '74193 Schwaigern', 'mi 14:00-17:00; fr 14:00-17:00; sa 09:00-13:00', OK('https://www.schwaigern.de/entsorgung/entsorgungszentrum-und-recyclinghoefe-id_1883/', S('mi 16:00-19:00; fr 14:00-17:00; sa 09:00-13:00'))),
  R('Siegelsbach', null, 'muehrigweg', 'Parkplatz am Depot, Mührigweg', '74936 Siegelsbach', 'sa 09:00-13:00', { ...noE, ...OK('https://www.siegelsbach.de/leben-wohnen/ver-entsorgung/recyclinghof') }),
  R('Talheim', null, 'alter-rauher-stich', 'Alter Rauher Stich', '74388 Talheim', 'fr 14:00-17:00; sa 09:00-13:00', { ...noE, ...OK('https://www.talheim.de/Rathaus/Einrichtungen-der-Gemeinde/Recyclinghof', S('fr 14:00-18:00; sa 09:00-13:00')) }),
  R('Untereisesheim', null, 'bauhof', 'Bauhof, Gewerbegebiet', '74257 Untereisesheim', 'mi 14:30-16:30; sa 09:00-13:00', { ...noE, ...OK('https://www.untereisesheim.de/buerger-wohnen/recyclinghof', S('mi 16:30-19:00; sa 09:00-13:00')) }),
  R('Untergruppenbach', null, 'siegfried-levi-strasse', 'Siegfried-Levi-Straße', '74199 Untergruppenbach', 'do 15:30-19:00; fr 14:00-17:00; sa 09:00-14:00', OK('https://www.untergruppenbach.de/leben-wohnen/ver-entsorgung/recyclinghof', { address: 'Siegfried-Levi-Straße (oberhalb des Park & Ride Parkplatzes), 74199 Untergruppenbach' })),
  R('Weinsberg', null, 'heilbronner-strasse', 'Heilbronner Strasse 73', '74189 Weinsberg', 'do 16:00-19:00; fr 14:00-18:00; sa 09:00-13:00', OK('https://www.weinsberg.de/leben-und-wohnen/muell-und-recycling/')),
  R('Widdern', null, 'autobahnbruecke', 'L1025, Unter der Autobahnbrücke', '74259 Widdern', 'sa 09:00-13:00', OK('https://www.widdern.de/de/recyclinghof-und-container', { address: 'Kiesstraße 10, 74259 Widdern' })),
  R('Wüstenrot', 'Weihenbronn', 'rathaus', 'neben dem Rathaus', '71543 Weihenbronn', 'fr 11:00-12:00,13:00-16:00; sa 09:00-13:00', OK('https://www.gemeinde-wuestenrot.de/de/leben-wohnen/ver-und-entsorgung', { ...S('fr 11:00-12:00,14:00-17:00; sa 09:00-13:00'), address: 'Eichwaldstraße (neben dem Rathaus), 71543 Wüstenrot-Weihenbronn' })),
  R('Zaberfeld', null, 'eugen-zipperle-strasse', 'Bauhof, Eugen-Zipperle-Straße', '74374 Zaberfeld', 'fr 13:30-16:30; sa 09:00-13:00', OK('https://www.zaberfeld.de/website/de/gemeindeleben/wasser-energie-und-abfall/abfall', { address: 'Bauhofgelände, Eugen-Zipperle-Straße 8, 74374 Zaberfeld' })),
];
export default [...ez, ...rh.map((r) => ({ ...r, ...rhExtra(r) }))];
