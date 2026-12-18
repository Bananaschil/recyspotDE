import { H, L, X } from '../lib.mjs';
// Stadt Straubing: Entsorgungszentrum + 2 Wertstoffhöfe of the Zweckverband Abfallwirtschaft Straubing Stadt und Land (ZAW-SR).
const op = 'Zweckverband Abfallwirtschaft Straubing Stadt und Land (ZAW-SR)';
const xmas = X({ '2026-12-24': 0, '2026-12-31': 0 });
export default [
  L({
    kreis: '09263', city: 'Straubing', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Straubing', operator: op,
    address: 'Sachsenring 31, 94315 Straubing', phone: '09421 61970',
    hours: H('mo-mi 08:00-16:30; do 08:00-18:00; fr 08:00-16:30; sa 08:00-12:00'), appointment: 'none',
    access: 'Zentrale Einrichtung für die Bürgerinnen und Bürger des Verbandsgebiets (Stadt Straubing und Landkreis Straubing-Bogen).',
    serves: ['09278'], hazardous: true,
    fees: [
      { item: 'Sperrmüll, Elektroaltgeräte, Schrott, Papier, Grüngut, Verpackungen u. a.', price: 'kostenlos' },
      { item: 'Bauschutt bis 0,5 m³ pro Monat', price: 'kostenlos' },
      { item: 'Gefährliche Abfälle bis 10 kg pro Monat und Haushalt', price: 'kostenlos' },
      { item: 'Altholz (Innenbereich), Altöl, Feuerlöscher, Flachglas, Gips, Mineralwolle, Ölfilter, Restmüll', price: 'kostenpflichtig laut Preisliste' },
    ],
    fees_source_url: 'https://www.zaw-sr.de/fileadmin/user_upload/Downloads/Preise/Preisliste_2026_Stand_01.01.26.pdf',
    limits: 'Bauschutt kostenlos bis 0,5 m³/Monat; gefährliche Abfälle kostenlos bis 10 kg/Monat; Mineralwolle max. 200 kg in Gewebesäcken.',
    notes: ['Nachtspeicheröfen nur mit Freigabeschein (vorher beim ZAW melden).', 'Keine Munition und Feuerwerkskörper.', 'Mit Flohmarkt; Speisefett-Eimer kostenlos erhältlich.'],
    exceptions: xmas, exceptions_source_url: 'https://www.zaw-sr.de/entsorgungszentrum',
    source_url: 'https://www.zaw-sr.de/entsorgungszentrum', checked_at: '2026-12-08',
  }),
  L({
    kreis: '09263', city: 'Straubing', site: 'alfred-dick-ring', name: 'Wertstoffhof Straubing, Alfred-Dick-Ring', operator: op,
    address: 'Alfred-Dick-Ring 6, 94315 Straubing',
    hours: H('mo-mi 08:00-16:30; do 08:00-18:00; fr 08:00-16:30; sa 08:00-12:00'), appointment: 'none',
    exceptions: xmas, exceptions_source_url: 'https://www.zaw-sr.de/uebersichtskarte/wertstoffhof-straubing-alfred-dick-ring',
    source_url: 'https://www.zaw-sr.de/uebersichtskarte/wertstoffhof-straubing-alfred-dick-ring', checked_at: '2026-12-08',
  }),
  L({
    kreis: '09263', city: 'Straubing', site: 'pandurengasse', name: 'Wertstoffhof Straubing, Pandurengasse', operator: op,
    address: 'Pandurengasse 21, 94315 Straubing',
    hours: H('mo 09:00-12:00; fr 13:00-17:00; sa 09:00-12:00'), appointment: 'none',
    source_url: 'https://www.zaw-sr.de/uebersichtskarte/wertstoffhof-straubing-pandurengasse', checked_at: '2026-12-08',
  }),
];
