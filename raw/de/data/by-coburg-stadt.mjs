import { H, L, A } from '../lib.mjs';
// Stadt Coburg: CEB-Wertstoffhof of the Coburger Entsorgungs- und Baubetrieb (Kommunalunternehmen der Stadt Coburg).
// "Sommerzeit"/"Winterzeit" = clock-change based. Fees from the Annahmeliste "Preise ab 13.04.2026" (raw PDF reading order).
const src = 'https://ceb-coburg.de/entsorgungswege/wertstoffhof';
const fees = 'https://ceb-coburg.de/files/uploads/Dokumente/Home_WSH_Gebuehren_2026-04.pdf';
export default [
  L({
    kreis: '09463', city: 'Coburg', site: 'glender-strasse', name: 'CEB-Wertstoffhof Coburg',
    operator: 'Coburger Entsorgungs- und Baubetrieb CEB (AöR)', address: 'Glender Straße 27, 96450 Coburg', phone: '09561 749-5555',
    hours: H('di-sa 10:00-18:00'), appointment: 'none',
    alt_hours: [{ label: 'Winterzeit', hours: H('di-sa 10:00-17:00'), period: { wintertime: true, offset_days: 0 } }],
    access: 'Nur für Haushalte und Kleingewerbe aus der Stadt Coburg; keine Anlieferungen aus dem Landkreis Coburg.',
    fees: [
      { item: 'Verpackungen, Hartkunststoff, Papier/Pappe, Lampen, Kleinbatterien, Metallschrott, private Grünabfälle, Wurzelstöcke bis 20 cm Ø, privater Bauschutt und Flachglas bis 100 Liter, Altkleider, Altglas, Speisefette, Speisereste, CDs, Toner, Korken, Elektrogeräte', price: 'kostenlos' },
      { item: 'Sperrmüll, Kleinmüll und Altholz bis 0,5 m³', price: '€ 10,00 pauschal' },
      { item: 'Sperrmüll, Kleinmüll und Altholz bis 1 m³', price: '€ 20,00 pauschal' },
      { item: 'Sperrmüll, Kleinmüll und Altholz 2 m³', price: '€ 40,00 pauschal' },
      { item: 'Sperrmüll, Kleinmüll und Altholz gewerblich', price: '€ 50,00 pro m³' },
      { item: 'Grüngut gewerblich', price: '€ 8,00 pro m³' },
      { item: 'Wurzelstöcke über 20 cm Ø', price: '€ 17,00 pro Stück' },
      { item: 'Erdaushub', price: '€ 15,00 pro m³' },
      { item: 'Bauschutt', price: '€ 40,00 pro m³' },
      { item: 'Gips, Porenbeton', price: '€ 110,00 pro m³' },
      { item: 'Pkw-Reifen', price: '€ 4,50 pro Stück' },
      { item: 'Lkw-Reifen', price: '€ 13,00 pro Stück' },
    ],
    fees_source_url: fees,
    limits: 'Sperrmüll, Kleinmüll und Altholz max. 2 m³ pro Tag; Erdaushub und Bauschutt max. 5 m³ pro Tag; Gips/Porenbeton max. 1 m³ pro Tag.',
    notes: ['Keine Annahme von belastetem Bauschutt (z. B. Asbest, Dämmmaterial), Nachtspeichergeräten, Gel- und Autobatterien, Ölöfen und Benzingeräten.', 'Das Personal hilft nicht beim Ausladen.'],
    accepts: A({
      pmd: '', 'harde-kunststof': '', papier: '', lampen: '', batterijen: 'nur Kleinbatterien', metaal: '', textiel: '', glas: '', frituurvet: '', gft: 'Speisereste nur aus Privathaushalten', cd: '', cartridges: '', kurk: '', elektrisch: '',
      tuinafval: 'privat kostenlos; gewerblich € 8,00 pro m³', boomstronken: 'bis 20 cm Ø kostenlos; darüber € 17,00 pro Stück',
      puin: 'privat bis 100 Liter kostenlos; sonst € 40,00 pro m³, max. 5 m³ pro Tag', vlakglas: 'privat bis 100 Liter kostenlos',
      'grof-restafval': 'bis 0,5 m³ € 10,00, bis 1 m³ € 20,00, 2 m³ € 40,00 (pauschal); gewerblich € 50,00 pro m³', restafval: 'Kleinmüll wie Sperrmüll berechnet', hout: 'wie Sperrmüll berechnet',
      grond: '€ 15,00 pro m³, max. 5 m³ pro Tag', gips: 'Gips und Porenbeton € 110,00 pro m³, max. 1 m³ pro Tag', banden: 'Pkw € 4,50, Lkw € 13,00 pro Stück',
    }),
    not_accepted: ['asbest', 'mineralwolle'],
    accepts_source_url: fees, fees_year: 2026,
    none: ['payment', 'exceptions', 'holidays'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
