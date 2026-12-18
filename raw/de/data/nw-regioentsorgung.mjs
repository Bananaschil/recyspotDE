import { H, L, A } from '../lib.mjs';
// RegioEntsorgung AöR: Wertstoffhöfe in Baesweiler, Herzogenrath, Stolberg, Würselen (Städteregion Aachen).
// RegioEntsorgung also runs Linnich (Kreis Düren, 05358), not included here.
const url = (s) => `https://regioentsorgung.de/service/servicestandorte/wertstoffhoefe/wertstoffhof-${s}`;
const common = { kreis: '05334', operator: 'RegioEntsorgung AöR', appointment: 'none', phone: '02403 - 555 0 666', hazardous: false,
  checked_at: '2026-12-18', none: ['payment', 'exceptions', 'holidays'], limits: 'Nur haushaltsübliche Mengen; Gartenabfälle bis 1,5 m³ pro Tag.' };
const base = { papier: 'kostenlos', glas: 'kostenlos', textiel: 'Textilien und Schuhe, kostenlos', 'harde-kunststof': 'kostenlos', batterijen: 'Kleinbatterien, kostenlos', lampen: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', cd: 'kostenlos', kurk: 'kostenlos', pmd: 'im gelben Sack, kostenlos' };
const acc = (s) => `Nur für Bürgerinnen und Bürger der ${s}; Personalausweis bereithalten.`;
export default [
  L({ ...common, city: 'Baesweiler', site: 'beggendorfer-strasse', name: 'Wertstoffhof Baesweiler', address: 'Beggendorfer Straße, 52499 Baesweiler',
    hours: H('mo 08:30-12:30,13:00-16:30; mi 13:00-17:00; fr 08:30-12:30,13:00-17:00; sa 08:00-13:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 08:30-12:30,13:00-16:30; mi 13:00-19:00; fr 08:30-12:30,13:00-18:00; sa 08:00-15:00'), period: { from: '04-01', to: '10-31' } }],
    access: acc('Stadt Baesweiler'),
    fees: [{ item: 'Wertstoffe, Gartenabfälle (bis 1,5 m³/Tag), Elektrogeräte in haushaltsüblichen Mengen', price: 'kostenlos' },
      { item: 'Altholz (bis 1 m³/Tag), Bauschutt (bis 0,5 m³/Tag), Sperrmüll (bis 1 m³)', price: 'kostenpflichtig' }],
    fees_source_url: url('baesweiler'), accepts_source_url: url('baesweiler'),
    accepts: A({ ...base, frituurvet: 'nicht in Glas, kostenlos', tuinafval: 'bis 1,5 m³ pro Tag, kostenlos', hout: 'A I–A III bis 1 m³ pro Tag, kostenpflichtig', puin: 'mineralisch bis 0,5 m³ pro Tag, kostenpflichtig (kein Bimsstein, Gipskarton, Leichtbausteine)', 'grof-restafval': 'bis 1 m³, kostenpflichtig' }),
    not_accepted: ['gips'],
    limits: 'Haushaltsübliche Mengen; Gartenabfälle bis 1,5 m³, Altholz bis 1 m³ und Bauschutt bis 0,5 m³ pro Tag; Sperrmüll bis 1 m³.',
    source_url: url('baesweiler') }),
  L({ ...common, city: 'Herzogenrath', site: 'eygelshovener-strasse', name: 'Wertstoffhof Herzogenrath', address: 'Eygelshovener Straße 69a, 52134 Herzogenrath',
    hours: H('di 08:30-12:00; do 13:00-19:00; sa 08:30-13:30'),
    access: acc('Stadt Herzogenrath'),
    fees: [{ item: 'Wertstoffe, Altholz (Innenholz), Gartenabfälle (bis 1,5 m³/Tag), Sperrmüll und Metall aus dem Haushalt, Elektrogeräte in haushaltsüblichen Mengen', price: 'kostenlos' }],
    fees_source_url: url('herzogenrath'), accepts_source_url: url('herzogenrath'),
    accepts: A({ ...base, frituurvet: 'nicht in Glas, kostenlos', hout: 'nur Innenholz, kostenlos', tuinafval: 'bis 1,5 m³ pro Tag, kostenlos', 'grof-restafval': 'nur Haushaltsgegenstände, kostenlos', metaal: 'nur Haushaltsgegenstände, kostenlos', vlakglas: 'ohne Rahmen, kein Drahtglas, kostenlos' }),
    not_accepted: ['puin', 'bouw-sloopafval', 'kca', 'banden', 'asbest', 'c-hout'],
    notes: ['Keine Abbruchgegenstände, Bauschutt, Sonderabfälle, Altreifen, Dispersionsfarben oder Asbest.'],
    source_url: url('herzogenrath') }),
  L({ ...common, city: 'Stolberg', site: 'hasencleverstrasse', name: 'Wertstoffhof Stolberg', address: 'Hasencleverstraße 29, 52222 Stolberg',
    hours: H('mo-fr 07:30-18:00; sa 07:30-14:00'),
    access: acc('Stadt Stolberg'),
    fees: [{ item: 'Wertstoffe, Bioabfall, Gartenabfälle, Elektrogeräte in haushaltsüblichen Mengen', price: 'kostenlos' }],
    fees_source_url: url('stolberg'), accepts_source_url: url('stolberg'), limits: 'Nur haushaltsübliche Mengen.',
    accepts: A({ ...base, gft: 'kostenlos', tuinafval: 'kostenlos' }),
    source_url: url('stolberg') }),
  L({ ...common, city: 'Würselen', site: 'honigmannstrasse', name: 'Wertstoffhof Würselen', address: 'Honigmannstraße 5, 52146 Würselen',
    hours: H('di-fr 13:00-18:00; sa 09:00-13:00'),
    access: acc('Stadt Würselen'),
    fees: [{ item: 'Wertstoffe, Altholz (Innenholz), Flachglas, Sperrmüll und Metall aus dem Haushalt, Elektrogeräte in haushaltsüblichen Mengen', price: 'kostenlos' }],
    fees_source_url: url('wuerselen'), accepts_source_url: url('wuerselen'), limits: 'Nur haushaltsübliche Mengen.',
    accepts: A({ ...base, hout: 'nur Innenholz, kostenlos', vlakglas: 'kostenlos', frituurvet: 'nicht in Glas, kostenlos', 'grof-restafval': 'nur Haushaltsgegenstände, kostenlos', metaal: 'nur Haushaltsgegenstände, kostenlos', restafval: 'nur in gebührenpflichtigen Restabfallsäcken' }),
    notes: ['Restmüll nur in gebührenpflichtigen Restabfallsäcken.'],
    source_url: url('wuerselen') }),
];
