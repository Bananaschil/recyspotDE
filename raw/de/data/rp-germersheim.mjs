import { H, X, L, A } from '../lib.mjs';
const gerAcc = { metaal: 'kostenlos', banden: 'in Einzelfällen gegen Gebühr', 'bouw-sloopafval': 'gegen Gebühr', gips: 'gegen Gebühr', puin: 'gegen Gebühr', grond: 'gegen Gebühr', glas: 'kostenlos (Bruchglas)', vlakglas: 'kostenlos (Bruchglas)', cd: 'kostenlos',
  elektrisch: 'kostenlos (Privathaushalte)', 'koel-vries': 'kostenlos (Privathaushalte)', lampen: 'kostenlos', frituurvet: 'kostenlos', tuinafval: 'Hecken- und Baumschnitt gebündelt kostenlos; Laub, Gras gegen Gebühr', hout: 'gegen Gebühr', 'c-hout': 'gegen Gebühr',
  kurk: 'kostenlos', folie: 'gegen Gebühr', papier: 'kostenlos (Privathaushalte)', mineralwolle: 'nur luftdicht verpackt, gegen Gebühr', restafval: 'gegen Gebühr', 'grof-restafval': 'kostenlos (Privathaushalte)' };
// Landkreis Germersheim (Kreisverwaltung, Abfallwirtschaft): Wertstoffhöfe Westheim, Berg, Rülzheim (+ Problemmüll-Sammelstelle Rülzheim).
const B = 'https://www.abfallwirtschaft-germersheim.de/wir-nehmen-an/';
const FEES = 'https://www.abfallwirtschaft-germersheim.de/files/abfallwirtschaft-germersheim/online-service/satzungen%20und%20wertstoffhoefe/Geb%C3%BChren%20Selbstanlieferung%20ab%202023.pdf';
const EXC = 'https://www.abfallwirtschaft-germersheim.de/aktuell/wertstoffhoefe-im-landkreis-germersheim-am-24-und-31-dezember-sowie-am-2-januar-geschlossen.html';
const hof = (city, site, name, address, page, phone, extra = {}) => L({
  kreis: '07334', city, site, name, operator: 'Kreisverwaltung Germersheim, Abfallwirtschaft', address,
  hours: H('mo-fr 08:00-12:00,12:45-16:15; sa 08:00-12:45'),
  hours_note: 'Am besten spätestens 15 Minuten vor Schließung kommen.',
  appointment: 'none',
  access: 'Für Haushalte aus dem Kreis Germersheim; wer für einen anderen Haushalt anliefert, braucht einen ausgefüllten Nachweis (Vordruck).',
  limits: 'Bei mehr als 2 m³ (z. B. Bauschutt) vorher im Wertstoffhof anrufen.',
  fees: [
    { item: 'Sperrmüll, Möbel, Elektrogeräte, Altmetall (Privathaushalte)', price: 'kostenlos' },
    { item: 'Papier/Karton, Bruchglas, Dispersionsfarben bis ca. 50 kg', price: 'kostenlos' },
    { item: 'Bauschutt, Bauabfälle, Holz, Restmüll', price: 'gebührenpflichtig (siehe Gebührenliste)' },
  ],
  fees_source_url: FEES,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: EXC,
  accepts: A(gerAcc), checked_at: '2026-12-18',
  phone, source_url: B + page + '.html', ...extra,
});
export default [
  hof('Westheim (Pfalz)', 'wertstoffhof', 'Wertstoffhof Westheim', 'Holzmühlstraße 1, 67368 Westheim', 'gruen-annahme-westheim', '07274 7059770', {
    notes: ['Anfahrt an der L538 zwischen Westheim und Bellheim ist ausgeschildert.', 'Gebündelter Hecken- und Baumschnitt (0,5-2 m, unter 10 cm Durchmesser) kostenlos; Laub, Grasschnitt und dickere Äste gegen Gebühr.'],
  }),
  hof('Berg (Pfalz)', 'wertstoffhof', 'Wertstoffhof Berg', 'An der L545 zwischen Berg (Neulauterburg) und Scheibenhardt', 'wertstoffhof-berg', '07277 433', {
    district: 'Neulauterburg',
    accepts: A({ ...gerAcc, asbest: 'gegen Gebühr, Bedingungen vorab erfragen' }),
    notes: ['Anfahrt ist ausgeschildert.', 'Asbestzementplatten gegen Gebühr nur hier (Anlieferungsbedingungen vorab erfragen).', 'Weihnachtsbäume kostenlos.'],
  }),
  hof('Rülzheim', 'wertstoffhof', 'Wertstoffhof Rülzheim', 'Mozartstraße 27, 76761 Rülzheim', 'wertstoffhof-ruelzheim', '07272 7005-0 oder 0800 2676266 (kostenlos)', {
    hazardous: true,
    accepts: A(Object.fromEntries(Object.entries(gerAcc).filter(([k]) => k !== 'tuinafval'))), not_accepted: ['tuinafval'],
    notes: ['Auf dem Gelände der PreZero Service Süd GmbH im Gewerbegebiet Süd; Einfahrt in der Gutenbergstraße.', 'Keine Grünabfälle.', 'Problemmüll-Sammelstelle am gleichen Ort mit gleichen Öffnungszeiten; Problemmüll persönlich beim Personal abgeben.'],
  }),
];
