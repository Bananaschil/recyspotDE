import { A, H, L, X } from '../lib.mjs';
const src = 'https://buerger-portal-neuulmlandkreis.azurewebsites.net/container';
const AWB = 'Abfallwirtschaftsbetrieb des Landkreises Neu-Ulm (AWB)';
const common = { kreis: '09775', appointment: 'none', source_url: src };
// Round 8: AWB pages (awb-neu-ulm.de/wertstoffhof-<ort>). Only Altenstadt shows a plain "anliefern / nicht anliefern" list; the other
// pages carry only a second block (other hours, "Annahmestunden pro Woche", fee placeholders "XXX") that looks like an unpublished draft.
// Accepts for those Höfe come from that block and are flagged [quelle]. EWW: page + Pressemitteilung 03.12.2026 (hours 2027, Schließtage).
const PM = 'https://www.awb-neu-ulm.de/_files/ugd/ebfe54_fcbe20cfea99467bb06bfbe58238711a.pdf';
const NU = 'https://nu.neu-ulm.de/buerger-service/leben-in-neu-ulm/abfall-sauberkeit/wertstoffhof';
const page = (slug) => 'https://www.awb-neu-ulm.de/' + slug;
const SMALL = { frituurvet: '', glas: '', metaal: '', papier: '', textiel: '', batterijen: 'auch Li-Ionen-Batterien', cd: '', elektrisch: 'Elektrokleingeräte', lampen: '', 'harde-kunststof': '', cartridges: '', pmd: '', tuinafval: '' };
const MID = { ...SMALL, hout: 'Altholz A1–A3 (Möbelaltholz)', elektrisch: 'Klein- und Großgeräte, Bildschirme', 'koel-vries': '', zonnepanelen: 'als Elektrogroßgerät' };
const DRAFT = '[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Seite mit abweichenden Öffnungszeiten und Gebühren-Platzhaltern („XXX“), offenbar unveröffentlichter Entwurf; aktuelle Liste fehlt.';
const ACC = {
  hammerschmiede: { a: { frituurvet: '', glas: '', hout: 'Altholz A1–A3', metaal: '', papier: '', textiel: '', puin: '', batterijen: '', cd: '', elektrisch: 'Klein- und Großgeräte', 'harde-kunststof': '', lampen: '', cartridges: '', pmd: '' },
    no: ['restafval', 'gft', 'tuinafval', 'grof-restafval', 'asbest', 'banden', 'kca'], slug: 'wertstoffhof-altenstadt', ok: true },
  weiherstrasse: { a: SMALL, slug: 'wertstoffhof-kellmuenz' }, 'babenhauser-strasse': { a: SMALL, slug: 'wertstoffhof-osterberg' },
  werkstrasse: { a: { ...MID, tuinafval: undefined }, slug: 'x-wertstoffhof-buch' },
  au: { a: { ...MID, puin: 'Beton und Ziegel', 'c-hout': 'gebührenpflichtig', banden: 'gebührenpflichtig', asbest: 'gebührenpflichtig', vlakglas: 'gebührenpflichtig',
    kca: 'nur im Rahmen der Problemmüllsammlung', restafval: 'gebührenpflichtig', 'grof-restafval': 'gebührenpflichtig' }, slug: 'wertstoffhof-illertissen' },
  'dattenhauser-strasse': { a: SMALL, slug: 'wertstoffhof-oberroth' }, berg: { a: { ...MID, tuinafval: undefined, puin: 'Beton und Ziegel' }, slug: 'wertstoffhof-pfaffenhofen' },
  kirchstrasse: { a: SMALL, slug: 'wertstoffhof-holzheim' }, biberach: { a: { ...MID, puin: 'Beton und Ziegel' }, slug: 'wertstoffhof-roggenburg' },
  'bergenstetter-weg': { a: SMALL, slug: 'wertstoffhof-unterroth' }, 'memminger-strasse': { a: { ...MID, tuinafval: undefined, puin: 'Beton und Ziegel' }, slug: 'wertstoffhof-weissenhorn' },
};
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
const r8 = (site) => {
  const e = ACC[site]; if (!e) return {};
  return { accepts: A(clean(e.a)), ...(e.no ? { not_accepted: e.no } : {}), accepts_source_url: page(e.slug), ...(e.ok ? {} : { verify: DRAFT }),
    fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'gebührenfrei' }], fees_source_url: page(e.slug),
    limits: 'Nur haushaltsübliche Mengen.', exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: PM,
    none: ['access', 'payment', 'holidays'], checked_at: '2026-12-18' };
};
const S = (spec) => [{ label: 'Sommer (15. März bis 14. November)', hours: H(spec), period: { from: '03-15', to: '11-14' } }];
const awb = (city, site, address, lat, lng, winter, summer, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, operator: AWB, address, phone: '07309 878-1800',
  ...(lat ? { lat, lng } : {}), hours: H(winter), ...(summer ? { alt_hours: S(summer) } : {}), ...r8(site), ...extra,
});
const gem = (city, site, address, lat, lng, op, hours, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, operator: op, address, lat, lng, hours: H(hours),
  notes: [`Für den Wertstoffhof ist die ${op} zuständig.`], ...extra,
});
export default [
  awb('Altenstadt', 'hammerschmiede', 'Hammerschmiede 1, 89281 Altenstadt', 48.1840666, 10.1065043, 'di 14:00-18:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00'),
  awb('Kellmünz a.d. Iller', 'weiherstrasse', 'Weiherstraße 15, 89293 Kellmünz a.d. Iller', 48.1250307, 10.1198592, 'mo 16:00-17:00; sa 13:00-15:00', 'mo 16:00-18:00; sa 13:00-15:00'),
  awb('Osterberg', 'babenhauser-strasse', 'Babenhauser Straße, 89296 Osterberg', 48.1481912, 10.1745559, 'do 16:00-17:00; sa 13:00-15:00', 'do 16:00-18:00; sa 13:00-15:00'),
  awb('Buch', 'werkstrasse', 'Werkstraße 4, 89290 Buch', 48.2232843, 10.1710666, 'di 09:00-12:00; do-fr 14:00-18:00; sa 09:00-12:00'),
  awb('Illertissen', 'au', 'Stockäcker 2, 89257 Illertissen', 48.232792, 10.0778519, 'di 10:00-18:00; mi-do 14:00-18:00; fr 10:00-18:00; sa 09:00-16:00', null, { district: 'Au' }),
  awb('Oberroth', 'dattenhauser-strasse', 'Dattenhauser Straße 39, 89294 Oberroth', 48.1746398, 10.1858514, 'mo 16:00-17:00; sa 13:00-15:00', 'mo 16:00-18:00; sa 13:00-15:00'),
  awb('Pfaffenhofen a.d. Roth', 'berg', 'Nersinger Straße, 89284 Pfaffenhofen a.d. Roth', 48.3622966, 10.1577746, 'di 14:00-18:00; do 09:00-12:00; fr 14:00-18:00; sa 09:00-12:00', null, { district: 'Berg' }),
  awb('Holzheim', 'kirchstrasse', 'Kirchstraße 37, 89291 Holzheim', 48.3852125, 10.1050114, 'mo 16:00-17:00; mi 16:00-17:00; sa 09:00-12:00', 'mo 16:00-18:00; mi 16:00-18:00; sa 09:00-12:00'),
  awb('Roggenburg', 'biberach', 'Rosenbergweg 100, 89297 Roggenburg', null, null, 'mo 16:00-17:00; mi 14:00-17:00; fr 09:00-12:00; sa 13:00-16:00', 'mo 16:00-18:00; mi 14:00-18:00; fr 09:00-12:00; sa 13:00-16:00', { district: 'Biberach' }),
  awb('Unterroth', 'bergenstetter-weg', 'Bergenstetter Weg 2, 89299 Unterroth', 48.1947566, 10.1697446, 'do 16:00-17:00; sa 13:00-15:00', 'do 16:00-18:00; sa 13:00-15:00'),
  awb('Weißenhorn', 'memminger-strasse', 'Memminger Straße, 89264 Weißenhorn', 48.2877845, 10.162496, 'di 14:00-18:00; mi 09:00-12:00; do-fr 14:00-18:00; sa 09:00-12:00'),
  awb('Weißenhorn', 'eww', 'Daimlerstraße 36, 89264 Weißenhorn', 48.3004391, 10.1344192, 'mo-fr 09:00-17:00; sa 09:00-13:00', null, {
    name: 'Entsorgungs- und Wertstoffzentrum Weißenhorn (EWW)',
    hours_note: 'Öffnungszeiten ab Januar 2027 (durchgehend). Bis 31.12.2026: Mo–Fr 8:00–12:00 und 13:00–17:00 Uhr, Sa 9:00–13:00 Uhr. Anliefern und Abladen muss bis zum Ende der Öffnungszeit abgeschlossen sein.',
    source_url: PM,
    access: 'Nur Privatpersonen und Kleingewerbebetriebe aus dem Landkreis Neu-Ulm; Fahrzeuge bis 7,5 t, die nicht hydraulisch abkippen können. Abfälle selbst entladen.',
    accepts: A({ restafval: 'bis 40 kg pauschal € 7,36; darüber € 0,184 pro kg', 'grof-restafval': 'Kantenlänge max. 2,50 m; bis 40 kg pauschal € 7,36; darüber € 0,184 pro kg',
      'c-hout': 'bis 40 kg pauschal € 7,36; darüber € 0,184 pro kg', hout: 'Altholz A I–A III zerlegt; bis 40 kg pauschal € 2,40; darüber € 0,06 pro kg',
      vlakglas: 'auch Rollläden; bis 40 kg pauschal € 4,04; darüber € 0,101 pro kg', papier: 'bis max. 1 m³ kostenfrei', batterijen: 'auch Autobatterien; Pole von Lithiumbatterien abkleben',
      lampen: 'Leuchtstoffröhren', elektrisch: 'Klein- und Großgeräte, kostenfrei', metaal: 'Schrott und Aluminium, kostenfrei', glas: 'Altglas-Flaschen', textiel: '', pmd: '', cartridges: '', cd: 'ohne Hüllen',
      puin: 'max. 70 Liter', kca: 'nur am 2. Freitag im Monat, 13:00–16:30 Uhr' }),
    not_accepted: ['tuinafval', 'banden'], accepts_source_url: page('entsorgungs-wertstoffzentrum-weissenhorn'),
    fees: [
      { item: 'Hausmüll, Sperrmüll, Dispersionsfarben, Altholz A IV', price: 'bis 40 kg pauschal € 7,36; darüber € 0,184 pro kg' },
      { item: 'Altholz A I–A III', price: 'bis 40 kg pauschal € 2,40; darüber € 0,06 pro kg' },
      { item: 'Flachglas und Rollläden', price: 'bis 40 kg pauschal € 4,04; darüber € 0,101 pro kg' },
      { item: 'Wertstoffe (bis max. 1 m³)', price: 'kostenfrei' },
    ],
    fees_source_url: page('entsorgungs-wertstoffzentrum-weissenhorn'),
    payment: 'Gebühren bis € 100 bar oder mit EC-Karte; keine Rechnung unter € 100.',
    limits: 'Wertstoffe max. 1 m³; Sperrmüll-Kantenlänge max. 2,50 m; Fahrzeuge bis 7,5 t.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: PM,
    hazardous: true, verify: undefined, none: ['holidays'] }),
  gem('Bellenberg', 'tiefenbacher-strasse', 'Tiefenbacher Straße, Bellenberg', 48.2531793, 10.1056319, 'Gemeinde Bellenberg', 'mi 14:00-16:00; sa 10:00-14:00',
    { alt_hours: [{ label: 'Sommer (15. März bis 14. November)', hours: H('mi 15:00-17:00; fr 15:00-18:00; sa 10:00-14:00'), period: { from: '03-15', to: '11-14' } }] }),
  gem('Elchingen', 'staatsstrasse', 'Staatsstraße 2021, Elchingen', 48.4455832, 10.0945073, 'Gemeinde Elchingen', 'mo-di 15:30-16:30; mi 11:00-12:00,15:30-16:30; do 15:30-16:30; sa 09:00-13:00',
    { source_url: 'https://www.elchingen.de/index.php?id=93', phone: '07308 919313',
      accepts: A({ papier: 'Pappe und Kartonagen', metaal: 'Eisen, Stahl, NE-Metalle', elektrisch: 'Groß-, Klein- und Bildschirmgeräte', 'koel-vries': '',
        batterijen: 'Lithiumbatterien nur bis 500 g, Pole abkleben', lampen: 'Leuchtstoff- und Neonröhren; keine Glühbirnen', puin: 'bis 1/4 m³; auch Rigips ohne Anhaftungen, Fensterglas',
        frituurvet: '', hout: 'unbehandeltes Altholz aus dem Innenbereich (Möbel zerlegt, Paletten, Türen ohne Glas)', gft: 'in haushaltsüblichen Mengen',
        'harde-kunststof': 'PE/PP-Nichtverpackungen, nur mit Zustimmung des Personals', tuinafval: 'bis 1 m³ kostenlos' }),
      not_accepted: ['c-hout', 'asbest'], accepts_source_url: 'https://www.elchingen.de/index.php?id=93',
      fees: [{ item: 'Gartenabfälle bis 1 m³', price: 'kostenlos' }], fees_source_url: 'https://www.elchingen.de/index.php?id=93',
      limits: 'Bauschutt bis 1/4 m³; Gartenabfälle bis 1 m³ kostenlos; Lithiumbatterien bis 500 g; sonst haushaltsübliche Mengen.',
      checked_at: '2026-12-18', alt_hours: [{ label: 'Sommer (April bis Oktober)', hours: H('mo-di 15:30-16:30; mi 11:00-12:00,15:30-18:30; do 15:30-16:30; sa 09:00-15:00'), period: { from: '04-01', to: '10-31' } }] }),
  gem('Nersingen', 'buergermeister-seissler-strasse', 'Bürgermeister-Seißler-Str., Nersingen', 48.4153472, 10.15585, 'Gemeinde Nersingen', 'di 10:00-12:00,16:00-18:00; fr 14:00-18:00; sa 10:00-15:00', {
    accepts: A({ hout: 'Altholz Klasse I–III kostenlos', altolie: 'Mineralöl bis ca. 5 Liter; auch ölhaltige Putzlappen, Ölfilter, Ölbinder',
      batterijen: 'Trockenbatterien, abgeklebt, max. 500 g je Stück', puin: 'mineralisch, bis 0,5 m³', elektrisch: 'Groß- und Kleingeräte', 'koel-vries': '',
      frituurvet: 'ohne Verpackung', papier: 'Kartonagen in haushaltsüblichen Mengen', 'harde-kunststof': 'PE/PP-Nichtverpackungen',
      lampen: 'Neonröhren und Sparlampen in haushaltsüblichen Mengen', metaal: '', cartridges: '', cd: '' }),
    not_accepted: ['c-hout'], accepts_source_url: 'https://www.nersingen.de/wir-fuer-sie/umwelt-energie-versorgung-entsorgung/abfall-wertstoffentsorgung/abfall-und-wertstoffentsorgung.html',
    limits: 'Bauschutt bis 0,5 m³; Altöl bis ca. 5 Liter; Batterien max. 500 g; sonst haushaltsübliche Mengen. E-Bike-Akkus werden nicht angenommen.',
    checked_at: '2026-12-18' }),
  gem('Neu-Ulm', 'breitenhof', 'Breitenhofstraße 166, Neu-Ulm', 48.388348, 10.0473019, 'Stadt Neu-Ulm', 'di-fr 09:00-12:30,13:30-17:30; sa 09:00-17:30',
    { district: 'Breitenhof', hours_note: 'Die Entsorgung muss innerhalb der Öffnungszeiten beendet sein.',
      source_url: NU, phone: '0731 7050-6601',
      accepts: A({ textiel: 'auch saubere Federbetten, Bettwäsche, Handtücher und paarweise gebündelte Schuhe; keine Lumpen oder Stoffreste',
        altolie: 'Mineralöl bis max. 10 Liter; auch Ölbinder, ölhaltige Lappen und Ölfilter', batterijen: 'Trockenbatterien, keine Fahrzeugbatterien',
        puin: 'mineralisch (Beton, Ziegel, Keramik, Fensterglas), zusammen max. 150 Liter pro Tag', gips: 'Gips und Gipskarton getrennt vom übrigen Bauschutt, in die Bauschuttmenge eingerechnet',
        cd: 'ohne Hülle', elektrisch: 'max. 5 Großgeräte, größere Mengen nach Absprache', 'koel-vries': '', zonnepanelen: 'bis 3 Module',
        lampen: 'Energiesparlampen und Neonröhren, max. 25 Stück', tuinafval: 'Rasenschnitt, holzige Gartenabfälle, Fallobst', glas: 'nach Farben sortiert',
        'harde-kunststof': 'nur PE, PP und PS nach Zustimmung des Personals', papier: 'auch Pappe und Kartonagen', metaal: '',
        frituurvet: 'Speise-Altfett ohne Verpackung, bis max. 30 Liter', 'grof-restafval': 'gebührenpflichtig; keine Renovierungs- und Abbruchabfälle, keine Tapeten' }),
      not_accepted: ['restafval'], accepts_source_url: NU,
      fees: [{ item: 'Sperrmüll bis 0,25 m³', price: '€ 4,00' }, { item: 'Sperrmüll über 0,25 bis 0,5 m³', price: '€ 8,00' },
        { item: 'Sperrmüll über 0,5 m³', price: '€ 16,00 je angefangenen m³' }], fees_source_url: NU,
      limits: 'Bauschutt max. 150 Liter pro Tag (bei größeren Mengen wird nichts angenommen); max. 5 Elektrogroßgeräte, 3 PV-Module, 25 Lampen, 10 Liter Altöl, 30 Liter Altfett.',
      access: 'Nur für Bürgerinnen und Bürger der Stadt Neu-Ulm; Ausweis oder Adressnachweis (kein Führerschein) bereithalten. Wer als Nicht-Neu-Ulmer Abfälle aus Neu-Ulm bringt, braucht einen unterschriebenen Anlieferungsschein.',
      exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-09': '12:30', '2027-03-27': 0, '2027-06-25': 0, '2027-12-24': 0, '2027-12-31': 0 }),
      hazardous: false, none: ['payment', 'holidays'], checked_at: '2026-12-18' }),
  gem('Senden', 'grundweg', 'Grundweg, Senden', 48.3276941, 10.0813502, 'Stadt Senden', 'mo 17:00-19:00; mi 17:00-20:00; fr 15:00-18:00; sa 10:00-15:00',
    { source_url: 'https://www.stadt-senden.de/rathaus-service/umwelt-recycling/wertstoffhof-sammelstellen', phone: '07307 945-0',
      accepts: A({ puin: 'max. 60 Liter pro Anlieferung und Tag', hout: 'max. 1,0 m³', 'harde-kunststof': 'stoffgleiche Nichtverpackungen (Wannen, Eimer, Gartenmöbel), kostenlos' }),
      not_accepted: ['altolie'], accepts_source_url: 'https://www.stadt-senden.de/rathaus-service/umwelt-recycling/wertstoffhof-sammelstellen',
      limits: 'Bauschutt max. 60 Liter pro Anlieferung/Tag; Holz max. 1,0 m³.',
      access: 'Nur für Sendener Bürgerinnen und Bürger (Personalausweis). Gewerbetreibende und Auswärtige nur ausnahmsweise bei Eigentum im Stadtgebiet, mit ausgefülltem Anlieferungsschein und Nachweis.',
      checked_at: '2026-12-18', alt_hours: [{ label: 'Sommer (Mai bis September)', hours: H('mo 17:00-19:00; mi 17:00-20:00; fr 15:00-18:00; sa 10:00-18:00'), period: { from: '05-01', to: '09-30' } }] }),
  gem('Vöhringen', 'birkach', 'Birkach 1, Vöhringen', 48.2953836, 10.0857479, 'Stadt Vöhringen', 'di 09:00-13:00; do-fr 13:00-16:00; sa 09:00-15:00',
    { alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('di 09:00-13:00; do-fr 13:00-17:00; sa 09:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
];
