import { H, L } from '../lib.mjs';
// Kreis Heinsberg: two Kleinanlieferplätze of the Kreis, run by EGN.
const src = 'https://service.kreis-heinsberg.de/detail/-/vr-bis-detail/dienstleistung/149644/show';
const common = { kreis: '05370', operator: 'EGN Entsorgungsgesellschaft Niederrhein mbH im Auftrag des Kreises Heinsberg', appointment: 'none', source_url: src, checked_at: '2026-12-08' };
export default [
  L({ ...common, city: 'Gangelt', district: 'Birgden', site: 'hahnbusch', name: 'Kleinanlieferplatz Gangelt-Hahnbusch (Abfallumschlaganlage)',
    address: 'Am Hahnbusch (An der K 3), 52538 Gangelt-Birgden', phone: '02452 13-6645',
    hours: H('mo-fr 07:00-17:00; sa 08:00-13:00'), hazardous: true,
    notes: ['Abfälle zur Beseitigung und Verwertung (u.a. Grünabfälle, Bauschutt, Schrott, Altpapier); Sonderabfälle in haushaltsüblichen Kleinmengen.',
      'Zentrale Sammelstelle für Elektroaltgeräte, kostenlos für private und gewerbliche Anlieferer; ab 20 Großgeräten vorher absprechen.'],
    fees_source_url: 'https://service.kreis-heinsberg.de/detail/-/vr-bis-detail/dienstleistung/149644/show' }),
  L({ ...common, city: 'Wassenberg', district: 'Rothenbach', site: 'rothenbach', name: 'Kleinanlieferplatz Wassenberg-Rothenbach (Deponie)',
    address: '41849 Wassenberg-Rothenbach', phone: '02452 13-6655',
    hours: H('mo 10:00-17:00; fr 10:00-17:00; sa 08:00-13:00'),
    notes: ['Im Eingangsbereich der Deponie Wassenberg-Rothenbach.', 'Elektro-Altgeräte nur der Gruppen 2, 3 und 5.'] }),
];
