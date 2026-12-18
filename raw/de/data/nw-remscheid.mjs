import { H, L } from '../lib.mjs';
// Remscheid: Technische Betriebe Remscheid (TBR) run the Wertstoffhof Solinger Straße (appointment) and the small Wertstoffhof Süd.
const src = 'https://www.tbr-info.de/wertstoffhof.html';
const common = { kreis: '05120', city: 'Remscheid', operator: 'Technische Betriebe Remscheid (TBR)', phone: '02191 16-2840', source_url: src, checked_at: '2026-12-08' };
export default [
  L({ ...common, site: 'solinger-strasse', name: 'Wertstoffhof Solinger Straße', address: 'Solinger Straße (Einfahrt bei Haus-Nr. 14), Remscheid',
    hours: H('mo 08:00-15:45; di 08:00-17:45; mi,do 08:00-15:45; fr,sa 08:00-13:45'),
    appointment: 'required_except', appointment_note: 'Termin nur über das Online-Terminvergabesystem (nicht telefonisch); nur Grünabfälle ohne Termin.',
    appointment_url: 'https://termine-reservieren.de/termine/remscheid/wertstoffhof/',
    hazardous: true,
    access: 'Gewerbliche Anlieferer nur mit ausgefülltem Übernahme-/Nachweisschein kostenlos.',
    limits: 'Bauschutt, Bodenaushub, Gips, Flachglas max. 3,5 t pro Anlieferung; Asbestzement max. 500 kg; Dämmstoffe max. 4 m³. Keine Lithium-Akkus.',
    fees_source_url: 'https://www.tbr-info.de/entsorgungspreise.html',
    notes: ['Ab 2027 Schadstoffannahme samstags nur einmal im Monat (09.01., 06.02., 06.03., 03.04., 08.05., 05.06., 03.07., 07.08., 04.09., 02.10., 06.11., 04.12.2027); Batterien, Elektroschrott, Dispersionsfarben, Altlacke und Leuchtstoffröhren weiterhin jeden Samstag.'] }),
  L({ ...common, district: 'Süd', site: 'sued', name: 'Wertstoffhof Süd', address: 'Lenneper Straße 57 (Parkplatz vor dem Grundstück), Remscheid',
    hours: H('mo-do 08:00-15:30; fr 08:00-12:30; sa 08:00-13:45'),
    appointment: 'none',
    access: 'Nur Remscheider Haushalte; keine gewerblichen Anlieferungen.',
    limits: 'Grünschnitt per Transporter oder Anhänger nur in Säcken.',
    notes: ['Nur Papier/Pappe, Verpackungsglas, Elektro-Kleingeräte, kleinteiliges Metall, Grünschnitt, Alttextilien und Speiseöl; kein Sperrmüll.'] }),
];
