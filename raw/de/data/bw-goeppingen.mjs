import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.awb-gp.de/wertstoffhoefe';
const wsz = 'https://www.awb-gp.de/wertstoffzentren';
const satzung = 'https://www.awb-gp.de/site/AWBGP-2023/get/documents_E-1502162800/awb-gp/AWBGP_Dokumente/Abfallwirtschaftssatzung_2027.pdf';
const ordnung = 'https://www.awb-gp.de/site/AWBGP-2023/get/documents_E2081399162/awb-gp/AWBGP_Dokumente/Betriebsordnung%20Wertstoffzentrum%20AWB%202023-10-30.pdf';
const common = {
  kreis: '08117', operator: 'Abfallwirtschaftsbetrieb des Landkreises Göppingen (AWB)', appointment: 'none', phone: '07161 202-8888',
  source_url: src, checked_at: '2026-12-18',
};
// Wertstoffhöfe (Gemeinde-Standorte): accepted list from the AWB Wertstoffhof page; vouchers from the Abfallwirtschaftssatzung 2027 § 25 (4).
const hofCommon = {
  accepts: A({
    papier: '', metaal: 'Metallschrott und Weißblechdosen', elektrisch: 'nur kleine Geräte bis 50 cm Kantenlänge', lampen: 'Energiesparlampen',
    batterijen: 'Batterien und Akkus bis max. 500 g', textiel: 'gut erhaltene Kleidung und Schuhe', kurk: '', cd: '', frituurvet: '', glas: 'Verpackungsglas',
    cartridges: '', hout: 'Altholz aus dem Innenbereich bis 1 m³, nur gegen Altholz-Gutschein', puin: 'nur gegen Bauschutt-Gutschein (je 10 Liter)',
    grond: 'nur gegen Bauschutt-Gutschein (je 10 Liter)', gips: 'nur gegen Bauschutt-Gutschein (je 10 Liter)',
  }),
  accepts_source_url: src,
  not_accepted: ['grof-restafval', 'restafval', 'harde-kunststof', 'koel-vries', 'c-hout', 'banden', 'vlakglas'],
  fees: [
    { item: 'Wertstoffe', price: 'gebührenfrei' },
    { item: 'Bauschutt, Erdaushub und Gips', price: 'nur mit Gutschein (4 Gutscheine à 10 Liter pro Jahr und Haushalt)' },
    { item: 'Altholz A I–A III bis 1 m³', price: 'nur mit Gutschein (4 Gutscheine à 250 Liter pro Jahr und Haushalt)' },
  ],
  fees_year: 2027, fees_source_url: satzung,
  limits: 'Altholz nur bis 1 m³ und nur mit Gutschein; Bauschutt, Erdaushub und Gips nur mit Gutschein. Elektrogeräte nur bis 50 cm Kantenlänge. Arbeitsstätten max. 1 m³ Wertstoffe, höchstens zweimal pro Woche.',
  access: 'Für Einwohner und an die Müllabfuhr angeschlossene Arbeitsstätten im Landkreis Göppingen. Gutscheine für Bauschutt und Altholz mitbringen.',
  none: ['payment', 'exceptions', 'holidays'],
  notes: ['Sperrmüll, Hausmüll, Hartkunststoffe, große Elektrogeräte, Kühlgeräte und Bildschirme nur auf den Wertstoffzentren.'],
};
const R = (city, site, address, hours, extra = {}) => L({ ...common, ...hofCommon, city, site, name: `Wertstoffhof ${extra.label || city}`, address, hours: H(hours), ...extra, label: undefined });
const sommer = (h) => [{ label: 'April bis Oktober', hours: H(h), period: { from: '04-01', to: '10-31' } }];
const glasVoucher = 'mit Bauschutt-Gutschein (je 10 Liter); ohne Gutschein bis 100 Liter € 5,00, bis 250 Liter € 15,00, bis 500 Liter € 30,00, bis 1.000 Liter € 60,00';
const wszAccepts = {
  papier: '', metaal: '', elektrisch: '', lampen: 'Energiesparlampen und Leuchtstoffröhren', batterijen: 'Kleinbatterien',
  hout: 'Innenbereich bis 4 m³: mit Altholz-Gutschein oder € 10,00 je angefangenem 0,5 m³', 'c-hout': 'Außenbereich bis 4 m³: € 15,00 je angefangenem 0,25 m³',
  'harde-kunststof': '', 'grof-restafval': 'bis 4 m³: einmal pro Jahr mit Sperrmüllschein, sonst gebührenpflichtig',
  restafval: 'bis 120 Liter € 10,00; bis 4 m³ € 20,00 je angefangenem 0,25 m³', puin: glasVoucher, grond: glasVoucher,
  gips: 'mit Bauschutt-Gutschein; ohne Gutschein bis 250 Liter € 20,00, bis 500 Liter € 40,00', vlakglas: `Mischglas bis 1 m³: ${glasVoucher}`,
  banden: 'Pkw/Motorrad € 5,00 (mit Felge € 7,50), Lkw € 30,00 (mit Felge € 40,00), Traktor € 40,00 (mit Felge € 50,00)',
  textiel: '', kurk: '', cd: '', cartridges: '', frituurvet: '', glas: 'Verpackungsglas',
};
const wszCommon = {
  ...common, city: 'Göppingen', source_url: wsz, accepts_source_url: wsz,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: ordnung,
  holidays: 'closed', hazardous: false,
  access: 'Für Einwohner der Städte und Gemeinden im Landkreis Göppingen (Benutzungsberechtigte nach der Abfallwirtschaftssatzung). Auf Verlangen Name, Anschrift und Herkunft des Abfalls angeben; Sperrmüllschein bzw. Gutscheine mitbringen.',
  limits: 'Sperrmüll, Hausmüll und Altholz jeweils bis 4 m³; Bauschutt, Erdaushub, Gips und Mischglas bis 1 m³. Abfälle vorsortiert anliefern und selbst abladen.',
  fees: [
    { item: 'Wertstoffe', price: 'gebührenfrei' },
    { item: 'Hausmüll Kleinstmenge bis 120 Liter', price: '€ 10,00 pro Anlieferung' },
    { item: 'Hausmüll Kleinmenge bis 4 m³', price: '€ 20,00 je angefangenem 0,25 m³' },
    { item: 'Sperrmüll bis 4 m³', price: 'einmal pro Jahr mit Sperrmüllschein, sonst gebührenpflichtig' },
    { item: 'Altholz A I–A III (Innenbereich) bis 4 m³', price: 'mit Gutschein (4 à 250 Liter pro Jahr), sonst € 10,00 je angefangenem 0,5 m³' },
    { item: 'Altholz A IV (Außenbereich) bis 4 m³', price: '€ 15,00 je angefangenem 0,25 m³' },
    { item: 'Bauschutt / Erdaushub / Mischglas', price: '10 Liter je Gutschein; ohne Gutschein bis 100 Liter € 5,00, bis 250 Liter € 15,00, bis 500 Liter € 30,00, bis 1.000 Liter € 60,00' },
    { item: 'Gips', price: '10 Liter je Gutschein; ohne Gutschein bis 250 Liter € 20,00, bis 500 Liter € 40,00' },
    { item: 'Altreifen Pkw/Motorrad ohne / mit Felge', price: '€ 5,00 / € 7,50 pro Stück' },
    { item: 'Altreifen Lkw ohne / mit Felge', price: '€ 30,00 / € 40,00 pro Stück' },
    { item: 'Altreifen Traktor ohne / mit Felge', price: '€ 40,00 / € 50,00 pro Stück' },
    { item: 'Servicegebühr Teleskoplader (nur Iltishofweg)', price: '€ 15,00 pauschal' },
  ],
  fees_year: 2027, fees_source_url: satzung,
  none: ['payment'],
  notes: [
    'Kein Bioabfall, keine Gelben Säcke, kein Grüngut, keine Problemstoffe (z. B. Farben, Motorenöl, Asbest, Mineralwolle), keine Druckgasbehälter, PV-Module, Nachtspeicheröfen oder E-Bike-/E-Roller-Akkus.',
    'Verkauf von Biobeuteln und Mehrbedarfssäcken, Ausgabe Gelber Säcke, Rücknahme von Restmülltonnen.',
  ],
};
const wszNot = ['gft', 'pmd', 'tuinafval', 'kca', 'asbest', 'mineralwolle', 'gasflessen', 'zonnepanelen', 'altolie'];
export default [
  R('Adelberg', 'klosterpark', 'Klosterpark 4, 73099 Adelberg', 'di 16:00-18:00; sa 10:00-12:00'),
  R('Aichelberg', 'wasserbergweg', 'Wasserbergweg 5, 73101 Aichelberg', 'mi 16:00-18:00; sa 09:00-12:00'),
  R('Albershausen', 'zeppelinstrasse', 'Zeppelinstraße 9, 73095 Albershausen', 'mi 17:00-19:00; sa 11:00-13:00'),
  R('Bad Boll', 'sehningen', 'Sehningen 15, 73087 Bad Boll', 'di 16:00-18:00; sa 09:00-13:00'),
  R('Bad Ditzenbach', 'in-der-au', 'In der Au 1, 73342 Bad Ditzenbach', 'mi 16:00-18:30; fr 13:00-18:00; sa 08:00-13:00'),
  R('Bad Überkingen', 'robert-bosch-strasse', 'Robert-Bosch-Straße 1, 73337 Bad Überkingen', 'mi 16:00-18:30; fr 13:00-18:00; sa 08:00-13:00'),
  R('Böhmenkirch', 'friedhofstrasse', 'Friedhofstraße 19, 89558 Böhmenkirch', 'di 16:00-18:00; fr 14:00-18:00'),
  R('Börtlingen', 'am-wasserturm', 'Am Wasserturm, 73104 Börtlingen', 'fr 16:00-18:00; sa 08:30-16:00',
    { alt_hours: sommer('mi,fr 16:00-18:00; sa 08:30-17:00') }),
  R('Deggingen', 'koenigstrasse', 'Königstraße 70, 73326 Deggingen', 'fr 14:00-18:00; sa 10:00-12:00'),
  R('Donzdorf', 'oeschstrasse', 'Öschstraße 2, 73072 Donzdorf', 'di,do 16:30-18:30; sa 09:00-12:30',
    { exceptions: X({ '2026-12-17': 0 }), exceptions_source_url: src }),
  R('Dürnau', 'jurastrasse', 'Jurastraße 19, 73105 Dürnau', 'sa 09:00-12:00'),
  R('Ebersbach an der Fils', 'hans-zinser-strasse', 'Hans-Zinser-Straße 8, 73061 Ebersbach an der Fils', 'di,do 14:00-17:00; sa 08:00-13:00',
    { label: 'Ebersbach', alt_hours: sommer('di,do 15:00-18:00; sa 08:00-13:00'), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: src, none: ['payment', 'holidays'] }),
  R('Eislingen/Fils', 'werkstrasse', 'Werkstraße 2, 73054 Eislingen', 'mo 16:00-18:00; fr 15:00-18:30; sa 09:00-16:00',
    { label: 'Eislingen', alt_hours: sommer('mo,mi 16:00-18:00; fr 15:00-18:30; sa 09:00-16:00') }),
  R('Gingen an der Fils', 'brunnenstrasse', 'Brunnenstraße 47, 73333 Gingen an der Fils', 'mo 15:00-18:00; sa 09:00-12:00', { label: 'Gingen' }),
  R('Gruibingen', 'im-boden', 'Im Boden 3, 73344 Gruibingen', 'fr 14:00-18:00'),
  R('Hattenhofen', 'sparwieser-strasse', 'Sparwieser Straße (ehemalige Kläranlage), 73110 Hattenhofen', 'di 16:00-19:00; sa 09:00-12:00'),
  R('Heiningen', 'im-rohrgarten', 'Im Rohrgarten, 73092 Heiningen', 'mo,mi 14:00-17:00; fr 14:00-18:00; sa 09:00-13:00'),
  R('Kuchen', 'im-gewerbepark', 'Im Gewerbepark, 73329 Kuchen', 'mi 13:00-16:00; sa 08:00-12:00', {
    hours_note: 'Angegebene Zeiten gelten Dezember und Januar.',
    alt_hours: [
      { label: 'März bis Oktober', hours: H('mi 15:00-18:00; sa 08:00-12:00'), period: { from: '03-01', to: '10-31' } },
      { label: 'November', hours: H('mi 14:00-17:00; sa 08:00-12:00'), period: { from: '11-01', to: '11-30' } },
      { label: 'Februar', hours: H('mi 14:00-17:00; sa 08:00-12:00'), period: { from: '02-01', to: '02-29' } },
    ] }),
  R('Lauterstein', 'nenningen', 'Hauptstraße 75, 73111 Lauterstein-Nenningen', 'sa 09:00-12:00', { district: 'Nenningen' }),
  R('Rechberghausen', 'steebstrasse', 'Steebstraße 2, 73098 Rechberghausen', 'mi 16:00-18:00; sa 09:00-13:00'),
  R('Salach', 'wilhelmstrasse', 'Wilhelmstraße 52, 73084 Salach', 'mi 15:00-18:00; sa 09:00-13:00'),
  R('Schlierbach', 'gruengutsammelplatz', 'Beim Grüngutsammelplatz, nach dem Ortsausgang Richtung Kirchheim, Schlierbach', 'mi,fr 16:00-18:00; sa 09:00-17:00'),
  R('Süßen', 'daimlerstrasse', 'Daimlerstraße 10, 73079 Süßen', 'di,do 16:30-18:00; sa 09:30-11:30'),
  R('Uhingen', 'bleichereistrasse', 'Bleichereistraße 63, 73066 Uhingen', 'di,do 14:00-16:00; sa 10:00-16:00',
    { alt_hours: sommer('di,do 15:00-18:00; sa 10:00-17:00') }),
  R('Wangen', 'daimlerstrasse', 'Daimlerstraße 8, 73117 Wangen', 'fr 14:30-18:30; sa 09:00-12:00'),
  R('Wäschenbeuren', 'hinter-dem-hag', 'Hinter dem Hag 13, 73116 Wäschenbeuren', 'fr 16:30-18:30; sa 09:00-12:30'),
  R('Wiesensteig', 'seestrasse', 'Seestraße 26, 73349 Wiesensteig', 'fr 12:30-16:30'),
  R('Zell unter Aichelberg', 'im-kreben', 'Im Kreben, 73119 Zell u. A.', 'di 16:30-18:30; sa 09:00-12:00', { label: 'Zell u. A.' }),
  L({ ...wszCommon, site: 'wsz-iltishofweg', name: 'Wertstoffzentrum beim Müllheizkraftwerk', address: 'Iltishofweg 42, 73037 Göppingen',
    hours: H('mo-mi 09:00-17:00; do 09:00-18:00; fr 09:00-17:00; sa 09:00-13:00'),
    accepts: A({ ...wszAccepts, 'koel-vries': '', batterijen: 'Kleinbatterien und Autobatterien' }), not_accepted: wszNot,
    notes: [...wszCommon.notes, 'Nimmt zusätzlich große Elektrogeräte, Kühlgeräte, Bildschirme und Autobatterien an.'] }),
  L({ ...wszCommon, city: 'Geislingen an der Steige', site: 'wsz-neuwiesenstrasse', name: 'Wertstoffzentrum Geislingen', address: 'Neuwiesenstraße 2, 73312 Geislingen',
    hours: H('mo-fr 09:00-12:30,13:00-18:00; sa 09:00-13:00'),
    accepts: A({ ...wszAccepts, elektrisch: 'Elektrokleingeräte, Fernseher und Bildschirme (keine Großgeräte)', batterijen: 'Kleinbatterien und Autobatterien' }),
    not_accepted: [...wszNot, 'koel-vries'],
    fees: wszCommon.fees.filter((f) => !f.item.startsWith('Servicegebühr')),
    notes: [...wszCommon.notes, 'Nimmt zusätzlich Bildschirme und Autobatterien an (keine großen Elektrogeräte/Kühlgeräte).'] }),
];
