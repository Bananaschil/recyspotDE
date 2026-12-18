import { H, X, L } from '../lib.mjs';
const src = 'https://www.awb-gp.de/wertstoffhoefe';
const wsz = 'https://www.awb-gp.de/wertstoffzentren';
const common = {
  kreis: '08117', operator: 'Abfallwirtschaftsbetrieb des Landkreises Göppingen (AWB)', appointment: 'none', phone: '07161 202-8888',
  source_url: src,
};
const hofNotes = [
  'Angenommen werden u. a. Papier/Pappe, Metallschrott, kleine Elektrogeräte (max. 50 cm), Energiesparlampen, Batterien, Kleidung und Schuhe, Korken, CDs/DVDs, Speisefett und -öl, Verpackungsglas, Weißblechdosen und Toner.',
  'Altholz aus dem Innenbereich (bis 1 m³) sowie Bauschutt, Erdaushub und Gips nur gegen Gutschein.',
  'Kein Sperrmüll, Hausmüll, Hartkunststoff, keine großen Elektrogeräte/Kühlgeräte und Bildschirme; diese auf den Wertstoffzentren.',
];
const R = (city, site, address, hours, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${extra.label || city}`, address, hours: H(hours), notes: hofNotes, ...extra, label: undefined });
const sommer = (h) => [{ label: 'April bis Oktober', hours: H(h), period: { from: '04-01', to: '10-31' } }];
const wszCommon = {
  ...common, city: 'Göppingen', source_url: wsz,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: wsz,
  limits: 'Sperrmüll, Hausmüll und Altholz jeweils bis 4 m³; Bauschutt, Erdaushub, Gips und Mischglas bis 1 m³.',
  fees: [
    { item: 'Sperrmüll bis 4 m³', price: 'gegen Sperrmüllschein oder gebührenpflichtig' },
    { item: 'Hausmüll bis 4 m³', price: 'gebührenpflichtig' },
    { item: 'Altholz Innenbereich', price: 'gegen Altholz-Gutschein oder gebührenpflichtig' },
    { item: 'Altholz Außenbereich', price: 'gebührenpflichtig' },
    { item: 'Bauschutt, Erdaushub, Gips, Mischglas bis 1 m³', price: 'gegen Bauschutt-Gutschein oder gebührenpflichtig' },
    { item: 'Reifen', price: 'gebührenpflichtig' },
  ],
  fees_source_url: 'https://www.awb-gp.de/gut-zu-wissen/gebuehren/gebuehren-bei-selbstanlieferung',
  notes: [
    'Angenommen werden u. a. Papier/Pappe, Metallschrott, Elektrokleingeräte, Lampen, Altholz, Hartkunststoffe, Sperrmüll, Hausmüll, Bauschutt, Mischglas, Reifen, Kleidung, Korken, CDs/DVDs, Toner, Speisefett, Verpackungsglas und Kleinbatterien.',
    'Kein Bioabfall, keine Gelben Säcke, kein Grüngut und keine Problemstoffe.',
  ],
};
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
    { label: 'Ebersbach', alt_hours: sommer('di,do 15:00-18:00; sa 08:00-13:00'), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: src }),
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
    notes: [...wszCommon.notes, 'Nimmt zusätzlich große Elektrogeräte, Kühlgeräte, Bildschirme und Autobatterien an.'] }),
  L({ ...wszCommon, city: 'Geislingen an der Steige', site: 'wsz-neuwiesenstrasse', name: 'Wertstoffzentrum Geislingen', address: 'Neuwiesenstraße 2, 73312 Geislingen',
    hours: H('mo-fr 09:00-12:30,13:00-18:00; sa 09:00-13:00'),
    notes: [...wszCommon.notes, 'Nimmt zusätzlich Bildschirme und Autobatterien an (keine großen Elektrogeräte/Kühlgeräte).'] }),
];
