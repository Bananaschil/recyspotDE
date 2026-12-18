import { H, L, X, A } from '../lib.mjs';
// Wetteraukreis (06440): Recyclinghöfe des Abfallwirtschaftsbetriebs (AWB) des Wetteraukreises, for all Kommunen except Bad Vilbel.
const src = (s) => `https://recyclinghof-wetterau.de/${s}.html`;
const summer = (hours) => [{ label: 'März bis Oktober', hours: H(hours), period: { from: '03-01', to: '10-31' } }];
const fees = (base = 40) => base === 40 ? [
  { item: 'Papier, Glas, LVP, Metallschrott, Elektrogeräte, Lampen, Batterien, Alttextilien, Flachglas, sperriger Hartkunststoff, Speisefette', price: 'kostenlos' },
  { item: 'Sperrmüll', price: '6,00 € bis 40 kg, darüber + 0,18 € je kg' },
  { item: 'Altholz A I-III', price: '3,30 € bis 40 kg, darüber + 0,10 € je kg' },
  { item: 'Altholz A IV', price: '6,60 € bis 40 kg, darüber + 0,20 € je kg' },
  { item: 'Bauschutt, Grünabfall', price: '2,00 € bis 40 kg, darüber + 0,06 € je kg' },
  { item: 'Reifen mit und ohne Felge', price: '3,50 € je Stück' },
] : [
  { item: 'Papier, Glas, LVP, Metallschrott, Elektrogeräte, Lampen, Batterien, Alttextilien, Flachglas, sperriger Hartkunststoff, Speisefette', price: 'kostenlos' },
  { item: 'Sperrmüll', price: '20,00 € bis 200 kg, darüber + 0,18 € je kg' },
  { item: 'Altholz A I-III', price: '20,00 € bis 200 kg, darüber + 0,10 € je kg' },
  { item: 'Bauschutt, Grünabfall', price: '10,00 € bis 200 kg, darüber + 0,06 € je kg' },
  { item: 'Reifen mit und ohne Felge', price: '3,50 € je Stück' },
];
const common = { kreis: '06440', operator: 'Abfallwirtschaftsbetrieb des Wetteraukreises (AWB)', appointment: 'none', phone: '06031 / 90 66 11',
  access: 'Für Bürgerinnen und Bürger aus dem Wetteraukreis (außer Bad Vilbel).' };
const accW = (x = {}) => A(Object.fromEntries(Object.entries({ papier: 'kostenlos', glas: 'kostenlos', pmd: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', batterijen: 'kostenlos', textiel: 'kostenlos', vlakglas: 'kostenlos', 'harde-kunststof': 'kostenlos (sperrig)', frituurvet: 'kostenlos',
  'grof-restafval': '6,00 € bis 40 kg, darüber + 0,18 € je kg', hout: '3,30 € bis 40 kg, darüber + 0,10 € je kg', 'c-hout': '6,60 € bis 40 kg, darüber + 0,20 € je kg', puin: '2,00 € bis 40 kg, darüber + 0,06 € je kg', tuinafval: '2,00 € bis 40 kg, darüber + 0,06 € je kg', banden: '3,50 € je Stück', ...x }).filter(([, v]) => v !== null)));
const hof = (s, city, address, hours, extra = {}) => L({ ...common, accepts: accW(), checked_at: '2026-12-18', site: s, city, name: `Recyclinghof ${city}`, address, hours: H(hours),
  fees: fees(), fees_source_url: src(s), source_url: src(s), ...extra });
