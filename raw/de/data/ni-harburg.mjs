import { H, X, L, A } from '../lib.mjs';
// Landkreis Harburg, Abfallwirtschaft: kreiseigene Entsorgungsanlagen (POI pages on landkreis-harburg.de, fees "Stand 01.01.2026").
const poi = (p) => `https://www.landkreis-harburg.de/info/poi/${p}.html`;
const xsrc = 'https://www.landkreis-harburg.de/portal/seiten/entsorgungsanlagen-des-landkreises-harburg-1000575-20100.html';
const winterSa = (h) => ({ alt_hours: [{ label: 'Samstag 1. März bis 30. November', hours: H(h), period: { from: '03-01', to: '11-30' } }] });
const common = {
  kreis: '03353', operator: 'Landkreis Harburg, Abfallwirtschaft', appointment: 'none', phone: '04171 693694',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-03': 0 }),
  exceptions_source_url: xsrc,
  // Round 8: fees "Stand 01.01.2026" on the POI pages; no payment, access or general holiday rule published there.
  fees_year: 2026,
  limits: 'Kleinmengen Abfall bis 2 m³ oder 200 kg; Bauschutt bis 500 l; Dämmmaterial bis 2 m³ (mit Nachweis).',
  none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
const wb = { restafval: 'Kleinmenge bis 2 m³ oder 200 kg: € 3,00 je 100 l', puin: 'bis 500 l, € 3,00 je 100 l', mineralwolle: 'ungefährliches Dämmmaterial mit Nachweis, € 1,40 je 100 l', piepschuim: 'als Dämmmaterial, € 1,40 je 100 l',
  glas: 'haushaltsübliche Mengen gebührenfrei', papier: 'haushaltsübliche Mengen gebührenfrei', metaal: 'gebührenfrei', elektrisch: 'haushaltsüblich gebührenfrei' };
const kca = { kca: 'aus Haushalten gebührenfrei bis 50 kg bzw. 50 l pro Jahr', batterijen: '', lampen: 'Leuchtstoffröhren, Energiesparlampen' };
const base = [
  { item: 'Kleinmenge Abfall (bis 2 m³ oder 200 kg)', price: '€ 3,00 je angefangene 100 l' },
  { item: 'Kleinmenge Bauschutt (bis 500 l)', price: '€ 3,00 je angefangene 100 l' },
  { item: 'Altglas, Altpapier (haushaltsübliche Kleinmengen)', price: 'gebührenfrei' },
  { item: 'Metallschrott, Elektroschrott (haushaltsüblich)', price: 'gebührenfrei' },
  { item: 'Ungefährliches Dämmmaterial (Styropor, Mineral-/Glaswolle)', price: '€ 1,40 je angefangene 100 l' },
];
const smallGreen = { item: 'Kleinmenge Grünabfall (bis 1 m³ pro Anlieferer und Tag)', price: 'gebührenfrei' };
const green = { item: 'Grünabfälle (darüber)', price: '€ 22,00 pro m³' };
export default [
  L({ ...common, city: 'Rosengarten', district: 'Nenndorf', site: 'muellumschlaganlage-nenndorf', name: 'Müllumschlaganlage Nenndorf', address: 'Am Hatzberg 2, 21224 Nenndorf',
    hours: H('mo-mi 07:30-15:30; do 07:30-19:00; fr 07:30-15:30; sa 08:00-12:00'), ...winterSa('mo-mi 07:30-15:30; do 07:30-19:00; fr 07:30-15:30; sa 08:00-13:00'),
    hours_note: 'Waage nur bis 15:30 Uhr besetzt; samstags nur Kleinanlieferungen bis 2 m³. Mittagspause der Waage 12:00-12:30 Uhr. Private Anlieferer melden sich zuerst am Kassenhäuschen an.',
    fees: [...base, { item: 'Gemischte Siedlungsabfälle', price: '€ 150,00 pro t' }, { item: 'Problemabfälle aus Haushalten', price: 'gebührenfrei bis 50 kg bzw. 50 l pro Haushalt und Jahr (Altöl ab dem ersten Liter gebührenpflichtig)' }, { item: 'Feuerlöscher', price: '€ 10,00 pro Stück' },
      { item: 'Asbesthaltige Baustoffe (in Big Bags)', price: '€ 462,00 pro t' }, { item: 'Friedhofsrestabfälle', price: '€ 155,00 pro t' }],
    accepts: A({ ...wb, ...kca, 'grof-restafval': '', 'bouw-sloopafval': 'gemischte Bauabfälle € 150,00 pro t', asbest: 'in Big Bags, € 462,00 pro t', banden: 'nach Tarifliste', altolie: 'ab dem ersten Liter gebührenpflichtig', restafval: 'Kleinmenge € 3,00 je 100 l; gemischte Siedlungsabfälle € 150,00 pro t' }),
    not_accepted: ['tuinafval'], access: 'Private und gewerbliche Anlieferer (Anmeldung am Kassenhäuschen); gewerbliche Sonderabfälle nur Mo-Fr 07:30-12:00.',
    limits: 'Samstags nur Kleinanlieferungen bis 2 m³. Kleinmengen bis 2 m³ oder 200 kg; Bauschutt bis 500 l; Problemabfälle gebührenfrei bis 50 kg bzw. 50 l pro Haushalt und Jahr.',
    none: ['payment', 'holidays'], accepts_source_url: poi('muellumschlaganlage-nenndorf-8000084-20170'),
    hazardous: true, notes: ['Zentrale Entsorgungsanlage des Landkreises mit LKW-Verkehr.', 'Seit 02.03.2026 keine Annahme von Grünabfällen.', 'Gewerbliche Sonderabfälle nur Mo-Fr 07:30-12:00 Uhr.'],
    source_url: poi('muellumschlaganlage-nenndorf-8000084-20170'), fees_source_url: poi('muellumschlaganlage-nenndorf-8000084-20170') }),
  L({ ...common, city: 'Drage', site: 'kompostplatz', name: 'Kompostplatz Drage', address: 'Winsener Straße 2 d, 21423 Drage',
    location_hint: 'Aus Richtung Winsen ca. 1,3 km vor dem Ortseingang Drage auf der rechten Seite.',
    hours: H('mo,mi 07:30-16:00; sa 08:00-16:00'), hours_note: 'Problemstoffannahme samstags nur bis 13:00 Uhr.',
    fees: [...base, smallGreen, green, { item: 'Problemabfälle aus Haushalten', price: 'gebührenfrei (keine Annahme von Altöl)' }, { item: 'Feuerlöscher', price: '€ 10,00 pro Stück' }],
    accepts: A({ ...wb, ...kca, tuinafval: 'bis 1 m³ pro Anlieferer und Tag gebührenfrei, darüber € 22,00 pro m³', boomstronken: 'Baumstämme und Stubben bis 2 m³' }), not_accepted: ['altolie'],
    accepts_source_url: poi('kompostplatz-drage-4000011-20120'),
    hazardous: true, source_url: poi('kompostplatz-drage-4000011-20120'), fees_source_url: poi('kompostplatz-drage-4000011-20120') }),
  L({ ...common, city: 'Tostedt', district: 'Todtglüsingen', site: 'kompostplatz', name: 'Kompostplatz Tostedt-Todtglüsingen', address: 'Harburger Straße 26, 21255 Tostedt',
    location_hint: 'Direkt an der B 75, Abzweigung Todtglüsingen.',
    hours: H('di,do 07:30-16:00; fr 12:00-19:00; sa 08:00-12:00'), ...winterSa('di,do 07:30-16:00; fr 12:00-19:00; sa 08:00-13:00'),
    fees: [...base, smallGreen, green],
    accepts: A({ ...wb, tuinafval: 'bis 1 m³ pro Anlieferer und Tag gebührenfrei, darüber € 22,00 pro m³', boomstronken: 'Baumstämme und Stubben bis 2 m³', lampen: 'Leuchtstoffröhren' }),
    accepts_source_url: poi('kompostplatz-tostedt-todtgluesingen-harburger-strasse-26-direkt-an-der-b-75-abzweigung-todtgluesingen-12000187-20240'),
    source_url: poi('kompostplatz-tostedt-todtgluesingen-harburger-strasse-26-direkt-an-der-b-75-abzweigung-todtgluesingen-12000187-20240'),
    fees_source_url: poi('kompostplatz-tostedt-todtgluesingen-harburger-strasse-26-direkt-an-der-b-75-abzweigung-todtgluesingen-12000187-20240') }),
  L({ ...common, city: 'Hanstedt', site: 'wertstoffannahmestelle', name: 'Wertstoffannahmestelle Hanstedt', address: 'Vor dem Bruch 9, 21271 Hanstedt',
    hours: H('mo 07:30-16:00; mi 07:30-19:00; sa 08:00-12:00'), ...winterSa('mo 07:30-16:00; mi 07:30-19:00; sa 08:00-13:00'),
    fees: [...base, smallGreen], limits: 'Grünabfälle nur Kleinmengen bis 1 m³ pro Anlieferer und Tag, in Säcken verpackt (händische Entladung).',
    accepts: A({ ...wb, tuinafval: 'Kleinmengen bis 1 m³, in Säcken, gebührenfrei', lampen: 'Leuchtstoffröhren' }), accepts_source_url: poi('wertstoffannahmestelle-hanstedt-5000710-20130'),
    source_url: poi('wertstoffannahmestelle-hanstedt-5000710-20130'), fees_source_url: poi('wertstoffannahmestelle-hanstedt-5000710-20130') }),
  L({ ...common, city: 'Neu Wulmstorf', district: 'Ardestorf', site: 'wertstoffannahmestelle-ardestorf', name: 'Wertstoffannahmestelle Ardestorf', address: 'Ardestorf 15 b, 21629 Ardestorf',
    location_hint: 'Anfahrt über Soltauer Chaussee (B 3) zwischen Ovelgönne und Ketzendorf, Zufahrt St. Gobain-Weber.',
    hours: H('mo,mi,fr 09:00-17:00; sa 08:00-13:00'),
    fees: [...base, smallGreen], limits: 'Grünabfälle nur Kleinmengen bis 1 m³ pro Anlieferer und Tag, in Säcken verpackt (händische Entladung).',
    accepts: A({ ...wb, tuinafval: 'Kleinmengen bis 1 m³, in Säcken, gebührenfrei' }), accepts_source_url: poi('wertstoffannahmestelle-ardestorf-13000200-20160'),
    source_url: poi('wertstoffannahmestelle-ardestorf-13000200-20160'), fees_source_url: poi('wertstoffannahmestelle-ardestorf-13000200-20160') }),
];
