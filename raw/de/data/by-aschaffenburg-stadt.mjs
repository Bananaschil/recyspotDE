import { H, L, X, A } from '../lib.mjs';
const src = 'https://www.stwab.de/recycling';
const preise = 'https://www.stwab.de/Abfall-Stadtreinigung/Recyclinghoefe/Recyclinghoefe/Preisliste-Recyclinghof-01.04.2025-neu.pdf';
const fees = [
  { item: 'Altmetall, Papier/Kartonagen, Hohlglas, Batterien, Kork, Leuchtstoffröhren, Verpackungen und stoffgleiche Kunststoffe', price: 'kostenlos' },
  { item: 'Elektrogeräte aus Aschaffenburg (haushaltsübliche Menge)', price: 'kostenlos; ab 4 Kühlgeräten € 2,00 pro Stück' },
  { item: 'Möbelholz aus Aschaffenburg (haushaltsübliche Menge)', price: 'kostenlos' },
  { item: 'Holz aus Bau/Renovierung A I–A III', price: '€ 30,00 /m³; Türen, Fenster ohne Glas, Paletten € 2,50 pro Stück' },
  { item: 'Holz A IV', price: '€ 50,00 /m³' },
  { item: 'Bauschutt (ohne Gips)', price: '€ 0,80 pro 10 Liter bzw. € 80,00 /m³' },
  { item: 'Gasbeton', price: '€ 1,50 pro 10 Liter bzw. € 65,00 /m³' },
  { item: 'Erdaushub unbelastet', price: '€ 0,30 pro 10 Liter bzw. € 30,00 /m³' },
  { item: 'Baum- und Strauchschnitt', price: 'bis 1 m³ pro Halbjahr kostenlos, darüber € 10,00 /m³' },
  { item: 'Laub / sonstiger Grünabfall (Sack bzw. 100 l)', price: '€ 1,00 / € 2,50' },
  { item: 'Flachglas', price: '€ 5,00 /m²' },
  { item: 'Pkw-/Motorradreifen ohne Felge; mit Felge bis 15"/ab 16"', price: '€ 4,00 / € 2,00; € 8,00 / € 19,00 pro Stück' },
  { item: 'Asbest (verpackt)', price: '€ 300,00 /t; bis 5 Dachplatten € 7,00 /m²' },
  { item: 'Künstliche Mineralfasern (verpackt)', price: '€ 7,00 pro 100 Liter' },
  { item: 'Restmüll, kostenpflichtiger Sperrmüll', price: '€ 240,00 /t; Restmüllsack 70 l € 5,00' },
  { item: 'Teppichboden', price: '€ 0,40 /m²' },
];
const acc = (o = {}) => A({
  metaal: 'Altmetall, Schrott, Aluminium, Dosen', tuinafval: 'Baum- und Strauchschnitt bis 1 m³ pro Halbjahr frei', gft: 'Bioabfall € 4,00 pro Sack', batterijen: 'auch Kfz-Batterien', puin: '€ 80,00 /m³',
  cd: 'CDs, DVDs', elektrisch: '', 'koel-vries': '', grond: 'unbelastete Kleinmengen', glas: '', vlakglas: '€ 5,00 /m²', hout: 'Möbelholz aus Aschaffenburg frei', 'c-hout': '€ 50,00 /m³',
  kurk: '', 'harde-kunststof': 'Kunststoffe und Verbunde', pmd: '', lampen: 'LEDs, Leuchtstoffröhren, Energiesparlampen', papier: '', banden: '€ 4,00 ohne Felge',
  restafval: '€ 240,00 /t', 'grof-restafval': '', piepschuim: 'Formteile und Chips', tapijt: '€ 0,40 /m²', textiel: '', ...o,
});
const common = {
  kreis: '09661', city: 'Aschaffenburg', operator: 'Stadtwerke Aschaffenburg', source_url: src, appointment: 'none', phone: '06021 391-3823',
  fees, fees_source_url: preise, accepts_source_url: src, limits: 'Nur haushaltsübliche Mengen; Großmengen Asbest/KMF nach Absprache.',
  none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
export default [
  L({
    ...common, site: 'fuerther-strasse', name: 'Recyclinghof Fürther Straße',
    address: 'Fürther Straße 13, 63741 Aschaffenburg',
    hours: H('mo-mi 09:00-17:00; do 09:00-19:00; fr-sa 09:00-17:00'),
    hazardous: true, accepts: acc({ kca: 'Schadstoffe (separate Preisliste)', frituurvet: 'Speisefett und -öl', asbest: 'verpackt, Kranentladung von BigBags', mineralwolle: 'staubdicht verpackt' }),
    none: ['payment', 'access', 'holidays', 'exceptions'],
    notes: [
      'Zufahrt per Ampel geregelt; Dienstag bis Freitag meist weniger Andrang.',
      'Einige Abfälle sind gebührenpflichtig (nur gegen Quittung zahlen).',
      'Zusätzlich: Schadstoffannahme, Speisefett/-öl, Kranentladung (z. B. BigBags mit Asbest).',
    ],
  }),
  L({
    ...common, site: 'moerswiesenstrasse', name: 'Recyclinghof Mörswiesenstraße',
    address: 'Mörswiesenstraße 55, 63741 Aschaffenburg',
    hours: H('di 09:00-12:30; mi-do 09:00-12:30,13:30-17:00; fr-sa 09:00-12:30'),
    accepts: acc(), not_accepted: ['kca', 'frituurvet'],
    notes: ['Zufahrt per Ampel geregelt.', 'Einige Abfälle sind gebührenpflichtig (nur gegen Quittung zahlen).', 'Wegen einer Baumaßnahme (DS Smith) bis zum 19.12.2026 geschlossen (Meldung der Stadtwerke vom 01.12.2026).'],
    exceptions: X(Object.fromEntries(Array.from({ length: 19 }, (_, i) => [`2026-12-${String(1 + i).padStart(2, '0')}`, 0]))),
    exceptions_source_url: 'https://www.stwab.de/Unternehmen/News-Termine/Aktuelle-News-Termine/Recyclinghof-Moerswiesenstrasse-55-bis-zum-19.-Dezember-geschlossen.html',
    none: ['payment', 'access', 'holidays', 'exceptions'],
  }),
];
