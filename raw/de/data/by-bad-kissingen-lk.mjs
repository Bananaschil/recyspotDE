import { H, X, L, R } from '../lib.mjs';
// Landkreis Bad Kissingen: Kommunalunternehmen des Landkreises (abfall-scout.de).
// Central Wertstoffhof at the AWZ Wirmsthal + 22 gemeindliche Wertstoffhöfe. The 22 Höfe come from the abfall.io
// "Abfallkompass" on abfall-scout.de/standorte (category Wertstoffhöfe, read in a browser 2026-12-16): the opening-hours text
// of each Hof plus the week view 14.12.2026–03.01.2027. Many Höfe open only on certain Saturdays/days of the month: those
// slots are `rules` (n-th weekday of the month); weekly slots stay in `hours`.
const src = 'https://abfall-scout.de/oeffnungszeiten';
const kompass = 'https://abfall-scout.de/standorte';
const KU = 'Kommunalunternehmen des Landkreises Bad Kissingen';
const xmas = X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 });
const n = (spec, ...nth) => R(spec, { nth });
const G = (city, site, address, hours, note, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '09672', city, site, name: `Wertstoffhof ${extra.district || city}`, operator: KU,
  address, hours: H(hours), ...(extra.rules ? { rules: extra.rules } : {}), appointment: 'none', ...(note ? { hours_note: note } : {}),
  exceptions: xmas, exceptions_source_url: kompass, phone: '0971 801 6000', source_url: kompass, ...extra,
});
export default [
  L({
    checked_at: '2026-12-16', kreis: '09672', city: 'Euerdorf', district: 'Wirmsthal', site: 'awz-wirmsthal',
    name: 'Wertstoffhof Abfallwirtschaftszentrum Wirmsthal', operator: KU,
    address: 'An der Kreuter, 97717 Euerdorf', phone: '0971 801 6000', appointment: 'none',
    hours: H('mo-fr 08:00-16:00'), rules: [n('sa 09:00-14:00', 1)],
    hours_note: 'Zusätzlich am 1. Samstag im Monat 09:00–14:00 Uhr. Problemmüllannahme mittwochs 09:00–15:00 Uhr und am 1. Samstag im Monat 09:00–14:00 Uhr.',
    access: 'Für Haushalte und Betriebe, die an die öffentliche Müllabfuhr im Landkreis Bad Kissingen angeschlossen sind (ausgenommen Stadt Bad Kissingen).',
    hazardous: true,
    exceptions: xmas, exceptions_source_url: kompass,
    fees_source_url: 'https://abfall-scout.de/download/Artikelpreisliste_07_2026.pdf',
    notes: [
      'Zentraler Wertstoffhof mit Problemmüllsammelstelle; zusätzlich Deponie (Selbstanlieferung gegen Gebühr).',
      'Angenommen u. a.: Altreifen (gegen Gebühr), Alu-Verpackungen, Autobatterien, CDs/DVDs, Elektrogeräte, Kühlgeräte, Leuchtstoffröhren, Metallschrott, Motoren- und Getriebeöl, PU-Schaumdosen, Styropor, Tonerkartuschen, pflanzliches Altfett.',
    ],
    source_url: src,
  }),
  G('Aura a.d.Saale', 'gartenstrasse', 'Gartenstraße, Aura a.d.Saale', '', 'Nur am 1. Samstag im Monat geöffnet.', { name: 'Wertstoffhof Aura', rules: [n('sa 13:00-15:00', 1)] }),
  G('Bad Bocklet', 'alte-leite', 'Alte Leite, Bad Bocklet-Aschach', 'do 16:00-18:00', 'Donnerstags jede Woche; samstags nur am 3. Samstag im Monat.', { district: 'Aschach', rules: [n('sa 09:00-11:00', 3)] }),
  G('Bad Brückenau', 'gartenhof-strasse', 'Dr.-Gartenhof-Straße 4, Bad Brückenau', 'di 14:00-17:00', 'Dienstags jede Woche; samstags nur am 1. Samstag im Monat.', { rules: [n('sa 10:00-12:00', 1)] }),
  G('Burkardroth', 'asternweg', 'Asternweg 1, 97705 Burkardroth/Wollbach', 'do 16:00-17:00', 'Donnerstags jede Woche; samstags nur am 3. Samstag im Monat.', { district: 'Wollbach', rules: [n('sa 13:00-15:00', 3)] }),
  G('Elfershausen', 'august-ullrich-strasse', 'August-Ullrich-Str. 30, 97725 Elfershausen', '', 'Nur am 1. Samstag im Monat geöffnet.', { rules: [n('sa 10:00-12:00', 1)] }),
  G('Fuchsstadt', 'schweinfurter-strasse', 'Schweinfurter Straße, ehem. Feuerwehrhaus, 97727 Fuchsstadt', '', 'Nur am 1. Samstag im Monat geöffnet.', { rules: [n('sa 10:00-12:00', 1)] }),
  G('Geroda', 'muehlweg', 'Mühlweg, im Bauhof der Gemeinde, 97779 Geroda', '', 'Nur am 1. Dienstag im Monat geöffnet.', { rules: [n('di 18:00-19:00', 1)] }),
  G('Hammelburg', 'ziegelhuette', 'An der Ziegelhütte 12, 97762 Hammelburg', 'do 12:30-15:30; fr 09:00-14:00; sa 09:00-12:00', null),
  G('Maßbach', 'leonhard-schwarz-strasse', 'Leonhard Schwarz-Str., im Bauhof der Gemeinde, 97711 Maßbach', '',
    'Samstags nur am 1. Samstag im Monat, donnerstags nur am 3. Donnerstag im Monat.', { rules: [n('do 15:30-16:30', 3), n('sa 09:00-11:00', 1)] }),
  G('Motten', 'auweg', 'Auweg 7, im Bauhof der Gemeinde, 97786 Motten', '', 'Nur am 1. Samstag im Monat geöffnet, ansonsten nach Absprache mit der Gemeinde.', { rules: [n('sa 11:00-12:00', 1)] }),
  G('Münnerstadt', 'jaegerpfad', 'Jägerpfad, Münnerstadt-Großwenkheim', '', 'Nur am 1. Samstag im Monat geöffnet.', { district: 'Großwenkheim', rules: [n('sa 09:00-12:00', 1)] }),
  G('Münnerstadt', 'hoernauweg', 'Hörnauweg, Münnerstadt', '', 'Freitags nur am 1. und 3. Freitag, samstags nur am 2. und 4. Samstag im Monat.', { rules: [n('fr 09:00-12:00', 1, 3), n('sa 09:00-12:00', 2, 4)] }),
  G('Nüdlingen', 'haardstrasse', 'Haardstr. 73, Nüdlingen', '', 'Nur am 1. Samstag im Monat geöffnet.', { rules: [n('sa 09:00-11:00', 1)] }),
  G('Oberleichtersbach', 'lindenstrasse', 'Lindenstr. 10, Oberleichtersbach', '', 'Nur am 2. Samstag im Monat geöffnet.', { rules: [n('sa 12:30-13:30', 2)] }),
  G('Oberthulba', 'schlimpfhofer-strasse', 'Schlimpfhofer Straße 2, Oberthulba', 'fr 12:30-13:30', 'Freitags jede Woche; samstags nur am 1. Samstag im Monat.', { rules: [n('sa 12:00-13:30', 1)] }),
  G('Rannungen', 'schweinfurter-strasse', 'Schweinfurter Straße 20, Rannungen', '', 'Nur am 1. und 3. Samstag im Monat geöffnet.', { rules: [n('sa 08:30-10:00', 1, 3)] }),
  G('Riedenberg', 'kirchstrasse', 'Kirchstraße 17, hinter dem Rathaus, 97792 Riedenberg', '', 'Nur am 1. Donnerstag im Monat geöffnet.', { rules: [n('do 16:00-17:30', 1)] }),
  G('Schondra', 'schulstrasse', 'Schulstraße, Schondra', '', 'Nur am 2. Samstag im Monat geöffnet.', { rules: [n('sa 13:00-14:00', 2)] }),
  G('Thundorf i.UFr.', 'am-seedamm', 'Am Seedamm, 97711 Thundorf', '', 'Freitags nur am 1. Freitag, samstags nur am 3. Samstag im Monat.', { name: 'Wertstoffhof Thundorf', rules: [n('fr 12:00-13:00', 1), n('sa 12:00-14:00', 3)] }),
  G('Wartmannsroth', 'steingrund', 'Steingrund, Ortsausgang Richtung Wartmannsroth, 97797 Wartmannsroth/Dittlofsroda', '',
    'Nur am 1. und 3. Samstag im Monat geöffnet.', { district: 'Dittlofsroda', rules: [n('sa 11:00-12:00', 1, 3)] }),
  G('Wildflecken', 'reussendorfer-strasse', 'Reußendorfer Straße 16, im Bauhof der Gemeinde, 97772 Wildflecken', 'fr 07:30-12:00',
    'Freitags jede Woche; samstags nur am 2. Samstag im Monat.', { rules: [n('sa 10:00-12:00', 2)] }),
  G('Zeitlofs', 'baumallee', 'Baumallee 14, Zeitlofs', '', 'Nur am 1. Samstag im Monat geöffnet.', { rules: [n('sa 10:00-12:00', 1)] }),
];
