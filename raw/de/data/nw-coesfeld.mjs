import { H, L, A } from '../lib.mjs';
// Kreis Coesfeld: WBC (Wirtschaftsbetriebe Kreis Coesfeld) lists all kommunale Wertstoffhöfe of the Städte/Gemeinden.
const k = '05558';
const src = 'https://wbc-coesfeld.de/wertstoffhoefe';
const free = { item: 'Altholz (Möbel), Batterien, Elektroaltgeräte, Grünschnitt, Sperrmüll, Altmetall, Alttextilien, Papier/Pappe, Hartkunststoffe, CDs, Korken, Lampen', price: 'kostenlos' };
const baseAcc = { hout: 'Möbelholz, kostenlos', batterijen: 'keine Autobatterien/Fahrradakkus, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', tuinafval: 'kostenlos', 'grof-restafval': 'kostenlos', metaal: 'kostenlos', textiel: 'kostenlos', papier: 'kostenlos', 'harde-kunststof': 'kostenlos', cd: 'kostenlos', kurk: 'kostenlos', lampen: 'LED- und Energiesparlampen, Neonröhren' };
const notAcc = ['banden', 'asbest', 'mineralwolle', 'kca'];
const bau = { puin: 'Kleinmengen gegen Entgelt', 'bouw-sloopafval': 'Baumischabfälle, Kleinmengen gegen Entgelt', 'c-hout': 'Bauholz gegen Entgelt' };
const acc = (o = {}) => A({ ...baseAcc, ...o });
const common = { kreis: k, appointment: 'none', checked_at: '2026-12-18', fees: [free], fees_source_url: src, source_url: src, accepts_source_url: src,
  accepts: acc(bau), not_accepted: notAcc, hazardous: false, none: ['exceptions', 'holidays', 'payment'],
  notes: ['Keine Annahme von Autoreifen, Autobatterien, Autoteilen, Fahrradakkus, gefährlichen Abfällen (z. B. Asbest, Mineralwolle) und Sonderabfällen (Schadstoffmobil).'] };
