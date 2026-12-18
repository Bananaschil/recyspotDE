import { H, L, X, A } from '../lib.mjs';
// Landkreis Verden: eight Abfallhöfe of the Landkreis.
// Round 8: Seite umgezogen; Inhalt (Zeiten, Gebühren, Annahme) unverändert bestätigt.
const src = 'https://www.landkreis-verden.de/abfall-bauen-umwelt/abfall/abfallhoefe-rund-um-die-entsorgung/abfallhoefe/';
const xmas = 'https://www.landkreis-verden.de/portal/meldungen/abfallhoefe-zwischen-den-feiertagen-geoeffnet-901005720-20600.html?rubrik=901000001';
const fees = [
  { item: 'Altmetall, Elektrokleingeräte, CDs/DVDs, Korken, Energiesparlampen (haushaltsübliche Mengen)', price: 'kostenlos' },
  { item: 'Bauabfälle, Restmüll und Sperrmüll', price: '€ 1,00 je angefangene 10 Liter' },
  { item: 'Gartenabfälle und Baumstubben (Kleinmengen)', price: '€ 1,00 je angefangene 100 Liter' },
  { item: 'Reine Laubabfälle bis 0,5 / 1,0 / 2,0 m³', price: '€ 1,50 / € 2,50 / € 5,00' },
  { item: 'Bauschutt (Beton, Ziegel, Gestein) bis 1.000 Liter', price: '€ 3,00 je angefangene 100 Liter' },
  { item: 'Altholz ohne Schadstoffe bis 1.000 Liter', price: '€ 6,00 je angefangene 100 Liter' },
  { item: 'Pkw-Reifen ohne / mit Felge', price: '€ 4,00 / € 8,00 pro Stück' },
  { item: 'Mörtel, Porensteine, Kalksandsteine, Flachglas bis 1.000 Liter', price: '€ 8,00 je angefangene 100 Liter' },
  { item: 'Porenbeton und Gipskarton (sortenrein) bis 1.000 Liter', price: '€ 3,00 je angefangene 100 Liter' },
  { item: 'Bodenmaterial unbelastet bis 1.000 Liter', price: '€ 2,00 je angefangene 100 Liter' },
  { item: 'Teerhaltige Abfälle (Bitumen-/Teerpappe) bis 1.000 Liter', price: '€ 25,00 je angefangene 100 Liter' },
  { item: 'Altholz mit Schadstoffen oder Metallbeschlägen bis 1.000 Liter', price: '€ 10,00 je angefangene 100 Liter' },
  { item: 'Behälterglas, Papier, Elektrogroßgeräte (haushaltsübliche Mengen, nicht auf allen Höfen)', price: 'kostenlos' },
];
const base = { 'bouw-sloopafval': '1,00 € je angefangene 10 l', restafval: '1,00 € je angefangene 10 l', 'grof-restafval': '1,00 € je angefangene 10 l',
  tuinafval: 'Kleinmengen 1,00 € je angefangene 100 l; reines Laub bis 2 m³ 1,50–5,00 €', boomstronken: '1,00 € je angefangene 100 l',
  puin: 'Beton, Ziegel, Gestein 3,00 € je angefangene 100 l', vlakglas: '8,00 € je angefangene 100 l', gips: 'Gipskarton sortenrein 3,00 € je angefangene 100 l',
  grond: 'unbelastet 2,00 € je angefangene 100 l', dakleer: 'Bitumen-/Teerpappe 25,00 € je angefangene 100 l', banden: 'Pkw 4,00 € ohne, 8,00 € mit Felge',
  hout: 'ohne Schadstoffe 6,00 € je angefangene 100 l', 'c-hout': 'mit Schadstoffen 10,00 € je angefangene 100 l',
  metaal: 'kostenlos', cd: 'kostenlos', kurk: 'kostenlos', lampen: 'Energiesparlampen kostenlos' };
