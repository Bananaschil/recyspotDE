import { H, L } from '../lib.mjs';
// Landkreis Unterallgäu: Wertstoffhöfe from the abfall.io "Abfallkompass" (iframe) on the Landratsamt page,
// read in a browser on 2026-12-16 (list view, category Wertstoffhöfe; "Aktuelle Öffnungszeiten" = week 13.–19.12.2026).
// The Kompass only shows the current week, so seasonal (summer) hours could not be checked.
const src = 'https://www.landratsamt-unterallgaeu.de/buergerservice/abfallentsorgung/wertstoffhoefe-anlagen';
const weekVerify = '[saison] Abfallkompass zeigt nur die laufende Woche (gesehen 13.–19.12.2026); Sommerzeiten evtl. abweichend.';
const W = (city, site, address, hours, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09778', city, site, name: `Wertstoffhof ${city}`, operator: 'Landkreis Unterallgäu',
  address, hours: H(hours), appointment: 'none', source_url: src, verify: weekVerify, ...extra,
});
export default [
  L({
    checked_at: '2026-12-16', kreis: '09778', city: 'Breitenbrunn', site: 'umladestation', name: 'Umladestation Breitenbrunn',
    operator: 'Landkreis Unterallgäu', address: 'Kirchhaslacher Straße 31, 87739 Breitenbrunn', appointment: 'none',
    hours: H('mo-fr 09:00-11:30,13:00-16:30; sa 08:00-11:30'),
    notes: [
      'Angenommen werden neben Restmüll, Sperrmüll und Baustellenabfällen auch Wertstoffe, u. a. Altglas, Altholz (alle Kategorien), Speisefette und -öle, Styropor, Styrodur, Wachs und Ytongsteine.',
      'Restmüll, Sperrmüll, Altholz, Styrodur/verschmutztes Styropor und Ytongsteine sind gebührenpflichtig (Preisblatt des Landkreises).',
      'Samstags keine Annahme von asbesthaltigen Abfällen.',
    ],
    fees: [{ item: 'Restmüll, Sperrmüll, Altholz, Styrodur, Ytong', price: 'gebührenpflichtig' }],
    fees_source_url: 'https://www.landratsamt-unterallgaeu.de/download-link?did=6&download=Abfallgebuehren_01.pdf&nid=6&cHash=ce01712663ed38024726e5159743f34d',
    source_url: src,
  }),
  W('Babenhausen', 'gaensberg', 'Gänsberg, Hinter der Kläranlage, 87727 Babenhausen', 'mo-mi 14:00-18:00; fr 14:00-18:00; sa 10:00-12:00'),
  W('Bad Wörishofen', 'bahleweg', 'Bahleweg 15, 86825 Bad Wörishofen', 'mo 09:00-13:00,14:00-18:00; di-fr 14:00-18:00; sa 09:00-13:00'),
  W('Boos', 'sandgrube', 'An der Sandgrube 4, 87737 Boos', 'mi 17:00-18:30; fr 14:00-17:00; sa 09:00-11:30'),
  W('Buxheim', 'memminger-strasse', 'Memminger Straße 1, 87740 Buxheim', 'di 15:30-18:00; sa 09:00-12:00'),
  W('Dirlewang', 'hoerterich-weg', 'Georg-Hörterich-Weg 9, 87742 Dirlewang', 'mo,mi,fr 15:00-18:00; sa 09:00-12:00'),
  W('Erkheim', 'arlesrieder-strasse', 'Arlesrieder Straße 23, 87746 Erkheim', 'mo 15:30-17:00; mi 13:00-16:30; fr 14:00-17:00; sa 09:00-11:30'),
  W('Heimertingen', 'talbergstrasse', 'Talbergstraße, 87751 Heimertingen', 'mi 08:00-09:00,15:00-18:00; fr 14:00-17:00',
    { verify: '[saison] Abfallkompass zeigt nur die laufende Woche (13.–19.12.2026), Samstag darin geschlossen; Sommer- und Samstagszeiten unklar.' }),
  W('Kirchheim i. Schw.', 'eppishauser-strasse', 'Eppishauser Straße, 87757 Kirchheim/Spöck', 'fr 14:00-17:00; sa 09:00-12:00',
    { name: 'Wertstoffhof Kirchheim' }),
  W('Legau', 'amselweg', 'Amselweg, 87764 Legau', 'di,do 15:30-17:30; sa 09:00-12:00'),
  W('Markt Rettenbach', 'gewerbestrasse', 'Gewerbestraße 3, 87733 Markt Rettenbach', 'mi 09:00-10:00; fr 13:00-16:00; sa 08:00-12:00'),
  W('Markt Wald', 'bauschuttdeponie', 'Verbindungsstraße Tussenhausen - Markt Wald MN 23 (bei ehem. Bauschuttdeponie), 86865 Markt Wald',
    'mo,mi 15:00-18:00; fr 13:00-17:00; sa 09:00-12:00'),
  W('Memmingerberg', 'obere-ziegelei', 'Obere Ziegelei 1, 87766 Memmingerberg', 'di 13:00-17:00; fr 13:00-17:00; sa 09:00-12:00'),
  W('Mindelheim', 'klaerwerk', 'Zum Klärwerk 1, 87719 Mindelheim', 'mo 09:00-11:30,14:00-17:00; di-fr 14:00-17:00; sa 09:00-12:00'),
  W('Ottobeuren', 'kaelberbosche', 'Zum Kälberbosche 1, 87724 Ottobeuren', 'mo 10:00-12:00; mi,fr 14:00-17:00; sa 09:00-12:00'),
  W('Pfaffenhausen', 'hirtenstrasse', 'Hirtenstr. 30, 87772 Pfaffenhausen', 'fr 14:00-17:00; sa 08:00-11:30'),
  W('Sontheim', 'bahnhofstrasse', 'Bahnhofstraße, 87776 Sontheim', 'mi 17:30-19:30; sa 08:30-11:30'),
  W('Türkheim', 'holzteilestrasse', 'Holzteilestr. 2 (bei Kläranlage), 86842 Türkheim', 'mo 10:00-12:00,15:00-18:00; di 14:00-18:00; do,fr 14:00-18:00; sa 09:00-13:00'),
  W('Wolfertschwenden', 'woringer-strasse', 'Verbindungsstraße Wolfertschwenden-Woringen MN 22, Hauptstraße 62, 87787 Wolfertschwenden',
    'mo,di 15:00-18:00; mi 09:00-12:00; do 15:00-18:00; fr 13:00-18:00; sa 09:00-13:00'),
];
