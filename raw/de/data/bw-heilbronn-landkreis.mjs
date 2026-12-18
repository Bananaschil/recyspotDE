import { H, L, X } from '../lib.mjs';
const src = 'https://www.aw-landkreis-heilbronn.de/abfall-entsorgen/entsorgungseinrichtungen/entsorgungszentren/';
// Christmas/New Year closures read from the Abfallkompass week plans (21.12.2026–10.01.2027) on the Lage-Seite; every Hof is
// closed on these days where it would otherwise be open (24./31.12. only matter for Höfe open on Thursdays, 6.1. for Wednesdays).
const lageSrc = 'https://www.aw-landkreis-heilbronn.de/abfall-entsorgen/entsorgungseinrichtungen/lage-der-entsorgungseinrichtungen/';
const XMAS = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 };
const common = {
  kreis: '08125', operator: 'Abfallwirtschaftsbetrieb des Landkreises Heilbronn', appointment: 'none', phone: '07131 994-360',
  hours: H('di-fr 08:00-12:00,13:00-16:15; sa 08:00-13:15'),
  limits: 'Rest- und Sperrmüll nur in haushaltsüblichen Mengen bis 800 kg; Bauschutt bis 2 m³.',
  fees: [{ item: 'Restmüll und Sperrmüll', price: 'gebührenpflichtig' }, { item: 'Großvolumiger Elektroschrott', price: 'kostenlos' }, { item: 'Wertstoffe', price: 'kostenlos' }],
  fees_source_url: src,
  notes: [
    'Angenommen werden Rest- und Sperrmüll, Wertstoffe (angeschlossener Recyclinghof), groß- und kleinvolumiger Elektroschrott, Wandfarben, Bodenaushub, Bauschutt sowie Baum-, Strauch- und Heckenschnitt (Häckselplatz).',
    'Keine Schadstoffe; diese nur bei den örtlichen Schadstoffsammlungen.',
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
export default [
  L({ ...common, city: 'Schwaigern', district: 'Stetten', site: 'entsorgungszentrum-stetten', name: 'Entsorgungszentrum Schwaigern-Stetten', address: 'Gurgelsklinge 99, 74193 Schwaigern-Stetten' }),
  L({ ...common, city: 'Eberstadt', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Eberstadt', address: 'Im Röss 2, 74246 Eberstadt' }),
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
