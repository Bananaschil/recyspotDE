import { H, L, A } from '../lib.mjs';
// Wirtschaftsbetrieb Ludwigshafen (WBL): three Wertstoffhöfe, same hours.
const SRC = 'https://ludwigshafen.de/buergerservice/dienstleistungen/wertstoffhof';
const fees = [
  { item: 'Elektroschrott', price: 'kostenlos' },
  { item: 'Restabfall', price: '€ 4,00 pro Sack' },
  { item: 'Bauschutt', price: 'bis 10 Liter kostenlos; € 5,00 je volle 50 Liter (max. Kofferraum- oder Anhängerladung)' },
  { item: 'Sperrabfall', price: '€ 5,00 pro Pkw-Anlieferung; € 10,00 Anhänger; € 20,00 Kleintransporter' },
  { item: 'Holz aus Umbau und Renovierung', price: '€ 8,00 je angefangene 0,25 m³' },
  { item: 'Altreifen', price: '€ 3,00 Pkw; € 6,00 Lkw; € 20,00 Traktor' },
  { item: 'Altöl (max. 5 Liter)', price: '€ 3,50 pro Anlieferung' },
];
const hof = (site, name, address, phone) => L({
  kreis: '07314', city: 'Ludwigshafen am Rhein', site, name, operator: 'Wirtschaftsbetrieb Ludwigshafen (WBL)', address, appointment: 'none',
  hours: H('mo-fr 08:00-12:00,12:30-16:45; sa 08:00-13:30'),
  fees, fees_source_url: SRC, payment: 'Nur Barzahlung', phone, source_url: SRC, checked_at: '2026-12-18',
  accepts: A({ elektrisch: 'kostenlos', restafval: '4,00 € pro Sack', puin: 'bis 10 l kostenlos; 5,00 € je volle 50 l', 'grof-restafval': '5,00 € Pkw; 10,00 € Anhänger; 20,00 € Kleintransporter', hout: '8,00 € je angefangene 0,25 m³',
    banden: '3,00 € Pkw; 6,00 € Lkw', altolie: '3,50 € pro Anlieferung, max. 5 l' }),
});
export default [
  hof('west', 'Wertstoffhof West', 'Wollstraße 151 (Gelände der ehemaligen Stadtgärtnerei), Ludwigshafen', '0621 504-3421'),
  hof('nord', 'Wertstoffhof Nord', 'Rheinstraße 44, Ludwigshafen', '0621 504-4050'),
  hof('sued', 'Wertstoffhof Süd', 'Brückweg 100, Ludwigshafen', '0621 504-3443'),
];
