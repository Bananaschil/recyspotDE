import { A, H, L } from '../lib.mjs';
// Landkreis Nordhausen (Fachgebiet Abfallwirtschaft und Deponie) with Südharzwerke Nordhausen as service company.
const src = 'https://abfall-nordhausen.de/standorte/';
// Round 8: AWZ list from the AWZ page, prices from the Gebühren page (§ 3 GSAWZ, Entsorgung Privat), EC payment. No holiday info published.
const GEB = 'https://abfall-nordhausen.de/gebuehren/';
export default [
  L({
    checked_at: '2026-12-18', kreis: '16062', city: 'Kleinfurra', district: 'Hain', site: 'awz-nentzelsrode', name: 'Abfallwirtschaftszentrum Nentzelsrode (Kleinanlieferstation)',
    operator: 'Landkreis Nordhausen', address: 'An der B 4, 99735 Kleinfurra, OT Hain', phone: '03631 9116406', appointment: 'none',
    hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'),
    access: 'Private und gewerbliche Anlieferer; Ausweis (Personalausweis, Führerschein o. ä.) vorzeigen. Alle Fahrzeuge werden bei Ein- und Ausfahrt gewogen.',
    accepts: A({ glas: 'Flaschen und Gläser, kostenlos', elektrisch: 'kostenlos', lampen: 'Leuchtstoffröhren/LEDs, kostenlos', metaal: 'kostenlos', papier: 'auch Pappe, kostenlos',
      cartridges: 'Tonerkartuschen aus privaten Haushalten', 'grof-restafval': 'bis 600 kg je Anlieferung kostenlos (Hauptwohnsitz im Landkreis), Mehrmenge 235,00 €/t',
      tuinafval: 'mit Grünabfallkarte', restafval: 'Hausmüll, 235,00 €/t', hout: 'Altholz, 282,00 €/t', asbest: 'staubdicht verpackt, 170,00 €/t',
      'bouw-sloopafval': 'Baumischabfall, 235,00 €/t', puin: 'Bauschutt 47,00 €/t; Beton, Fliesen, Ziegel, Keramik 39,00 €/t', grond: 'Boden und Steine, 39,00 €/t',
      mineralwolle: 'Dämmmaterial staubdicht verpackt, 420,00 €/t', gips: 'ohne Störstoffe 155,00 €/t, mit Störstoffen 260,00 €/t', dakleer: 'Teerpappe, 500,00 €/t' }),
    fees: [
      { item: 'Altglas, Elektrogeräte, Leuchtstoffröhren/LEDs, Metallschrott, Papier/Pappe', price: 'kostenlos' },
      { item: 'Sperrmüll privater Haushalte (Hauptwohnsitz im Landkreis)', price: 'bis 600 kg je Anlieferung kostenlos; Mehrmenge 235,00 €/t' },
      { item: 'Grünabfall', price: 'kostenlos mit Grünabfallkarte' },
      { item: 'Hausmüll, Baumischabfall', price: '235,00 €/t (unter 200 kg pauschal 23,50 €)' },
      { item: 'Altholz', price: '282,00 €/t (pauschal 28,20 €)' },
      { item: 'Asbest', price: '170,00 €/t (pauschal 17,00 €)' },
      { item: 'Bauschutt', price: '47,00 €/t (pauschal 15,00 €)' },
      { item: 'Beton, Fliesen, Ziegel, Keramik; Boden und Steine', price: '39,00 €/t (pauschal 15,00 €)' },
      { item: 'Dämmmaterial', price: '420,00 €/t (pauschal 42,00 €)' },
      { item: 'Gipsabfälle ohne / mit Störstoffen', price: '155,00 €/t (pauschal 15,50 €) / 260,00 €/t (pauschal 26,00 €)' },
      { item: 'Teerpappe', price: '500,00 €/t (pauschal 50,00 €)' },
      { item: 'Anlieferungen unter 200 kg', price: 'Pauschale 10 % der Tonnengebühr, mindestens 15,00 € je Anlieferung' },
    ],
    fees_source_url: GEB,
    payment: 'EC-Zahlung, sofort fällig.',
    limits: 'Sperrmüll bis 600 kg je Anlieferung kostenlos; gewerbliche Anlieferer gefährlicher Abfälle über 2 t/Jahr nur mit elektronischem Nachweisverfahren.',
    none: ['exceptions', 'holidays'],
    notes: [
      'Annahme u. a. von Restabfall, Sperrmüll, Grünabfall, Metallschrott, Elektrogeräten, Leuchtmitteln, Glas, Papier, Bauabfällen, Asbest, Dämmmaterial, Altholz, Teerpappe und gipshaltigen Abfällen.',
      'Asbest und Dämmmaterial nur staubdicht verpackt (Big Bags/Plattenjumbos, vor Ort erhältlich).',
    ],
    source_url: src,
  }),
  L({
    checked_at: '2026-12-18', kreis: '16062', city: 'Nordhausen',
    accepts: A({ tuinafval: 'mit Grünabfallkarte', 'grof-restafval': 'Kleinanlieferungen', pmd: 'Leichtverpackungen', papier: 'auch Pappe' }),
    fees: [{ item: 'Grünabfallkarte', price: '20,00 € (ohne Hauptwohnsitz im Landkreis 50,00 €)' }],
    limits: 'Nur Kleinanlieferungen.',
    none: ['payment', 'exceptions', 'holidays'], site: 'abfallservicestation', name: 'Abfallservicestation der Südharzwerke',
    operator: 'Südharzwerke Nordhausen', address: 'Robert-Blum-Straße 1, 99734 Nordhausen', phone: '03631 639150', appointment: 'none',
    hours: H('mo 07:00-15:30; di 07:00-18:00; mi-do 07:00-15:30; fr 07:00-14:30; sa 09:00-12:00'),
    alt_hours: [{ label: 'Dezember bis März', hours: H('mo 07:00-15:30; di 07:00-18:00; mi-do 07:00-15:30; fr 07:00-14:30'), period: { from: '12-01', to: '03-31' } }],
    hours_note: 'Samstags nur von April bis November geöffnet.',
    access: 'Kleinanlieferungen von Grünabfällen, Sperrmüll, Leichtverpackungen und Papier/Pappe.',
    notes: ['Verkauf von Grünabfallkarten (20,00 €; ohne Hauptwohnsitz im Landkreis 50,00 €), Restabfallsäcken, Laubsäcken und Kompost; Ausgabe gelber Säcke.'],
    source_url: src,
  }),
];
