import { H, L } from '../lib.mjs';
// Westerwaldkreis-AbfallwirtschaftsBetrieb (WAB): no classic Wertstoffhöfe; citizens deliver to the two Restabfalldeponien and the Moschheim site.
const OP = 'Westerwaldkreis-AbfallwirtschaftsBetrieb (WAB)';
const SRC = 'https://wab.rlp.de/der-wab/entsorgungsanlagen/';
const dep = (city, site, address) => L({
  kreis: '07143', city, site, name: `Deponie ${city} (Annahmestelle)`, operator: OP, address, appointment: 'none',
  hours: H('mo-fr 08:00-16:00; sa 08:00-12:00'),
  alt_hours: [{ label: 'Sommer (2. Mai bis 30. September)', hours: H('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-12:00'), period: { from: '05-02', to: '09-30' } }],
  fees: [
    { item: 'Sperrige Abfälle', price: 'nach Gewicht gemäß Gebührentarif' },
    { item: 'Grünabfälle', price: 'gebührenpflichtig; einmal im Jahr bis 200 kg frei gegen Grünabfall-Gutschein' },
    { item: 'Kühlgeräte, Elektrokleingeräte, Wertstoffschrott', price: 'kostenlos' },
  ],
  fees_source_url: 'https://wab.rlp.de/fileadmin/Files/PDF/AnnahmepreiseWAB_2026.pdf',
  notes: ['Selbstanlieferung von Sperrabfall, Grünabfall, Wertstoffschrott, Kühl- und Elektrogeräten; Abfälle werden gewogen.', 'Sonderabfälle nur in Moschheim oder am Umweltmobil.'],
  phone: '02602 6806-55', source_url: SRC,
});
export default [
  dep('Meudt', 'deponie', 'An der L 300, 56414 Meudt'),
  dep('Rennerod', 'deponie', 'Vor Wetzelscheid 1, 56477 Rennerod'),
  L({
    kreis: '07143', city: 'Moschheim', site: 'wab-annahmestelle', name: 'WAB Service-Center Moschheim (Sonderabfallannahme)', operator: OP,
    address: 'Bodener Straße 15, 56424 Moschheim', appointment: 'none',
    hours: H('mo-mi 08:30-12:00; do 08:30-18:00; fr 08:30-12:00'),
    access: 'Für Haushaltskunden aus dem Westerwaldkreis.',
    hazardous: true,
    fees: [{ item: 'Altöl', price: '€ 0,40 pro Liter' }, { item: 'Elektrokleingeräte, Leuchtstoffröhren und Energiesparlampen', price: 'kostenlos' }],
    fees_source_url: 'https://wab.rlp.de/entsorgung/sonderabfall/',
    limits: 'Leuchtstoffröhren max. 50 Stück.',
    notes: ['Annahme von Sonderabfällen (Problemstoffe), Elektrokleingeräten, Leuchtstoffröhren, Altmedikamenten, Frittierfett und Korken. Keine Gasflaschen.', 'Kein Sperrabfall und kein Grünabfall; dafür die Deponien Meudt und Rennerod.'],
    phone: '02602 6806-55',
    source_url: 'https://wab.rlp.de/erreichbarkeit-und-oeffnungszeiten/',
  }),
];
