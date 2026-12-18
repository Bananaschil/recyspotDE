import { H, X, L, A } from '../lib.mjs';
// Stadt Pirmasens (WSP Wirtschafts- und Servicebetrieb): Wertstoffhof Ohmbach on the former Deponie Ohmbachtal.
const SRC = 'https://www.pirmasens.de/leben-in-ps/planen-bauen-wohnen/abfallentsorgung/wertstoffhof-ohmbach/';
const WINTER = H('mo,di,do,fr 09:00-12:00,13:00-17:00; sa 08:30-14:00');
const SUMMER = H('mo,di,do 09:00-12:00,13:00-17:00; fr 09:00-12:00,13:00-18:00; sa 08:30-14:00');
export default [
  L({
    kreis: '07317', city: 'Pirmasens', district: 'Ohmbachtal', site: 'ohmbach', name: 'Wertstoffhof Ohmbach',
    operator: 'Stadt Pirmasens (WSP Wirtschafts- und Servicebetrieb)', address: 'Am Innweg 15, 66955 Pirmasens',
    hours: WINTER,
    alt_hours: [{ label: 'April bis Oktober (freitags bis 18 Uhr)', hours: SUMMER, period: { from: '04-01', to: '10-31' } }],
    appointment: 'none',
    access: 'Nur für Bürger/Gebührenzahler der Stadt Pirmasens; haushaltsübliche Mengen, nach Materialien sortiert.',
    fees: [
      { item: 'Papier, Batterien, CDs, Toner, Elektrogeräte, Lampen, Korken, Haushaltskunststoffe, Metall, Sperrmüll', price: 'kostenlos' },
      { item: 'Altholz A II/III aus Renovierung', price: '€ 5,00 je m³' },
      { item: 'Altholz A IV', price: '€ 10,00 je m³' },
      { item: 'Bauschutt', price: '€ 2,00 je 10 Liter; € 25,00 je ½ m³' },
      { item: 'Flachglas', price: '€ 1,00 je Scheibe; € 1,00 je 5 Glasbausteine' },
      { item: 'Grüngut', price: '€ 5,00 bis 1 m³; größere Mengen € 15,00 je m³' },
      { item: 'Kunststoffe aus Renovierung', price: '€ 5,00 je m³' },
    ],
    fees_source_url: SRC,
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: SRC,
    notes: ['An allen gesetzlichen Feiertagen in Rheinland-Pfalz und am 24.12.2026 geschlossen.', 'Verschenk- und Tauschbörse "Die Gruschelkischd" auf dem Hof.'],
    holidays: 'closed',
    accepts: A({ papier: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos', cartridges: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', kurk: 'kostenlos', 'harde-kunststof': 'kostenlos (Haushalt); aus Renovierung 5,00 € je m³', metaal: 'kostenlos',
      'grof-restafval': 'kostenlos', hout: 'A II/III 5,00 € je m³', 'c-hout': 'A IV 10,00 € je m³', puin: '2,00 € je 10 l; 25,00 € je ½ m³', gips: '2,00 € je 10 l; 25,00 € je ½ m³', vlakglas: '1,00 € je Scheibe', tuinafval: '5,00 € bis 1 m³; darüber 15,00 € je m³' }),
    source_url: SRC, checked_at: '2026-12-18',
  }),
];
