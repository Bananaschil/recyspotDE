import { A, H, X, L } from '../lib.mjs';
// Landkreis Mittelsachsen: 10 Wertstoffhöfe of the EKM (Entsorgungsdienste Kreis Mittelsachsen GmbH).
// The page gives street addresses without postcode; coordinates from the "Route planen" Google Maps links on the page.
const src = 'https://www.ekm-mittelsachsen.de/abfallentsorgung/wertstoffhoefe';
const FEES = 'https://www.ekm-mittelsachsen.de/service-dienstleistungen/abfallgebuehren';
const xmas = 'https://www.ekm-mittelsachsen.de/aktuelles-aktionen/aktuelles/aktuelles/geaenderte-oeffnungszeiten-zwischen-den-jahren/706';
const common = {
  kreis: '14522', operator: 'Entsorgungsdienste Kreis Mittelsachsen GmbH (EKM)', appointment: 'none', phone: '03731 2625-28',
  access: 'Für Bewohnerinnen und Bewohner des Landkreises Mittelsachsen.',
  fees: [
    { item: 'Sperrmüll bis 3 m³ je Anlieferung', price: 'kostenlos' },
    { item: 'Papier/Pappe, Elektrogeräte inkl. Kühlgeräte, Altglas, Leichtverpackungen, Schrott, Alttextilien, CDs/DVDs, Tonerkartuschen', price: 'kostenlos' },
    { item: 'Weihnachtsbäume bis Ende der 2. Februarwoche', price: 'kostenlos' },
    { item: 'Grün- und Gartenabfälle (ab 01.01.2027)', price: '€ 19,00 pro m³' },
    { item: 'Sperrmüll über 3 m³ je Anlieferung (Mehrmengengebühr)', price: '€ 47,45 pro m³' },
  ],
  fees_source_url: FEES, fees_year: 2027,
  verify: '[2027] Mehrmengengebühr Sperrmüll (€ 47,45/m³) steht nur in der Tabelle ab 01.01.2024; die Tabelle ab 01.01.2027 nennt sie nicht.',
  accepts: A({ 'grof-restafval': 'bis 3 m³ je Anlieferung kostenlos, darüber € 47,45 pro m³', papier: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos',
    glas: 'kostenlos', pmd: 'kostenlos', metaal: 'kostenlos', textiel: 'kostenlos', cd: 'kostenlos', cartridges: 'Tonerkartuschen, kostenlos',
    tuinafval: '€ 19,00 pro m³ (ab 2027); Weihnachtsbäume bis Ende der 2. Februarwoche kostenlos' }),
  accepts_source_url: src, none: ['payment', 'holidays'], checked_at: '2026-12-18', limits: 'Sperrmüll kostenfrei bis 3 m³ je Anlieferung.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }), exceptions_source_url: xmas,
  source_url: src,
};
const NOMAP = { Asbest: ['asbest'], Mineralwolle: ['mineralwolle'], Photovoltaikmodulen: ['zonnepanelen'], 'Altholz A4': ['c-hout'], Altholz: ['hout', 'c-hout'],
  Dachpappe: ['dakleer'], Energiesparlampen: ['lampen'], Leuchtstoffröhren: ['lampen'], Flachglas: ['vlakglas'], Gipskarton: ['gips'], Altreifen: ['banden'] };
const no = (t) => ({ notes: [`Keine Annahme von: ${t}.`],
  not_accepted: [...new Set(t.split(', ').flatMap((x) => NOMAP[x] || []))] });
