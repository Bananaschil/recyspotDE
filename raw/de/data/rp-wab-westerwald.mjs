import { H, L, A } from '../lib.mjs';
// Westerwaldkreis-AbfallwirtschaftsBetrieb (WAB): no classic Wertstoffhöfe; citizens deliver to the two Restabfalldeponien and the Moschheim site.
const OP = 'Westerwaldkreis-AbfallwirtschaftsBetrieb (WAB)';
const SRC = 'https://wab.rlp.de/der-wab/entsorgungsanlagen/';
const dep = (city, site, address, extra = {}) => L({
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
  payment: 'Bis 25 € bar oder EC-Karte; sonst Gebührenbescheid mit 19 € Verwaltungskostenpauschale.',
  accepts: A({ restafval: 'nach Gewicht', 'grof-restafval': 'nach Gewicht', 'bouw-sloopafval': 'nach Gewicht', puin: 'nach Aushang', banden: 'nur Pkw-Reifen', piepschuim: 'nach Gewicht', tuinafval: 'gebührenpflichtig; einmal im Jahr bis 200 kg mit Gutschein frei',
    'koel-vries': 'kostenlos', elektrisch: 'kostenlos (Kleingeräte)', metaal: 'kostenlos', mineralwolle: 'nur in verschlossenen Big-Bags' }),
  accepts_source_url: 'https://wab.rlp.de/fileadmin/Files/PDF/AnnahmepreiseWAB_2026.pdf', checked_at: '2026-12-18',
  phone: '02602 6806-55', source_url: SRC, ...extra,
});
export default [
  dep('Meudt', 'deponie', 'An der L 300, 56414 Meudt'),
  dep('Rennerod', 'deponie', 'Vor Wetzelscheid 1, 56477 Rennerod', {
    accepts: A({ restafval: 'nach Gewicht', 'grof-restafval': 'nach Gewicht', 'bouw-sloopafval': 'nach Gewicht', puin: 'nach Aushang', banden: 'nur Pkw-Reifen', piepschuim: 'nach Gewicht', tuinafval: 'gebührenpflichtig; einmal im Jahr bis 200 kg mit Gutschein frei',
      'koel-vries': 'kostenlos', elektrisch: 'kostenlos (Kleingeräte)', metaal: 'kostenlos', mineralwolle: 'nur in verschlossenen Big-Bags (Deckenplatten nur hier)', asbest: 'nur hier, in verschlossenen Big-Bags' }),
  }),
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
    accepts: A({ kca: '', elektrisch: 'kostenlos (Kleingeräte)', lampen: 'kostenlos, max. 50 Leuchtstoffröhren', altolie: '0,40 € pro l', frituurvet: '', kurk: '' }),
    not_accepted: ['gasflessen', 'grof-restafval'], checked_at: '2026-12-18',
    phone: '02602 6806-55',
    source_url: 'https://wab.rlp.de/erreichbarkeit-und-oeffnungszeiten/',
  }),
];
