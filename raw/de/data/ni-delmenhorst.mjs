import { H, L, X, A } from '../lib.mjs';
// Stadt Delmenhorst: two Abfall-Annahmestellen run for the city by Abfallwirtschaft Delmenhorst GmbH (ADG).
const src = 'https://www.delmenhorst.de/leben/umwelt/abfallentsorgung/haushalte/annahmestellen.php';
const common = {
  kreis: '03401', city: 'Delmenhorst', operator: 'Abfallwirtschaft Delmenhorst GmbH (ADG)', appointment: 'none', phone: '(04221) 1276-4000',
  access: 'Nur für private Haushalte; keine gewerblichen Anlieferungen (Ausnahme: haushaltsübliche Elektroaltgeräte aus Betrieben).',
  hazardous: true,
  // Round 8: fee list on the ADG Wertstoffhof page (no year given; "jeweils gültige Gebührensatzung").
  fees: [
    { item: 'Gartenabfall (max. 6 m³)', price: '5 € pro m³' },
    { item: 'Restabfall, gemischter Baustellenabfall, Sperrmüll, Matratzen, Flachglas, PVC-Fensterrahmen/Rollläden, Terrassendielen, Teerpappe (max. 4 m³)', price: '10 € pro m³' },
    { item: 'Mineralischer Bauschutt, Asbest, Brandschutztüren bis 0,5 m³ / KMF-Dämmwolle bis 1 m³ pro Jahr', price: 'gebührenfrei (größere Mengen vorher an der städtischen Waage verwiegen, Rechnung durch die Stadt)' },
    { item: 'Übrige angenommene Abfälle', price: 'gebührenfrei' },
  ],
  fees_source_url: 'https://abfallwirtschaft.stadtwerkegruppe-del.de/haushalte/wertstoffhoefe/standorte/',
  limits: 'Gartenabfall max. 6 m³, gebührenpflichtige Abfälle max. 4 m³ je Anlieferung. Mineralischer Bauschutt nur bis 0,5 m³ pro Jahr.',
  payment: 'Bar (Münzen und Scheine bis 20 €) oder Karte; Steller Straße am Kassenautomaten bzw. Schrankenterminal, Lemwerderstraße bei der Kasse an der Eingangskontrolle.',
  holidays: 'closed', exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://abfallwirtschaft.stadtwerkegruppe-del.de/haushalte/wertstoffhoefe/standorte/',
  accepts_source_url: src, checked_at: '2026-12-18',
  source_url: src,
};
const base = {
  kca: 'Altfarben, Lacke, Spraydosen, PU-Schaumdosen', kurk: '', glas: '', tuinafval: '5 € pro m³, max. 6 m³', papier: '', 'bouw-sloopafval': 'Holz, Folien, Dämmstoffe, Laminat: 10 € pro m³, max. 4 m³',
  banden: 'Pkw-Reifen ohne Felgen', metaal: '', altolie: 'auch ölhaltige Abfälle', restafval: '10 € pro m³', batterijen: '', 'grof-restafval': '10 € pro m³, max. 4 m³', cd: '', textiel: '',
  matrassen: '10 € pro m³', vlakglas: '10 € pro m³', dakleer: 'Teerpappe 10 € pro m³',
};
const notes = ['Angenommen werden u. a. Altfarben/-lacke, Spraydosen, Altglas, Altpapier, Altmetall, Altöl, Altmedikamente, Batterien, CDs/DVDs, Korken, Pkw-Altreifen ohne Felgen, PU-Schaumdosen, Textilien.', 'Sperrmüll-Anforderungskarten, Qualitätskompost und Sägespäne erhältlich.'];
export default [
  L({ ...common, site: 'lemwerderstrasse', name: 'Abfall-Annahmestelle Lemwerderstraße', address: 'Lemwerderstraße 26, Delmenhorst',
    location_hint: 'Einmündung Höhe Nordenhamer Straße.',
    hours: H('mo-fr 12:00-18:00; sa 09:00-16:00'), accepts: A(base), not_accepted: ['elektrisch', 'lampen', 'puin', 'asbest', 'mineralwolle'],
    notes: [...notes, 'Elektrogeräte, Lampen und mineralischer Bauschutt nur an der Steller Straße.'] }),
  L({ ...common, site: 'steller-strasse', name: 'Abfall-Annahmestelle Steller Straße (Rückkonsumzentrum)', address: 'Steller Straße 36, Delmenhorst',
    hours: H('mo-fr 09:00-18:00; sa 09:00-16:00'),
    accepts: A({ ...base, elektrisch: '', lampen: 'Energiesparlampen, Leuchtstoffröhren', puin: 'mineralisch, bis 0,5 m³ pro Jahr gebührenfrei, darüber nicht angenommen', asbest: 'bis 0,5 m³ pro Jahr gebührenfrei', mineralwolle: 'KMF bis 1 m³ pro Jahr gebührenfrei' }),
    notes: [...notes, 'Nur hier: Elektro-Groß- und Kleingeräte, Energiesparlampen/Leuchtstoffröhren, mineralischer Baustellenabfall (max. 4 m³, gebührenpflichtig), Ölradiatoren, Brandschutztüren, Asbest/KMF, Nachtspeicheröfen, E-Bike-/E-Scooter-Akkus.'] }),
];