const n = (...extra) => [...common.notes, ...extra];
export default [
  L({ ...common, city: 'Ascheberg', site: 'industriestrasse', phone: '02593 609-0', accepts: acc({ puin: 'bis 1/2 m³ je Haushalt pro Quartal' }), not_accepted: [...notAcc, 'bouw-sloopafval', 'gips'], none: ['exceptions', 'holidays', 'payment', 'access'], name: 'Wertstoffhof Ascheberg', operator: 'Gemeinde Ascheberg', address: 'Industriestraße 1, Ascheberg',
    hours: H('sa 09:00-12:00'), limits: 'Bauschutt bis 1/2 m³ je Haushalt pro Quartal; keine anderen Bauabfälle.' }),
  L({ ...common, city: 'Ascheberg', district: 'Herbern', site: 'herbern', phone: '02593 609-0', accepts: acc({ puin: 'bis 1/2 m³ je Haushalt pro Quartal' }), not_accepted: [...notAcc, 'bouw-sloopafval', 'gips'], none: ['exceptions', 'holidays', 'payment', 'access'], name: 'Wertstoffhof Ascheberg-Herbern', operator: 'Gemeinde Ascheberg', address: 'Ondruper Straße 6, Ascheberg-Herbern',
    hours: H('sa 09:00-12:00'), limits: 'Bauschutt bis 1/2 m³ je Haushalt pro Quartal; keine anderen Bauabfälle.' }),
  L({ ...common, city: 'Coesfeld', site: 'brink', phone: '02541 939-8913', limits: 'Kostenlose Abgabe in haushaltsüblichen Mengen.', fees_source_url: 'https://serviceportal.coesfeld.de/detail/-/vr-bis-detail/dienstleistung/492/show',
    fees: [free, { item: 'Altholz aus Bau/Renovierung', price: '€ 6 bis 0,10 m³; € 12 bis 0,25 m³; € 25 bis 0,5 m³; € 50 bis 1 m³' }, { item: 'Baumischabfälle (u. a. Rigips, Dachpappe, Flachglas, Styropor)', price: '€ 7 bis 0,05 m³ … € 140 bis 1 m³' },
      { item: 'Bauschutt', price: '€ 5 bis 0,10 m³; € 12 bis 0,25 m³; € 18 bis 0,5 m³; € 35 bis 1 m³' }, { item: 'Gartenhölzer (imprägniert)', price: '€ 5 bis 0,05 m³ … € 80 bis 1 m³' }, { item: 'Restmüll', price: '€ 5 bis 0,05 m³ … € 100 bis 1 m³' },
      { item: 'Annahme außerhalb der Öffnungszeiten (Termin über MAEX-App)', price: '€ 4' }],
    accepts: acc({ ...bau, puin: '€ 5 bis 0,10 m³ … € 35 bis 1 m³', 'bouw-sloopafval': '€ 7 bis 0,05 m³ … € 140 bis 1 m³', 'c-hout': 'Gartenhölzer € 5 bis 0,05 m³ … € 80 bis 1 m³', gips: 'als Baumischabfall', dakleer: 'als Baumischabfall', vlakglas: 'als Baumischabfall', restafval: '€ 5 bis 0,05 m³ … € 100 bis 1 m³' }), name: 'Wertstoffhof Coesfeld', operator: 'Stadt Coesfeld', address: 'Brink 37 a, Coesfeld',
    hours: H('mo,mi,fr 13:00-18:00; sa 08:30-13:30'),
    access: 'Für Bürgerinnen und Bürger aus Billerbeck, Coesfeld und Rosendahl.',
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Dülmen', site: 'wierlings-kamp', phone: '02594 12-782', access: 'Für Dülmener Haushalte; bei auswärtigen Kennzeichen ggf. Ausweis oder Abgabenbescheid zeigen.', limits: 'Gartenabfälle max. 4 m³ (kein Rasenschnitt).', fees_source_url: 'https://serviceportal.duelmen.de/detail/-/vr-bis-detail/dienstleistung/604/show',
    fees: [free, { item: 'Bauholz', price: '€ 3 bis 0,05 m³; € 6 bis 0,10 m³; € 12 bis 0,25 m³; € 25 bis 0,5 m³; € 50 bis 1 m³' }, { item: 'Bauhölzer kontaminiert', price: '€ 5 bis 0,05 m³ … € 80 bis 1 m³' },
      { item: 'Baumischabfall (u. a. Gips, Rigips, Dachfolien, Baustyropor)', price: '€ 7 bis 0,05 m³ … € 140 bis 1 m³' }, { item: 'Bauschutt', price: '€ 3 bis 0,05 m³; € 5 bis 0,10 m³; € 12 bis 0,25 m³; € 18 bis 0,5 m³; € 35 bis 1 m³' },
      { item: 'Fett-Safe (Speisefette, max. 3 l)', price: 'erster Eimer € 1, danach Tausch kostenlos' }],
    accepts: acc({ glas: 'kostenlos', tuinafval: 'max. 4 m³, kein Rasenschnitt', piepschuim: 'Verpackungsstyropor kostenlos', folie: 'kostenlos', puin: '€ 3 bis 0,05 m³ … € 35 bis 1 m³', hout: 'Möbelholz kostenlos; Bauholz € 3 bis 0,05 m³ … € 50 bis 1 m³', 'c-hout': '€ 5 bis 0,05 m³ … € 80 bis 1 m³', 'bouw-sloopafval': '€ 7 bis 0,05 m³ … € 140 bis 1 m³', gips: 'als Baumischabfall', frituurvet: 'Fett-Safe-Eimer' }),
    not_accepted: [...notAcc, 'altolie', 'boomstronken'], name: 'Wertstoffhof Dülmen', operator: 'Stadt Dülmen', address: 'Wierlings Kamp 23, Dülmen',
    hours: H('mo-fr 14:00-18:00; sa 09:00-15:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Havixbeck', site: 'luetke-feld', phone: '02507 330', access: 'Für Havixbecker Privathaushalte; Personalausweis bereithalten.', limits: 'Kostenlose Abgabe in haushaltsüblichen Mengen.', accepts: acc({ puin: 'gegen Entgelt', 'bouw-sloopafval': 'gegen Entgelt', 'c-hout': 'Bauholz gegen Entgelt', restafval: 'gegen Entgelt' }), name: 'Wertstoffhof Havixbeck', operator: 'Gemeinde Havixbeck', address: 'Lütke Feld 10, Havixbeck',
    hours: H('mi,fr 13:30-18:00; sa 09:00-13:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Restmüll.') }),
  L({ ...common, city: 'Lüdinghausen', site: 'albert-einstein-strasse', none: ['exceptions', 'holidays', 'payment', 'access', 'limits', 'phone'], accepts: acc({ ...bau, restafval: 'gegen Entgelt' }), name: 'Wertstoffhof Lüdinghausen', operator: 'Stadt Lüdinghausen', address: 'Albert-Einstein-Straße 7, Lüdinghausen',
    hours: H('di 09:00-18:00; do,fr 14:00-18:00; sa 09:00-15:00'),
    notes: n('Gegen Entgelt: Bauholz, Baumischabfälle, Bauschutt, Gartenhölzer, Restmüll.') }),
  L({ ...common, city: 'Nordkirchen', site: 'ferdinand-kortmann-strasse', phone: '02596 917-0', limits: 'Bauabfälle nur in Kleinmengen aus Privathaushalten.', none: ['exceptions', 'holidays', 'payment', 'access'], name: 'Wertstoffhof Nordkirchen', operator: 'Gemeinde Nordkirchen', address: 'Ferdinand-Kortmann-Straße 16, Nordkirchen',
    hours: H('di 15:00-18:00; fr 14:00-17:00; sa 09:00-13:00'),
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten.') }),
  L({ ...common, city: 'Nottuln', site: 'otto-hahn-strasse', phone: '02502 942-0', access: 'Für Nottulner Bürger; Personalausweis bereithalten.', limits: 'Bauabfälle nur in Kleinmengen aus Privathaushalten.', none: ['exceptions', 'holidays'], accepts: acc({ ...bau, restafval: 'gegen Entgelt', frituurvet: 'haushaltsübliche Mengen, kostenlos' }), name: 'Wertstoffhof Nottuln', operator: 'Gemeinde Nottuln', address: 'Otto-Hahn-Straße 19a, Nottuln',
    hours: H('mi,fr 15:00-18:00; sa 09:00-16:00'),
    payment: 'Entgeltpflichtige Anlieferungen nur per EC- oder Kreditkarte.',
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten; Gebühren hängen im Bürocontainer aus.') }),
  L({ ...common, city: 'Olfen', site: 'rudolf-diesel-strasse', phone: '02595/389-0', limits: 'Bauabfälle nur in Kleinmengen aus Privathaushalten.', none: ['exceptions', 'holidays', 'payment', 'access'], name: 'Wertstoffhof Olfen', operator: 'Stadt Olfen', address: 'Rudolf-Diesel-Straße 55, Olfen',
    hours: H('mo 09:00-12:00; mi,fr 15:00-18:00; sa 08:00-14:00'),
    notes: n('Gegen Entgelt Kleinmengen Bauschutt, Baumischabfälle und Bauholz aus Privathaushalten.') }),
  L({ ...common, city: 'Senden', site: 'messingweg', phone: '02597/699-0', access: 'Nur für Bürgerinnen und Bürger der Gemeinde Senden; Ausweis mitführen.', limits: 'Haushaltsübliche Mengen; Bauabfälle nur in kleineren Mengen.', accepts: acc({ ...bau, 'c-hout': 'schadstoffhaltiges Holz gegen Entgelt' }), name: 'Wertstoffhof Senden', operator: 'Gemeinde Senden', address: 'Messingweg 15, Senden',
    hours: H('mi 10:00-18:30; fr 14:00-18:30; sa 09:00-14:00'),
    notes: n('Gegen Entgelt kleinere Mengen Bauholz, Baumischabfälle, Bauschutt und schadstoffhaltiges Holz.') }),
];
