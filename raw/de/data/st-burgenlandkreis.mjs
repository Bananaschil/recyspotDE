import { H, L, X, A } from '../lib.mjs';
// Round 8 (2026-12-18): Gebühren laut awsas.de/gebuehren-bei-selbstanlieferung.html (Stand 01.01.2025), Annahmeliste § 5 Benutzungsordnung,
// Jahreswechsel laut Meldung vom 15.12.2026. Zahlungsarten und Feiertagsregel nicht veröffentlicht.
const xsrc = 'https://www.awsas.de/aktuelles/entsorgung-jahreswechsel-oeffnungszeiten.html';
const feeUrl = 'https://www.awsas.de/gebuehren-bei-selbstanlieferung.html';
// Abfallwirtschaft Sachsen-Anhalt Süd – AöR (AW SAS), Burgenlandkreis: three Wertstoffhöfe.
// Hours: awsas.de/wertstoffhoefe.html; addresses and access rules: Benutzungsordnung der Wertstoffhöfe.
const src = 'https://www.awsas.de/wertstoffhoefe.html';
const ord = 'https://www.awsas.de/satzungen/benutzungsordnung-wertstoffhoefe.html';
const common = {
  kreis: '15084', operator: 'Abfallwirtschaft Sachsen-Anhalt Süd – AöR (AW SAS)', appointment: 'none',
  access: 'Vorrangig für Einwohner und ortsansässige Gewerbetreibende des Burgenlandkreises, die an die Abfallentsorgung angeschlossen sind. Wohnsitz auf Verlangen per Ausweis nachweisen. Abfälle von außerhalb nur nach Zulassung und ohne Freimengen.',
  fees: [
    { item: 'Sperrmüll aus Haushalten (bis 2 m³ pro Tag)', price: 'kostenlos' },
    { item: 'Sperrmüll über 2 m³ pro Tag bzw. von Gewerbe', price: '50,00 €/m³' },
    { item: 'Gefährliche Abfälle aus Haushalten (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Grün- und Astschnitt (bis 1 m³ je Anlieferung)', price: 'kostenlos' },
    { item: 'Bauabfälle', price: '55,00 €/m³' },
    { item: 'Gemischte Siedlungsabfälle', price: '55,00 €/m³' },
    { item: 'Altreifen ohne/mit Felge', price: 'Fahrrad/Moped 1,50/3,00 €, Motorrad 2,50/4,00 €, Pkw 5,00/6,00 €, Lkw 25,00/43,00 €' },
  ],
  fees_source_url: feeUrl,
  accepts: A({ glas: '', papier: '', 'grof-restafval': 'bis 2 m³ pro Tag aus Haushalten kostenlos, darüber 50 €/m³', elektrisch: 'aus Haushalten kostenlos', metaal: '',
    hout: 'Altholz A I bis A III', tuinafval: 'Grün- und Astschnitt bis 1 m³ je Anlieferung kostenlos', kca: 'haushaltsübliche Mengen aus Haushalten kostenlos',
    banden: 'Pkw 5,00 € ohne / 6,00 € mit Felge', 'harde-kunststof': 'Kunststoffabfälle', textiel: 'Altkleider', 'bouw-sloopafval': '55,00 €/m³', restafval: '55,00 €/m³' }),
  not_accepted: ['c-hout'],
  accepts_source_url: ord,
  exceptions: X({ '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: xsrc,
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
  limits: 'Sperrmüll gebührenfrei bis 2 m³ pro Haushalt und Tag; Grün- und Astschnitt bis 1 m³ je Anlieferung.',
  hazardous: true,
  notes: ['Keine gebührenfreie gewerbliche Anlieferung von Grünschnitt oder Sperrmüll durch Containerdienste, Entrümpelungsfirmen u. ä.; Firmen im Auftrag von Haushalten brauchen Vollmacht und Ausweiskopie.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Naumburg (Saale)', site: 'hallesche-strasse', name: 'Wertstoffhof Naumburg', address: 'Hallesche Straße 60, 06618 Naumburg (Saale)', phone: '03445 777783',
    hours: H('mo,di,do,fr 10:00-17:30; sa 09:00-15:00') }),
  L({ ...common, city: 'Weißenfels', site: 'am-wehr', name: 'Wertstoffhof Weißenfels', address: 'Straße am Wehr, 06667 Weißenfels', phone: '03443 279037',
    hours: H('mo,mi,do,fr 10:00-17:30; sa 09:00-15:00') }),
  L({ ...common, city: 'Zeitz', site: 'friedrich-degelow-strasse', name: 'Wertstoffhof Zeitz', address: 'Friedrich-Degelow-Straße, 06712 Zeitz', phone: '03441 2044010',
    hours: H('mo,di,mi,fr 10:00-17:30; sa 09:00-15:00') }),
  // Umladeplatz am Deponiestandort Nißma (round 2). Address: AW SAS Umweltinformation November 2025 (Auslagestellen-Liste).
  L({ kreis: '15084', city: 'Elsteraue', district: 'Nißma', site: 'nissma', name: 'Umladeplatz für Wertstoffe am Deponiestandort Nißma',
    operator: 'Abfallwirtschaft Sachsen-Anhalt Süd – AöR (AW SAS)', appointment: 'none',
    address: 'Am Geyersberg 1, 06729 Elsteraue', phone: '03448 8045',
    hours: H('mo-fr 07:30-12:00,12:30-15:30'),
    alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('mo-fr 07:30-12:00,12:30-16:30'), period: { from: '04-01', to: '10-31' } }],
    access: 'Umladeplatz für Kleinanlieferer (Privathaushalte und Gewerbe). Dachpappe nur von Privathaushalten aus dem Burgenlandkreis.',
    fees: [
      { item: 'Sperrmüll von Privathaushalten (bis 2 m³ pro Tag)', price: 'gebührenfrei' },
      { item: 'Sperrmüll', price: '180,00 €/t' },
      { item: 'Gemischte Bau- und Abbruchabfälle', price: '160,00 €/t' },
      { item: 'Dachpappe auf Bitumenbasis (Deponie, nur private Kleinmengen)', price: '420,00 €/t' },
      { item: 'Asbesthaltige Baustoffe (Deponie)', price: '120,00 €/t' },
      { item: 'Dämmmaterial (Deponie)', price: '300,00 €/t' },
      { item: 'Grün- und Astschnitt von Einwohnern des Burgenlandkreises (bis 1 m³ je Anlieferung, Kompostplatz)', price: 'gebührenfrei' },
    ],
    accepts: A({ 'grof-restafval': 'von Privathaushalten bis 2 m³ pro Tag gebührenfrei, sonst 180 €/t', 'bouw-sloopafval': '160 €/t', restafval: 'gemischte Siedlungsabfälle',
      dakleer: 'nur bitumenhaltige Dachpappe von Privathaushalten aus dem Burgenlandkreis, 420 €/t; keine teerhaltige', asbest: '120 €/t, verpackt (Big Bag oder Folie ab 0,4 mm)',
      mineralwolle: 'Dämmmaterial 300 €/t, derzeit nur von Privathaushalten', tuinafval: 'Kompostplatz; Einwohner des Burgenlandkreises bis 1 m³ gebührenfrei', gft: 'Bioabfall (Kompostplatz)' }),
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: xsrc,
    none: ['payment', 'holidays'],
    fees_source_url: 'https://www.awsas.de/gebuehren-bei-selbstanlieferung.html',
    limits: 'Asbest/Dämmmaterial privat bis 2 t pro Jahr, gut verpackt (Big Bag oder Folie ab 0,4 mm). Asbest über 2 t nur Di-Do bis 14:00; sonstige Anlieferungen über 5 t bis 45 Minuten vor Schließung.',
    notes: [
      'Angenommen werden u. a. gemischte Siedlungsabfälle, gemischte Bauabfälle, Sperrmüll, Straßenkehricht und bitumenhaltige Dachpappe; am Standort auch Deponie (Asbest, Dämmmaterial) und Kompostplatz (Grün- und Bioabfall).',
      'Dachpappe getrennt anliefern, frei von Styropor und Bauschutt; vorher telefonische Beratung empfohlen.',
      'Derzeit keine gewerblichen Anlieferungen von Dämmmaterial.',
    ],
    source_url: 'https://www.awsas.de/standort-nissma.html', checked_at: '2026-12-18' }),
];
