import { H, L, A } from '../lib.mjs';
// AWA Entsorgung GmbH: Entsorgungszentren in the Städteregion Aachen (05334) and Kreis Düren (05358).
const url = (s) => `https://www.awa-gmbh.de/entsorgungsmoeglichkeiten/${s}/`;
const paid = [{ item: 'Kostenpflichtige Abfälle (Sperrmüll, Bauschutt, Holz A I-A III u. a.)', price: '10,00 € je 0,3 m³' },
  { item: 'Grünschnitt bis 0,5 m³', price: '3,00 €' }, { item: 'Grünschnitt 0,5-1 m³', price: '6,00 €' }];
const free = { item: 'Wertstoffe, Elektrogeräte, Altpapier, Altmetall, Schadstoffe bis 15 kg/l', price: 'kostenlos' };
const tyres = { item: 'Pkw-Reifen (1-2 Stück)', price: '10,00 €' };
const kmf = { item: 'Mineralfaserabfälle/Asbest, Big Bag 1,0 m³ (max. 3, max. 200 kg)', price: '50,00 €' };
const P = '€ 10,00 je 0,3 m³';
const freeAcc = { textiel: 'in Säcken, kostenlos', glas: 'kein Flachglas, kostenlos', papier: 'kostenlos', metaal: 'kostenlos', batterijen: 'kostenlos', elektrisch: 'kostenlos', lampen: 'kostenlos', cd: 'ohne Hülle, kostenlos', kurk: 'kostenlos', 'koel-vries': 'kostenlos', zonnepanelen: 'kostenlos' };
const paidAcc = { puin: P, tuinafval: 'bis 0,5 m³ € 3,00; 0,5–1 m³ € 6,00', hout: 'A I–A III ' + P, 'grof-restafval': P };
const gefAcc = { asbest: 'in Big Bags, € 50,00 je Big Bag (1 m³)', mineralwolle: 'in Big Bags, € 50,00 je Big Bag (1 m³)', 'c-hout': 'A IV, kostenpflichtig' };
const common = { operator: 'AWA Entsorgung GmbH', appointment: 'none', payment: 'EC-Zahlung möglich', phone: '02403 / 87 66 353',
  access: 'Für Privatpersonen und Gewerbebetriebe.', hazardous: true, not_accepted: ['vlakglas'],
  none: ['exceptions', 'holidays'], checked_at: '2026-12-18' };
const kmfNote = 'Mineralfaser- und Asbestabfälle nur staubdicht verpackt in zugelassenen Big Bags (vor Ort 10,00 € pro Stück); vorher Annahmebedingungen erfragen.';
export default [
  L({ ...common, kreis: '05334', city: 'Eschweiler', district: 'Warden', site: 'warden', name: 'Entsorgungszentrum Warden', address: 'Mariadorfer Straße 2-10, 52249 Eschweiler',
    hours: H('mo-fr 08:00-17:00; sa 08:00-16:00'), hours_note: 'Letzte Eingangsverwiegung 15 Minuten vor Schließung.',
    fees: [free, ...paid, { item: 'Gipskartonplatten (Testphase)', price: '10,00 € je 0,3 m³; ab 200 kg 86,69 €/t' }, tyres, kmf], fees_source_url: url('entsorgungszentrum-warden'),
    accepts: A({ ...freeAcc, ...paidAcc, ...gefAcc, kca: 'bis 15 kg/l kostenlos, darüber kostenpflichtig', frituurvet: 'kostenlos', gips: '€ 10,00 je 0,3 m³ (Testphase)', banden: 'Pkw 1–2 Stück € 10,00' }),
    limits: 'Schadstoffe kostenlos bis 15 kg/15 l; ab 200 kg wird verwogen. Asbest/KMF max. 1 t pro Anlieferung, max. 50 kg je Big Bag.',
    notes: ['Alsdorfer Privathaushalte können bis 3 m³ Grünschnitt, Sperrmüll und Altholz (Innenbereich) kostenlos abgeben (Personalausweis oder Grundsteuerbescheid).', kmfNote, 'Bei Abgabe des Grünschnittbons 100 l Kompost gratis.'],
    source_url: url('entsorgungszentrum-warden') }),
  L({ ...common, kreis: '05334', city: 'Monschau', district: 'Imgenbroich', site: 'sued', name: 'Entsorgungszentrum Süd', address: 'Am Windrad 18 / Ecke an der Höckerlinie, 52156 Monschau-Imgenbroich',
    hours: H('di,do 10:00-17:00; sa 08:00-16:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('di,do 10:00-18:00; fr 09:00-16:00; sa 08:00-16:00'), period: { from: '04-01', to: '10-31' } }],
    fees: [free, ...paid], fees_source_url: url('entsorgungszentrum-sued'),
    accepts: A({ ...freeAcc, ...paidAcc, kca: 'nur an bestimmten Terminen' }),
    limits: 'Nur Kleinmengen bis 1,5 m³ (keine Verwiegung vor Ort); bei mehr als 200 kg oder 1,5 m³ nach Horm oder Warden.',
    notes: ['Schadstoffe (max. 15 kg/15 l) nur an bestimmten Terminen.'],
    source_url: url('entsorgungszentrum-sued') }),
  L({ ...common, kreis: '05358', city: 'Hürtgenwald', district: 'Horm', site: 'horm', name: 'Entsorgungszentrum Horm', address: 'Pfarrer-Pleus-Straße 46, 52393 Hürtgenwald-Horm',
    hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), hours_note: 'Letzte Eingangsverwiegung 15 Minuten vor Schließung.',
    fees: [free, ...paid, tyres, kmf], fees_source_url: url('entsorgungszentrum-horm'),
    accepts: A({ ...freeAcc, ...paidAcc, ...gefAcc, batterijen: 'keine Autobatterien', kca: 'nur an bestimmten Terminen', banden: 'Pkw 1–2 Stück € 10,00', piepschuim: 'kostenpflichtig' }),
    limits: 'Schadstoffe max. 15 kg/15 l; Asbest/KMF max. 1 t pro Anlieferung, max. 50 kg je Big Bag.',
    notes: ['Schadstoffe (max. 15 kg/15 l) nur an bestimmten Terminen.', kmfNote],
    source_url: url('entsorgungszentrum-horm') }),
  L({ ...common, kreis: '05358', city: 'Niederzier', district: 'Rurbenden', site: 'rurbenden', name: 'Entsorgungszentrum Rurbenden', address: 'Neue Straße 26 (Gewerbegebiet), 52382 Niederzier',
    hours: H('mi 10:00-18:00; fr 10:00-18:00; sa 08:00-16:00'),
    fees: [free, ...paid, kmf], fees_source_url: url('entsorgungszentrum-rurbenden'),
    accepts: A({ ...freeAcc, ...paidAcc, ...gefAcc, kca: 'max. 15 kg/l', piepschuim: 'kostenpflichtig' }),
    limits: 'Max. 1,5 m³ (keine Verwiegung vor Ort); Schadstoffe max. 15 kg/l.',
    notes: [kmfNote],
    source_url: url('entsorgungszentrum-rurbenden') }),
];
