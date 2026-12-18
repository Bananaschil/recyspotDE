import { H, L, R } from '../lib.mjs';
// Landkreis Weimarer Land (Kreiswerke); Wertstoffhöfe run by Entsorgungsgesellschaft Weimarer Land mbH (EGW). Source: Entsorgungskalender 2027.
const src = 'https://www.weimarerland.de/datei/anzeigen/id/59144,31/entsorgungskalender_weimarerland_2027.pdf';
const common = {
  checked_at: '2026-12-16', kreis: '16071', operator: 'Entsorgungsgesellschaft Weimarer Land mbH (EGW)', appointment: 'none',
  phone: '03644 51499-13',
  access: 'Für private Haushalte des Weimarer Landes, haushaltsübliche Mengen. Den Anweisungen des Personals folgen.',
  fees: [{ item: 'Alttextilien, Batterien, Elektrogeräte, Kühlgeräte, Bildschirme, CDs/DVDs, Mischschrott, Rasenmäher, Grünschnitt, Sperrmüll, Spielzeug, Verpackungen (Papier, Leichtverpackungen, Glas)', price: 'kostenlos' }],
  fees_source_url: src,
  notes: ['Kein Bauschutt und keine Baustellenabfälle; diese über private Recyclinghöfe entsorgen.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Apolda', site: 'am-kalkteich', name: 'Wertstoffhof Apolda', address: 'Am Kalkteich 8, Apolda',
    hours: H('mo-di 07:30-16:00; mi 07:30-18:00; do 07:30-16:00; fr 07:30-15:00; sa 09:00-12:00'),
    alt_hours: [{ label: 'Winterzeit (1. November bis 31. März)', hours: H('mo-di 07:30-16:00; mi 07:30-18:00; do 07:30-16:00; fr 07:30-15:00'), period: { from: '11-01', to: '03-31' } }],
    rules: [R('sa 09:00-12:00', { weeks: 'even', period: { from: '11-01', to: '03-31' } })],
    hours_note: 'Im Winter (1.11. bis 31.3.) samstags nur in geraden Kalenderwochen 09:00-12:00 Uhr geöffnet.',
    notes: [...common.notes, 'LED-, Energiespar- und Leuchtstofflampen nur in Apolda.', 'Photovoltaikmodule nur hier (Betriebshof der EGW), Stromkontakte isoliert.'] }),
  L({ ...common, city: 'Blankenhain', site: 'blankenhainer-weg', name: 'Wertstoffhof Blankenhain', address: 'Blankenhainer Weg 1, Blankenhain',
    hours: H('mo,fr 10:00-12:00,13:00-17:00'),
    alt_hours: [{ label: 'Winterzeit (1. Dezember bis Ende Februar)', hours: H('fr 10:00-12:00,13:00-17:00'), period: { from: '12-01', to: '02-29' } }] }),
];
