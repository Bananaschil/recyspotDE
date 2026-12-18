import { H, X, L, R, A } from '../lib.mjs';
// Landkreis Darmstadt-Dieburg (06432): Wertstoffhöfe der Städte und Gemeinden as listed by the ZAW (Zweckverband Abfall- und
// Wertstoffeinsammlung). Hours/addresses/coordinates from the ZAW location map (MyMüll embed on zaw-online.de), fees from the ZAW page.
const src = 'https://www.zaw-online.de/wertstoffhoefe/';
const common = {
  kreis: '06432', appointment: 'none', source_url: src, fees_source_url: src,
  limits: 'Max. 1,6 m³ aus dem privaten Bereich pro Anlieferung.',
  fees: [
    { item: 'Hausmüllähnliche Abfälle, brennbar', price: '6,50 € pro 100 l' },
    { item: 'Bauabfall sperrig, überlang, Gipskartonplatten', price: '8,50 € pro 100 l' },
    { item: 'Bauabfall gemischt, mineralisch, Flachglas', price: '17,50 € pro 100 l' },
    { item: 'Bauschutt, schwer', price: '6,50 € pro 100 l' },
    { item: 'Bauschuttgemische aus leichten Baumaterialien', price: '8,50 € pro 100 l' },
    { item: 'Altholz unbehandelt / leicht behandelt', price: '3,00 € pro 100 l' },
    { item: 'Altholz stark behandelt, imprägniert', price: '5,00 € pro 100 l' },
    { item: 'Eisenschrott', price: 'kostenlos' },
    { item: 'Elektrokleingeräte', price: 'kostenlos' },
  ],
  notes: ['Mindestgebühr je Anlieferung 1,00 €.'],
  access: 'Nur Kleinmengen aus dem privaten Bereich (Renovierungs- und Bauabfälle).',
  none: ['payment', 'holidays', 'exceptions'], checked_at: '2026-12-18',
};
const acc = { restafval: '6,50 € pro 100 l (hausmüllähnlich, brennbar)', 'bouw-sloopafval': '8,50 € pro 100 l (sperrig, überlang); 17,50 € pro 100 l (gemischt, mineralisch)', gips: '8,50 € pro 100 l (Gipskartonplatten)',
  vlakglas: '17,50 € pro 100 l', puin: '6,50 € pro 100 l (schwer); 8,50 € pro 100 l (leichte Baumaterialien)', hout: '3,00 € pro 100 l (unbehandelt / leicht behandelt)', 'c-hout': '5,00 € pro 100 l (stark behandelt, imprägniert)', metaal: 'kostenlos (Eisenschrott)' };
