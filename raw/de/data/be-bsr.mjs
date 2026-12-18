import { H, L, X, A } from '../lib.mjs';
// Hours and coordinates: BSR's own location data behind the Recyclinghof finder (read in the browser, JS page).
const src = 'https://www.bsr.de/recyclinghoefe-berlin';
const fees = 'https://www.bsr.de/assets/downloads/gebuehren-recyclinghof-abfaelle-und-schadstoffannahme.pdf';
const rules = 'https://www.bsr.de/assets/downloads/BSR-annahmebedingungen-rc-hof.pdf';
const common = {
  kreis: '11000', city: 'Berlin', operator: 'Berliner Stadtreinigung (BSR)', appointment: 'none',
  access: 'Nur für Abfälle aus Berliner Privathaushalten, persönlich oder durch private Helfer angeliefert. Wer außerhalb Berlins wohnt, weist die Berliner Herkunft mit dem Personalausweis der Person nach, der der Abfall gehört. Kein Gewerbeabfall.',
  fees: [
    { item: 'Sperrmüll (inkl. Altholz, Metall, Hartkunststoffe), Elektrogeräte, Grünschnitt, Papier, Glas, Textilien', price: 'gebührenfrei' },
    { item: 'Hausmüll/Restabfall', price: '€ 3,00 pro angefangene 50 l (max. 500 l)' },
    { item: 'Fliesen, Ziegel, Keramik, mineralischer Bauschutt', price: '€ 4,00 pro angefangene 10 l' },
    { item: 'Altreifen', price: '€ 3,00 (bis 1 m) bzw. € 8,00 (über 1 m) pro Stück' },
    { item: 'Sanitärkeramik', price: '€ 6,00 pro Stück' },
  ],
  fees_source_url: fees,
  limits: 'Sperrmüll, Altholz, Metall und Hartkunststoffe zusammen max. 3 m³ pro Fahrzeug, keine Teilentladung; Baum- und Strauchschnitt max. 1 m³. Gemischte Bau- und Abbruchabfälle werden nicht angenommen.',
  notes: ['Schadstoffe nur an den Höfen mit Schadstoff-Annahme (Batterien, Leuchtmittel und Kfz-Batterien überall).'],
  phone: '030 7592-4900',
  rules_source_url: rules, source_url: src,
  accepts_source_url: fees,
  holidays: 'closed',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://www.bsr.de/presse/weihnachten-neujahr-2026-bsr-verschiebt-muellabfuhrtermine',
  none: ['payment'],
  checked_at: '2026-12-18',
};
// Gebührenliste (Kundeninformation Januar 2025), gilt für alle Recyclinghöfe.
const base = {
  'grof-restafval': 'gebührenfrei; zusammen mit Altholz, Metall und Hartkunststoffen max. 3 m³ pro Fahrzeug',
  hout: 'gebührenfrei (Sperrmüll-Kontingent)', metaal: 'gebührenfrei (Sperrmüll-Kontingent)', 'harde-kunststof': 'gebührenfrei (Sperrmüll-Kontingent)',
  restafval: '€ 3,00 pro angefangene 50 l, max. 500 l',
  puin: 'Fliesen, Ziegel, Keramik, mineralischer Bauschutt: € 4,00 pro angefangene 10 l',
  banden: '€ 3,00 (bis 1 m) bzw. € 8,00 (über 1 m) pro Stück',
  tuinafval: 'Baum- und Strauchschnitt gebührenfrei, max. 1 m³; volle BSR-Laubsäcke werden zurückgenommen',
  elektrisch: 'gebührenfrei', glas: 'gebührenfrei', papier: 'gebührenfrei', pmd: 'Verpackungen gebührenfrei',
  textiel: 'gebührenfrei, max. 1 m³', cd: 'gebührenfrei', cartridges: 'gebührenfrei', kurk: 'Naturkork gebührenfrei',
  batterijen: 'Haushalts- und Kfz-Batterien gebührenfrei', lampen: 'gebührenfrei',
};
// Schadstoffannahmestellen: bis 20 kg je Abfallart und Tag gebührenfrei; Dachpappe nur Brunsbütteler Damm, Gradestraße, Nordring.
const DACH = ['brunsbuetteler-damm', 'gradestrasse', 'nordring'];
const NOCH = ['gradestrasse', 'ostpreussendamm', 'hegauer-weg', 'lengeder-strasse', 'rahnsdorfer-strasse'];
const waste = (site, haz) => {
  const dach = DACH.includes(site);
  const extra = { ...(NOCH.includes(site) ? { kringloop: 'gut erhaltene Gebrauchtwaren für die NochMall' } : {}) };
  if (!haz) return { hazardous: false, accepts: A({ ...base, ...extra }),
    // Annahmebedingungen B.9/B.10 und A.4: keine Schadstoffe außer Batterien/Leuchtmitteln, keine Bau-/Abbruchabfälle, Propanflaschen, KMF.
    not_accepted: ['kca', 'altolie', 'asbest', 'dakleer', 'mineralwolle', 'gasflessen', 'bouw-sloopafval'] };
  return { hazardous: true, accepts: A({ ...base, ...extra,
    kca: 'bis 20 kg je Abfallart und Tag gebührenfrei, darüber Entgelt pro kg; max. 500 kg',
    altolie: 'bis 20 kg gebührenfrei, darüber € 1,30 pro kg',
    asbest: 'nur Asbestzement, max. 80 × 80 cm, in Folie verpackt; bis 20 kg gebührenfrei',
    ...(dach ? { dakleer: 'max. 100 × 80 cm, staubdicht in Folie verpackt; entgeltpflichtig ohne Freimenge' } : {}) }),
    not_accepted: ['mineralwolle', 'gasflessen', 'bouw-sloopafval', ...(dach ? [] : ['dakleer'])] };
};
const std = H('mo-mi 07:00-17:00; do 09:30-19:30; fr 07:00-17:00; sa 07:00-15:30');
const late = H('mo-fr 09:00-19:00; sa 07:00-14:30');
const hof = (site, title, address, district, lat, lng, hours = std, extra = {}) =>
  L({ ...common, district, site, name: `Recyclinghof ${title}`, address, hours, lat, lng, ...waste(site, extra.hazardous), ...extra });
