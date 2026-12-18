import { H, L, A } from '../lib.mjs';
// Landkreis Haßberge: Wertstoffhöfe of the Abfallwirtschaftsbetrieb des Landkreises Haßberge (awhas.de),
// plus the Kreisabfallzentrum Wonfurt. "Sommerzeit"/"Winterzeit" on the page = clock-change based.
const src = 'https://www.awhas.de/privathaushalte/wertstoffhoefe-umweltbewusst-handeln.html';
const brosch = 'https://awhas.de/fileadmin/pdf/2027/awhas_broschuere_final.pdf';
const OP = 'Abfallwirtschaftsbetrieb des Landkreises Haßberge';
const FEES = [
  { item: 'Wertstoffe (Papier, Metall, Elektrogeräte, Verpackungen, Altkleider u. a.)', price: 'kostenlos' },
  { item: 'Restsperrmüll und Sperrmüll-Altholz (zusammen max. 1 m³)', price: 'kostenlos' },
  { item: 'Grüngut (erster ½ m³ je Privatanlieferung frei)', price: 'darüber € 1,50 je ¼ m³' },
  { item: 'Bauschutt verwertbar (max. ½ m³)', price: '€ 1,50 brutto je angefangene 10 Liter' },
  { item: 'Bauschutt unverwertbar / Gips (max. ½ m³)', price: '€ 1,50 je angefangene 10 Liter' },
  { item: 'Altholz aus dem Hausinnenbereich (max. ½ m³)', price: '€ 1,00 je angefangene 60 Liter' },
  { item: 'Weißglas/Flachglas, Gipskarton', price: '€ 0,50 je angefangene 10 Liter' },
];
// Broschüre 2027 "Unser Wertstoffhofsystem"; Grüngut nicht in Burgpreppach, Ermershausen, Maroldsweisach, Pfarrweisach, Untermerzbach, Zeil a. Main.
const NOGRUEN = ['Burgpreppach', 'Ermershausen', 'Maroldsweisach', 'Pfarrweisach', 'Untermerzbach', 'Zeil am Main'];
const ACC = {
  frituurvet: 'Speiseöl, Bratfett', hout: 'Sperrmüll-Altholz und Holz aus dem Hausinnenbereich (max. ½ m³)', textiel: 'Altkleider', metaal: 'Altmetall, Sperrmüllschrott, Aluminium, Kabelabfälle',
  papier: '', banden: 'Pkw- und Motorradreifen', puin: 'max. ½ m³, € 1,50 je 10 Liter', gips: 'Gipskarton sortenrein; Gips als Bauschutt unverwertbar', cd: 'ohne Hüllen', cartridges: 'Druckerpatronen, Toner',
  elektrisch: 'Akkus vorher entnehmen', 'koel-vries': '', batterijen: 'Haushaltsbatterien, Akkus', lampen: '', 'grof-restafval': 'Restsperrmüll (zusammen mit Altholz max. 1 m³)',
  pmd: 'nur in transparenten Säcken', piepschuim: 'Styropor-Formteile', folie: 'Kunststofffolien (Verpackungen)', vlakglas: 'Weißglas/Flachglas, € 0,50 je 10 Liter',
};
const acc = (city) => A({ ...ACC, ...(NOGRUEN.includes(city) ? {} : { tuinafval: 'erster ½ m³ frei, max. 1 m³ je Öffnungstag' }) });
const NA = ['restafval', 'asbest', 'mineralwolle', 'c-hout', 'bouw-sloopafval'];
const WINTER = (spec) => [{ label: 'Winterzeit', hours: H(spec), period: { wintertime: true, offset_days: 0 } }];
const w = (city, address, summer, winter, extra = {}) => L({
  kreis: '09674', city, site: 'wertstoffhof', name: `Wertstoffhof ${city}`, operator: OP, address,
  hours: H(summer), ...(winter ? { alt_hours: WINTER(winter) } : {}),
  appointment: 'none', fees: FEES, fees_source_url: brosch, accepts: acc(city), accepts_source_url: brosch,
  not_accepted: NOGRUEN.includes(city) ? [...NA, 'tuinafval'] : NA, phone: '09521 27-712',
  access: 'Für Privathaushalte; Gewerbe nur Verpackungen, sonst nach Rücksprache mit der Abfallberatung.',
  limits: 'Nur haushaltsübliche Mengen; Bauschutt, Gipskarton und Altholz je max. ½ m³; Restsperrmüll und Altholz zusammen max. 1 m³; Grüngut max. 1 m³ je Öffnungstag.',
  none: ['payment', 'exceptions', 'holidays'],
  notes: ['Verpackungen nur in transparenten Säcken.', 'Entnehmbare Akkus vor der Abgabe aus Elektrogeräten entfernen und dem Personal geben.'],
  source_url: src, checked_at: '2026-12-18', ...extra,
});
export default [
  w('Aidhausen', 'Frankenstraße 2, 97491 Aidhausen', 'fr 15:30-16:30; sa 10:00-12:00'),
  w('Breitbrunn', 'Siedlungsstraße 16 a, 96151 Breitbrunn', 'do 16:00-18:00; sa 10:00-12:00', 'do 14:30-16:30; sa 10:00-12:00'),
  w('Bundorf', 'Am Sonnenhügel 11, 97494 Bundorf', 'mi 17:30-18:30; sa 09:00-12:30', 'sa 09:00-12:30',
    { hours_note: 'Mittwochs nur in der Sommerzeit geöffnet.' }),
  w('Burgpreppach', 'Fußenburg 24, 97496 Burgpreppach', 'di 17:00-18:00; sa 10:00-12:00', 'di 15:30-16:30; sa 10:00-12:00'),
  w('Ebelsbach', 'Bahnhofstraße 1, 97500 Ebelsbach', 'fr 15:00-17:00; sa 08:30-11:30', 'fr 14:30-16:30; sa 08:30-11:30'),
  w('Ebern', 'Rudolf-Diesel-Straße 7, 96106 Ebern', 'mi,fr 15:30-18:00; sa 09:00-12:00', 'mi,fr 14:00-16:30; sa 09:00-12:00',
    { hours_note: 'Mobile Problemmüllsammlung März bis Oktober jeden 3. Mittwoch im Monat.' }),
  w('Eltmann', 'Bamberger Straße 23, 97483 Eltmann', 'di,do 15:30-17:00; sa 09:00-12:00', 'di,do 15:00-16:30; sa 09:00-12:00'),
  w('Ermershausen', 'Fresengasse 11, 96126 Ermershausen', 'fr 16:00-18:00', 'fr 14:30-16:30'),
  w('Gädheim', 'An der B 26 Hs.Nr. 16, 97503 Gädheim', 'di,fr 16:00-18:00', 'di,fr 14:30-16:30'),
  w('Haßfurt', 'Am Poldergraben 5, 97437 Haßfurt', 'mi,fr 15:00-17:00; sa 09:00-14:00', 'mi,fr 14:30-16:30; sa 09:00-14:00'),
  w('Hofheim i. Ufr.', 'Mühlweg 3 d, 97461 Hofheim i. Ufr.', 'mi 16:00-18:00; sa 09:00-13:00', 'mi 14:30-16:30; sa 09:00-13:00',
    { hours_note: 'Mobile Problemmüllsammlung März bis Oktober jeden 1. Mittwoch im Monat.' }),
  w('Kirchlauter', 'An der Staatsstraße 2281 Richtung Kottendorf (nach 100 m links), Kirchlauter', 'di,fr 16:00-18:00', 'di,fr 14:30-16:30'),
  w('Knetzgau', 'Hauptstraße 82 a, 97478 Knetzgau', 'di,fr 15:30-17:00; sa 09:00-13:00', 'di,fr 15:00-16:30; sa 09:00-13:00'),
  w('Königsberg i. Bay.', 'Hellinger Straße 8, 97486 Königsberg i. Bay.', 'do 11:00-13:00; sa 09:00-12:00', null,
    { notes: ['Verpackungen nur in transparenten Säcken.', 'Grüngut auch in größeren Mengen.'] }),
  w('Maroldsweisach', 'Zur Weisach 4, 96126 Maroldsweisach', 'mi 16:00-18:00; sa 09:00-12:00', 'mi 14:30-16:30; sa 09:00-12:00'),
  w('Oberaurach', 'Röthweg 7, 97514 Oberaurach', 'do 16:30-18:00; sa 09:00-12:30', 'do 15:00-16:30; sa 09:00-12:30'),
  w('Pfarrweisach', 'Hauptstraße 34, 96176 Pfarrweisach', 'do 17:00-18:00; sa 09:00-12:00', 'do 15:30-16:30; sa 09:00-12:00'),
  w('Rauhenebrach', 'Hauptstraße 34, 96181 Rauhenebrach-Untersteinbach', 'di 17:00-18:30; sa 08:30-12:00', 'di 15:00-16:30; sa 08:30-12:00', { district: 'Untersteinbach' }),
  w('Rentweinsdorf', 'Seestraße 5, 96184 Rentweinsdorf', 'fr 16:00-18:00; sa 13:30-15:30', 'fr 14:30-16:30; sa 13:30-15:30'),
  w('Riedbach', 'Untere Dorfstraße 23, 97519 Riedbach-Kleinsteinach', 'mi 15:30-16:30; sa 10:00-12:00', null, { district: 'Kleinsteinach' }),
  w('Sand am Main', 'Obere Länge 14 a, 97522 Sand am Main', 'do 16:00-18:00; sa 09:00-12:00', 'do 14:30-16:30; sa 09:00-12:00'),
  w('Stettfeld', 'Am Toracker 5, 96188 Stettfeld', 'sa 09:00-12:00'),
  w('Theres', 'An den Beuten 4, 97531 Theres', 'mi 16:00-18:00; sa 09:00-12:00', 'mi 14:30-16:30; sa 09:00-12:00'),
  w('Untermerzbach', 'Neubaustraße 11 a, 96190 Untermerzbach', 'fr 15:00-17:00; sa 10:00-12:00', 'fr 14:30-16:30; sa 10:00-12:00'),
  w('Zeil am Main', 'Untere Straße 5, 97475 Zeil am Main', 'mi 15:00-18:00; sa 09:00-12:00', 'mi 13:00-16:00; sa 09:00-12:00'),
  L({
    kreis: '09674', city: 'Wonfurt', site: 'kreisabfallzentrum', name: 'Kreisabfallzentrum Wonfurt', operator: OP,
    address: 'An der Staatsstraße 2275 Hs.Nr. 1, 97539 Wonfurt', phone: '09521 27-142', appointment: 'none',
    hours: H('mo-mi,fr 08:00-12:00,12:45-16:00; do 08:00-12:00,12:45-17:30; sa 08:00-12:00'),
    alt_hours: WINTER('mo-fr 08:00-12:00,12:45-16:00; sa 09:00-12:00'),
    hours_note: 'Samstags nur der Wertstoffhof geöffnet, keine Annahme von Abfällen, die verwogen werden müssen. Problemmüll nur Donnerstag und Freitag (bis 16 Uhr).',
    hazardous: true,
    fees: [...FEES, { item: 'Grüngut am Kreisabfallzentrum', price: 'bis ½ m³ frei, bis 1 m³ € 3,00, darüber nach Gewicht € 60,00 /t (mind. € 5,00)' },
      { item: 'Bau- und Sanierungsabfälle, Holz aus dem Außenbereich, Asbestzement, KMF, Restmüll', price: 'kostenpflichtig (Preise nicht in der Broschüre)' }],
    fees_source_url: brosch, accepts_source_url: brosch, access: 'Privathaushalte und Gewerbe.',
    accepts: A({ ...ACC, tuinafval: 'auch größere Mengen', 'c-hout': 'Holz aus dem Außenbereich, kostenpflichtig', 'bouw-sloopafval': 'Baustellenabfälle, kostenpflichtig', asbest: 'Asbestzement staubdicht verpackt', mineralwolle: 'staubdicht verpackt', restafval: 'kostenpflichtig', kca: 'Problemmüll Do und Fr', dakleer: 'Bitumenplatten als Baustellenabfall' }),
    limits: 'Bau- und Sanierungsabfälle, Asbest und KMF ohne Mengengrenze; Bauschutt max. ½ m³. Samstags keine Abfälle, die verwogen werden müssen.',
    none: ['payment', 'exceptions', 'holidays'],
    notes: ['Kreisabfallzentrum mit Wertstoffhof: hier auch Bau- und Sanierungsabfälle, Asbestzement, KMF, Altfenster und Holz in größeren Mengen gegen Gebühr.', 'Grüngut auch in größeren Mengen.'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
