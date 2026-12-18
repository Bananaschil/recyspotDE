import { A, H, L, X } from '../lib.mjs';
// Stadt Memmingen: Wertstoff- und Problemmüllzentrum (WUP) with Sperrmüllannahmestelle, run for the city by Dorr GmbH & Co. KG.
const src = 'https://umwelt.memmingen.de/entsorgung/wup-wertstoff-und-problemmuell.html';
const sperr = 'https://umwelt.memmingen.de/entsorgung/sperrmuellsystem.html';
export default [
  L({
    kreis: '09764', city: 'Memmingen', site: 'wup', name: 'Wertstoff- und Problemmüllzentrum (WUP) und Sperrmüllannahmestelle',
    operator: 'Stadt Memmingen (Betreiber: Dorr GmbH & Co. KG)', address: 'Anschützstr. 2/4, 87700 Memmingen', phone: '08331 838942',
    hours: H('mo-fr 10:00-18:00; sa 09:00-13:00'), appointment: 'none',
    hours_note: 'An Heiligabend und Silvester 10–13 Uhr geöffnet.',
    exceptions: X({ '2026-12-24': '13:00', '2026-12-31': '13:00' }),
    exceptions_source_url: src,
    access: 'Wertstoffe und Problemmüll kostenlos für Memminger Privathaushalte; aus Gewerbe nur Verkaufsverpackungen mit "Grünem Punkt" und Elektroaltgeräte kostenlos.',
    hazardous: true,
    fees: [
      { item: 'Wertstoffe, Elektroaltgeräte, Problemabfälle (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Sperrmüll', price: '€ 0,12 pro kg; Pauschale bis 100 kg (Fahrzeugwaage) € 10,00; Mindestgebühr an der Kleinmengenwaage € 2,00' },
    ],
    fees_source_url: sperr,
    payment: 'Bar oder EC-Karte.',
    limits: 'Bauschutt bis ca. 50 Liter (Mörtelwanne); Grüngut bis max. 500 Liter je Anlieferung und Tag; Speisefette in Behältern bis 5 Liter.',
    notes: ['Verpackungen restentleert und ohne Fremdstoffe anliefern.', 'Kein Gipskarton, Sand oder Aushub im Bauschutt.'],
    accepts: A({
      glas: '', vlakglas: '', papier: '', textiel: 'in Säcken verpackt', frituurvet: 'in Behältern bis 5 Liter', cd: 'ohne Hüllen', metaal: '', pmd: 'Verkaufsverpackungen mit Grünem Punkt',
      piepschuim: 'nur sauberes, weißes Styropor', cartridges: '', puin: 'bis ca. 50 Liter (Mörtelwanne), ohne Gipskarton', tuinafval: 'bis max. 500 Liter je Anlieferung und Tag',
      batterijen: 'auch Auto- und Motorradbatterien', kca: 'haushaltsübliche Mengen kostenlos', lampen: '', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos',
      'grof-restafval': '€ 0,12 pro kg; bis 100 kg pauschal € 10,00; Mindestgebühr Kleinmengenwaage € 2,00', matrassen: 'als Sperrmüll', tapijt: 'als Sperrmüll',
    }),
    not_accepted: ['gips', 'grond'],
    accepts_source_url: src,
    none: ['holidays'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
