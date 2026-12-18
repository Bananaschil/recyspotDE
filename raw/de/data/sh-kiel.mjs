import { H, X, L, A } from '../lib.mjs';
// Landeshauptstadt Kiel: Abfallwirtschaftsbetrieb Kiel (ABK), 2 Höfe.
const hoursUrl = 'https://www.abki.de/oeffnungszeiten.html';
const feesUrl = 'https://www.abki.de/dienste/wertstoffhof.html';
const acc = {
  'grof-restafval': 'bis 2 m³ kostenlos, jeder weitere m³ € 42,00', textiel: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', glas: 'Hohlglas, kostenlos', metaal: 'kostenlos', papier: 'kostenlos',
  hout: 'A I–A III € 33,00 pro m³', 'c-hout': 'A IV € 74,00 pro m³', puin: 'verwertbar: bis 0,25 m³ € 15,00, € 80,00 pro m³; nicht verwertbar € 100,00 pro m³',
  gips: 'als nicht verwertbarer Bauschutt € 100,00 pro m³', 'bouw-sloopafval': '€ 80,00 pro m³', mineralwolle: '€ 68,00 pro m³; € 8,30 je 120-l-Sack, luftdicht verpackt',
  dakleer: '€ 435,00 pro m³', tuinafval: 'bis 0,25 m³ € 3,00; € 12,00 pro m³ (mit Grüngutkarte € 10,00)', boomstronken: '€ 12,00 bis 40 cm, € 18,00 bis 60 cm Durchmesser',
  banden: 'Pkw € 5,00 ohne Felge, € 7,00 mit Felge; Lkw € 15,00 / € 20,00', batterijen: 'Lithium-Akkus nur mit abgeklebten Polen',
};
const common = {
  kreis: '01002', city: 'Kiel', operator: 'Abfallwirtschaftsbetrieb Kiel (ABK)', appointment: 'none',
  phone: '0431 / 58 54 - 0',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: hoursUrl,
  fees: [
    { item: 'Sperrgut bis 2 m³ (Kiel)', price: 'kostenlos; jeder weitere m³ € 42,00 (Gebühr)' },
    { item: 'Elektrogeräte, Metallschrott, Papier/Pappe, Glas, Alttextilien', price: 'kostenlos' },
    { item: 'Grünabfall', price: '€ 3,00 pauschal bis 0,25 m³; € 12,00 pro m³ (Gebühr)' },
    { item: 'Altholz A I-A III', price: '€ 33,00 pro m³ (Gebühr)' },
    { item: 'Altholz A IV (Fenster, Türen, Zäune)', price: '€ 74,00 pro m³ (Gebühr)' },
    { item: 'Bauschutt verwertbar', price: '€ 15,00 pauschal bis 0,25 m³; € 80,00 pro m³ (Gebühr)' },
    { item: 'Pkw-Reifen', price: '€ 5,00 ohne Felge, € 7,00 mit Felge (Gebühr)' },
    { item: 'Sperrgut aus anderen Kreisen', price: '€ 42,00 pro m³' },
    { item: 'Grünabfall mit vorab gekaufter Grüngutkarte', price: '€ 10,00 pro m³ (Gebühr)' },
    { item: 'Bauschutt nicht verwertbar (Fremdstoffe, Ytong, Rigips)', price: '€ 100,00 pro m³ (Gebühr)' },
    { item: 'Bau- und Abbruchabfälle gemischt (Kunststofffenster, -türen)', price: '€ 80,00 pro m³ (Gebühr)' },
    { item: 'Dämmstoffe (Glas- und Mineralwolle, luftdicht verpackt)', price: '€ 68,00 pro m³; € 8,30 je 120-l-Sack (Gebühr)' },
    { item: 'Asbesthaltige Abfälle (nur Wellsee, luftdicht verpackt)', price: '€ 436,00 pro m³ (Gebühr)' },
    { item: 'Dachpappe (teerhaltig)', price: '€ 435,00 pro m³ (Gebühr)' },
    { item: 'Baumstubben', price: '€ 12,00 bis 40 cm, € 18,00 bis 60 cm Durchmesser pro Stück (Gebühr)' },
    { item: 'Lkw-Reifen', price: '€ 15,00 ohne Felge, € 20,00 mit Felge (Gebühr)' },
    { item: 'Aktenvernichtung', price: '€ 10,00 Anlieferpauschale zzgl. € 19,50 je 100 l (Gebühr)' },
  ],
  fees_year: 2026, fees_source_url: feesUrl,
  accepts_source_url: feesUrl, holidays: 'closed', checked_at: '2026-12-18', none: ['payment'],
  access: 'Für Kieler Haushalte; Anlieferungen aus anderen Kreisen gegen Pauschale von € 7,14 und Gebühr für Sperrgut.',
  limits: 'Sperrgut bis 2 m³ kostenlos, darüber gebührenpflichtig. Asbest und Dämmstoffe nur luftdicht verpackt.',
  notes: ['Für Anlieferungen aus anderen Kreisen wird eine Pauschale von € 7,14 erhoben.', 'Lithium-Akkus nur mit abgeklebten Polen abgeben.'],
};
export default [
  L({ ...common, district: 'Wellsee', site: 'wellsee', name: 'Wert- und Schadstoffzentrum Kiel',
    address: 'Clara-Immerwahr-Straße 6, 24145 Kiel-Wellsee', hours: H('mo-fr 09:00-17:00; sa 09:00-14:30'),
    hazardous: true, accepts: A({ ...acc, asbest: '€ 436,00 pro m³, luftdicht verpackt', kca: 'nur Kieler Privathaushalte, kostenlos' }),
    access: 'Für Kieler Haushalte; Anlieferungen aus anderen Kreisen gegen Pauschale von € 7,14. Schadstoffe nur von Kieler Privathaushalten (kostenlos); keine gewerblichen Schadstoffe.',
    notes: [...common.notes, 'Asbest und Nachtspeicheröfen werden nur hier angenommen (Asbest und Dämmstoffe luftdicht verpackt).', 'Flohmarktverkauf jeden ersten Donnerstag im Monat.'],
    source_url: 'https://www.abki.de/dienste/entsorgung-und-recycling/abgabestellen/wert-und-schadstoffzentrum.html' }),
  L({ ...common, site: 'daimlerstrasse', name: 'Wertstoffhof Daimlerstraße',
    address: 'Daimlerstraße 2, 24109 Kiel', hours: H('mo-fr 08:00-16:00'), hazardous: false,
    accepts: A(acc), not_accepted: ['asbest'], source_url: feesUrl,
    notes: [...common.notes, 'Flohmarktverkauf jeden ersten Mittwoch im Monat.'] }),
];
