import { H, X, L, A } from '../lib.mjs';
// Saarland Höfe NOT run by the EVS: ZKE Saarbrücken, EZV Völklingen, LAZ Lebach, Städte St. Ingbert, Merzig, St. Wendel.
const rng = (from, to) => {
  const o = {};
  for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = 0;
  return o;
};

// --- ZKE Saarbrücken (Landeshauptstadt), read 2026-12-07
const zke = 'https://www.zke-sb.de/abfall/entsorgungs_einrichtungen/wertstoffzentren';
const zkeHours = 'https://www.zke-sb.de/ueber_uns/oeffnungszeiten';
const zkeFees = 'https://www.zke-sb.de/media/download-5d0a3667077fb';
const zkeCommon = {
  kreis: '10041', city: 'Saarbrücken', operator: 'ZKE Zentraler Kommunaler Entsorgungsbetrieb Saarbrücken', appointment: 'none',
  fees: [
    { item: 'Viele Abfälle in haushaltsüblichen Mengen (u. a. Wertstoffe, Elektrogeräte)', price: 'kostenlos' },
    { item: 'Sperrmüll über 1 m³ (Privatkunden)', price: '€ 5,00 pro m³' },
    { item: 'Restabfall-Sack (max. 3 Säcke)', price: '€ 7,60 pro 70 Liter' },
    { item: 'Autoreifen', price: '€ 3,30 ohne Felge, € 4,40 mit Felge (pro Stück)' },
    { item: 'Bauschutt', price: '€ 70,00 pro t' },
  ],
  fees_source_url: zkeFees,
  payment: 'Bar oder EC-Karte; keine Kreditkarten',
  phone: '0681 905-2000',
  limits: 'Nur getrennt gesammelte Abfälle in haushaltsüblichen Mengen; Mengen über 1 m³ ausgeschlossen (Ausnahme Sperrmüll gegen Gebühr).',
  hazardous: true,
  notes: ['Leichtverpackungen nur in durchsichtigen Säcken (kostenfrei).', 'Telefonische Auskunft nur über das ZKE-Servicecenter.'],
  exceptions_source_url: zkeHours,
  source_url: zke,
  accepts: A({ textiel: 'kostenlos', tuinafval: '', pmd: 'kostenlos (in transparenten Säcken)', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', 'grof-restafval': 'bis 1 m³ kostenlos, darüber 5,00 € pro m³',
    restafval: '7,60 € pro 70-l-Sack (max. 3 Säcke)', banden: '3,30 € ohne, 4,40 € mit Felge', puin: '70,00 € pro t', kca: 'nur zur Schadstoff-Annahme (Wochentag je Zentrum)' }),
  none: ['holidays'], checked_at: '2026-12-18',
};

