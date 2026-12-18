import { H, L, A } from '../lib.mjs';
const info = 'https://service.kreis-heinsberg.de/detail/-/vr-bis-detail/dokument/149683/download?_19_WAR_vrportlet_priv_r_p_action=vr-bis-detail-dienstleistung-show';
const sw = '€ 3,00 bis 0,1 m³; € 12,00 bis 0,5 m³; € 24,00 bis 1,0 m³; € 36,00 bis 1,5 m³; € 48,00 bis 2,0 m³';
const feesBase = [
  { item: 'Gemischte Siedlungsabfälle, Baustellenabfälle, Altholz (max. 2,0 m³ pro Tag)', price: sw },
  { item: 'Bauschutt und Bodenaushub (max. 0,5 m³ pro Tag)', price: '€ 10,00' },
  { item: 'Pflanzliche Abfälle', price: '€ 5,00 je angefangene 0,5 m³' },
  { item: 'Altreifen Pkw/Kraftrad (max. 4)', price: '€ 3,00 pro Reifen' },
  { item: 'Papier und Pappe, Hohlglas, Altmetall, Altmedikamente, Elektroaltgeräte, Schadstoffe aus Privathaushalten', price: 'gebührenfrei' },
  { item: 'Sperrmüll mit Sperrmüllkarte der Kommune (max. 2x jährlich bis 2 m³)', price: 'gebührenfrei' },
];
const accBase = { restafval: sw, 'bouw-sloopafval': sw, hout: sw, puin: 'max. 0,5 m³ pro Tag, € 10,00', grond: 'max. 0,5 m³ pro Tag, € 10,00', tuinafval: '€ 5,00 je angefangene 0,5 m³', banden: 'max. 4, € 3,00 pro Reifen',
  papier: 'gebührenfrei', glas: 'Hohlglas, gebührenfrei', metaal: 'gebührenfrei', 'grof-restafval': 'mit Sperrmüllkarte max. 2x jährlich bis 2 m³ gebührenfrei' };
// Kreis Heinsberg: two Kleinanlieferplätze of the Kreis, run by EGN.
const src = 'https://service.kreis-heinsberg.de/detail/-/vr-bis-detail/dienstleistung/149644/show';
const common = { kreis: '05370', operator: 'EGN Entsorgungsgesellschaft Niederrhein mbH im Auftrag des Kreises Heinsberg', appointment: 'none', source_url: src, checked_at: '2026-12-18',
  fees_source_url: info, accepts_source_url: info, payment: 'Bar oder EC-Karte mit PIN',
  access: 'Kleinanlieferer; Sperrmüll gebührenfrei nur mit Sperrmüllkarte der Wohnkommune und Personalausweis.',
  none: ['exceptions', 'holidays'] };
export default [
  L({ ...common, city: 'Gangelt', district: 'Birgden', site: 'hahnbusch', name: 'Kleinanlieferplatz Gangelt-Hahnbusch (Abfallumschlaganlage)',
    address: 'Am Hahnbusch (An der K 3), 52538 Gangelt-Birgden', phone: '02452 13-6645',
    hours: H('mo-fr 07:00-17:00; sa 08:00-13:00'), hazardous: true,
    notes: ['Abfälle zur Beseitigung und Verwertung (u.a. Grünabfälle, Bauschutt, Schrott, Altpapier); Sonderabfälle in haushaltsüblichen Kleinmengen.',
      'Zentrale Sammelstelle für Elektroaltgeräte, kostenlos für private und gewerbliche Anlieferer; ab 20 Großgeräten vorher absprechen.', 'Gebühren laut Abfall-Info des Kreises (Stand Januar 2025, gültig ab 01.01.2025).'],
    fees: [...feesBase, { item: 'Asbesthaltige Baustoffe, Altholz mit gefährlichen Stoffen (max. 0,5 m³ pro Tag)', price: '€ 40,00' }, { item: 'Baustoffe auf Gipsbasis, Dämmmaterial', price: '€ 20,00' },
      { item: 'Ohne Verwiegung (unter 400 kg Mindestlast) über 2,0 m³', price: '€ 60,00 bis 2,5 m³; € 72,00 bis 3,0 m³' }],
    accepts: A({ ...accBase, asbest: 'max. 0,5 m³ pro Tag, € 40,00', 'c-hout': 'max. 0,5 m³ pro Tag, € 40,00', gips: '€ 20,00', mineralwolle: '€ 20,00', kca: 'Privathaushalte gebührenfrei', elektrisch: 'gebührenfrei', 'koel-vries': 'gebührenfrei' }),
    limits: 'Kleinmengen je Anlieferer und Tag: Siedlungs-/Baustellenabfälle und Altholz max. 2,0 m³, Bauschutt/Boden und Asbest max. 0,5 m³, Altreifen max. 4. Elektrogroßgeräte ab 20 Stück vorher absprechen.' }),
  L({ ...common, city: 'Wassenberg', district: 'Rothenbach', site: 'rothenbach', name: 'Kleinanlieferplatz Wassenberg-Rothenbach (Deponie)',
    address: 'Rödger Bahn, 41849 Wassenberg', phone: '02452 13-6655', hazardous: true,
    fees: [...feesBase, { item: 'Baustoffe auf Gipsbasis (max. 0,5 m³ pro Tag)', price: '€ 20,00' }],
    accepts: A({ ...accBase, gips: 'max. 0,5 m³ pro Tag, € 20,00', kca: 'nur am Schadstoffmobil, 1. Freitag im Monat 10–16 Uhr', elektrisch: 'nur kleinere Geräte, gebührenfrei' }),
    not_accepted: ['asbest', 'c-hout', 'mineralwolle', 'koel-vries'],
    limits: 'Kleinmengen je Anlieferer und Tag: Siedlungs-/Baustellenabfälle und Altholz max. 2,0 m³, Bauschutt/Boden und Gips max. 0,5 m³, Altreifen max. 4; Sperrmüll mit Karte max. 2 m³.',
    hours: H('mo 10:00-17:00; fr 10:00-17:00; sa 08:00-13:00'),
    notes: ['Im Eingangsbereich der Deponie Wassenberg-Rothenbach.', 'Keine großen Elektrogeräte (Waschmaschinen, Herde, Kühlgeräte, Nachtspeicheröfen); diese nur in Gangelt-Hahnbusch.', 'Schadstoffmobil jeden 1. Freitag im Monat 10–16 Uhr.', 'Gebühren laut Abfall-Info des Kreises (Stand Januar 2025).'] }),
];
