import { H, X, L, A } from '../lib.mjs';
// STEP Stadtentsorgung Potsdam GmbH (Stadtwerke Potsdam) im Auftrag der Landeshauptstadt: Wertstoffhöfe Drewitz und Neuendorfer Anger.
const src = 'https://www.swp-potsdam.de/de/entsorgung/wertstoffhöfe/';
const common = {
  kreis: '12054',
  city: 'Potsdam',
  operator: 'STEP Stadtentsorgung Potsdam GmbH',
  appointment: 'none',
  hazardous: true,
  payment: 'Bar oder EC-Karte (ab 10 Euro)',
  // Page: 'geschlossen: 24.12., 31.12., 2.01.' (no year given; read as the current turn of the year) plus 'sonn- und feiertags geschlossen'.
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  holidays: 'closed', checked_at: '2026-12-18', accepts_source_url: src,
  exceptions_source_url: src,
  source_url: src,
  fees_source_url: src,
};
const free = {
  glas: 'kostenlos', textiel: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos', pmd: 'Leichtverpackungen kostenlos', metaal: 'kostenlos', papier: 'kostenlos',
  kca: 'Schadstoffe aus Potsdamer Haushalten in haushaltsüblichen Mengen kostenlos (Personalausweis)',
};
const paid = { banden: 'kostenpflichtig', tuinafval: 'kostenpflichtig; keine nassen oder angerotteten Grünabfälle', asbest: 'kostenpflichtig', dakleer: 'kostenpflichtig, nur von Kunden aus Potsdam', mineralwolle: 'KMF kostenpflichtig' };
const notes = [
  'Personalausweis bei Ankunft vorzeigen.',
  'Teerpappe/Dachpappe nur von Kunden aus Potsdam.',
  'Keine nassen, geruchsintensiven oder angerotteten Grünabfälle; keine Druckgasflaschen, Munition, Feuerwerkskörper, Boden/Erdaushub.',
];
export default [
  L({ ...common, district: 'Drewitz', site: 'drewitz', name: 'Wertstoffhof Drewitz', address: 'Zum Heizwerk 18, 14478 Potsdam', phone: '0331 661 71 67',
    hours: H('mo-fr 07:00-17:00; sa 08:00-14:00'),
    hours_note: 'Sonn- und feiertags geschlossen. Self-Service mit der MAEX-App (Zeitfenster buchen): Mo-Fr 18:00-22:00, Sa 15:00-22:00.',
    access: 'Für Bürger und Gewerbetreibende aus Potsdam kostenlos (über die Abfallgebühren). Anlieferer aus dem Umland zahlen zusätzlich ein Nutzungsentgelt.',
    serves: ['12069'],
    accepts: A({ ...free, ...paid, 'grof-restafval': 'kostenlos (Potsdam)', piepschuim: 'Verpackungsstyropor kostenlos; Baustyropor max. 2 m³', hout: 'kostenpflichtig, max. 1 m³',
      'bouw-sloopafval': 'kostenpflichtig, max. 1 m³', puin: 'Fliesen, Keramik, Ziegel kostenpflichtig', restafval: 'gemischte Siedlungsabfälle kostenpflichtig' }),
    not_accepted: ['gasflessen', 'grond'],
    fees: [
      { item: 'Altglas, Altkleider, CDs, Elektroaltgeräte, Leichtverpackungen, Metallschrott, Papier/Pappe, Sperrmüll, Verpackungsstyropor (Potsdamer)', price: 'kostenlos' },
      { item: 'Schadstoffe aus Haushalten (Potsdamer, haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Altholz, Autoreifen, Bau- und Abbruchabfälle, Baum- und Strauchschnitt, Fliesen, Keramik, Ziegel, gemischte Siedlungsabfälle, Grünabfälle, Asbest, Dachpappe, Dämmmaterial', price: 'kostenpflichtig' },
      { item: 'Nutzungsentgelt für Nicht-Potsdamer und Gewerbe aus dem Umland (nicht Nuthetal; nicht für Papier und Schrott)', price: '6 € netto pro Anlieferung' },
      { item: 'Self-Service Grünabfall', price: '3,93 € je 100 l' },
    ],
    limits: 'Bauabfälle, Bauholz und Grünabfälle max. 1 m³ und max. 1 m Kantenlänge; Asbest max. 2 t; Dämmmaterial (KMF) max. 5 m³; Baustyropor max. 2 m³.',
    notes: [...notes, 'Anlieferer aus Potsdam-Mittelmark können Elektroaltgeräte und Sperrmüll kostenfrei abgeben.'] }),
  L({ ...common, district: 'Babelsberg', site: 'neuendorfer-anger', name: 'Wertstoffhof Neuendorfer Anger', address: 'Neuendorfer Anger 9, 14482 Potsdam', phone: '0331 661 71 50',
    hours: H('mo-mi 07:00-17:00; do 07:00-13:00; sa 09:00-12:00'),
    hours_note: 'Freitags, sonn- und feiertags geschlossen.',
    access: 'Für Bürger und Gewerbetreibende aus Potsdam kostenlos (über die Abfallgebühren).',
    accepts: A({ ...free, ...paid, 'grof-restafval': '1-3 Stück kostenlos', piepschuim: 'Verpackungsstyropor kostenlos' }),
    not_accepted: ['gasflessen', 'grond', 'bouw-sloopafval', 'hout', 'restafval'],
    fees: [
      { item: 'Altglas, Altkleider, CDs, Elektroaltgeräte, Leichtverpackungen, Metallschrott, Papier/Pappe (je max. 1 m³), Sperrmüll (1-3 Stück), Verpackungsstyropor', price: 'kostenlos' },
      { item: 'Schadstoffe aus Haushalten (Potsdamer, haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Autoreifen, Baum- und Strauchschnitt, Grünabfälle (max. 0,5 m³), Asbest, Dachpappe, Dämmmaterial (KMF)', price: 'kostenpflichtig' },
    ],
    limits: 'Wertstoffe max. 1 m³; Sperrmüll 1-3 Stück; Grünabfälle max. 0,5 m³. Keine Bauabfälle, kein Altholz, keine gemischten Siedlungsabfälle.',
    notes }),
];