export default [
  L({ ...zkeCommon, district: 'Alt-Saarbrücken', site: 'wertstoffzentrum-am-holzbrunnen', name: 'ZKE-Wertstoffzentrum Am Holzbrunnen', address: 'Am Holzbrunnen 4, 66121 Saarbrücken',
    hours: H('mo-mi 09:00-16:45; do,fr 09:00-17:45; sa 08:00-13:45'),
    hours_note: 'Schadstoff-Annahme nur freitags 09:00–12:00 und 12:30–16:45 Uhr.',
    exceptions: X({ '2026-12-24': 0, ...rng('2026-12-31', '2027-01-04') }) }),
  L({ ...zkeCommon, district: 'Malstatt', site: 'wertstoffzentrum-wiesenstrasse', name: 'ZKE-Wertstoffzentrum Wiesenstraße', address: 'Wiesenstraße 20, 66113 Saarbrücken',
    hours: H('mo-mi 09:00-16:45; do,fr 09:00-17:45; sa 08:00-13:45'),
    hours_note: 'Schadstoff-Annahme nur montags 09:00–12:00 und 12:30–16:45 Uhr.',
    exceptions: X(rng('2026-12-24', '2027-01-03')) }),
  L({ ...zkeCommon, district: 'Dudweiler', site: 'wertstoffinsel-dudweiler', name: 'ZKE-Wertstoffinsel Dudweiler', address: 'Schlachthofstraße 48a, 66125 Saarbrücken',
    hours: H('di 15:00-17:00; sa 10:00-14:00'),
    alt_hours: [{ label: 'Sommer (15.03.–14.11.)', hours: H('di,fr 16:00-20:00; sa 10:00-14:00'), period: { from: '03-15', to: '11-14' } }],
    payment: 'Nur Barzahlung',
    hazardous: false,
    accepts: A({ papier: 'kostenlos', textiel: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', batterijen: 'kostenlos', metaal: 'kostenlos', tuinafval: 'kostenpflichtig' }),
    not_accepted: ['harde-kunststof', 'grof-restafval', 'hout', 'puin', 'kca'],
    fees: [{ item: 'Papier, Kartonagen, Altkleider, Elektrogeräte, Kühlgeräte, Lampen, Kabel, Batterien, Metalle', price: 'kostenlos' }, { item: 'Grünschnitt', price: 'kostenpflichtig' }],
    limits: 'Haushaltsübliche Mengen bis 1 m³; keine Kunststoffe, kein Sperrmüll, kein Holz, kein Bauschutt, kein Sondermüll.',
    hours_note: 'Winterschließung vom 01.12.2026 bis einschließlich 31.01.2027.',
    exceptions: X(rng('2026-12-01', '2027-01-31')),
    exceptions_source_url: 'https://www.zke-sb.de/abfall/entsorgungs_einrichtungen/wertstoffinsel_dudweiler',
    source_url: 'https://www.zke-sb.de/abfall/entsorgungs_einrichtungen/wertstoffinsel_dudweiler',
    notes: ['Abfälle bitte vorsortiert anliefern.', 'Sommer- und Winterzeiten laut ZKE-Preisinformation (Stand 03/2026): https://www.zke-sb.de/media/download-5d0a3667077fb'],
    checked_at: '2026-12-18' }),

  // --- EZV Völklingen
  L({ kreis: '10041', city: 'Völklingen', district: 'Fürstenhausen', site: 'wertstoffhof', name: 'Wertstoffhof Völklingen', operator: 'Entsorgungszweckverband Völklingen (EZV)',
    address: 'Hans-Großwendt-Ring 6, Gewerbepark Ost, 66333 Völklingen',
    hours: H('mi,fr 08:30-17:00; sa 08:00-14:00'),
    notes: ['Mit Grünschnittannahmestelle.', 'Ökomobil (Schadstoffe) laut EZV am ersten Samstag im Monat auf dem Wertstoffhof.'],
    accepts: A({ 'grof-restafval': 'bis 1 m³ kostenlos, darüber gegen Entgelt', elektrisch: 'kostenlos (Fernseher, Monitore gegen Entgelt)', batterijen: 'kostenlos (auch Kfz-Batterien)', metaal: 'kostenlos bis 30 kg', pmd: 'kostenlos (transparente Säcke)',
      puin: 'gegen Entgelt', 'bouw-sloopafval': 'gegen Entgelt', gips: 'gegen Entgelt', hout: 'gegen Entgelt', 'koel-vries': 'gegen Entgelt', banden: 'gegen Entgelt', tuinafval: 'separate Einfahrt; vom 28.11.2026 bis 02.03.2027 geschlossen' }),
    access: 'Nur für Abfälle aus privaten Völklinger Haushalten.',
    exceptions: X(rng('2026-12-24', '2027-01-05')), exceptions_source_url: 'https://www.ezv-vk.de/aktuelles.php',
    hours_note: 'Vom 24.12.2026 bis einschließlich 05.01.2027 geschlossen, ab 06.01.2027 wieder zu den gewohnten Zeiten.',
    source_url: 'https://www.ezv-vk.de/wertstoffhof.php', checked_at: '2026-12-18' }),

  // --- LAZ Lebach
  L({ kreis: '10044', city: 'Lebach', site: 'wertstoff-und-entsorgungshof', name: 'Wertstoff- und Entsorgungshof Lebach', operator: 'Lebacher Abfallzweckverband (LAZ)',
    address: 'Hans-Schardt-Straße 1a, Gewerbepark, 66822 Lebach',
    hours: H('di,mi 09:00-16:30; do 09:00-17:30; sa 08:00-13:45'),
    appointment: 'none',
    serves: ['10043'],
    access: 'Für Bürger aus Lebach; Eppelborner Bürger (AFZE) nutzen den Hof ebenfalls, aber Bauschutt und Grünschnitt aus Eppelborn und EVS-Gemeinden (außer Schmelz) werden nicht angenommen.',
    fees: [
      { item: 'Papier, Pappe, Metallschrott, Kabel, Korken, Elektrogeräte, Autobatterien, Sperrmüll bis 1 m³', price: 'kostenlos' },
      { item: 'Sperrmüll über 1 m³ pro Tag', price: '€ 10,00 je angefangenem m³' },
    ],
    fees_source_url: 'https://www.lebach.de/fileadmin/Dokumente_und_Grafiken/Abfall/Wertstoffhof/A4_Preisliste_WEH_neu_01.01.2026.pdf',
    limits: 'Max. 2 m³ pro Tag; kostenfrei bis 1 m³.',
    accepts: A({ papier: 'kostenlos', elektrisch: 'kostenlos', batterijen: 'kostenlos (auch Starterbatterien)', metaal: 'kostenlos', kurk: 'kostenlos', 'grof-restafval': 'bis 1 m³ kostenlos, darüber 10,00 € je angefangenem m³',
      tuinafval: 'gebührenpflichtig; nur 01.02.-30.11. und nur für Lebacher', hout: 'gebührenpflichtig', 'c-hout': 'gebührenpflichtig', puin: 'gebührenpflichtig (ohne Gips)', 'bouw-sloopafval': 'gebührenpflichtig' }),
    not_accepted: ['dakleer', 'mineralwolle', 'banden'], holidays: 'closed', checked_at: '2026-12-18',
    notes: ['Keine Annahme von Bitumen, Dachpappe, Stein- und Glaswolle, Autoreifen und schadstoffhaltigen Flüssigkeiten.', 'Grünschnitt nur vom 01.02. bis 30.11. und nur für Lebacher Bürger.', 'Keine Annahme von gewerblichen Entsorgern und Entrümplern.'],
    hours_note: 'Geschlossen an Feiertagen, Fastnachtsdienstag, Karsamstag, am Tag des Mariä-Geburtsmarktes, Heiligabend und Silvester.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://www.lebach.de/lebach/wertstoff-und-entsorgungshof',
    source_url: 'https://www.lebach.de/lebach/wertstoff-und-entsorgungshof' }),

  // --- Stadt St. Ingbert (ABBS)
  L({ kreis: '10045', city: 'St. Ingbert', site: 'wertstoffzentrum', name: 'Wertstoff-Zentrum St. Ingbert', operator: 'Stadt St. Ingbert (Abfallbewirtschaftungsbetrieb ABBS)',
    address: 'Dudweilerstraße 19, 66386 St. Ingbert', phone: '06894 13-608',
    hours: H('di,mi,fr 12:00-17:00; do 12:00-18:00; sa 08:00-16:00'),
    appointment: 'required', appointment_url: 'https://termin-online-buchen.de/live/booking?cfid=000339000383',
    appointment_note: 'Anlieferung nur nach Terminvereinbarung: online oder telefonisch unter 06894 13-608 bzw. 13-313 (laut https://www.st-ingbert.de/info-service/terminbuchungen-online/wertstoffhof/).',
    access: 'Seit 01.01.2026 nur für Stoffe aus privaten St. Ingberter Haushalten.',
    limits: 'Sperrmüll bis 2 m³.',
    source_url: 'https://www.st-ingbert.de/info-service/oeffnungszeiten/',
    checked_at: '2026-12-18' }),

  // --- Kreisstadt Merzig
  L({ kreis: '10042', city: 'Merzig', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Merzig', operator: 'Kreisstadt Merzig',
    address: 'Zum Wiesenhof 76, 66663 Merzig', phone: '06861 85-453',
    hours: H('mo 12:00-17:45; di 09:00-15:45; mi 12:00-17:45; do 09:00-15:45; fr 12:00-17:45; sa 08:00-15:45'),
    hours_note: 'Angegeben sind die Einlasszeiten; Schließung 15 Minuten nach dem letzten Einlass.',
    appointment: 'none',
    access: 'Nur für Einwohner, Grundbesitzer, Gewerbetreibende, Behörden und Vereine im Merziger Stadtgebiet, die Abfallgebühren an die Kreisstadt zahlen. Gewerbe nur Papier/Pappe und Elektrogeräte.',
    fees: [
      { item: 'Papier, Metalle, Elektrogeräte, Glas, Kunststofffolien, Hartkunststoffe, Batterien u. a.', price: 'kostenlos' },
      { item: 'Kostenpflichtige Haushaltsgegenstände (z. B. Sperrmüll, Altholz)', price: '€ 4,00 PKW; € 7,00 Anhänger bis 750 kg; € 10,00 größere Fahrzeuge' },
      { item: 'Bauabfälle und Schadstoffe', price: '€ 7,00 PKW; € 10,00 Anhänger bis 750 kg; € 15,00 größere Fahrzeuge' },
      { item: 'Reifen', price: '€ 3,00 ohne Felge, € 4,00 mit Felge (pro Stück)' },
    ],
    fees_source_url: 'https://www.merzig.de/leben-in-merzig/abfall-und-abwasser/wertstoffzentrum/',
    limits: 'Max. 5 m³ pro Tag und Grundstück; Sperrmüll max. 3 m³; Möbel müssen zerlegt angeliefert werden.',
    hazardous: true,
    notes: ['Kein Restabfall, kein Grünschnitt, keine Dämmstoffe; Sperrmüll nicht in Säcken.'],
    accepts: A({ papier: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos', glas: 'kostenlos', folie: 'kostenlos', 'harde-kunststof': 'kostenlos', batterijen: 'kostenlos', 'grof-restafval': '4,00 € Pkw, 7,00 € Anhänger', hout: '4,00 € Pkw, 7,00 € Anhänger',
      puin: '7,00 € Pkw, 10,00 € Anhänger', 'bouw-sloopafval': '7,00 € Pkw, 10,00 € Anhänger', kca: '7,00 € Pkw', banden: '3,00 € ohne, 4,00 € mit Felge' }),
    not_accepted: ['restafval', 'tuinafval', 'mineralwolle'],
    source_url: 'https://www.merzig.de/leben-in-merzig/abfall-und-abwasser/wertstoffzentrum/' }),

  // --- Kreisstadt St. Wendel
  L({ kreis: '10046', city: 'St. Wendel', site: 'wertstoffhof', name: 'Wertstoff- und Entsorgungshof St. Wendel', operator: 'Kreisstadt St. Wendel',
    address: 'Dr.-Walter-Bruch-Straße 8, 66606 St. Wendel', phone: '06851 809-1939',
    hours: H('mo-mi 10:00-16:00; do 10:00-18:00; fr 10:00-16:00; sa 09:00-15:00'),
    appointment: 'none',
    access: 'Nur für Grundstückseigentümer und Einwohner der Kreisstadt St. Wendel; Einfahrt mit kostenloser Zugangskarte (beim städtischen Umweltamt beantragen), Ausweis bereithalten.',
    notes: ['Nur Abfälle aus privaten Haushalten; Hausmeisterdienste brauchen ein ausgefülltes Formular.', 'Mit Grüngutsammelstelle.'],
    exceptions: X(rng('2026-12-19', '2027-01-03')),
    exceptions_source_url: 'https://www.sankt-wendel.de/umwelt-wirtschaft/werstoffhof-gruengutsammelstelle/',
    source_url: 'https://www.sankt-wendel.de/umwelt-wirtschaft/werstoffhof-gruengutsammelstelle/' }),
];
