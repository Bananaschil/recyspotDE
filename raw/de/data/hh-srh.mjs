import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.stadtreinigung.hamburg/entsorgung-recycling/recyclinghoefe/';
const fees = 'https://www.stadtreinigung.hamburg/entsorgung-recycling/gebuehren-uebersicht/';
const lim = 'Nur haushaltsübliche Mengen; Sperrmüll max. 2 m lang; Kühlgeräte und Feuerlöscher max. 2 Stück; Bauschutt und Asbestzement max. 500 Liter; Pkw-Reifen max. 5.';
const notes = ['Asbestzement, Mineralfaser und gemischte Bauabfälle nur nach Absprache (Tel. 040 / 2576-0).', 'Keine Kfz-Teile, Munition oder Tierkadaver; Gasflaschen nur Lachgasbehälter.', 'An Feiertagen, am Samstag nach Karfreitag, an Heiligabend und Silvester geschlossen.'];
const common = {
  kreis: '02000', operator: 'Stadtreinigung Hamburg', appointment: 'none',
  access: 'Für Abfälle aus Hamburger Privathaushalten. Herkunftsnachweis mitbringen, z. B. Personalausweis oder Reisepass mit Meldebestätigung; im Zweifel wird eine Abgabeerklärung unterschrieben.',
  fees: [
    { item: 'Sperrmüll, Laub und Grünabfälle, Elektrogeräte, unbelastetes Altholz (Privatkunden)', price: 'kostenlos' },
    { item: 'Restmüll', price: '€ 3,50 pro angef. 120 Liter' },
    { item: 'Bauschutt, mineralisch (kein Rigips)', price: '€ 18,00 pro angef. 100 Liter (max. 500 Liter)' },
    { item: 'Bauschutt, Kleinmengen (max. 10 Liter)', price: '€ 1,80 pro Anlieferung' },
    { item: 'Asbestzement aus Abbrüchen, Platten/Dächer (nur nach Absprache)', price: '€ 18,50 pro angef. 100 Liter (max. 500 Liter)' },
    { item: 'Mineralfaserabfälle, Glaswolle, Steinwolle (nur nach Absprache)', price: '€ 16,00 pro angef. 100 Liter' },
    { item: 'Gemischte Bau- und Abbruchabfälle (nur nach Absprache)', price: '€ 27,50 (max. 0,5 m³)' },
    { item: 'Pkw-, Zweirad- und Anhängerreifen', price: '€ 7,50 pro Reifen (max. 5)' },
    { item: 'Lkw-Reifen', price: '€ 28,00 pro Reifen (max. 1)' },
    { item: 'Akten', price: '€ 12,00 pro angef. 100 Liter' },
  ],
  fees_source_url: fees,
  accepts: A({
    'grof-restafval': 'kostenlos (max. 2 m lang)', restafval: '€ 3,50 pro angef. 120 Liter',
    puin: '€ 18,00 pro angef. 100 Liter (max. 500 Liter); bis 10 Liter € 1,80', 'bouw-sloopafval': '€ 27,50 (max. 0,5 m³), nur nach Absprache',
    asbest: '€ 18,50 pro angef. 100 Liter (max. 500 Liter), nur nach Absprache; asbesthaltige Blumenkästen (max. 3) kostenlos',
    mineralwolle: '€ 16,00 pro angef. 100 Liter, nur nach Absprache, in geschlossenen 100-Liter-Säcken',
    dakleer: 'kostenlos (max. 20 m²)', hout: 'kostenlos', 'c-hout': 'imprägniertes Holz kostenlos (max. 20 m²)', tuinafval: 'kostenlos',
    glas: 'kostenlos (kein Flachglas)', papier: 'kostenlos', textiel: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos',
    'koel-vries': 'kostenlos (max. 2 Stück)', lampen: 'kostenlos', batterijen: 'kostenlos (Pkw-Batterien max. 2 Stück)', pmd: 'kostenlos',
    piepschuim: 'Verpackungs-Styropor kostenlos', banden: '€ 7,50 pro Pkw-Reifen (max. 5); Lkw-Reifen € 28,00 (max. 1)',
    kca: 'kostenlos (haushaltsübliche Mengen)', altolie: 'Motoren-Altöl kostenlos', cd: 'ohne Hülle, kostenlos', kurk: 'kostenlos', cartridges: '',
    tapijt: 'kleingeschnitten als Restmüll gebührenpflichtig',
  }),
  accepts_source_url: fees,
  not_accepted: ['vlakglas', 'gasflessen'],
  limits: lim, hazardous: true, holidays: 'closed',
  none: ['payment'],
  notes,
  phone: '040 / 2576-0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-03-27': 0 }),
  exceptions_source_url: src, source_url: src, checked_at: '2026-12-18',
};
const late = H('mo-fr 08:00-19:00; sa 08:00-17:00'), std = H('mo-fr 08:00-17:00; sa 08:00-17:00');
const hof = (site, district, street, hours, extra = {}) => L({ ...common, city: 'Hamburg', district, site, name: `Recyclinghof ${district}`, address: `${street}, Hamburg`, hours, ...extra });
export default [
  hof('harburg', 'Harburg', 'Neuländer Kamp 6', late),
  hof('neugraben-fischbek', 'Neugraben-Fischbek', 'Am Aschenland 11', std),
  hof('st-pauli', 'St. Pauli', 'Feldstraße 69', std),
  hof('osdorf', 'Osdorf', 'Brandstücken 36', std),
  hof('bahrenfeld', 'Bahrenfeld', 'Rondenbarg 52a', late, { limits: 'Nur Kfz mit max. 7,5 t Gesamtgewicht und max. 3,4 m Höhe. ' + lim, notes: [...notes, 'Eternitplatten werden nur auf diesem Hof angenommen.'] }),
  hof('niendorf', 'Niendorf', 'Krähenweg 22', std),
  hof('hummelsbuettel', 'Hummelsbüttel', 'Lademannbogen 32', late),
  hof('steilshoop', 'Steilshoop', 'Schwarzer Weg 10', std),
  hof('sasel', 'Sasel', 'Volksdorfer Weg 196', std),
  hof('wandsbek', 'Wandsbek', 'Wilma-Witte-Stieg 6', late),
  hof('billbrook', 'Billbrook', 'Liebigstraße 66', std),
  hof('bergedorf', 'Bergedorf', 'Kampweg 9', std),
];
