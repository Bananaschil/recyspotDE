import { H, L, A } from '../lib.mjs';
// TBZ Technisches Betriebszentrum Flensburg: 3 Recyclinghöfe, read 2026-12-08, re-checked 2026-12-18 (Preisliste 2026, Stadt-Preise).
const src = 'https://tbz-flensburg.de/de/andere-abfaelle/recyclinghoefe';
const feesUrl = 'https://tbz-flensburg.de/file/rehof_preisliste_2026.pdf';
const common = {
  kreis: '01001', city: 'Flensburg', operator: 'TBZ Technisches Betriebszentrum Flensburg', appointment: 'none',
  access: 'Für Kundinnen und Kunden aus der Stadt Flensburg und dem Kreis Schleswig-Flensburg.',
  serves: ['01059'],
  fees: [
    { item: 'Sperrmüll, Elektro-/Metallschrott, Papier/Pappe, Hohlglas, Alttextilien, Verpackungen (durchsichtige Säcke), Batterien, Leuchtstoffröhren', price: 'kostenlos' },
    { item: 'Restabfall lose', price: '€ 2,50 bis 70 l; € 3,00 bis 120 l; € 26,00 pro m³' },
    { item: 'Grünabfall', price: '€ 2,00 bis 35 l; € 2,50 bis 70 l; € 3,00 bis 120 l; € 13,50 pro m³; Grünabfallkarte 5 m³ € 40,00' },
    { item: 'Altholz A1–A3', price: '€ 3,00 bis 35 l; € 5,00 bis 70 l; € 40,00 pro m³' },
    { item: 'Altholz A4', price: '€ 3,50 bis 35 l; € 6,50 bis 70 l; € 60,00 pro m³' },
    { item: 'Bauschutt verwertbar', price: '€ 2,00 bis 10 l; € 5,00 bis 100 l; € 15,00 pro m³' },
    { item: 'Bauschutt nicht verwertbar', price: '€ 2,00 bis 10 l; € 12,00 bis 100 l; € 55,00 pro m³' },
    { item: 'WC, Spülkasten, Waschbecken', price: '€ 3,00 pro Stück' },
    { item: 'Altreifen Pkw', price: '€ 5,00 ohne Felge, € 6,50 mit Felge' },
    { item: 'Lkw-/Traktorreifen bis 1,50 m', price: '€ 30,00 pro Stück' },
    { item: 'Feuerlöscher', price: '€ 20,00 pro Stück (Halon € 61,00)' },
    { item: 'Mehrmengen Sperrmüll', price: '€ 26,00 pro m³' },
    { item: 'Altöl', price: '€ 3,00 pro Liter' },
  ],
  fees_year: 2026, fees_source_url: feesUrl,
  accepts: A({
    'grof-restafval': 'kostenlos; Mehrmengen € 26,00 pro m³', restafval: 'in Säcken oder lose: € 2,50 bis 70 l, € 26,00 pro m³',
    elektrisch: 'kostenlos', metaal: 'kostenlos', papier: 'kostenlos', glas: 'Hohlglas, kostenlos', textiel: 'kostenlos', pmd: 'in durchsichtigen Säcken, kostenlos',
    batterijen: 'Trockenbatterien, kostenlos', lampen: 'kostenlos',
    tuinafval: '€ 2,00 bis 35 l … € 13,50 pro m³ (ohne Stubben, Stücke max. 10 cm Durchmesser)',
    hout: 'A1–A3 € 40,00 pro m³', 'c-hout': 'A4 € 60,00 pro m³', puin: 'verwertbar € 15,00 pro m³; nicht verwertbar € 55,00 pro m³',
    gips: 'Gipskarton als nicht verwertbarer Bauschutt, € 55,00 pro m³',
    banden: 'Pkw € 5,00 ohne Felge, € 6,50 mit Felge',
  }),
  accepts_source_url: src,
  not_accepted: ['dakleer', 'mineralwolle', 'asbest', 'vlakglas', 'boomstronken'],
  limits: 'Grünabfälle ohne Baumstubben und Stücke über 10 cm Durchmesser. Abfälle im Fahrzeug vorsortieren.',
  notes: ['Keine Dachpappe, Dämmstoffe, Asbest/Eternit, Flachglas, Kunststofffenster oder Lichtwellplatten.', 'Grünabfälle ohne Baumstubben und Stücke über 10 cm Durchmesser.'],
  phone: '0461 85-8000',
  none: ['payment', 'exceptions', 'holidays'],
  source_url: src, checked_at: '2026-12-18',
};
const kca = { kca: 'max. 30 kg pro Haushalt und Jahr kostenlos', altolie: '€ 3,00 pro Liter' };
export default [
  L({ ...common, site: 'schleswiger-strasse', name: 'Recyclinghof Schleswiger Straße', address: 'Schleswiger Str. 95A, 24941 Flensburg',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), hazardous: true,
    accepts: [...common.accepts, ...A(kca)],
    notes: [...common.notes, 'Mit Schadstoffannahmestelle: aus Privathaushalten max. 30 kg pro Haushalt und Jahr kostenlos.'] }),
  L({ ...common, site: 'kauslundhof', district: 'Engelsby', name: 'Recyclinghof Kauslundhof', address: 'Kauslundhof, 24943 Flensburg-Engelsby',
    hours: H('mo 08:00-17:00; mi-fr 08:00-17:00; sa 08:00-13:00'), hazardous: false }),
  L({ ...common, site: 'lornsendamm', name: 'Recyclinghof Lornsendamm', address: 'Lornsendamm, 24939 Flensburg',
    hours: H('mo,di 08:00-17:00; do,fr 08:00-17:00; sa 08:00-13:00'), hazardous: false }),
];
