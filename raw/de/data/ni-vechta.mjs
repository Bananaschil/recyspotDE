import { H, L } from '../lib.mjs';
// Landkreis Vechta: Abfallwirtschaftsgesellschaft Landkreis Vechta mbH (AWV). AWZ Vechta + 10 Wertstoffhöfe.
const wshUrl = 'https://www.abfallwirtschaft-vechta.de/die-awv/wertstoffsammelstellen';
const op = 'Abfallwirtschaftsgesellschaft Landkreis Vechta mbH (AWV)';
const wsh = (city, district, site, address, extra = {}) => L({
  kreis: '03460', city, district, site, name: `Wertstoffhof ${district ? `${city}-${district}` : city}`, operator: op, address, appointment: 'none',
  hours: H('sa 09:00-13:00'),
  alt_hours: [{ label: 'März bis November', hours: H('di,fr 14:00-18:00; sa 09:00-14:00'), period: { from: '03-01', to: '11-30' } }],
  access: 'Nur Abfälle aus privaten Haushalten.',
  fees: [{ item: 'Grünabfälle', price: 'kostenpflichtig' }],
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
    fees: [{ item: 'Sperrmüll mit Online-Anmeldung (QR-Code) oder Sperrmüllkarte', price: 'kostenlos, ohne Mengenbegrenzung' }, { item: 'Sperrmüll ohne Anmeldung/Karte', price: 'kostenpflichtig' }],
    fees_source_url: 'https://www.abfallwirtschaft-vechta.de/abfallentsorgung/alles-auf-einen-blick',
    notes: ['Nimmt auch Elektro-Großgeräte, Kühlgeräte, Monitore und schadstoffhaltige Abfälle an.'],
    source_url: 'https://www.abfallwirtschaft-vechta.de/die-awv/deponie/oeffnungszeiten-anfahrt',
  }),
  wsh('Bakum', undefined, 'bakum', 'Sütholter Straße 22, Bakum', { location_hint: 'Richtung Kläranlage.' }),
  wsh('Damme', undefined, 'damme', 'Vördener Straße 90a, Damme', { location_hint: 'Bei Neuenwalde, hinter dem Betonwerk.' }),
  wsh('Dinklage', undefined, 'dinklage', 'Höner Kirchweg, Dinklage'),
  wsh('Goldenstedt', undefined, 'goldenstedt', 'Am Bauhof 4, Goldenstedt'),
  wsh('Holdorf', undefined, 'holdorf', 'Am Klärwerk 5, Holdorf'),
  wsh('Lohne', undefined, 'lohne', 'Industriering 32, Lohne'),
  wsh('Neuenkirchen-Vörden', undefined, 'neuenkirchen-voerden', 'Ringstraße 11, Neuenkirchen-Vörden'),
  wsh('Steinfeld', undefined, 'steinfeld', 'Schemder Weg 703, Steinfeld'),
  wsh('Vechta', 'Langförden', 'langfoerden', 'In der Paterei 20, Vechta-Langförden'),
  wsh('Visbek', undefined, 'visbek', 'Ahlhorner Straße 136, Visbek'),
];
