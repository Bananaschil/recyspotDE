import { A, H, L } from '../lib.mjs';
// Eichsfeldwerke GmbH (EW Entsorgung), Annahmestellen page.
const src = 'https://www.eichsfeldwerke.de/de/entsorgung/annahmestellen';
// Round 8: Beinrode list from the Anlage zu § 5 Abs. 5 der Abfallgebührensatzung 2025 (Spalte Kleinanliefererstation) plus the
// kostenlos list on the Annahmestellen page; 180 €/t, mindestens 10 € je Anlieferung (§ 5 Abs. 5). No holiday info published.
const GEB = 'https://www.kreis-eic.de/kreistag/kreisrecht?file=files/kreis_eic/uploads/kreistag/kreisrecht/2025/Abfallgebuehrensatzung_2025.pdf&cid=899';
const ANL = 'https://www.kreis-eic.de/kreistag/kreisrecht?file=files/kreis_eic/uploads/kreistag/kreisrecht/2025/Anlage%20Abfallgebuehren.pdf&cid=3462';
const common = { checked_at: '2026-12-18', none: ['payment', 'exceptions', 'holidays'], kreis: '16061', operator: 'Eichsfeldwerke GmbH (EW Entsorgung)', appointment: 'none', fees_source_url: src, source_url: src };
export default [
  L({ ...common, city: 'Leinefelde-Worbis', district: 'Beinrode', site: 'beinrode', name: 'Kleinanliefererstation Beinrode', address: 'An der B247, Beinrode, 37327 Leinefelde-Worbis', phone: '03605 5040-50',
    hours: H('mo-fr 07:00-18:00; sa 07:00-14:00'), lat: 51.3608856, lng: 10.3099431,
    accepts: A({ elektrisch: 'kostenlos', metaal: 'kostenlos', lampen: 'kostenlos', tuinafval: 'Garten- und Parkabfälle, kostenlos', gft: 'Bioabfälle, kostenlos',
      papier: '0,00 €/t', glas: '0,00 €/t', 'grof-restafval': '180,00 €/t', hout: '180,00 €/t', 'harde-kunststof': '180,00 €/t',
      'c-hout': 'Holz mit gefährlichen Stoffen, 180,00 €/t', 'bouw-sloopafval': 'gemischte Bau- und Abbruchabfälle, 180,00 €/t', gips: '180,00 €/t',
      puin: 'Beton, Ziegel, Fliesen, Keramik; 50,00 €/t', grond: 'Boden und Steine, 50,00 €/t', asbest: 'Asbestzement, 200,00 €/t',
      mineralwolle: 'gefährliches Dämmmaterial, 500,00 €/t', dakleer: 'Teerpappe, 650,00 €/t' }),
    accepts_source_url: ANL,
    limits: 'Nur Kleinmengen: PKW-Kofferraum oder maximal ein Einachs-PKW-Anhänger je Anlieferung.',
    access: 'Selbstanlieferung von Kleinmengen; gebührenpflichtige Abfälle werden gewogen (Gebühr nach Abfallgebührensatzung).',
    fees_source_url: GEB,
    fees: [
      { item: 'Selbstanlieferung allgemein (u. a. Sperrmüll, Holz, Kunststoffe, Gips, gemischte Bauabfälle)', price: '180,00 €/t, je Anlieferung mindestens 10,00 €' },
      { item: 'Beton, Ziegel, Fliesen, Keramik; Boden und Steine', price: '50,00 €/t' },
      { item: 'Asbestzement', price: '200,00 €/t' },
      { item: 'Dämmmaterial mit gefährlichen Stoffen (z. B. alte Mineralwolle)', price: '500,00 €/t' },
      { item: 'Teerpappe', price: '650,00 €/t' },
      { item: 'Elektrogeräte, Altmetall, Leuchtmittel, Bioabfälle', price: 'kostenlos' },
    ] }),
  L({ ...common, city: 'Dingelstädt', site: 'betriebshof', name: 'Betriebshof Dingelstädt', address: 'Wachstedter Straße 1–5, 37351 Dingelstädt', phone: '036075 522-877',
    hours: H('mo-fr 07:00-18:00; sa 10:00-15:00'), lat: 51.2989021, lng: 10.282111,
    accepts: A({ glas: 'Altglas, kostenlos', pmd: 'Gelbe Säcke, kostenlos', papier: 'auch Pappe und Karton, kostenlos', tuinafval: 'Baum-, Strauch- und Grünschnitt, kostenlos',
      gft: 'Küchenabfälle, kostenlos', folie: 'kostenpflichtig', 'harde-kunststof': 'kostenpflichtig', banden: 'kostenpflichtig', restafval: 'kostenpflichtig' }),
    limits: 'Bioabfälle nur in haushaltsüblichen Mengen.',
    access: 'Kostenpflichtige Abfälle werden an der Waage abgerechnet; Preisauskunft vor Ort oder telefonisch.',
    fees: [
      { item: 'Altglas, Gelbe Säcke, Papier/Pappe/Karton, Bioabfälle in haushaltsüblichen Mengen (inkl. Baum- und Grünschnitt)', price: 'kostenlos' },
      { item: 'Folien, Kunststoffe, Altreifen, Restabfall, Gewerbeabfall, sonstige Wertstoffe', price: 'kostenpflichtig (Auskunft an der Waage)' },
    ] }),
];
