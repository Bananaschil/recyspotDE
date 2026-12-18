import { H, L, A } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Landkreis Altenkirchen (Eigenbetrieb): BWH Nauroth and Wertstoffhöfe Altenkirchen, Kirchen-Wehbach.
const B = 'https://www.awb-ak.de/de/der-awb/';
const hof = (city, site, name, address, source, extra = {}) => L({
  kreis: '07132', city, site, name, operator: 'Abfallwirtschaftsbetrieb Landkreis Altenkirchen', address,
  hours: H('mo-fr 08:30-12:00,12:30-16:00; sa 08:30-12:00'),
  access: 'Annahmestelle für Bürgerinnen und Bürger sowie Kleingewerbebetriebe.',
  fees: [
    { item: 'Elektro- und Elektronikgeräte', price: 'kostenlos' },
    { item: 'Papier, Pappe, Kartonagen', price: 'kostenlos' },
    { item: 'Grünschnitt, Sperrabfall', price: 'im Rahmen der Satzung teilweise kostenfrei' },
  ],
  fees_source_url: B + source + '/',
  notes: ['Gebühren per Aushang vor Ort; Abfälle möglichst vorsortiert anliefern.'],
  phone: '02681 81-3071', source_url: B + source + '/', appointment: 'none', checked_at: '2026-12-18', ...extra,
});
export default [
  hof('Nauroth', 'bwh', 'Betriebs- und Wertstoffhof Nauroth', 'Zum alten Sand, 57583 Nauroth', 'bwh-nauroth', {
    accepts: A({ tuinafval: '', restafval: '', 'bouw-sloopafval': '', asbest: '', mineralwolle: '', hout: 'A1-A3', 'c-hout': 'A4', banden: '', elektrisch: 'kostenlos', papier: 'kostenlos', 'grof-restafval': '' }),
    hours: H('mo-fr 08:30-16:00; sa 08:30-12:00'),
    notes: ['Gebühren per Aushang vor Ort oder telefonisch erfragen.', 'Annahme u. a. von Grünschnitt, Restabfall, Baumischabfall, Asbest, Mineralfasern (KMF), Altholz A1-A4, Altreifen, Elektrogeräten, Papier, Sperrabfall und Batterien.'],
  }),
  hof('Altenkirchen (Westerwald)', 'wertstoffhof', 'Wertstoffhof Altenkirchen', 'Graf-Zeppelin-Straße 19, 57610 Altenkirchen', 'wsh-altenkirchen', {
    accepts: A({ tuinafval: '', restafval: '', 'bouw-sloopafval': '', hout: 'A1-A3', banden: '', elektrisch: 'kostenlos', papier: 'kostenlos', 'grof-restafval': '', batterijen: '' }), not_accepted: ['c-hout'],
    notes: ['Gebühren per Aushang vor Ort.', 'Annahme u. a. von Grünschnitt, Restabfall, Baumischabfall, Altholz A1-A3, Altreifen, Elektrogeräten, Papier, Sperrabfall und Batterien.'],
  }),
  hof('Kirchen (Sieg)', 'wehbach', 'Wertstoffhof Kirchen-Wehbach', 'An der L 280, 57548 Kirchen-Wehbach', 'wsh-kirchen-wehbach', {
    accepts: A({ tuinafval: '', restafval: '', 'bouw-sloopafval': '', hout: 'A1-A3', banden: '', papier: 'kostenlos', 'grof-restafval': '', elektrisch: 'nur Kleingeräte' }), not_accepted: ['koel-vries', 'c-hout'],
    district: 'Wehbach',
    notes: ['Gebühren per Aushang vor Ort.', 'Annahme u. a. von Grünschnitt, Restabfall, Baumischabfall, Altholz A1-A3, Altreifen, Papier und Sperrabfall; Elektro nur Kleingeräte (keine Großgeräte).'],
  }),
];
