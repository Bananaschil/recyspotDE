import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.bonnorange.de/service/privatpersonen/was-kann-ich-wo-entsorgen/wertstoffhoefe';
const closure = 'https://www.bonnorange.de/presse/pressemeldungen/artikel/erinnerung-wertstoffhof-am-dickobskreuz-schliesst';
const hol = { '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-02-04': '12:00', '2027-02-08': 0 };
const common = {
  kreis: '05314', city: 'Bonn', operator: 'bonnorange AöR', appointment: 'none',
  hours_note: 'Sonntags, Rosenmontag, Karsamstag, Heiligabend, Silvester, Neujahr und an allen gesetzlichen Feiertagen geschlossen; Weiberfastnacht 08:00-12:00 Uhr.',
  access: 'Nur für Abfälle aus dem Bonner Stadtgebiet; Herkunftsnachweis (Personalausweis, Mietvertrag, Arbeitsauftrag o. Ä.) bereithalten. Nur Pkw, max. mit Anhänger. Kleingewerbe mit gefährlichen Abfällen nach telefonischer Voranmeldung.',
  fees: [
    { item: 'Grünabfälle, Metalle, Papier, Elektroaltgeräte, CDs, Korken, Druckerpatronen, Schadstoffe aus Haushalten (max. 30 kg)', price: 'kostenlos' },
    { item: 'Hausmüll, Sperrmüll, brennbare Renovierungsabfälle: 500 l / 1.000 l / 1.500 l / 2.000 l (max.)', price: '12,50 / 25 / 37,50 / 50 Euro' },
    { item: 'Bauschutt bis 100 l', price: '12,50 Euro' },
    { item: 'Bauschutt ab 100 l, je 250 l (max. 1.000 l)', price: '25,00 Euro' },
  ],
  payment: 'Nur Barzahlung', hazardous: true, phone: '0228 - 555 27 20',
  limits: 'Haushaltsübliche Mengen; Äste max. 1 m lang und 10 cm dick; Elektrogroßgeräte ab 5 Stück telefonisch anmelden.',
  exceptions_source_url: src, source_url: src,
  accepts: A({ tuinafval: 'kostenlos (Äste max. 1 m lang, 10 cm dick)', metaal: 'kostenlos', papier: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos (ab 5 Großgeräten anmelden)', cd: 'kostenlos', kurk: 'Naturkorken, kostenlos', cartridges: 'kostenlos', gft: 'für Mieter ohne Biotonne', kca: 'max. 30 kg pro Anlieferung, kostenlos',
    restafval: '€ 12,50 je 500 l (max. 2.000 l)', 'grof-restafval': '€ 12,50 je 500 l (max. 2.000 l)', 'bouw-sloopafval': 'brennbare Renovierungsabfälle € 12,50 je 500 l', puin: 'bis 100 l € 12,50; ab 100 l € 25,00 je 250 l (max. 1.000 l)' }),
  holidays: 'closed', checked_at: '2026-12-18',
};
export default [
  L({ ...common, site: 'am-dickobskreuz', name: 'Wertstoffhof Am Dickobskreuz', address: 'Immenburgstraße 22, 53121 Bonn',
    location_hint: 'Auf dem Gelände der Müllverwertungsanlage Bonn, Einfahrt über die Straße Am Dickobskreuz, Tor 2.',
    hours: H('mo-fr 08:00-17:00'),
    exceptions: X({ '2026-12-07': 0, '2026-12-08': 0, '2026-12-09': 0, '2026-12-10': 0, '2026-12-11': 0, '2026-12-14': 0, '2026-12-15': 0, '2026-12-16': 0, '2026-12-17': 0, '2026-12-18': 0, ...hol }),
    exceptions_source_url: closure, notes: ['Wegen Bauarbeiten vom 7. bis 20.12.2026 geschlossen (Ausweichen auf den Wertstoffhof Südstraße); weitere Schließungen 2027 möglich.'] }),
  L({ ...common, site: 'suedstrasse', name: 'Wertstoffhof Südstraße', address: 'Weststraße 11, 53175 Bonn',
    location_hint: 'Einfahrt über die Südstraße.', hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'), exceptions: X(hol) }),
];