const hof = (r) => {
  const n = (r.notes || []).join(' ');
  const papier = n.includes("Papier/Kartonagen kostenlos") ? { papier: 'kostenlos' } : n.includes("Papier/Kartonagen gegen Gebühr") ? { papier: 'gebührenpflichtig' } : {};
  const elektro = /Eppertshausen/.test(r.name) ? {} : { elektrisch: 'kostenlos (Kleingeräte)' };
  const kuehl = r.site === 'loeserbecken' ? { 'koel-vries': '' } : {};
  return L({ ...common, accepts: A({ ...acc, ...papier, ...elektro, ...kuehl }), ...(r.site === 'loeserbecken' ? {} : { not_accepted: ['koel-vries'] }), ...r, notes: [...common.notes, ...(r.notes || [])] });
};
const yr = (from, to, label, hours) => [{ label, hours: H(hours), period: { from, to } }];
export default [
  hof({ city: 'Alsbach-Hähnlein', site: 'winczy', name: 'Wertstoffhof Winczy', operator: 'Fa. Johann Winczy', address: 'An der Quelllache 18, Alsbach-Hähnlein',
    phone: '06257 9994452', hours: H('fr 13:30-16:30'), rules: [R('sa 08:00-12:00', { nth: [1] })], hours_note: 'Zusätzlich jeden 1. Samstag im Monat 8:00-12:00 Uhr.',
    notes: ['Wertstoffhof für Alsbach-Hähnlein, Bickenbach und Seeheim-Jugenheim.', 'Papier/Kartonagen kostenlos.'], lat: 49.732493, lng: 8.589213 }),
  hof({ city: 'Babenhausen', site: 'bauhof', name: 'Wertstoffhof Babenhausen (Städtischer Bauhof)', operator: 'Stadt Babenhausen', address: 'Langenbrücker Weg 6, Babenhausen',
    location_hint: 'Einfahrt über Kornfurter Weg (ausgeschildert).', phone: '06073 602-920',
    hours: H('do 13:00-16:00; sa 09:00-14:00'), alt_hours: yr('04-01', '10-31', 'April bis Oktober', 'do 13:00-17:00; sa 09:00-14:00'),
    notes: ['Papier/Kartonagen kostenlos.'], lat: 49.9604857, lng: 8.9459615 }),
  hof({ city: 'Groß-Umstadt', district: 'Semd', site: 'semd', name: 'Wertstoffhof Semd', operator: 'Städte Dieburg und Groß-Umstadt, Gemeinde Otzberg', address: 'Dieburger Str. (außerhalb, B 45), 64823 Groß-Umstadt',
    phone: '06078 9307284', hours: H('di-fr 08:00-12:00,13:00-16:30'),
    alt_hours: yr('03-01', '11-30', 'März bis November', 'di-fr 08:00-12:00,13:00-16:30; sa 08:00-13:00'),
    notes: ['Wertstoffhof für Dieburg, Groß-Umstadt und Otzberg.', 'Papier/Kartonagen kostenlos.'], lat: 49.8851485, lng: 8.8738780 }),
  hof({ city: 'Münster (Hessen)', site: 'deponie', name: 'Wertstoffhof Eppertshausen/Münster (Deponiegelände)', operator: 'Gemeinden Münster und Eppertshausen', address: 'Deponiegelände, Verlängerung des Werlacher Weges, Münster',
    location_hint: 'Ca. 1 km außerhalb von Münster in der Verlängerung des Werlacher Weges.',
    access: 'Nur für Einwohner von Münster (einschließlich Ortsteile) und Eppertshausen.',
    phone: '06071 3002-212', hours: H('sa 08:00-14:00'), hours_note: 'Jeden Samstag außer an Feiertagen.',
    exceptions: X({ '2026-12-26': 0 }), exceptions_source_url: 'https://www.muenster-hessen.de/de/buerger-verwaltung/verwaltung/abfall',
    notes: ['Für Eppertshausen und Münster. Elektrokleingeräte nehmen hier die Bauhöfe Münster und Eppertshausen an.', 'Nur Gegenstände bis max. 60 x 20 cm Kantenlänge.'],
    lat: 49.9385182, lng: 8.8687349, source_url: 'https://www.muenster-hessen.de/de/buerger-verwaltung/verwaltung/abfall', checked_at: '2026-12-18',
    verify: '[quelle] Keine Straße mit Hausnummer auf einer offiziellen Seite; Gemeinde nennt nur „ca. 1 km außerhalb, Verlängerung des Werlacher Weges“.' }),
  hof({ city: 'Erzhausen', site: 'bauhof', name: 'Wertstoffhof Erzhausen (Bauhof)', operator: 'Gemeinde Erzhausen', address: 'Hauptstr. 101, Erzhausen', phone: '06150 976738',
    hours: H('mi 13:00-18:00; sa 09:00-14:00'),
    alt_hours: [{ label: 'Winterzeit', hours: H('mi 14:30-18:00; sa 09:00-14:00'), period: { wintertime: true, offset_days: 0 } }],
    hours_note: 'Vom 15.12. bis 14.02. mittwochs geschlossen; am Ostersamstag und zwischen Weihnachten und Neujahr geschlossen.',
    exceptions: X({ '2026-12-26': 0, '2026-12-30': 0 }), exceptions_source_url: src,
    notes: ['Papier/Kartonagen gegen Gebühr.'], lat: 49.9539253, lng: 8.6215485 }),
  hof({ city: 'Roßdorf', site: 'korb', name: 'Wertstoffhof Korb', operator: 'Fa. Korb', address: 'Industriestr. 28, Roßdorf', phone: '06154 5899968',
    hours: H('mo-fr 08:00-16:00; sa 08:00-14:00'), notes: ['Wertstoffhof für Fischbachtal, Groß-Bieberau, Reinheim, Ober-Ramstadt und Roßdorf.', 'Papier/Kartonagen kostenlos.'],
    lat: 49.8673617, lng: 8.7415806 }),
  hof({ city: 'Griesheim', site: 'bauhof', name: 'Wertstoffhof Griesheim (Städtischer Bauhof)', operator: 'Stadt Griesheim', address: 'Raiffeisenstraße (Städtischer Bauhof), Griesheim', phone: '06155 701500',
    hours: H('mi,fr 09:30-11:30,13:00-16:00; sa 08:00-12:00'), notes: ['Papier/Kartonagen gegen Gebühr.'], lat: 49.8649909, lng: 8.5509309 }),
  hof({ city: 'Groß-Zimmern', site: 'klaeranlage', name: 'Wertstoffhof Groß-Zimmern (Bauhof an der Kläranlage)', operator: 'Gemeinde Groß-Zimmern', address: 'Dieburger Str. 133, Groß-Zimmern',
    phone: '06071 970232', hours: H(''), rules: [R('sa 08:30-12:30', { nth: [1, 3] }), R('mi 08:30-12:30', { nth: [2, 4] })],
    hours_note: 'Nur jeden 1. und 3. Samstag sowie jeden 2. und 4. Mittwoch im Monat, jeweils 8:30-12:30 Uhr.',
    notes: ['Papier/Kartonagen gegen Gebühr.'], lat: 49.8835811, lng: 8.8354311 }),
  hof({ city: 'Messel', site: 'bauhof', name: 'Wertstoffhof Messel (neuer Bauhof)', operator: 'Gemeinde Messel', address: 'Dieburger Weg 16, Messel', phone: '06159 71570',
    hours: H('sa 09:00-13:00'), hours_note: 'Die Öffnungszeiten können variieren; Details im Abfuhrkalender der Gemeinde Messel.', lat: 49.93776, lng: 8.74881 }),
  hof({ city: 'Modautal', district: 'Ernsthofen', site: 'ernsthofen', name: 'Wertstoffhof Modautal (Kläranlage Ernsthofen)', operator: 'Gemeinde Modautal', address: 'Kläranlage, Modautal-Ernsthofen',
    phone: '06254 930216', hours: H('sa 09:00-13:00'), notes: ['Papier/Kartonagen gegen Gebühr.'], lat: 49.7769485, lng: 8.7458585 }),
  hof({ city: 'Mühltal', district: 'Nieder-Ramstadt', site: 'bauhof', name: 'Wertstoffhof Mühltal (Bauhof Nieder-Ramstadt)', operator: 'Gemeinde Mühltal', address: 'Nieder-Beerbacher Str. 13-17, Mühltal',
    phone: '06151 141729', hours: H('sa 08:00-12:00'), notes: ['Papier/Kartonagen kostenlos.'], lat: 49.81935, lng: 8.69824 }),
  hof({ city: 'Pfungstadt', site: 'klaerwerk', name: 'Wertstoffhof Pfungstadt (Am Klärwerk)', operator: 'Stadt Pfungstadt', address: 'Breitwieserweg 8, Pfungstadt', phone: '06157 9881531',
    hours: H('mi 13:30-15:30; fr 13:00-15:00; sa 09:00-12:00'),
    alt_hours: yr('04-01', '10-31', 'April bis Oktober', 'mo 13:45-17:15; mi 13:30-15:30; fr 13:00-15:30; sa 08:00-12:00'),
    notes: ['Papier/Kartonagen kostenlos.'], lat: 49.7984224, lng: 8.591741 }),
  hof({ city: 'Schaafheim', district: 'Radheim', site: 'radheim', name: 'Recyclinghof Radheim', operator: 'Gemeinde Schaafheim', address: 'Kleinumstädter Straße, Schaafheim-Radheim',
    phone: '06073 741017', hours: H(''), alt_hours: yr('04-01', '11-30', 'April bis November', 'sa 09:00-13:00'),
    hours_note: 'Samstags 9:00-13:00 Uhr; Winterpause von Dezember bis März (2026: geöffnet vom 28.03. bis 21.11.).',
    lat: 49.8883059, lng: 9.0126551,
    source_url: 'https://www.schaafheim.de/rathaus-politik/aktuelles/buergermeister-informiert/buergermeister-informiert-2026/buergermeister-info-20260226/', checked_at: '2026-12-18' }),
  hof({ city: 'Schaafheim', site: 'industriegebiet-ost', name: 'Wertstoffhof Schaafheim', operator: 'Gemeinde Schaafheim', address: 'Industriegebiet Ost, Schaafheim', phone: '06073 741017',
    hours: H('sa 09:00-13:00'), exceptions: X({ '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.schaafheim.de/rathaus-politik/aktuelles/buergermeister-informiert/buergermeister-informiert-2026/buergermeister-info-20261029/',
    lat: 49.9251429, lng: 9.0153255 }),
  hof({ city: 'Weiterstadt', site: 'loeserbecken', name: 'Wertstoffhof Weiterstadt', operator: 'Stadt Weiterstadt', address: 'Vor den Löserbecken 22, 64331 Weiterstadt',
    location_hint: 'Nähe JVA Weiterstadt.', phone: '06150 12439', hours: H('mo 13:30-16:30; mi,fr 08:00-12:30,13:30-16:30'),
    alt_hours: yr('03-01', '11-30', 'März bis November', 'mo 13:30-16:30; mi,fr 08:00-12:30,13:30-16:30; sa 08:00-13:00'),
    notes: ['Einzige Annahmestelle im Landkreis für Kühl- und Klimageräte.', 'Papier/Kartonagen kostenlos.'], lat: 49.897952, lng: 8.566761 }),
];
