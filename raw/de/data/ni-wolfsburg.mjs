import { H, X, L } from '../lib.mjs';
// WAS Wolfsburger Abfallwirtschaft und Straßenreinigung: Entsorgungszentrum Wolfsburg (EZW) mit Wertstoffhof.
const src = 'https://was-wolfsburg.de/entsorgungszentrum/';
export default [
  L({ kreis: '03103', city: 'Wolfsburg', district: 'Fallersleben', site: 'ezw', name: 'Entsorgungszentrum Wolfsburg (EZW) / Wertstoffhof',
    operator: 'WAS Wolfsburger Abfallwirtschaft und Straßenreinigung', address: 'Weyhäuser Weg 3, 38442 Wolfsburg-Fallersleben', phone: '05361 28-3333',
    appointment: 'none', hours: H('mo-fr 08:00-15:30; sa 08:00-12:00'),
    hours_note: 'Letzter Einlass 15 Minuten vor Schließung. SelfService Grünschnitt Mo-Fr 16:00-20:00 nur mit vorher gebuchtem Termin. 2026 geschlossen am 4. April, 3. Juni, 24. und 31. Dezember sowie an gesetzlichen Feiertagen.',
    access: 'Nur für Abfälle aus der Stadt Wolfsburg; Ausweis oder Vollmacht bereithalten, Fremdanlieferungen können abgewiesen werden.',
    fees: [
      { item: 'Elektroaltgeräte, Altpapier, Altglas, Alttextilien/Schuhe (haushaltsübliche Menge), private Problemabfälle', price: 'kostenlos' },
      { item: 'Pauschale unter 200 kg: Garten- und Parkabfälle', price: '€ 6,00' },
      { item: 'Pauschale unter 200 kg: sonstige Abfälle (Restabfall, Sperrmüll, Altholz u. a.)', price: '€ 15,00' },
      { item: 'Grünschnitt-Annahmeplatz (Pkw bis 2,5 t ohne Anhänger)', price: '€ 6,00 pauschal (nur bar am Kassenautomaten)' },
    ],
    fees_source_url: src, limits: 'Mineralischer Bauschutt (asbestfrei) bis 3 m³.', hazardous: true,
    notes: ['Asbest und künstliche Mineralfasern nur mit gültiger Entsorgungserlaubnis.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: src,
    source_url: src }),
];
