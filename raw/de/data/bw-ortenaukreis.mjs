import { H, X, L, R } from '../lib.mjs';
// Ortenaukreis: Eigenbetrieb Abfallwirtschaft Ortenaukreis. Deponien & Wertstoffhöfe from the abfall.io widget on
// https://www.abfallwirtschaft-ortenaukreis.de/abfallannahmestellen (read in a browser 2026-12-16; week plans 14.12.2026–10.01.2027
// and 15.–21.02.2027 identical). Pure Erdaushubdeponien (Hohberg-Niederschopfheim, Offenburg-Weier Lärmschutzwall,
// Offenburg-Zunsweier) are left out. Christmas closures from the PDF linked below.
const src = 'https://www.abfallwirtschaft-ortenaukreis.de/abfallannahmestellen';
const xsrc = 'https://www.abfallwirtschaft-ortenaukreis.de/fileadmin/user_upload/OEffnungszeiten_Weihnachten_Neujahr_2026und2027.pdf';
const STD = 'mo-fr 08:30-12:15,13:00-16:30; sa 08:00-13:00';
// Mo–Fr opening 8:30 confirmed by the press release of 28.07.2026 (ab August 2026 8:30 statt 8 Uhr; Samstage unverändert).
// https://www.abfallwirtschaft-ortenaukreis.de/pressemitteilungen/aktuelle-pressemitteilungen/detail/ab-august-geaenderte-oeffnungszeiten-bei-den-wertstoffhoefen-und-deponien
const V830 = { checked_at: '2026-12-18' };
const xmas = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 });
// "geschlossen von Donnerstag, 24.12.2026 bis einschließlich Samstag, 09.01.2027"
const longClose = X(Object.fromEntries(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31',
  '2027-01-01', '2027-01-02', '2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09'].map((d) => [d, 0])));
const O = (city, district, site, name, address, hours, extra = {}) => L({
  checked_at: '2026-12-16', kreis: '08317', city, ...(district ? { district } : {}), site, name,
  operator: 'Eigenbetrieb Abfallwirtschaft Ortenaukreis', address, hours: H(hours), appointment: 'none',
  payment: 'Gebührenpflichtige Abfälle bevorzugt mit EC-Karte; Barzahlung nur in Ausnahmefällen.',
  hours_note: 'Samstagvormittags oft lange Wartezeiten; Stoßzeiten erfahrungsgemäß 10–12 und 14–16 Uhr.',
  notes: ['Abfälle müssen selbstständig entladen werden.'],
  exceptions: xmas, exceptions_source_url: xsrc, source_url: src, ...extra,
});
export default [
  O('Achern', 'Maiwald', 'maiwald', 'Erdaushubdeponie & Wertstoffhof Achern-Maiwald', 'Erdaushubdeponie & Wertstoffhof Achern-Maiwald, Achern', STD, V830),
  O('Haslach im Kinzigtal', null, 'vulkan', 'Deponie & Wertstoffhof "Vulkan" Haslach im Kinzigtal', 'Deponie & Wertstoffhof "Vulkan", Haslach im Kinzigtal', STD, V830),
  O('Kehl', 'Kork', 'kork', 'Erdaushubdeponie & Wertstoffhof Kehl-Kork', 'An der Ziegelscheuer 4, 77694 Kehl', STD, V830),
  O('Lahr/Schwarzwald', 'Sulz', 'sulz', 'Erdaushubdeponie & Wertstoffhof Lahr-Sulz', 'Im Keßler 2, 77933 Lahr', STD, V830),
  O('Neuried', 'Altenheim', 'altenheim', 'Erdaushubdeponie & Wertstoffhof Neuried-Altenheim', 'Im Kesselgarten 1, 77743 Neuried',
    'di,fr 08:30-12:15,13:00-16:30; sa 08:00-13:00',
    { ...V830, exceptions: longClose, access: 'Anfahrt nur über den Kreisverkehr Goldscheuer und über die L98.' }),
  O('Oberkirch', 'Meisenbühl', 'meisenbuehl', 'Erdaushubdeponie & Wertstoffhof Oberkirch-Meisenbühl', 'Meisenbühl 1, 77704 Oberkirch', STD, V830),
  O('Offenburg', 'Rammersweier', 'rammersweier', 'Erdaushubdeponie & Wertstoffhof Offenburg-Rammersweier', 'Durbacher Straße, 77654 Offenburg', STD, V830),
  O('Ringsheim', null, 'kahlenberg', 'Erdaushubdeponie & Wertstoffhof Ringsheim "Kahlenberg"', 'Bergwerkstr. 1, 77975 Ringsheim',
    'mo-fr 08:00-18:00; sa 08:00-13:00'),
  O('Schutterwald', 'Höfen', 'hoefen', 'Erdaushubdeponie & Wertstoffhof Schutterwald-Höfen', 'Erdaushubdeponie & Wertstoffhof Schutterwald-Höfen, Schutterwald', STD, V830),
  O('Schwanau', 'Ottenheim', 'ottenheim', 'Erdaushubdeponie & Wertstoffhof Schwanau-Ottenheim', 'Schönau 1, 77963 Schwanau',
    'mi-fr 08:30-12:15,13:00-16:30',
    { ...V830, exceptions: longClose, rules: [R('sa 08:00-13:00', { nth: [1] })],
      hours_note: 'Samstags nur am 1. Samstag im Monat geöffnet (08:00–13:00 Uhr laut Eigenbetrieb; Samstagszeiten 2026 unverändert).' }),
  O('Seelbach', 'Schönberg', 'schoenberg', 'Erdaushubdeponie & Wertstoffhof Seelbach-Schönberg', 'Ludwigstraße 2, 77960 Seelbach', STD, V830),
];
