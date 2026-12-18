import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Bad Kissingen: Kommunalunternehmen des Landkreises (abfall-scout.de).
// Central Wertstoffhof at the AWZ Wirmsthal + 22 gemeindliche Wertstoffhöfe. The 22 Höfe come from the abfall.io
// "Abfallkompass" on abfall-scout.de/standorte (category Wertstoffhöfe, read in a browser 2026-12-16): the opening-hours text
// of each Hof plus the week view 14.12.2026–03.01.2027. Many Höfe open only on certain Saturdays/days of the month: those
// slots are `rules` (n-th weekday of the month); weekly slots stay in `hours`.
const src = 'https://abfall-scout.de/oeffnungszeiten';
const kompass = 'https://abfall-scout.de/standorte';
const KU = 'Kommunalunternehmen des Landkreises Bad Kissingen';
const xmas = X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 });
const gem = 'https://abfall-scout.de/privat-gemeindliche-wertstoffhoefe';
const preise = 'https://abfall-scout.de/download/Artikelpreisliste_07_2026.pdf';
const ACCESS = 'Für Haushalte und Betriebe, die an die öffentliche Müllabfuhr im Landkreis Bad Kissingen angeschlossen sind (ausgenommen Stadt Bad Kissingen).';
const NOPAP = ['Aura a.d.Saale', 'Elfershausen', 'Fuchsstadt', 'Geroda', 'Oberleichtersbach', 'Riedenberg', 'Schondra', 'Thundorf i.UFr.', 'Wartmannsroth'];
const NOMET = ['Aura a.d.Saale', 'Elfershausen', 'Riedenberg'];
// "Das können Sie am Wertstoffhof abgeben" (gemeindliche Wertstoffhöfe), with the per-Hof exceptions named there.
const accG = (city) => A({
  ...(NOPAP.includes(city) ? {} : { papier: 'Altpapier, Kartonagen' }), ...(NOMET.includes(city) ? {} : { metaal: 'Metallschrott, leere Metallfarbdosen' }),
  ...(city === 'Hammelburg' ? { banden: '€ 5,00 ohne, € 7,50 mit Felge' } : {}),
  pmd: 'Alu-Verpackungen', batterijen: 'Autobatterien, Knopfzellen, Trockenbatterien', cd: 'CDs, DVDs', elektrisch: '', 'koel-vries': '', lampen: 'Leuchtstoffröhren, Energiesparlampen',
  altolie: 'Motoren- und Getriebeöl, Ölfilter', frituurvet: 'pflanzliches Altfett', piepschuim: 'Styroporverpackungen', folie: 'Verpackungsfolie', cartridges: 'Toner, Tintenpatronen',
});
const gFees = [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }, { item: 'Reifen (nur Hammelburg und Wirmsthal)', price: '€ 5,00 ohne, € 7,50 mit Felge; über 1 m € 28,65 / € 43,40' }];
const n = (spec, ...nth) => R(spec, { nth });
const G = (city, site, address, hours, note, extra = {}) => L({
  checked_at: '2026-12-18', kreis: '09672', city, site, name: `Wertstoffhof ${extra.district || city}`, operator: KU,
  address, hours: H(hours), ...(extra.rules ? { rules: extra.rules } : {}), appointment: 'none', ...(note ? { hours_note: note } : {}),
  exceptions: xmas, exceptions_source_url: kompass, phone: '0971 801 6000', source_url: kompass,
  accepts: accG(city), accepts_source_url: gem, not_accepted: ['asbest', 'kca', 'restafval', ...(city === 'Hammelburg' ? [] : ['banden'])],
  fees: gFees, fees_source_url: gem, limits: 'Nur haushaltsübliche Mengen.', access: ACCESS, none: ['payment', 'holidays'], ...extra,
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
    fees_source_url: preise, accepts_source_url: preise, checked_at: '2026-12-18', limits: 'Wertstoffe und Problemstoffe kostenlos in haushaltsüblichen Mengen; Mindestgebühr € 10,00 je Abfallart.',
    none: ['payment', 'holidays'],
    fees: [
      { item: 'Wertstoffe, Metalle, Papier, Elektrogeräte, Kühlgeräte, Problemstoffe (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Rest-, Sperrmüll, Baustellenabfall (brennbar)', price: '€ 213,20 /t (Mindestgebühr € 10,00); Restmüllsack € 4,00' },
      { item: 'Altholz unbehandelt / behandelt', price: '€ 84,70 /t / € 213,20 /t' },
      { item: 'Flachglas (Fenster, Duschkabinen, Glasbausteine)', price: '€ 40,00 /t' },
      { item: 'Bauschutt, mineralisch/gemischt / Gips (Kleinmengen)', price: '€ 66,90 /t / € 139,30 /t' },
      { item: 'Asbestzement (im Big-Bag) / KMF (im Big-Bag) / teerhaltige Dachpappe', price: '€ 115,80 /t / € 207,60 /t / € 305,30 /t' },
      { item: 'Reifen ohne/mit Felge unter 1 m', price: '€ 5,00 / € 7,50' },
      { item: 'Big-Bag', price: '€ 13,60' },
    ],
    accepts: A({
      restafval: '€ 213,20 /t', 'grof-restafval': '€ 213,20 /t', 'bouw-sloopafval': '€ 213,20 /t', hout: 'unbehandelt € 84,70 /t', 'c-hout': 'behandelt € 213,20 /t', vlakglas: '€ 40,00 /t',
      puin: '€ 66,90 /t', gips: 'Kleinmengen € 139,30 /t', asbest: 'im Big-Bag, € 115,80 /t', mineralwolle: 'im Big-Bag, € 207,60 /t', dakleer: '€ 305,30 /t', banden: '€ 5,00 / € 7,50',
      metaal: '', papier: '', elektrisch: '', 'koel-vries': '', batterijen: 'auch Autobatterien', lampen: '', cd: '', altolie: '', frituurvet: 'pflanzliches Altfett', piepschuim: '',
      cartridges: '', kca: 'Problemstoffe kostenlos (Mi und 1. Sa im Monat)', pmd: 'Alu-Verpackungen',
    }),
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
