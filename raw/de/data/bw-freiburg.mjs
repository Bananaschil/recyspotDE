import { H, X, L, A } from '../lib.mjs';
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
// "bleiben an den gesetzlichen Feiertagen geschlossen" -> gesetzliche Feiertage BW bis Ende 2027.
const FT = { '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-03-26': 0, '2027-03-29': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0, '2027-05-27': 0, '2027-10-03': 0, '2027-11-01': 0, '2027-12-25': 0, '2027-12-26': 0 };
const P = {
  restafval: '€ 5,91 pro 35 Liter, max. 140 Liter pro Anlieferung',
  puin: 'bis 50 Liter kostenlos, ab 50 Liter pauschal € 18,85, max. 100 Liter',
  gips: '€ 18,85 pro 35 Liter, max. 50 Liter (auch Porenbeton und andere Leichtbaustoffe)',
  banden: 'Pkw-Reifen € 6,11 pro Stück, mit oder ohne Felge',
  'grof-restafval': 'nicht wiederverwendbare Möbel: € 20,00 Transportkosten-Pauschale',
  kringloop: 'gut erhaltene Möbel als Spende für die FUNDFABRIK, kostenlos',
};
const FREE = { textiel: '', papier: '', metaal: '', cd: '', elektrisch: '', 'koel-vries': '', kca: '', altolie: '', tuinafval: 'Schnittgut', kurk: '', hout: 'Möbelholz und Spanplatten', piepschuim: '' };
const common = {
  kreis: '08311', city: 'Freiburg im Breisgau', operator: 'Abfallwirtschaft und Stadtreinigung Freiburg GmbH (ASF)', appointment: 'none',
  phone: '0761 76707-160',
  access: 'Nur für Bürgerinnen und Bürger der Stadt Freiburg. Personalausweis und aktuellen Abfallgebührenbescheid bereithalten; bei Anlieferung für Dritte formlose Vollmacht, Ausweis und Kopie des Gebührenbescheids des Abfallerzeugers.',
  payment: 'Nur Kartenzahlung, keine Barzahlung',
  hazardous: true,
  holidays: 'closed',
  hours_note: 'Bitte nicht kurz vor Betriebsschluss anliefern; Abfälle zu Hause vorsortieren. An gesetzlichen Feiertagen geschlossen.',
  fees, fees_source_url: base + 'StGabriel.php',
  not_accepted: ['c-hout'],
  exceptions: X(FT),
  exceptions_source_url: base + 'recyclinghoefe.php',
  checked_at: '2026-12-18',
};
const excl = 'Nicht angenommen: Auto- und Motorradteile (außer Reifen), Ölöfen, Türen und Fenster, behandeltes/imprägniertes Holz, Wand- und Deckenverkleidungen, unsortierter Hausrat aus Wohnungsauflösungen.';
export default [
  L({ ...common, site: 'st-gabriel', district: 'St. Gabriel', name: 'Recyclinghof St. Gabriel', address: 'Liebigstraße, Freiburg im Breisgau',
    hours: H('di 09:00-12:30,13:00-18:00; fr 08:00-13:00; sa 08:00-13:00'),
    limits: 'Teppiche und Laminat bis 20 m²; Kleinmengen Bauschutt bis 50 Liter kostenlos; Restmüll max. 140 Liter pro Anlieferung.',
    accepts: A({ ...FREE, ...P, 'harde-kunststof': '', pmd: 'Verpackungskunststoffe', zonnepanelen: '', matrassen: '', tapijt: 'Teppiche, Teppichböden und Laminat bis 20 m²' }),
    notes: [excl, 'Einziger Hof für Gewerbebetriebe (gewerbliche Elektro-/Schadstoffanlieferung freitags 08:00-13:00).', 'Rund um die Uhr (Mo-So) kostenpflichtige Abgabe von Metall, Schnittgut, Möbelholz, Elektrogeräten, Papier und Styropor nach Terminbuchung über die MAEX-App.', 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'StGabriel.php' }),
  L({ ...common, site: 'carl-mez-strasse', name: 'Recyclinghof Carl-Mez-Straße', address: 'Carl-Mez-Straße 50, Freiburg im Breisgau',
    hours: H('do 08:00-16:00; sa 09:00-16:00'),
    limits: 'Teppiche und Laminat max. 20 m²; Bauschutt kostenlos bis 50 Liter; Restmüll max. 140 Liter pro Anlieferung.',
    accepts: A({ ...FREE, ...P, 'harde-kunststof': '', folie: 'Kunststofffolien', matrassen: '', tapijt: 'Teppiche, Teppichböden und Laminat max. 20 m²' }),
    notes: [excl, 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'carlmez.php' }),
  L({ ...common, site: 'schnaitweg', name: 'Recyclinghof Schnaitweg', address: 'Schnaitweg 7, Freiburg im Breisgau',
    hours: H('mi 09:00-16:00; sa 09:00-13:00'),
    hours_note: 'Samstags keine Schadstoffannahme. Bitte nicht kurz vor Betriebsschluss anliefern. An gesetzlichen Feiertagen geschlossen.',
    limits: 'Restmüll max. 140 Liter pro Anlieferung.',
    fees: [
      { item: 'Restmüll (bis max. 140 Liter)', price: '€ 5,91 pro 35 Liter' },
      { item: 'Wertstoffe, Elektrogeräte, Schnittgut, Altpapier, Schadstoffe', price: 'kostenlos' },
    ],
    fees_source_url: base + 'Schnaitweg.php',
    accepts: A({ ...FREE, kca: 'nicht samstags', altolie: 'nicht samstags', restafval: P.restafval, kringloop: P.kringloop, pmd: 'Verpackungskunststoffe' }),
    not_accepted: ['c-hout', 'puin', 'gips', 'banden', 'tapijt', 'matrassen'],
    notes: [excl, 'Hier zusätzlich nicht angenommen: Bauschutt, Reifen, Teppiche/Teppichböden, Matratzen.', 'Spendenannahme für die FUNDFABRIK.'],
    source_url: base + 'Schnaitweg.php' }),
];
