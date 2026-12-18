import { H, L, X, A } from '../lib.mjs';
// Entsorgungswirtschaft des Landkreises Harz AöR (enwi): nine Wertstoffhöfe.
const base = 'https://www.enwi-hz.de/entsorgung/wertstoffhoefe/';
const hoursSrc = 'https://www.enwi-hz.de/service/oeffnungszeiten/der-wertstoffhoefe/index.html';
const free = { item: 'Altmetall, Batterien, Behälterglas, Elektrogeräte, Papier/Pappe, Alttextilien, Bioabfälle (max. 2 m³), Sperrmüll (max. 2 m³) in Kleinmengen', price: 'kostenlos' };
const bau = { item: 'Bauschutt / Baumischabfälle (jeweils max. 1 m³)', price: 'je Eimer (10 l) 1,00 / 2,00 Euro; je Maurerkübel (100 l) 10,00 / 20,00 Euro; je Pkw-Kofferraum (500 l) 50,00 / 100,00 Euro; je Anhänger (1.000 l) 100,00 / 200,00 Euro' };
const bauUrl = 'https://www.enwi-hz.de/entsorgung/was-wie-wohin/bauabfaelle/index.html';
const accFree = {
  metaal: 'kostenlos', batterijen: 'Batterien und Akkus aus Haushaltsgeräten, kostenlos', glas: 'Behälterglas, kostenlos', elektrisch: 'kostenlos',
  lampen: 'kostenlos', tuinafval: 'Bioabfälle max. 2 m³, kostenlos', papier: 'kostenlos', 'grof-restafval': 'max. 2 m³, kostenlos (kein Hausmüll, keine Kleinteile)',
  textiel: 'nur gebrauchsfähig, kostenlos', pmd: 'nur im Ausnahmefall',
};
const accBau = { ...accFree, puin: '1,00 Euro je 10 l bis 100,00 Euro je 1.000 l; max. 1 m³', 'bouw-sloopafval': '2,00 Euro je 10 l bis 200,00 Euro je 1.000 l; max. 1 m³' };
const common = {
  kreis: '15085', operator: 'Entsorgungswirtschaft des Landkreises Harz AöR (enwi)', appointment: 'none',
  limits: 'Bioabfälle und Sperrmüll jeweils max. 2 m³; Bauabfälle max. 1 m³.',
  fees_source_url: base + 'wertstoffhoefe.html',
  accepts: A(accBau), accepts_source_url: base + 'wertstoffhoefe.html', not_accepted: ['asbest', 'mineralwolle', 'restafval'],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: 'https://www.enwi-hz.de/aktuelles/entsorgung-feiertage-und-wertstoffhoefe.html',
  none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
const notes = ['Kein Hausmüll und keine Kleinteile im Sperrmüll (auch nicht in Säcken).', 'Leichtverpackungen nur im Ausnahmefall.', 'Kein Asbestzement und keine Mineralfaserabfälle.'];
const winter = (label, from, to, spec) => [{ label, hours: H(spec), period: { from, to } }];
export default [
  L({ ...common, city: 'Ballenstedt', site: 'pfingstwiese', name: 'Wertstoffhof Ballenstedt', address: 'Gewerbegebiet "Pfingstwiese", Ballenstedt', phone: '0151 72687610',
    hours: H('di,do 13:00-18:00; sa 08:00-13:00'),
    alt_hours: winter('November bis Februar', '11-01', '02-29', 'di,do 14:00-17:00; sa 09:00-12:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes: [...notes, 'Bauabfälle nur samstags.'], lat: 51.726231, lng: 11.254206, source_url: base + 'ballenstedt/wertstoffhof-ballenstedt.html' }),
  L({ ...common, city: 'Halberstadt', site: 'suelzegraben', name: 'Wertstoffhof Halberstadt', address: 'Am Sülzegraben 15a, Halberstadt', phone: '03941 41927719',
    hours: H('mo-fr 07:00-18:00; sa 08:00-14:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes, source_url: base + 'halberstadt/wertstoffhof-halberstadt.html' }),
  L({ ...common, city: 'Harzgerode', site: 'maegdesprunger-strasse', name: 'Wertstoffhof Harzgerode', address: 'Mägdesprunger Straße (ehem. Stadtgärtnerei), 06493 Harzgerode', phone: '039484 7476501',
    hours: H('di,do 15:00-18:00; sa 09:00-12:00'),
    alt_hours: winter('November bis Januar', '11-01', '01-31', 'di,do 14:00-17:00; sa 09:00-12:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes: [...notes, 'Bauabfälle nur samstags.'], source_url: base + 'harzgerode/wertstoffhof-harzgerode.html' }),
  L({ ...common, city: 'Ilsenburg (Harz)', site: 'harzburger-strasse', name: 'Wertstoffhof Ilsenburg', address: 'Harzburger Straße (Bauhof der Stadt), Ilsenburg', phone: '039452 84144',
    hours: H('di,do 14:00-17:00; sa 09:00-12:00'),
    limits: 'Bioabfälle und Sperrmüll jeweils max. 2 m³.',
    fees: [free], accepts: A({ ...accFree, textiel: undefined }).filter((a) => a.type !== 'textiel'), not_accepted: ['asbest', 'mineralwolle', 'restafval', 'puin', 'bouw-sloopafval', 'textiel'], notes: [...notes, 'Keine Bauabfälle.', 'Alttextilien derzeit keine Annahme.', 'Neuer Wertstoffhof in Ilsenburg im Bau (enwi-Meldung Dezember 2026).'], lat: 51.87238, lng: 10.67758, source_url: base + 'ilsenburg/wertstoffhof-ilsenburg.html' }),
  L({ ...common, city: 'Oberharz am Brocken', district: 'Elbingerode', site: 'elbingerode', name: 'Wertstoffhof "Oberharz" (Elbingerode)', address: 'Altes Mühlental 16 (Bauhof der Stadt Oberharz am Brocken), Elbingerode', phone: '039459 789140',
    hours: H('di 13:00-18:00; sa 09:00-12:00'),
    alt_hours: winter('November bis Februar', '11-01', '02-29', 'di 13:00-17:00; sa 09:00-12:00'),
    limits: 'Bioabfälle und Sperrmüll jeweils max. 2 m³.',
    fees: [free], accepts: A(accFree), not_accepted: ['asbest', 'mineralwolle', 'restafval', 'puin', 'bouw-sloopafval'], notes: [...notes, 'Keine Bauabfälle.'], source_url: base + 'oberharz-elbingerode/wertstoffhof-oberharz.html' }),
  L({ ...common, city: 'Osterwieck', site: 'luettgenroeder-strasse', name: 'Wertstoffhof Osterwieck', address: 'Lüttgenröder Straße 2a, Osterwieck', phone: '039421 793223',
    hours: H('di,do 15:00-18:00; sa 09:00-12:00'),
    alt_hours: winter('Dezember bis Februar', '12-01', '02-29', 'di,do 14:00-17:00; sa 09:00-12:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes: [...notes, 'Bauabfälle nur samstags.'], lat: 51.96718, lng: 10.69921, source_url: base + 'osterwieck/wertstoffhof-osterwieck.html' }),
  L({ ...common, city: 'Quedlinburg', site: 'gross-orden', name: 'Wertstoffhof Quedlinburg', address: 'Groß Orden 27, 06484 Welterbestadt Quedlinburg', phone: '03946 9999006',
    hours: H('mo-fr 08:00-18:00; sa 08:00-14:00'),
    alt_hours: winter('Dezember bis Februar', '12-01', '02-29', 'mo-fr 09:00-17:00; sa 08:00-14:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes, source_url: base + 'quedlinburg/wertstoffhof-quedlinburg.html' }),
  L({ ...common, city: 'Wernigerode', site: 'koehlerteich', name: 'Wertstoffhof Wernigerode', address: 'Am Köhlerteich 9 (Bauhof der Stadt), Wernigerode', phone: '03943 654680',
    hours: H('mo-fr 09:00-18:00; sa 09:00-13:00'),
    alt_hours: winter('Dezember bis Februar', '12-01', '02-29', 'mo-fr 10:00-17:00; sa 09:00-13:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes, lat: 51.84227, lng: 10.76898, source_url: base + 'wernigerode/wertstoffhof-wernigerode.html' }),
  L({ ...common, city: 'Thale', district: 'Westerhausen', site: 'westerhausen', name: 'Wertstoffhof Westerhausen', address: 'Ehemalige Deponie, Ortsverbindungsstraße zwischen Westerhausen und Warnstedt', phone: '03946 688370',
    hours: H('mo-fr 09:00-17:00; sa 09:00-12:00'),
    fees: [free, bau], fees_source_url: bauUrl, notes, source_url: base + 'westerhausen/wertstoffhof-westerhausen.html' }),
];
