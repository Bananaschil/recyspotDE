import { H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const common = {
  kreis: '09272', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0 }),
};
const z = (city, site, name, address, hours, phone, slug, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
  notes: [...(extra.sperr ? ['Sperrmüll wird angenommen; er wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
  source_url: base + slug, exceptions_source_url: base + slug, ...(extra.verify ? { verify: extra.verify } : {}),
});
export default [
z('Eppenschlag', 'eppenschlag', 'Recyclinghof Eppenschlag', 'Florianstr. 9a, 94536 Eppenschlag', 'fr 13:00-16:00; sa 09:00-12:00', '+49 99289035468', 'recyclinghof-eppenschlag'),
  z('Freyung', 'freyung', 'Recyclinghof Freyung', 'Am Bahnhof 17, 94078 Freyung', 'di,fr 09:00-16:00; mi 13:00-16:00; sa 09:00-12:00', '+49 85511722', 'recyclinghof-freyung', { sperr: true }),
  z('Grainet', 'grainet', 'Recyclinghof Grainet', 'Fürholz-Kurzsäge 13, 94143 Grainet', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85851216', 'recyclinghof-grainet'),
  z('Haidmühle', 'haidmuehle', 'Recyclinghof Haidmühle', 'Hammerstr. 148, 94145 Haidmühle', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8556440', 'recyclinghof-haidmuehle'),
  z('Hinterschmiding', 'hinterschmiding', 'Recyclinghof Hinterschmiding', 'Vorderschm. - Freyunger Str. 67, 94146 Hinterschmiding', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85517310', 'recyclinghof-hinterschmiding'),
  z('Hohenau', 'hohenau', 'Recyclinghof Hohenau', 'Kirchl 28, 94545 Hohenau', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85582870', 'recyclinghof-hohenau', {
    notes: ['Laut Gemeinde Hohenau (hohenau.de, Visitenkarte Recyclinghof Kirchl) Di und Fr 14–17 Uhr, in den Wintermonaten 13–16 Uhr; Sa 9–12 Uhr. Freitag auf awg.de fehlerhaft ("13:00 bis 09:00 Uhr").'],
    verify: '[saison] Nur Winterzeiten (Di, Fr 13–16) eingetragen; Sommerzeiten Di, Fr 14–17 laut Gemeinde, aber ohne Datum für den Wechsel.' }),
  z('Innernzell', 'innernzell', 'Recyclinghof Innernzell', 'Schulstr. 43, 94548 Innernzell', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85541388', 'recyclinghof-innernzell'),
  z('Jandelsbrunn', 'jandelsbrunn', 'Recyclinghof Jandelsbrunn', 'Helmut-Knaus-Str. 2, 94118 Jandelsbrunn', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85832862', 'recyclinghof-jandelsbrunn'),
  z('Mauth', 'mauth', 'Recyclinghof Mauth', 'Schachtelau 4, 94151 Mauth', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85571679', 'recyclinghof-mauth'),
  z('Neureichenau', 'neureichenau', 'Recyclinghof Neureichenau', 'Gern 20, 94089 Neureichenau', 'mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85832499', 'recyclinghof-neureichenau', { sperr: true }),
  z('Neuschönau', 'neuschoenau', 'Recyclinghof Neuschönau', 'Hochfeldstr. 23, 94556 Neuschönau', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85582740', 'recyclinghof-neuschoenau'),
  z('Perlesreut', 'perlesreut', 'Recyclinghof Perlesreut', 'Friedhofstr. 7, 94157 Perlesreut', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85558727', 'recyclinghof-perlesreut'),
  z('Philippsreut', 'philippsreut', 'Recyclinghof Philippsreut', 'Hauptstr. 44, 94158 Philippsreut', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85501764', 'recyclinghof-philippsreut'),
  z('Ringelai', 'ringelai', 'Recyclinghof Ringelai', 'Auweg 2, 94160 Ringelai', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 8555344', 'recyclinghof-ringelai'),
  z('Röhrnbach', 'roehrnbach', 'Recyclinghof Röhrnbach', 'Passauer Str. 47, 94133 Röhrnbach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85828671', 'recyclinghof-roehrnbach'),
  z('Saldenburg', 'saldenburg', 'Recyclinghof Saldenburg', 'Hauptstr. 2, 94163 Saldenburg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85044320', 'recyclinghof-saldenburg'),
  z('St. Oswald-Riedlhütte', 'sankt-oswald', 'Recyclinghof Sankt Oswald', 'Goldener Steig 42, 94568 St. Oswald-Riedlhütte', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85524776', 'recyclinghof-sankt-oswald'),
  z('Schöfweg', 'schoefweg', 'Recyclinghof Schöfweg', 'Herzog-Wilhelm-Str. 17, 94572 Schöfweg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 9908332', 'recyclinghof-schoefweg'),
  z('Schönberg', 'schoenberg', 'Recyclinghof Schönberg', 'Regener Str. 100, 94513 Schönberg', 'mo,mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8554943704', 'recyclinghof-schoenberg', { sperr: true }),
  z('Spiegelau', 'spiegelau', 'Recyclinghof Spiegelau', 'Industriestr. 9 a, 94518 Spiegelau', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85536682', 'recyclinghof-spiegelau'),
  z('Thurmansbang', 'thurmansbang', 'Recyclinghof Thurmansbang', 'Schelmberg 12, 94169 Thurmansbang', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85041078', 'recyclinghof-thurmansbang'),
  z('Zenting', 'zenting', 'Recyclinghof Zenting', 'St. Jakobus-Weg 1, 94579 Zenting', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 99071294', 'recyclinghof-zenting'),
  z('Grafenau', 'grafenau', 'Recyclingzentrum Grafenau', 'Wilhelm-Sedlbauer-Str. 7, 94481 Grafenau', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8552785', 'recyclingzentrum-grafenau', { sperr: true }),
  z('Waldkirchen', 'waldkirchen', 'Recyclingzentrum Waldkirchen', 'Oberleinbach 35, 94065 Waldkirchen', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 85813408', 'recyclingzentrum-waldkirchen', { sperr: true, notes: ['Anlieferungen mit Container- und Kippfahrzeugen nur Montag bis Freitag.'] }),
];
