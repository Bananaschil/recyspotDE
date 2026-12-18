import { H, L } from '../lib.mjs';
// Eichsfeldwerke GmbH (EW Entsorgung), Annahmestellen page.
const src = 'https://www.eichsfeldwerke.de/de/entsorgung/annahmestellen';
const common = { kreis: '16061', operator: 'Eichsfeldwerke GmbH (EW Entsorgung)', appointment: 'none', fees_source_url: src, source_url: src };
export default [
  L({ ...common, city: 'Leinefelde-Worbis', district: 'Beinrode', site: 'beinrode', name: 'Kleinanliefererstation Beinrode', address: 'An der B247, Beinrode, 37327 Leinefelde-Worbis', phone: '03605 5040-50',
    hours: H('mo-fr 07:00-18:00; sa 07:00-14:00'), lat: 51.3608856, lng: 10.3099431,
    fees: [
      { item: 'Elektrogeräte, Altmetall, Leuchtmittel, Bioabfälle', price: 'kostenlos' },
      { item: 'Sperrmüll, Asbestzement, belastete Dämmstoffe (z. B. Mineralwolle), belastetes Glas/Kunststoff/Holz, Teerpappe, Marktabfälle, Kleinanlieferungen', price: 'gebührenpflichtig' },
    ] }),
  L({ ...common, city: 'Dingelstädt', site: 'betriebshof', name: 'Betriebshof Dingelstädt', address: 'Wachstedter Straße 1–5, 37351 Dingelstädt', phone: '036075 522-877',
    hours: H('mo-fr 07:00-18:00; sa 10:00-15:00'), lat: 51.2989021, lng: 10.282111,
    fees: [
      { item: 'Altglas, Gelbe Säcke, Papier/Pappe/Karton, Bioabfälle in haushaltsüblichen Mengen (inkl. Baum- und Grünschnitt)', price: 'kostenlos' },
      { item: 'Folien, Kunststoffe, Altreifen, Restabfall, Gewerbeabfall, sonstige Wertstoffe', price: 'kostenpflichtig (Auskunft an der Waage)' },
    ] }),
];