const echzellNote = 'Nur in Echzell zusätzlich: asbesthaltige Baustoffe (Mo-Fr bis 1/2 Stunde vor Schließung, in Säcken), Baustyropor, künstliche Mineralfaserwolle (Auskunft 06031 / 90 66 11).';
export default [
  hof('butzbach', 'Butzbach', 'August-Wenzel-Straße, Industriegebiet Süd, 35510 Butzbach', 'di-do 09:00-13:00,14:00-17:00; fr 09:00-13:00,14:00-18:00; sa 09:00-14:00',
    { payment: 'Kartenzahlung möglich (für Abfälle)' }),
  hof('buedingen', 'Büdingen', 'Industriestr. 31, 63654 Büdingen', 'di,mi,fr 14:00-18:00; sa 08:00-14:00',
    { operator: 'Remondis GmbH & Co. KG im Auftrag des AWB Wetteraukreis', payment: 'EC-Kartenzahlung erwünscht' }),
  hof('echzell', 'Echzell', 'Zum Entsorgungszentrum 1, 61209 Echzell', 'mo-fr 08:00-12:15,13:00-16:15; sa 09:00-13:45',
    { name: 'Recyclinghof im Entsorgungszentrum Wetterau', district: 'Grund-Schwalheim', payment: 'Kartenzahlung möglich (für Abfälle)', notes: [echzellNote], accepts: accW({ asbest: 'Mo-Fr, in Säcken', piepschuim: 'Baustyropor', mineralwolle: '' }) }),
  hof('friedberg', 'Friedberg', 'Schwalheimer Straße 62, 61169 Friedberg-Dorheim', 'mo 13:00-17:45; di-fr 09:30-12:15,13:00-17:45; sa 09:00-13:45',
    { district: 'Dorheim', payment: 'Kartenzahlung für Abfälle; Verkauf von Kompost, Erden, Biotüten und BigBags nur bar', notes: ['Wandfarbe (flüssig): 5,00 € je Eimer.'] }),
  hof('gedern', 'Gedern', 'Im Erlesgrund 23, 63688 Gedern', 'mi,fr 14:00-17:00; sa 09:00-13:00',
    { alt_hours: summer('mi,fr 14:00-18:00; sa 09:00-13:00'), hours_note: 'Winterzeiten (November bis Februar).', payment: 'EC-Kartenzahlung möglich' }),
  hof('karben', 'Karben', 'Max-Planck-Str. 44, 61184 Karben', 'di 09:00-13:00,14:00-18:00; mi-fr 14:00-18:00; sa 09:00-13:00',
    { alt_hours: summer('di 09:00-13:00,14:00-18:00; mi,do 14:00-18:00; fr 13:00-18:00; sa 09:00-15:00'), hours_note: 'Winterzeiten (November bis Februar).', payment: 'EC-Kartenzahlung erwünscht' }),
  hof('nidda', 'Nidda', 'Unter der Stadt 2, 63667 Nidda', 'di,mi,fr 14:00-18:00; sa 09:00-13:00',
    { alt_hours: summer('mo-mi,fr 14:00-18:00; sa 09:00-13:00'), hours_note: 'Winterzeiten (November bis Februar). Einlass bis 15 Minuten vor Schließung.' }),
  hof('niddatal', 'Niddatal', 'Kompostierung 1, 61194 Niddatal', 'mo-fr 08:00-12:15,13:00-16:15; sa 09:00-13:45',
    { name: 'Recyclinghof im Humus- und Erdenwerk Niddatal', payment: 'Kartenzahlung erwünscht', notes: ['Bioabfall: 4,00 € bis 40 kg, darüber + 0,13 € je kg.'] }),
  hof('ortenberg', 'Ortenberg', 'Bergheimer Höhe 1, 63683 Ortenberg', 'mi,fr 14:00-18:00; sa 09:00-13:00',
    { alt_hours: summer('di 09:00-13:00; mi,fr 14:00-18:00; sa 09:00-13:00'), hours_note: 'Winterzeiten (November bis Februar). Einlass bis 15 Minuten vor Schließung.', payment: 'EC-Kartenzahlung erwünscht' }),
  hof('rosbach', 'Rosbach v. d. Höhe', 'Dieselstraße 11, 61191 Rosbach', 'di 09:30-12:00,13:00-18:00; mi,fr 09:00-12:00,13:00-18:00; sa 08:00-14:00',
    { name: 'Recyclinghof Rosbach', fees: fees(200), accepts: accW({ 'grof-restafval': '20,00 € bis 200 kg, darüber + 0,18 € je kg', hout: '20,00 € bis 200 kg, darüber + 0,10 € je kg', 'c-hout': null, puin: '10,00 € bis 200 kg, darüber + 0,06 € je kg', tuinafval: '10,00 € bis 200 kg, darüber + 0,06 € je kg' }), hours_note: 'Letzter Einlass 15 Minuten vor Schließung.' }),
  L({
    kreis: '06440', city: 'Bad Vilbel', site: 'wiesengasse', name: 'Wertstoffhof Bad Vilbel', operator: 'Stadt Bad Vilbel',
    address: 'Wiesengasse 101, 61118 Bad Vilbel', location_hint: 'Hinter der Kläranlage, Zufahrt über die Huizener Straße.',
    hours: H('mo 12:00-16:00; mi 08:00-16:00; sa 08:00-14:00'), appointment: 'none',
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 12:00-16:00; mi 10:00-18:00; sa 08:00-14:00'), period: { from: '04-01', to: '10-31' } }],
    hours_note: 'Annahmeschluss 15 Minuten vor Schließung. An Feiertagen und zwischen den Jahren geschlossen. Mittwochs November bis März 8-16 Uhr, April bis Oktober 10-18 Uhr.',
    access: 'Anlieferungen aus Privathaushalten; Bauschutt, Gartenabfälle und Teppiche aus gewerblicher Tätigkeit werden nicht angenommen.',
    fees: [{ item: 'Altmetall', price: 'kostenlos' }], fees_source_url: 'https://www.bad-vilbel.de/leben-wohnen/abfall-wasser-sauberkeit/wertstoffhof/',
    notes: ['Container zur kostenlosen Aktenvernichtung für Privatpersonen und Kleingewerbe.', 'Verkauf von Kompost (5,00 € je 40-l-Sack) und Papiersäcken für Gartenabfälle (5,50 €).'],
    accepts: A({ papier: '', banden: 'Pkw mit und ohne Felgen', metaal: 'kostenlos', batterijen: '', puin: '', elektrisch: '', tuinafval: 'lose oder im städtischen Gartenabfallsack', glas: '', vlakglas: '', piepschuim: 'sauberes Verpackungsstyropor',
      'grof-restafval': '', hout: '', 'c-hout': '', 'bouw-sloopafval': '', pmd: '', lampen: 'Leuchtstoffröhren', cartridges: 'Toner', cd: '', 'harde-kunststof': 'Kunststoffkleinteile' }),
    not_accepted: ['kca', 'restafval', 'gft', 'asbest', 'zonnepanelen'], holidays: 'closed', exceptions: X({ '2026-12-28': 0, '2026-12-30': 0 }), exceptions_source_url: 'https://www.bad-vilbel.de/leben-wohnen/abfall-wasser-sauberkeit/wertstoffhof/',
    payment: 'Gebühren laut Aushang; Quittungsbeleg wird ausgestellt.', none: ['limits', 'phone'], checked_at: '2026-12-18',
    source_url: 'https://www.bad-vilbel.de/leben-wohnen/abfall-wasser-sauberkeit/wertstoffhof/',
  }),
];
