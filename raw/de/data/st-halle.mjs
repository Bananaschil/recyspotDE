import { H, X, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): Gebühren aus Anlage Ziff. 7/8 der Abfallgebührensatzung 2025-2026 (in Kraft 01.01.2025); halle.de nennt für 2027 bereits neue
// Container-/Grünschnittsätze, eine Satzung 2027 ist aber nicht veröffentlicht. Für 24./31.12. keine Angabe von HWS.
const ags = 'https://hws-halle.de/sixcms/media.php/236/Abfallgeb%C3%BChrensatzung.pdf';
// Hallesche Wasser und Stadtwirtschaft GmbH (HWS): three Wertstoffmärkte in Halle (Saale).
const src = 'https://hws-halle.de/produkte-dienstleistungen/wertstoffmarkt';
const common = {
  kreis: '15002', city: 'Halle (Saale)', operator: 'Hallesche Wasser und Stadtwirtschaft GmbH (HWS)', appointment: 'none',
  hours: H('mo-fr 06:00-20:30; sa 07:00-12:00'),
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
  exceptions_source_url: src,
  holidays: 'closed',
  fees: [
    { item: 'Sperrmüll aus Haushalten', price: 'erster m³ gebührenfrei (Wohngrundstücke mit Personengebühr), sonst 45,00 EUR/m³' },
    { item: 'Altholz und Kunststoffabfälle aus Haushalten', price: 'erster m³ gebührenfrei, sonst 6,00 bzw. 60,00 EUR/m³' },
    { item: 'Grünabfälle von Wohngrundstücken in Halle', price: 'gebührenfrei; sonst 36,00 EUR/m³, Wurzelholz 60,00 EUR/m³' },
    { item: 'Bauschutt / gemischte Bau- und Abbruchabfälle', price: '70,00 / 100,00 EUR/m³' },
    { item: 'Boden und Steine / Gips / Mineralfasern / Asbest', price: '68,00 / 78,00 / 96,00 / 150,00 EUR/m³' },
    { item: 'Metalle und Kabel', price: '0,00 EUR' },
    { item: 'Altreifen', price: '5,30 EUR/Stück' },
    { item: 'Sperrmüll aus Gewerbe', price: '50,00 EUR/m³' },
  ],
  fees_source_url: ags,
  limits: 'Bau- und Abbruchabfälle nur Kleinmengen bis 1 m³ pro Anlieferung; gebührenfrei jeweils nur der erste m³ Sperrmüll, Altholz und Kunststoff.',
  payment: 'Laut Satzung sofort bar; laut HWS ist auf allen Wertstoffmärkten auch Kartenzahlung möglich.',
  payment_source_url: 'https://hws-halle.de/produkte-dienstleistungen/wertstoffmarkt/produkte',
  access: 'Gebührenfreie Mengen nur für Haushalte in Halle (Saale), für die eine Personengebühr erhoben wird; Gewerbe und Auswärtige zahlen.',
  phone: '0345 581-4296 (HWS, Wertstoffmarkt/Anhängerverleih)',
  verify: '[2027] Abfallgebührensatzung 2025-2026; halle.de nennt neue Sätze ab 2027, die Satzung 2027 ist noch nicht online.',
  checked_at: '2026-12-18',
  notes: ['An Sonntagen und gesetzlichen Feiertagen geschlossen.', 'Gut erhaltene Gebrauchtwaren können für den Second-Hand-Container abgegeben werden.'],
  source_url: src,
};
const acc = (haz) => A({
  'grof-restafval': 'erster m³ gebührenfrei, sonst 45 EUR/m³', hout: 'erster m³ gebührenfrei, sonst 6 EUR/m³', 'c-hout': 'A IV aus Baumaßnahmen 7 EUR/m³',
  'harde-kunststof': 'erster m³ gebührenfrei, sonst 60 EUR/m³', metaal: 'gebührenfrei', papier: '', elektrisch: '', tuinafval: 'für Bürger der Stadt Halle gebührenfrei',
  banden: '5,30 EUR/Stück', puin: '70 EUR/m³', 'bouw-sloopafval': '100 EUR/m³, bis 1 m³', grond: '68 EUR/m³', gips: '78 EUR/m³', mineralwolle: '96 EUR/m³',
  asbest: 'nur fest gebundener Asbest, staubdicht verpackt, 150 EUR/m³', kringloop: 'gut erhaltene Gebrauchtwaren für den Second-Hand-Container',
  ...(haz ? { kca: 'Schadstoffannahme zu den regulären Öffnungszeiten' } : {}),
});
export default [
  L({ ...common, site: 'hordorfer-strasse', name: 'Wertstoffmarkt Äußere Hordorfer Straße', address: 'Äußere Hordorfer Str. 12, 06114 Halle (Saale)',
    hazardous: true, accepts: acc(true),
    alt_hours: [{ label: 'Grünschnitt-Annahme (1. März bis 31. Oktober)', hours: H('mo-fr 06:00-20:30; sa 07:00-12:00,12:30-20:30; so 09:00-17:00'), period: { from: '03-01', to: '10-31' } }],
    hours_note: 'Vom 1. März bis 31. Oktober zusätzlich Grünschnitt-Annahme: Sa 12:30-20:30 und So 09:00-17:00 (nur Grünschnitt). Samstags von 12:00 bis 12:30 Uhr vollständig geschlossen.',
    notes: [...common.notes, 'Mit Schadstoffannahme (zu den regulären Öffnungszeiten).', 'Second-Hand-Container (Fundgrube) Mo-Fr 15-18 Uhr.', 'Verleih von Sperrmüllanhängern.'] }),
  L({ ...common, site: 'radeweller-strasse', name: 'Wertstoffmarkt Äußere Radeweller Straße', district: 'Radewell', address: 'Äußere Radeweller Straße 15, 06132 Halle (Saale)', accepts: acc(false), not_accepted: ['kca'] }),
  L({ ...common, site: 'schieferstrasse', name: 'Wertstoffmarkt Schieferstraße', address: 'Schieferstraße 2, 06126 Halle (Saale)', accepts: acc(false), not_accepted: ['kca'] }),
];
