import { H, L, A } from '../lib.mjs';
// Round 8 (2026-12-18): Annahmelisten auf den Detailseiten des Landkreises (Beuna/Querfurt/Oppin/Teutschenthal gleichlautend). Weder EGS noch
// Landkreis nennen Weihnachts-/Silvesterzeiten, eine Feiertagsregel, Zahlungsarten oder Entgeltbeträge.
// Entsorgungsgesellschaft Saalekreis mbH (EGS), on behalf of Landkreis Saalekreis. Hours from egsaalekreis.de;
// free amounts / fees from the Landkreis pages (Oppin detail page and "Sperrmüll entsorgen").
const src = 'https://www.egsaalekreis.de/';
const feesSrc = 'https://www.saalekreis.de/de/wertstoffhoefe-detail/adr/1171829,1002,1/wertstoffhof_oppin.html?con=1171829%2C1002%2Cde%2C1';
const fees = [
  { item: 'Sperrmüll (bis 5 m³ im Jahr)', price: 'kostenlos' },
  { item: 'Baum- und Strauchschnitt (bis 5 m³ im Jahr)', price: 'kostenlos' },
  { item: 'Schrott, Elektroschrott, Papier und Pappe', price: 'kostenlos' },
  { item: 'Sperrmüll sowie Baum- und Strauchschnitt ab dem 6. m³, Bauschutt, Baustellenabfälle, Dachpappe, Bau- und Abbruchholz, Boden, Reifen, Asbestzement (in Big Bags), Mineralwolle, Wurzelstöcke', price: 'gegen Entgelt' },
];
const ACC = { 'grof-restafval': 'bis 5 m³ im Jahr kostenlos, darüber gegen Entgelt', metaal: 'kostenlos', elektrisch: 'kostenlos', papier: 'kostenlos',
    tuinafval: 'Baum- und Strauchschnitt bis 5 m³ im Jahr kostenlos; Wurzelstöcke gegen Entgelt', 'harde-kunststof': 'stoffgleiche Nichtverpackungen (rote Tonne) kostenlos',
    cd: 'kostenlos', cartridges: 'kostenlos', puin: 'gegen Entgelt', 'bouw-sloopafval': 'Baustellenabfälle gegen Entgelt', dakleer: 'gegen Entgelt',
    hout: 'Bau- und Abbruchholz gegen Entgelt', grond: 'Boden/Erdaushub gegen Entgelt', banden: 'gegen Entgelt', asbest: 'Asbestzementplatten in Big Bags, gegen Entgelt',
    mineralwolle: 'gegen Entgelt' };
const common = {
  kreis: '15088', operator: 'Entsorgungsgesellschaft Saalekreis mbH (EGS)', appointment: 'none',
  hours: H('mo-fr 07:30-18:00; sa 09:00-12:00'),
  fees, fees_source_url: feesSrc,
  limits: 'Sperrmüll und Baum-/Strauchschnitt jeweils bis 5 m³ im Jahr gebührenfrei; Einzelgegenstände max. 1 m³, 2 m Länge oder 50 kg.',
  source_url: src,
  accepts: A(ACC),
  access: 'Freimengen für an die Abfallentsorgung angeschlossene Haushalte und Gewerbe im Saalekreis.',
  none: ['payment', 'exceptions', 'holidays'],
  checked_at: '2026-12-18',
};
const schad = {
  hazardous: true, accepts: A({ ...ACC, kca: 'kostenlos, nur nach vorheriger Anmeldung beim Landkreis (03461 40-1447 oder 40-1419)' }),
  notes: ['Schadstoffe nur nach vorheriger Anmeldung beim Landkreis (Tel. 03461 40-1447 oder 40-1419); Annahme nur in Beuna, Querfurt und Oppin.'],
};
export default [
  L({ ...common, ...schad, city: 'Merseburg', district: 'Beuna', site: 'beuna', name: 'Wertstoffhof Beuna', address: 'Großkaynaer Str. 1, 06217 Merseburg - Beuna', phone: '03461 440-0',
    lat: 51.3031595, lng: 11.9602342 }),
  L({ ...common, ...schad, city: 'Querfurt', site: 'am-stadtwege', name: 'Wertstoffhof Querfurt', address: 'Am Stadtwege 9, 06268 Querfurt', phone: '03461 440-280',
    lat: 51.3885384, lng: 11.6189406 }),
  L({ ...common, ...schad, city: 'Landsberg', district: 'Oppin', site: 'oppin', name: 'Wertstoffhof Oppin', address: 'Lilienthalstraße 3, 06188 Landsberg OT Oppin', phone: '03461 440-270',
    lat: 51.551116, lng: 12.0504029 }),
  L({ ...common, city: 'Teutschenthal', district: 'Bahnhof', site: 'bahnhof', name: 'Wertstoffhof Teutschenthal-Bahnhof', address: 'Dömikenweg 1, 06179 Teutschenthal - Bahnhof', phone: '03461 440-0', not_accepted: ['kca'] }),
  L({ ...common, city: 'Wettin-Löbejün', district: 'Merbitz', site: 'merbitz', name: 'Annahmestelle Bauhof Merbitz', address: 'Institut 16 c, 06193 Wettin-Löbejün - Merbitz', phone: '03461 440-0 (EGS)',
    accepts: A({ 'grof-restafval': 'bis 5 m³ im Jahr kostenlos', tuinafval: 'Grünschnitt bis 5 m³ im Jahr kostenlos' }),
    hours: H('di,do 14:00-17:00'),
    fees: fees.filter((f) => /Sperrmüll|Baum/.test(f.item)),
    notes: ['Nur Annahme von Grünschnitt und Sperrmüll.'],
    lat: 51.6116325, lng: 11.8910082 }),
];
