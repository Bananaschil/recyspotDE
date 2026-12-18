import { H, L, X } from '../lib.mjs';
// ZAW Donau-Wald: one detail page per Recyclinghof on awg.de (source_url).
const base = 'https://www.awg.de/abfallentsorgung/wo-entsorgen/';
const common = {
  kreis: '09275', operator: 'Zweckverband Abfallwirtschaft Donau-Wald (ZAW Donau-Wald)',
  hours_note: 'Geschlossen an Feiertagen, Heiligabend, Silvester und Faschingsdienstag.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-02-09': 0 }),
};
const z = (city, site, name, address, hours, phone, slug, extra = {}) => L({
  ...common, city, site, name, address, hours: H(hours), ...(phone ? { phone } : {}),
  notes: [...(extra.sperr ? ['Sperrmüll wird angenommen; er wird vor Ort gewogen, bis 100 kg gilt eine Pauschalgebühr.'] : []), ...(extra.notes || [])],
  source_url: base + slug, exceptions_source_url: base + slug, ...(extra.verify ? { verify: extra.verify } : {}),
});
export default [
z('Aicha v.W.', 'aicha-v-w', 'Recyclinghof Aicha v.W.', 'Dreiburgenstr. 6 a, 94529 Aicha v.W.', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 854491353', 'recyclinghof-aicha-v-w'),
  z('Aidenbach', 'aidenbach', 'Recyclinghof Aidenbach', 'Am Gewerbepark 1, 94501 Aidenbach', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85434618', 'recyclinghof-aidenbach'),
  z('Aldersbach', 'aldersbach', 'Recyclinghof Aldersbach', 'Kammerer-Weiher-Str. 2a, 94501 Aldersbach', 'di,sa 09:00-12:00; mi,fr 13:00-16:00', '+49 85434600', 'recyclinghof-aldersbach'),
  z('Bad Füssing', 'bad-fuessing', 'Recyclinghof Bad Füssing', 'Wies 13, 94072 Bad Füssing', 'di,fr 13:00-16:00; mi,sa 09:00-12:00', '+49 85371486', 'recyclinghof-bad-fuessing'),
  z('Bad Griesbach', 'bad-griesbach', 'Recyclinghof und Grüngutannahmestelle Bad Griesbach', 'Jahnstr. 5, 94086 Bad Griesbach', 'di,sa 09:00-12:00; mi 13:00-16:00; fr 09:00-16:00', '+49 8532920338', 'recyclinghof-bad-griesbach'),
  z('Breitenberg', 'breitenberg', 'Recyclinghof Breitenberg', 'Schulstr. 27, 94139 Breitenberg', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85847066', 'recyclinghof-breitenberg'),
  z('Fürstenstein', 'fuerstenstein', 'Recyclinghof Fürstenstein', 'Brunnenweg 1, 94538 Fürstenstein', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85044343', 'recyclinghof-fuerstenstein'),
  z('Fürstenzell', 'fuerstenzell', 'Recyclinghof Fürstenzell', 'Bahnhofstr. 57, 94081 Fürstenzell', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8502922164', 'recyclinghof-fuerstenzell'),
  z('Haarbach', 'haarbach', 'Recyclinghof Haarbach', 'Ortenburger Str. 20 a, 94542 Haarbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85351397', 'recyclinghof-haarbach'),
  z('Hauzenberg', 'hauzenberg', 'Recyclinghof Hauzenberg', 'Steinmetzstr. 6, 94051 Hauzenberg', 'di,mi,fr 09:00-16:00; sa 09:00-12:00', '+49 85866408', 'recyclinghof-hauzenberg', { sperr: true }),
  z('Hofkirchen', 'hofkirchen', 'Recyclinghof Hofkirchen', 'Gewerbegebiet 6, 94544 Hofkirchen', 'di,fr 13:00-16:00; sa 09:00-12:00', '+49 85451698', 'recyclinghof-hofkirchen'),
  z('Hutthurm', 'hutthurm-buechlberg', 'Recyclinghof Hutthurm/Büchlberg', 'Goldener Steig 41, 94116 Hutthurm', 'di,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85053036', 'recyclinghof-hutthurm-buechlberg', { sperr: true }),
  z('Kirchham', 'kirchham', 'Recyclinghof Kirchham', 'Gewerbering 2, 94148 Kirchham', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85333314', 'recyclinghof-kirchham'),
  z('Kößlarn', 'koesslarn', 'Recyclinghof Kößlarn', 'Malgertsham 16 a, 94149 Kößlarn', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85361629', 'recyclinghof-koesslarn'),
  z('Malching', 'malching', 'Recyclinghof Malching', 'Lagerhausstr. 8, 94094 Malching', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8573913250', 'recyclinghof-malching'),
  z('Neuhaus', 'neuhaus', 'Recyclinghof Neuhaus', 'Passauer Str. 5, 94152 Neuhaus', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8503625', 'recyclinghof-neuhaus'),
  z('Neukirchen v.W.', 'neukirchen-v-w', 'Recyclinghof Neukirchen v.W.', 'Gewerbepark 3, 94154 Neukirchen v.W.', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85045108', 'recyclinghof-neukirchen-v-w'),
  z('Obernzell', 'obernzell', 'Recyclinghof Obernzell', 'Industriestr. 1, 94130 Obernzell', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8591565', 'recyclinghof-obernzell'),
  z('Ortenburg', 'ortenburg', 'Recyclinghof Ortenburg', 'Bahnhofstr. 20, 94496 Ortenburg', 'mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 8542919883', 'recyclinghof-ortenburg', { sperr: true }),
  z('Rotthalmünster', 'rotthalmuenster', 'Recyclinghof Rotthalmünster', 'Bahnhofstr. 14, 94094 Rotthalmünster', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85332432', 'recyclinghof-rotthalmuenster'),
  z('Ruderting', 'ruderting', 'Recyclinghof Ruderting', 'Passauer Str. 38, 94161 Ruderting', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85093926', 'recyclinghof-ruderting'),
  z('Ruhstorf', 'ruhstorf', 'Recyclinghof Ruhstorf', 'Bachanger 22 a, 94099 Ruhstorf', 'mo,mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85313786', 'recyclinghof-ruhstorf'),
  z('Salzweg', 'salzweg', 'Recyclinghof Salzweg', 'Am Schmidfeld 5, 94121 Salzweg', 'di,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85146103', 'recyclinghof-salzweg', { sperr: true }),
  z('Sonnen', 'sonnen', 'Recyclinghof Sonnen', 'Dr.-Vogt-Str. 7a, 94164 Sonnen', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85841702', 'recyclinghof-sonnen'),
  z('Tettenweis', 'tettenweis', 'Recyclinghof Tettenweis', 'Hauptstr. 59, 94167 Tettenweis', 'fr 13:00-16:00; sa 09:00-12:00', '+49 8534969630', 'recyclinghof-tettenweis'),
  z('Thyrnau', 'thyrnau', 'Recyclinghof Thyrnau', 'Abteistr. 14 a, 94136 Thyrnau', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 85018525', 'recyclinghof-thyrnau'),
  z('Tiefenbach', 'tiefenbach', 'Recyclinghof Tiefenbach', 'Grubmühlenweg 2, 94113 Tiefenbach', 'fr 13:00-16:00; sa 09:00-12:00', '+49 85092913', 'recyclinghof-tiefenbach'),
  z('Tittling', 'tittling', 'Recyclinghof Tittling', 'Hörmannsdorf 26, 94104 Tittling', 'mo,mi 13:00-16:00; fr 09:00-16:00; sa 09:00-12:00', '+49 85044272', 'recyclinghof-tittling', { sperr: true }),
  z('Untergriesbach', 'untergriesbach', 'Recyclinghof Untergriesbach', 'Langer Str. 10, 94107 Untergriesbach', 'di 09:00-16:00; fr 13:00-16:00; sa 09:00-12:00', '+49 85938382', 'recyclinghof-untergriesbach', { sperr: true }),
  z('Wegscheid', 'wegscheid', 'Recyclinghof Wegscheid', 'Raiffeisenstr. 6, 94110 Wegscheid', 'mi 09:00-16:00; fr 13:00-16:00; sa 09:00-12:00', '+49 85928131', 'recyclinghof-wegscheid', { sperr: true }),
  z('Windorf', 'windorf', 'Recyclinghof Windorf', 'Passauer Str. 39 Am Sportzentrum, 94575 Windorf', 'mi,fr 13:00-16:00; sa 09:00-12:00', '+49 8541910689', 'recyclinghof-windorf'),
  z('Neuburg', 'neuburg-pfenningbach', 'Recyclingzentrum Neuburg-Pfenningbach', 'Hauptstr. 90, 94127 Neuburg', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 85023531', 'recyclingzentrum-neuburg-pfenningbach', { sperr: true }),
  z('Pocking', 'pocking', 'Recyclingzentrum Pocking', 'Hartkirchner Str. 34, 94060 Pocking', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8531130490', 'recyclingzentrum-pocking', { sperr: true }),
  z('Vilshofen', 'vilshofen', 'Recyclingzentrum Vilshofen', 'Allinger Str. 21, 94474 Vilshofen', 'mo-fr 08:00-16:00; sa 09:00-14:00', '+49 8541910772', 'recyclingzentrum-vilshofen', { sperr: true }),
];
