import { H, L, A } from '../lib.mjs';
// Round 8: Annahmelisten der Hof-Seiten; Preisliste Wertstoffhöfe (Stand 01.01.2021) und AWZ-Preisliste private Haushalte ab 01.01.2027.
const wshFees = 'https://www.abfallwirtschaft-vechta.de/info-dienst/gebuehren-preise/entsorgungspreise?download=52:preisliste-wertstoffhoefe-07-2020-pdf';
const awzFees = 'https://www.abfallwirtschaft-vechta.de/info-dienst/gebuehren-preise/entsorgungspreise?download=80:awv-preisliste-private-haushalte-ab-2027';
const wshAcc = (hk = true) => A({
  tuinafval: '< 0,5 m³ € 2,00; 0,5–2 m³ € 5,00; > 2 m³ € 3,50 je m³', puin: 'mineralischer Bauschutt bis 1 m³, kostenpflichtig ab 01.01.2027',
  metaal: '', elektrisch: 'Groß- und Kleingeräte', 'koel-vries': '', kca: 'nur Altmedikamente und PU-Schaumdosen', batterijen: '', piepschuim: 'nur Verpackungsstyropor, kein Dämmstoff',
  lampen: 'Energiesparlampen, keine Leuchtstoffröhren', cartridges: '', cd: '', textiel: 'Container', papier: 'Container', glas: 'Container',
  ...(hk ? { 'harde-kunststof': '' } : {}),
});
// Landkreis Vechta: Abfallwirtschaftsgesellschaft Landkreis Vechta mbH (AWV). AWZ Vechta + 10 Wertstoffhöfe.
const wshUrl = 'https://www.abfallwirtschaft-vechta.de/die-awv/wertstoffsammelstellen';
const op = 'Abfallwirtschaftsgesellschaft Landkreis Vechta mbH (AWV)';
const wsh = (city, district, site, address, extra = {}) => L({
  kreis: '03460', city, district, site, name: `Wertstoffhof ${district ? `${city}-${district}` : city}`, operator: op, address, appointment: 'none',
  hours: H('sa 09:00-13:00'),
  alt_hours: [{ label: 'März bis November', hours: H('di,fr 14:00-18:00; sa 09:00-14:00'), period: { from: '03-01', to: '11-30' } }],
  access: 'Nur Abfälle aus privaten Haushalten.',
  fees: [
    { item: 'Grünabfall < 0,5 m³ / 0,5–2 m³', price: '€ 2,00 / € 5,00 pauschal' }, { item: 'Grünabfall > 2 m³', price: '€ 3,50 je m³' },
    { item: 'Mineralischer Bauschutt bis 1 m³', price: 'kostenpflichtig ab 01.01.2027' },
  ],
  fees_source_url: wshFees, accepts: wshAcc(), not_accepted: ['grof-restafval'],
  phone: '04441 9325-0 (AWV)', none: ['payment', 'holidays', 'exceptions'], checked_at: '2026-12-18',
  limits: 'Mineralischer Bauschutt bis 1 m³.',
  notes: ['Angenommen: Grünabfälle, Bauschutt, Altmetall, Elektroaltgeräte, Altmedikamente, Batterien, Styropor-Verpackungen, Energiesparlampen (keine Leuchtstoffröhren), PU-Schaumdosen, Tintenpatronen/Toner, CDs/DVDs, Alttextilien.', 'Kein Sperrmüll; Selbstanlieferung von Sperrmüll nur im AWZ Vechta.', 'Altglas- und Altpapiercontainer vor dem Wertstoffhof.'],
  source_url: wshUrl, ...extra,
});
export default [
  L({
    kreis: '03460', city: 'Vechta', site: 'awz-grenzweg', name: 'AWZ Abfallwirtschaftszentrum Landkreis Vechta', operator: op,
    address: 'Grenzweg 1, 49377 Vechta', phone: '04441 9325-0', appointment: 'none',
    hours: H('mo-do 07:30-16:00; fr 07:30-17:00; sa 07:30-13:00'),
    alt_hours: [{ label: 'März bis Oktober', hours: H('mo-mi 07:30-16:00; do-fr 07:30-17:00; sa 07:30-13:00'), period: { from: '03-01', to: '10-31' } }],
    hazardous: true,
    fees: [
      { item: 'Sperrmüll mit Online-Anmeldung (QR-Code) oder Sperrmüllkarte', price: 'kostenlos, ohne Mengenbegrenzung' },
      { item: 'Restabfall, Sperrmüll < 1 m³', price: '11,00 € pauschal' }, { item: 'Restabfall, Sperrmüll, Baustellenabfälle', price: '204,68 € pro t (mind. 23,50 €)' },
      { item: 'Dämmmaterial (Glas-, Steinwolle) < 0,5 m³ / 0,5–1 m³', price: '34,00 € / 55,00 € pauschal; sonst 963,90 € pro t' },
      { item: 'Rigips < 1 m³ / > 1 m³', price: '11,00 € pauschal / 130,90 € pro t' },
      { item: 'Asbestzementplatten', price: '279,65 € pro t (mind. 30,80 €)' }, { item: 'PAK-haltige Teerpappe', price: '395,00 € pro t (mind. 47,50 €)' },
      { item: 'Holz A1–A3 < 0,5 m³ / pro t', price: '11,00 € / 107,10 €' }, { item: 'Holz A4 < 0,5 m³ / pro t', price: '11,00 € / 160,65 €' },
      { item: 'Grünabfall < 0,5 m³ / 0,5–2 m³ / > 2 m³', price: '2,00 € / 5,00 € / 45,22 € pro t' },
      { item: 'Bauschutt sauber < 0,5 m³ / 0,5–1 m³ / > 1 m³', price: '5,00 € / 10,00 € / 20,00 € pro t' }, { item: 'Bodenaushub sauber > 1 m³', price: '35,70 € pro t' },
      { item: 'Altöl < 20 l', price: '3,00 €' }, { item: 'Altreifen Pkw ohne / mit Felge', price: '3,00 € / 6,00 €' },
    ],
    fees_year: 2027, fees_source_url: awzFees,
    accepts: A({
      'grof-restafval': 'mit Online-Anmeldung oder Sperrmüllkarte kostenlos, sonst < 1 m³ 11,00 €', restafval: '< 1 m³ 11,00 €, sonst 204,68 € pro t',
      'bouw-sloopafval': '204,68 € pro t', mineralwolle: '< 0,5 m³ 34,00 €, 0,5–1 m³ 55,00 €', gips: 'Rigips < 1 m³ 11,00 €, > 1 m³ 130,90 € pro t',
      asbest: 'Asbestzementplatten 279,65 € pro t', dakleer: 'PAK-haltige Teerpappe 395,00 € pro t', hout: 'A1–A3 < 0,5 m³ 11,00 €, sonst 107,10 € pro t',
      'c-hout': 'A4 < 0,5 m³ 11,00 €, sonst 160,65 € pro t', tuinafval: '< 0,5 m³ 2,00 €, 0,5–2 m³ 5,00 €', puin: 'sauber < 0,5 m³ 5,00 €, 0,5–1 m³ 10,00 €',
      grond: 'sauber > 1 m³ 35,70 € pro t', altolie: '< 20 l 3,00 €', banden: 'Pkw ohne Felge 3,00 €, mit Felge 6,00 €',
      elektrisch: '', 'koel-vries': '', kca: '', 'harde-kunststof': '',
    }),
    access: 'Private Haushalte und Gewerbe (Preisliste private Haushalte bzw. Gewerbekunden).', limits: 'Pauschalpreise bis zu den genannten Kleinmengen, größere Mengen nach Gewicht.',
    none: ['payment', 'holidays', 'exceptions'], checked_at: '2026-12-18',
    notes: ['Nimmt auch Elektro-Großgeräte, Kühlgeräte, Monitore und schadstoffhaltige Abfälle an.'],
    source_url: 'https://www.abfallwirtschaft-vechta.de/die-awv/deponie/oeffnungszeiten-anfahrt',
  }),
  wsh('Bakum', undefined, 'bakum', 'Sütholter Straße 22, Bakum', { location_hint: 'Richtung Kläranlage.' }),
  wsh('Damme', undefined, 'damme', 'Vördener Straße 90a, Damme', { location_hint: 'Bei Neuenwalde, hinter dem Betonwerk.' }),
  wsh('Dinklage', undefined, 'dinklage', 'Höner Kirchweg, Dinklage', { accepts: wshAcc(false) }),
  wsh('Goldenstedt', undefined, 'goldenstedt', 'Am Bauhof 4, Goldenstedt'),
  wsh('Holdorf', undefined, 'holdorf', 'Am Klärwerk 5, Holdorf'),
  wsh('Lohne', undefined, 'lohne', 'Industriering 32, Lohne'),
  wsh('Neuenkirchen-Vörden', undefined, 'neuenkirchen-voerden', 'Ringstraße 11, Neuenkirchen-Vörden'),
  wsh('Steinfeld', undefined, 'steinfeld', 'Schemder Weg 703, Steinfeld'),
  wsh('Vechta', 'Langförden', 'langfoerden', 'In der Paterei 20, Vechta-Langförden'),
  wsh('Visbek', undefined, 'visbek', 'Ahlhorner Straße 136, Visbek'),
];