export default [
  hof('ruppiner-chaussee', 'Ruppiner Chaussee', 'Ruppiner Chaussee 341 (Zufahrt über Am Dachsbau), 13503 Berlin', 'Reinickendorf', 52.621095, 13.235472, std, { notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.'] , verify: '[quelle] Gebrauchtwaren-Annahme: Hof-Finder (JS-Daten) nennt sie, die Textlisten auf bsr.de/recyclinghoefe-berlin und bsr.de/nochmall nennen diesen Hof nicht.' }),
  hof('brunsbuetteler-damm', 'Brunsbütteler Damm', 'Brunsbütteler Damm 47, 13581 Berlin', 'Spandau', 52.534001, 13.179359, std, { hazardous: true }),
  hof('berliner-strasse', 'Berliner Straße', 'Berliner Straße 110, 10713 Berlin', 'Charlottenburg-Wilmersdorf', 52.486285, 13.315145, late, { hours_note: 'Wegen Bauarbeiten vom 28.9. bis 08.12.2026 geschlossen.' }),
  hof('asgardstrasse', 'Asgardstraße', 'Asgardstraße 3, 13089 Berlin', 'Pankow', 52.580672, 13.4358179),
  hof('ostpreussendamm', 'Ostpreußendamm', 'Ostpreußendamm 1 (Zufahrt über Wiesenweg 5), 12207 Berlin', 'Steglitz-Zehlendorf', 52.440056, 13.326848, std, { notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.'] }),
  hof('rahnsdorfer-strasse', 'Rahnsdorfer Straße', 'Rahnsdorfer Straße 76, 12623 Berlin', 'Marzahn-Hellersdorf', 52.497963, 13.614384, std, { notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.'] }),
  hof('hegauer-weg', 'Hegauer Weg', 'Hegauer Weg 17, 14163 Berlin', 'Steglitz-Zehlendorf', 52.429453, 13.248029, std, { hazardous: true, notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.'] }),
  hof('fischerstrasse', 'Fischerstraße', 'Fischerstraße 16, 10317 Berlin', 'Lichtenberg', 52.497862, 13.491858),
  hof('gradestrasse', 'Plus Gradestraße', 'Gradestraße 73, 12347 Berlin', 'Neukölln', 52.45206, 13.428438, H('mo-sa 07:00-19:00'), { hazardous: true, payment: 'Bar oder Karte (laut Annahmebedingungen für die Samstags-Sperrmüllannahme 3 bis 5 m³)', none: [],
    notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.', 'Samstags Sperrmüll von 3 bis 5 m³ gegen € 180 möglich (Fahrzeuge bis 7,5 t).'],
  }),
  hof('lengeder-strasse', 'Lengeder Straße', 'Lengeder Straße 6-18, 13407 Berlin', 'Reinickendorf', 52.581536, 13.347314, std, { notes: [...common.notes, 'Annahme von Gebrauchtwaren für die NochMall.'] }),
  hof('ilsenburger-strasse', 'Ilsenburger Straße', 'Ilsenburger Straße 18-20, 10589 Berlin', 'Charlottenburg-Wilmersdorf', 52.527016, 13.310619),
  hof('nordring', 'Nordring', 'Nordring 5, 12681 Berlin', 'Marzahn-Hellersdorf', 52.562513, 13.548074, std, { hazardous: true }),
  hof('oberspreestrasse', 'Oberspreestraße', 'Oberspreestraße 109, 12555 Berlin', 'Treptow-Köpenick', 52.446156, 13.561788, std, { hazardous: true }),
  hof('behmstrasse', 'Behmstraße', 'Behmstraße 74, 10439 Berlin', 'Pankow', 52.55112, 13.402742, late, { hazardous: true }),
];
