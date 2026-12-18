import { H, L } from '../lib.mjs';
// Kreis Coesfeld: WBC (Wirtschaftsbetriebe Kreis Coesfeld) lists all kommunale Wertstoffhöfe of the Städte/Gemeinden.
const k = '05558';
const src = 'https://wbc-coesfeld.de/wertstoffhoefe';
const free = { item: 'Altholz (Möbel), Batterien, Elektroaltgeräte, Grünschnitt, Sperrmüll, Altmetall, Alttextilien, Papier/Pappe, Hartkunststoffe, CDs, Korken, Lampen', price: 'kostenlos' };
const common = { kreis: k, appointment: 'none', checked_at: '2026-12-16', fees: [free], fees_source_url: src, source_url: src,
  notes: ['Keine Annahme von Autoreifen, Autobatterien, Autoteilen, Fahrradakkus, gefährlichen Abfällen (z. B. Asbest, Mineralwolle) und Sonderabfällen (Schadstoffmobil).'] };
const n = (...extra) => [...common.notes, ...extra];
export default [
  L({ ...common, city: 'Ascheberg', site: 'industriestrasse', name: 'Wertstoffhof Ascheberg', operator: 'Gemeinde Ascheberg', address: 'Industriestraße 1, Ascheberg',
    hours: H('sa 09:00-12:00'), limits: 'Bauschutt bis 1/2 m³ je Haushalt pro Quartal; keine anderen Bauabfälle.' }),
  L({ ...common, city: 'Ascheberg', district: 'Herbern', site: 'herbern', name: 'Wertstoffhof Ascheberg-Herbern', operator: 'Gemeinde Ascheberg', address: 'Ondruper Straße 6, Ascheberg-Herbern',
    hours: H('sa 09:00-12:00'), limits: 'Bauschutt bis 1/2 m³ je Haushalt pro Quartal; keine anderen Bauabfälle.' }),
  L({ ...common, city: 'Coesfeld', site: 'brink', name: 'Wertstoffhof Coesfeld', operator: 'Stadt Coesfeld', address: 'Brink 37 a, Coesfeld',
    hours: H('mo,mi,fr 13:00-18:00; sa 08:30-13:30'),
    access: 'Für Bürgerinnen und Bürger aus Billerbeck, Coesfeld und Rosendahl.',
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Dülmen', site: 'wierlings-kamp', name: 'Wertstoffhof Dülmen', operator: 'Stadt Dülmen', address: 'Wierlings Kamp 23, Dülmen',
    hours: H('mo-fr 14:00-18:00; sa 09:00-15:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Havixbeck', site: 'luetke-feld', name: 'Wertstoffhof Havixbeck', operator: 'Gemeinde Havixbeck', address: 'Lütke Feld 10, Havixbeck',
    hours: H('mi,fr 13:30-18:00; sa 09:00-13:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Restmüll.') }),
  L({ ...common, city: 'Lüdinghausen', site: 'albert-einstein-strasse', name: 'Wertstoffhof Lüdinghausen', operator: 'Stadt Lüdinghausen', address: 'Albert-Einstein-Straße 7, Lüdinghausen',
    hours: H('di 09:00-18:00; do,fr 14:00-18:00; sa 09:00-15:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Nordkirchen', site: 'ferdinand-kortmann-strasse', name: 'Wertstoffhof Nordkirchen', operator: 'Gemeinde Nordkirchen', address: 'Ferdinand-Kortmann-Straße 16, Nordkirchen',
    hours: H('di 15:00-18:00; fr 14:00-17:00; sa 09:00-13:00'),
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten.') }),
  L({ ...common, city: 'Nottuln', site: 'otto-hahn-strasse', name: 'Wertstoffhof Nottuln', operator: 'Gemeinde Nottuln', address: 'Otto-Hahn-Straße 19a, Nottuln',
    hours: H('mi,fr 15:00-18:00; sa 09:00-16:00'),
    payment: 'Entgeltpflichtige Anlieferungen nur per EC- oder Kreditkarte.',
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten; Gebühren hängen im Bürocontainer aus.') }),
  L({ ...common, city: 'Olfen', site: 'rudolf-diesel-strasse', name: 'Wertstoffhof Olfen', operator: 'Stadt Olfen', address: 'Rudolf-Diesel-Straße 55, Olfen',
    hours: H('mo 09:00-12:00; mi,fr 15:00-18:00; sa 08:00-14:00'),
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten.') }),
  L({ ...common, city: 'Senden', site: 'messingweg', name: 'Wertstoffhof Senden', operator: 'Gemeinde Senden', address: 'Messingweg 15, Senden',
    hours: H('mi 10:00-18:30; fr 14:00-18:30; sa 09:00-14:00'),
    notes: n('Gegen Entgelt kleinere Mengen Bauholz, Baumischabfälle, Bauschutt und schadstoffhaltiges Holz.') }),
];
