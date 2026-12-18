import { H, L } from '../lib.mjs';
// Abfallwirtschaft Sachsen-Anhalt Süd – AöR (AW SAS), Burgenlandkreis: three Wertstoffhöfe.
// Hours: awsas.de/wertstoffhoefe.html; addresses and access rules: Benutzungsordnung der Wertstoffhöfe.
const src = 'https://www.awsas.de/wertstoffhoefe.html';
const ord = 'https://www.awsas.de/satzungen/benutzungsordnung-wertstoffhoefe.html';
const common = {
  kreis: '15084', operator: 'Abfallwirtschaft Sachsen-Anhalt Süd – AöR (AW SAS)', appointment: 'none',
  access: 'Vorrangig für Einwohner und ortsansässige Gewerbetreibende des Burgenlandkreises, die an die Abfallentsorgung angeschlossen sind. Wohnsitz auf Verlangen per Ausweis nachweisen. Abfälle von außerhalb nur nach Zulassung und ohne Freimengen.',
  fees: [
    { item: 'Sperrmüll aus Haushalten (bis 2 m³ pro Haushalt täglich)', price: 'kostenlos' },
    { item: 'Gefährliche Abfälle aus Haushalten (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Grün- und Astschnitt (bis 1 m³ je Anlieferung)', price: 'kostenlos' },
    { item: 'Altreifen, Bauschutt, Bauholz', price: 'entgeltpflichtig' },
  ],
  fees_source_url: src,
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
    fees_source_url: 'https://www.awsas.de/gebuehren-bei-selbstanlieferung.html',
    limits: 'Asbest/Dämmmaterial privat bis 2 t pro Jahr, gut verpackt (Big Bag oder Folie ab 0,4 mm). Asbest über 2 t nur Di-Do bis 14:00; sonstige Anlieferungen über 5 t bis 45 Minuten vor Schließung.',
    notes: [
      'Angenommen werden u. a. gemischte Siedlungsabfälle, gemischte Bauabfälle, Sperrmüll, Straßenkehricht und bitumenhaltige Dachpappe; am Standort auch Deponie (Asbest, Dämmmaterial) und Kompostplatz (Grün- und Bioabfall).',
      'Dachpappe getrennt anliefern, frei von Styropor und Bauschutt; vorher telefonische Beratung empfohlen.',
      'Derzeit keine gewerblichen Anlieferungen von Dämmmaterial.',
    ],
    source_url: 'https://www.awsas.de/standort-nissma.html', checked_at: '2026-12-08' }),
];
