import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.duesseldorf.de/umweltamt/umwelt-und-verbraucherthemen-von-a-z/abfall/recyclinghoefe';
const kfz = [{ item: 'Rest-/Sperrmüll, gemischte Bauabfälle: Kofferraumladung Pkw (max. 300 l)', price: '15 Euro' }, { item: 'Rest-/Sperrmüll, gemischte Bauabfälle: Kofferraumladung Kombi/Variant (max. 500 l)', price: '25 Euro' }];
const common = {
  kreis: '05111', city: 'Düsseldorf', operator: 'Landeshauptstadt Düsseldorf', appointment: 'none',
  hours: H('mo-sa 08:00-18:00'), hours_note: 'Letzter Einlass 17:45 Uhr. An Heiligabend, Silvester und Rosenmontag geschlossen.',
  access: 'Nur Abfälle aus privaten Düsseldorfer Haushalten; Ausweis als Wohnortnachweis mitbringen.',
  limits: 'Grünabfälle max. 1 m³ pro Tag (Äste max. 10 cm dick, 1 m lang); Autobatterien max. 2 Stück.',
  payment: 'Kartenzahlung mit EC-Karte möglich.',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-02-08': 0 }), exceptions_source_url: src,
  source_url: src, accepts_source_url: src, phone: '0211-8991', none: ['holidays'], checked_at: '2026-12-18',
};
const rhAcc = {
  batterijen: 'kostenlos, Autobatterien max. 2', glas: 'kein Flachglas, kostenlos', textiel: 'kostenlos', altolie: 'bis max. 20 Liter, kostenlos', papier: 'kostenlos', gft: 'kostenlos', cd: 'kostenlos',
  metaal: 'Eisen- und Aluminiumschrott, kostenlos', elektrisch: 'Elektrokleingeräte, kostenlos', tuinafval: 'max. 1 m³ pro Tag, kostenlos', hout: 'nicht getränkt, nicht beschichtet, kostenlos', kurk: 'kostenlos', pmd: 'kostenlos', kca: 'kostenlos',
};
const rhNot = ['vlakglas', 'mineralwolle', 'asbest', 'c-hout'];
const free = { item: 'Wertstoffe, Elektrokleingeräte, Grünabfälle, Holz, Schadstoffe u. a.', price: 'kostenlos' };
export default [
  L({ ...common, site: 'flingern', district: 'Flingern', name: 'Recyclinghof Flingern', address: 'Flinger Broich 15, Düsseldorf', hazardous: true,
    fees: [free, ...kfz],
    accepts: A({ ...rhAcc, frituurvet: 'kostenlos', banden: 'max. 4 Stück, kostenlos', 'koel-vries': 'kostenlos', elektrisch: 'alle Elektrogeräte, kostenlos', restafval: '€ 15 bis 300 l; € 25 bis 500 l', 'grof-restafval': '€ 15 bis 300 l; € 25 bis 500 l', 'bouw-sloopafval': '€ 15 bis 300 l; € 25 bis 500 l' }), not_accepted: rhNot,
    notes: ['Nur hier: Rest- und Sperrmüll, Bauabfälle (kostenpflichtig), Elektrogroßgeräte, Unterhaltungselektronik, Altreifen (max. 4) und Speisefette.'] }),
  L({ ...common, site: 'garath', district: 'Garath', name: 'Recyclinghof Garath', address: 'Frankfurter Straße 253, Düsseldorf', hazardous: true,
    fees: [free], accepts: A(rhAcc), not_accepted: [...rhNot, 'restafval', 'grof-restafval', 'bouw-sloopafval', 'harde-kunststof', 'koel-vries'],
    notes: ['Kein Rest- und Sperrmüll, keine Bauabfälle und keine Elektrogroßgeräte (nur in Flingern).'] }),
  L({ ...common, site: 'lohausen', district: 'Lohausen', name: 'Recyclinghof Lohausen', address: 'Niederrheinstraße 229, Düsseldorf', hazardous: true,
    fees: [free], accepts: A({ ...rhAcc, kca: 'nur freitags und am 3. Samstag im Monat' }), not_accepted: [...rhNot, 'restafval', 'grof-restafval', 'bouw-sloopafval', 'harde-kunststof', 'koel-vries'],
    notes: ['Schadstoffe nur freitags und am 3. Samstag im Monat.', 'Kein Rest- und Sperrmüll, keine Bauabfälle und keine Elektrogroßgeräte (nur in Flingern).'] }),
  L({ kreis: '05111', city: 'Düsseldorf', district: 'Hubbelrath', site: 'zentraldeponie', name: 'Sammelstelle Zentraldeponie Hubbelrath', operator: 'Landeshauptstadt Düsseldorf',
    address: 'Erkrather Landstraße 81, Düsseldorf', appointment: 'none', hours: H('mo-do 07:00-16:00; fr 07:00-15:00'),
    access: 'Nur Abfälle aus Privathaushalten.', hazardous: false, payment: 'Kartenzahlung mit EC-Karte möglich.', phone: '0211-8991', checked_at: '2026-12-18',
    limits: 'Kostenfreie Abfälle max. 300 l; kostenpflichtige Anlieferungen bis 2.000 l.', none: ['exceptions', 'holidays'],
    accepts: A({ glas: 'kostenlos', papier: 'kostenlos', asbest: 'verpackt, kostenlos (max. 300 l)', mineralwolle: 'verpackt, kostenlos (max. 300 l)', metaal: 'kostenlos', hout: 'unbehandelt, kostenlos', puin: 'mineralisch: € 15 bis 300 l … € 100 bis 2.000 l', gips: '€ 15 bis 300 l … € 100 bis 2.000 l', restafval: '€ 15 bis 300 l … € 100 bis 2.000 l', 'grof-restafval': '€ 15 bis 300 l … € 100 bis 2.000 l' }),
    not_accepted: ['kca', 'tuinafval', 'elektrisch'], accepts_source_url: src,
    fees: [{ item: 'Altglas, Altpapier, Schrott, unbehandeltes Holz, verpackter Asbestzement und Mineralwolle (max. 300 l)', price: 'kostenlos' }, ...kfz,
      { item: 'Bauschutt, Gips, Rest-/Sperrmüll: bis 1.000 l', price: '50 Euro' }, { item: 'Bauschutt, Gips, Rest-/Sperrmüll: bis 2.000 l', price: '100 Euro' }],
    notes: ['Keine Schadstoffe, kein Grünschnitt, keine Elektrogeräte.'], source_url: src }),
];