const KL = 'Elektrokleingeräte (bis 30 × 30 × 25 cm) kostenlos';
const acc = (o = {}, na = []) => ({ accepts: A({ ...base, elektrisch: KL, ...o }), not_accepted: ['asbest', 'koel-vries', ...na] });
const gp = { glas: 'Behälterglas kostenlos', papier: 'kostenlos' };
const common = {
  kreis: '03361', operator: 'Landkreis Verden, Abfallwirtschaft', appointment: 'none', fees, fees_source_url: src, source_url: src,
  limits: 'Mengen über 1 m³ nur auf dem Abfallhof Beppen.',
  phone: '04231 15-678',
  // Pressemitteilung 11.12.2026: Höfe 21.-23.12. und 28.-30.12. zu üblichen Zeiten offen; am Sa 02.01. nur Beppen.
  // Daraus abgeleitet: 24.-26.12., 31.12. und 01.01. geschlossen; 02.01. alle außer Beppen geschlossen.
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
  exceptions_source_url: xmas,
  none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
const n = (...x) => ['Kein Asbest (seit 01.12.2024).', ...x];
export default [
  L({ ...common, city: 'Verden (Aller)', site: 'abfallhof-weserstrasse', name: 'Abfallhof Verden', address: 'Weserstraße 11, 27283 Verden (Aller)',
    hours: H('mo,mi 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    ...acc({ ...gp, elektrisch: 'haushaltsübliche Mengen kostenlos (keine Kühlgeräte)', lampen: 'Energiesparlampen und Leuchtstoffröhren kostenlos' }),
    notes: n('Auch Behälterglas, Papier, Elektrogroßgeräte (keine Kühlgeräte) und Leuchtstoffröhren.') }), 
  L({ ...common, city: 'Achim', site: 'abfallhof-zeppelinstrasse', name: 'Abfallhof Achim', address: 'Zeppelinstraße 4, 28832 Achim', location_hint: 'Neben dem Bauhof der Stadt Achim.',
    hours: H('di,do,fr 08:30-12:00,13:00-16:30; sa 08:30-12:00'),
    ...acc({ ...gp, elektrisch: 'haushaltsübliche Mengen kostenlos (keine Kühlgeräte)' }), notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Dörverden', district: 'Hülsen', site: 'abfallhof-huelsen', name: 'Abfallhof Dörverden-Hülsen', address: 'Hespenweg, 27313 Dörverden-Hülsen',
    hours: H('sa 08:00-12:00'), ...acc({}, ['glas', 'papier']), notes: n('Kein Glas/Papier und keine Elektrogroßgeräte.') }),
  L({ ...common, city: 'Kirchlinteln', site: 'abfallhof-bahnhofstrasse', name: 'Abfallhof Kirchlinteln', address: 'Bahnhofstraße 12b, 27308 Kirchlinteln',
    hours: H('di,do 08:00-12:00,13:00-17:00; sa 08:00-12:00'),
    ...acc({ ...gp, elektrisch: 'haushaltsübliche Mengen kostenlos (keine Kühlgeräte)', lampen: 'Energiesparlampen und Leuchtstoffröhren kostenlos' }),
    notes: n('Auch Behälterglas, Papier, Elektrogroßgeräte (keine Kühlgeräte) und Leuchtstoffröhren.') }),
  L({ ...common, city: 'Langwedel', site: 'abfallhof-birkenallee', name: 'Abfallhof Langwedel', address: 'Birkenallee 40, 27299 Langwedel', location_hint: 'An der Müllumladestation.',
    hours: H('mi,fr 13:30-16:30; sa 08:30-12:00'), ...acc(gp), notes: n('Auch Behälterglas und Papier; keine Elektrogroßgeräte.') }),
  L({ ...common, city: 'Ottersberg', site: 'abfallhof-friedhofstrasse', name: 'Abfallhof Ottersberg', address: 'Friedhofstraße, 28870 Ottersberg',
    hours: H('di,do 08:00-12:00; sa 08:00-12:00'), ...acc({ ...gp, elektrisch: 'haushaltsübliche Mengen kostenlos (keine Kühlgeräte)' }), notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Oyten', site: 'abfallhof-rudolf-diesel-strasse', name: 'Abfallhof Oyten', address: 'Rudolf-Diesel-Straße 31, 28876 Oyten',
    hours: H('mo,mi 08:30-12:00,13:00-16:30; sa 08:30-12:00'), ...acc({ ...gp, elektrisch: 'haushaltsübliche Mengen kostenlos (keine Kühlgeräte)' }), notes: n('Auch Behälterglas, Papier und Elektrogroßgeräte (keine Kühlgeräte).') }),
  L({ ...common, city: 'Thedinghausen', district: 'Beppen', site: 'abfallhof-beppen', name: 'Abfallhof Thedinghausen-Beppen', address: 'Bürgerbruch 2, 27321 Thedinghausen', phone: '04204 7924',
    hours: H('mo-fr 08:00-12:00,13:00-17:00; sa 08:00-12:00'), limits: 'Auch Mengen über 1 m³ (dann nach Gewicht).',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    accepts: A({ ...base, ...gp, elektrisch: 'alle Elektrogeräte kostenlos', 'koel-vries': 'kostenlos', lampen: 'Energiesparlampen und Leuchtstoffröhren kostenlos',
      mineralwolle: 'nur in Bigbags; bis 1.000 l 6,00 € je angefangene 100 l, darüber 60,00 €/m³' }), not_accepted: ['asbest'],
    fees: [...fees, { item: 'Mineralwolle (nur in Bigbags) bis 1.000 Liter / darüber', price: '€ 6,00 je angefangene 100 Liter / € 60,00 pro m³' }, { item: 'Bigbag 90 × 90 × 120 cm', price: '€ 11,00 pro Stück' }],
    notes: n('Auch Behälterglas, Papier, alle Elektrogeräte inkl. Kühlgeräte, Leuchtstoffröhren; Mineralwolle nur hier (in Bigbags).', 'Früher Beppener Bruchweg 5.') }),
];