export default [
  L({ ...common, ...no('Asbest, Autobatterien, Baustyropor, Mineralwolle, Photovoltaikmodulen'), city: 'Flöha', district: 'Falkenau', site: 'falkenau', name: 'Wertstoffhof Flöha',
    address: 'Zum Gewerbegebiet 12, Gewerbegebiet Falkenau, Flöha', hours: H('di,do 14:00-18:00; sa 08:00-12:00'),
    alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('di,do 12:00-18:00; sa 08:00-12:00'), period: { from: '04-01', to: '10-31' } }], lat: 50.853559, lng: 13.101415 }),
  L({ ...common, ...no('Altfenstern, Altholz A4, Asbest, Baustyropor, Dachpappe, Energiesparlampen, Flachglas, Leuchtstoffröhren, Mineralwolle, Photovoltaikmodulen'),
    city: 'Frauenstein', district: 'Burkersdorf', site: 'burkersdorf', name: 'Wertstoffhof Frauenstein OT Burkersdorf', address: 'Zinnwalder Straße 24, Frauenstein OT Burkersdorf',
    hours: H('di,do 14:00-18:00; sa 08:00-12:00'), lat: 50.826409, lng: 13.470584 }),
  L({ ...common, ...no('Autobatterien, Energiesparlampen, Leuchtstoffröhren, Photovoltaikmodulen'), city: 'Brand-Erbisdorf', district: 'Langenau', site: 'langenau', name: 'Wertstoffhof Brand-Erbisdorf OT Langenau',
    address: 'Am Schacht 1, Brand-Erbisdorf OT Langenau', hours: H('mi,fr 14:00-18:00; sa 08:00-12:00'), lat: 50.855733, lng: 13.292032 }),
  L({ ...common, ...no('Asbest, Dachpappe, Mineralwolle, Photovoltaikmodulen'), city: 'Freiberg', site: 'frauensteiner-strasse', name: 'Wertstoffhof Freiberg',
    address: 'Frauensteiner Straße 95, 09599 Freiberg', hours: H('mo-fr 08:00-18:00; sa 08:00-12:00'), lat: 50.904763, lng: 13.367109 }),
  L({ ...common, ...no('Altfenstern, Altholz, Altreifen, Asbest, Baustyropor, Dachpappe, Energiesparlampen, Flachglas, Leuchtstoffröhren, Mineralwolle, Gipskarton, Photovoltaikmodulen'),
    city: 'Penig', district: 'Wernsdorf', site: 'wernsdorf', name: 'Wertstoffhof Penig OT Wernsdorf', address: 'Am Zeisig 11, Penig OT Wernsdorf',
    hours: H('mi 08:00-12:00; fr 14:00-18:00; sa 08:00-12:00'), lat: 50.949055, lng: 12.678653 }),
  L({ ...common, ...no('Altfenstern, Altholz A4, Asbest, Baustyropor, Dachpappe, Energiesparlampen, Flachglas, Gipskarton, Leuchtstoffröhren, Mineralwolle, Photovoltaikmodulen'),
    city: 'Leisnig', site: 'am-donnerberg', name: 'Wertstoffhof Leisnig', address: 'Am Donnerberg 20, Leisnig',
    hours: H('mi 08:00-12:00; fr 14:00-18:00; sa 08:00-12:00'), lat: 51.161965, lng: 12.91325 }),
  L({ ...common, ...no('Altfenstern, Altholz A4, Asbest, Baustyropor, Dachpappe, Energiesparlampen, Flachglas, Gipskarton, Leuchtstoffröhren, Mineralwolle, Photovoltaikmodulen'),
    city: 'Waldheim', site: 'an-der-schlossmauer', name: 'Wertstoffhof Waldheim', address: 'An der Schloßmauer, Waldheim',
    hours: H('mi 14:00-18:00; fr-sa 08:00-12:00'), lat: 51.074752, lng: 13.03137 }),
  L({ ...common, ...no('Altfenstern, Altholz A4, Asbest, Baustyropor, Dachpappe, Energiesparlampen, Leuchtstoffröhren, Mineralwolle, Photovoltaikmodulen'),
    city: 'Rochlitz', site: 'colditzer-strasse', name: 'Wertstoffhof Rochlitz', address: 'Colditzer Straße 5b, Rochlitz',
    hours: H('mi 14:00-18:00; fr-sa 08:00-12:00'), lat: 51.060504, lng: 12.788572 }),
  L({ ...common, city: 'Mittweida', site: 'viersener-strasse', name: 'Wertstoffhof Mittweida', address: 'Viersener Straße 15, Mittweida',
    hours: H('mo-fr 08:00-18:00; sa 08:00-12:00'), lat: 50.991854, lng: 12.951156 }),
  L({ ...common, city: 'Roßwein', district: 'Hohenlauft', site: 'hohenlauft', name: 'Wertstoffhof Roßwein OT Hohenlauft', address: 'Hohenlauft 11 a, Roßwein OT Hohenlauft',
    hours: H('mo-fr 08:00-18:00; sa 08:00-12:00'), lat: 51.074819, lng: 13.151472 }),
];
