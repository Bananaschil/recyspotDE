import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.heb-hagen.de/rund-um-den-muell/standorte/abgabe-und-sammelstellen.html';
const common = {
  kreis: '05914', city: 'Hagen', operator: 'HEB GmbH Hagener Entsorgungsbetrieb', appointment: 'none',
  hours: H('mo,di 07:30-16:00; mi 07:30-17:00; do,fr 07:30-16:00; sa 08:30-12:30'),
  source_url: src, accepts_source_url: src, checked_at: '2026-12-18',
};
const mvaUrl = 'https://www.heb-hagen.de/muellverbrennungsanlage/anlieferung-mva/kostenpflichtige-anlieferung.html';
const gUrl = 'https://www.heb-hagen.de/rund-um-den-muell/standorte/abfallarten/gartenabfaelle.html';
const gFees = [{ item: 'Altpapier, Altglas, Verpackungen/Wertstoffe, Metall, Batterien, Altkleider', price: 'kostenlos' }, { item: 'Gartenabfälle', price: '€ 3,00 bis 100 l; € 8,00 bis 300 l; € 12,00 bis 500 l; € 24,00 bis 1.000 l' }];
const gAcc = { papier: 'kostenlos', pmd: 'kostenlos', glas: 'kostenlos', metaal: 'kostenlos', gft: 'Küchenabfälle', tuinafval: '€ 3,00 bis 100 l … € 24,00 bis 1.000 l (Stammholz max. 15 cm Durchmesser, 1 m lang)', textiel: 'kostenlos', batterijen: 'kostenlos' };
const gCommon = { fees: gFees, fees_source_url: gUrl, payment: 'Gebühren für Gartenabfälle sofort und bar beim Personal.', limits: 'Gartenabfälle bis 1.000 l; Wurzelstöcke und Stammholz max. 15 cm Durchmesser und 100 cm Länge.', hazardous: false, not_accepted: ['grof-restafval', 'restafval', 'kca'], none: ['access', 'exceptions', 'holidays'] };
export default [
  L({ ...common, site: 'muellverbrennungsanlage', name: 'Wertstoffhof Müllverbrennungsanlage', address: 'Am Pfannenofen 39, 58097 Hagen', phone: '02331 3544 3868', hazardous: true,
    fees: [{ item: 'Altpapier, Altglas, Metall, Elektroschrott, Schadstoffe, Verpackungen, Altkleider, Batterien', price: 'kostenlos' },
      { item: 'Rest- und Sperrmüll mit Pkw (bis 1,80 m Höhe), nur Hagener Bürger', price: '€ 10,00 Pauschale am Automaten' },
      { item: 'Pkw-Reifen (max. 10, nur Hagener Privathaushalte)', price: '€ 0,95 ohne Felge, € 1,55 mit Felge' },
      { item: 'Größere Fahrzeuge: Hausmüll bis 190 kg / ab 200 kg', price: '€ 30,00 pauschal / € 200,00 pro t zzgl. MwSt.' }], fees_source_url: mvaUrl,
    accepts: A({ papier: 'kostenlos', pmd: 'kostenlos', glas: 'kostenlos', 'grof-restafval': 'Pkw-Pauschale € 10,00', elektrisch: 'kostenlos', kca: 'kostenlos', metaal: 'kostenlos', restafval: 'Pkw-Pauschale € 10,00', textiel: 'kostenlos', batterijen: 'kostenlos', banden: 'Pkw-Reifen, max. 10, € 0,95/€ 1,55' }),
    not_accepted: ['dakleer', 'gasflessen'],
    payment: 'Pauschale am Automaten (möglichst passend bereithalten); Kaution für Mietwagen bar.',
    access: 'Pauschale gilt nur für Bürger der Stadt Hagen (Ausweis/Meldebescheinigung kann verlangt werden).',
    limits: 'Pkw bis 1,80 m Höhe mit durchgehender Verglasung; größere Fahrzeuge werden gewogen. Reifen max. 10 Stück.',
    exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00' }), exceptions_source_url: 'https://www.heb-hagen.de/muellverbrennungsanlage/anlieferung-mva/kontakt-anlieferungszeiten.html',
    hours_note: 'Ostersamstag, Pfingstsamstag, Heiligabend und Silvester bis 12:00 Uhr.', none: ['holidays'],
    notes: ['Größte Abgabestelle des HEB.'] }),
  L({ ...common, site: 'obernahmer', name: 'Wertstoffhof Obernahmer', address: 'Obernahmer Straße 10, 58119 Hagen', phone: '02334 92955', ...gCommon, accepts: A({ ...gAcc, elektrisch: 'kostenlos' }), not_accepted: ['grof-restafval', 'restafval', 'kca'],
    notes: ['Altpapier, Altglas, Verpackungen, Elektrogeräte, Altmetall, Küchen- und Gartenabfälle, Altkleider, Batterien.'] }),
  L({ ...common, site: 'haspe', district: 'Haspe', name: 'Wertstoffhof Haspe', address: 'Tückingstraße 2z, 58135 Hagen', phone: '02331 3544 4444', ...gCommon, accepts: A(gAcc), not_accepted: ['grof-restafval', 'restafval', 'kca', 'elektrisch'],
    notes: ['Altpapier, Altglas, Verpackungen, Altmetall, Küchen- und Gartenabfälle, Batterien, Altkleider.'] }),
  L({ ...common, site: 'fuhrpark', name: 'Abgabestelle HEB Fuhrpark', address: 'Fuhrparkstraße 14-20, 58089 Hagen', hours: H('mo-sa 09:00-20:00'), phone: '02331 3544 4444',
    fees: [{ item: 'Papier und Kartonagen, Altglas, Verpackungen, Batterien, CDs', price: 'kostenlos' }], fees_source_url: src, hazardous: false,
    accepts: A({ papier: 'kostenlos', glas: 'kostenlos', pmd: 'kostenlos', batterijen: 'kostenlos', cd: 'kostenlos' }), not_accepted: ['grof-restafval', 'restafval', 'tuinafval', 'elektrisch'],
    none: ['payment', 'limits', 'access', 'exceptions', 'holidays'],
    notes: ['Nur Papier, Glas, Verpackungen, Batterien und CDs.'] }),
];
