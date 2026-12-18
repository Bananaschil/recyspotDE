import { H, X, L } from '../lib.mjs';
// Stadtkreis Freiburg im Breisgau: 3 Recyclinghöfe of ASF (Abfallwirtschaft und Stadtreinigung Freiburg GmbH).
const base = 'https://www.abfallwirtschaft-freiburg.de/de/private_haushalte/Recyclinghoefe/';
const fees = [
  { item: 'Restmüll (bis max. 140 Liter)', price: '€ 5,91 pro 35 Liter' },
  { item: 'Verwertbarer Bauschutt bis 50 Liter', price: 'kostenlos; ab 50 Liter pauschal € 18,85 (max. 100 Liter)' },
  { item: 'Nicht verwertbarer Bauschutt (Gips, Porenbeton u. a., max. 50 Liter)', price: '€ 18,85 pro 35 Liter' },
  { item: 'Pkw-Reifen mit oder ohne Felge', price: '€ 6,11 pro Stück' },
  { item: 'Nicht wiederverwendbare Möbel', price: '€ 20,00 Transportkosten-Pauschale' },
  { item: 'Wertstoffe, Elektrogeräte, Schnittgut, Altpapier, Schadstoffe', price: 'kostenlos' },
];
const common = {
  kreis: '08311', city: 'Freiburg im Breisgau', operator: 'Abfallwirtschaft und Stadtreinigung Freiburg GmbH (ASF)', appointment: 'none',
  phone: '0761 76707-160',
  access: 'Nur für Bürgerinnen und Bürger der Stadt Freiburg. Personalausweis und aktuellen Abfallgebührenbescheid bereithalten; bei Anlieferung für Dritte formlose Vollmacht, Ausweis und Kopie des Gebührenbescheids des Abfallerzeugers.',
  payment: 'Nur Kartenzahlung',
  hazardous: true,
  hours_note: 'Bitte nicht kurz vor Betriebsschluss anliefern; Abfälle zu Hause vorsortieren.',
  fees, fees_source_url: base + 'StGabriel.php',
  exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }),
  exceptions_source_url: base + 'recyclinghoefe.php',
};
const excl = 'Nicht angenommen: Auto- und Motorradteile (außer Reifen), Ölöfen, Türen und Fenster, behandeltes/imprägniertes Holz, Wand- und Deckenverkleidungen, unsortierter Hausrat aus Wohnungsauflösungen.';
export default [
  L({ ...common, site: 'st-gabriel', district: 'St. Gabriel', name: 'Recyclinghof St. Gabriel', address: 'Liebigstraße, Freiburg im Breisgau',
    hours: H('di 09:00-12:30,13:00-18:00; fr 08:00-13:00; sa 08:00-13:00'),
    limits: 'Teppiche und Laminat bis 20 m²; Kleinmengen Bauschutt bis 50 Liter.',
    notes: [excl, 'Einziger Hof für Gewerbebetriebe (gewerbliche Elektro-/Schadstoffanlieferung freitags 08:00-13:00).', 'Rund um die Uhr (Mo-So) kostenpflichtige Abgabe von Metall, Schnittgut, Möbelholz, Elektrogeräten, Papier und Styropor nach Terminbuchung über die MAEX-App.', 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'StGabriel.php' }),
  L({ ...common, site: 'carl-mez-strasse', name: 'Recyclinghof Carl-Mez-Straße', address: 'Carl-Mez-Straße 50, Freiburg im Breisgau',
    hours: H('do 08:00-16:00; sa 09:00-16:00'),
    limits: 'Teppiche und Laminat max. 20 m²; Bauschutt kostenlos bis 50 Liter.',
    notes: [excl, 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'carlmez.php' }),
  L({ ...common, site: 'schnaitweg', name: 'Recyclinghof Schnaitweg', address: 'Schnaitweg 7, Freiburg im Breisgau',
    hours: H('mi 09:00-16:00; sa 09:00-13:00'),
    hours_note: 'Samstags keine Schadstoffannahme. Bitte nicht kurz vor Betriebsschluss anliefern.',
    notes: [excl, 'Hier zusätzlich nicht angenommen: Bauschutt, Reifen, Teppiche/Teppichböden, Matratzen.', 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'Schnaitweg.php' }),
];
