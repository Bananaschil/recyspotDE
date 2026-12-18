import { A, H, X, L } from '../lib.mjs';
// ZAOE (Zweckverband Abfallwirtschaft Oberes Elbtal): Wertstoffhöfe in Landkreis Meißen (14627) and
// Sächsische Schweiz-Osterzgebirge (14628). Source: "Adressen und Öffnungszeiten" + "Annahme von Abfällen".
const src = 'https://www.zaoe.de/entsorgung/am-wertstoffhof/alle-wertstoffhoefe/';
const annahme = 'https://www.zaoe.de/entsorgung/am-wertstoffhof/annahme-von-abfaellen/';
// Round 8: acceptance from "Annahme von Abfällen"; fees from the Abfallgebührensatzung gültig ab 01.01.2027 (Anlage 4).
const GEB = 'https://www.zaoe.de/verband/satzungen/ordnungen/?tx_reintdownloadmanager_reintdlm%5Bdownloaduid%5D=1203&cHash=16ca7af07ae8849e1b06ad145946620b';
const FEES_SMALL = [
  { item: 'Grünabfälle bis 1 m³', price: '€ 5,00 je Anlieferung' },
  { item: 'Bauschutt bis 0,5 m³', price: '€ 30,80 je Anlieferung' },
  { item: 'Restabfall bis 0,5 m³', price: '€ 24,00 je Anlieferung' },
  { item: 'Altreifen bis Pkw-/Motorradgröße ohne / mit Felge', price: '€ 5,00 / € 9,50 pro Stück' },
];
const FEES_BIG = [
  { item: 'Grünabfälle bis 1 m³ / bis 3 m³', price: '€ 5,00 / € 15,00 je Anlieferung' },
  { item: 'Bauschutt bis 1 m³', price: '€ 61,60 je Anlieferung' },
  { item: 'Sperrmüll (Mehrmengen) und Restabfall', price: '€ 231,50 je t, Mindestgebühr bis 200 kg € 24,00' },
  { item: 'Asbesthaltige Abfälle', price: '€ 282,60 je t, Mindestgebühr € 30,00; Pfand Asbestsack € 5,00' },
  { item: 'Mineralische Dämmmaterialien', price: '€ 450,60 je t, Mindestgebühr € 45,00' },
  { item: 'Stammholz, Wurzelstöcke', price: '€ 114,50 je t, Mindestgebühr € 15,00' },
  { item: 'Dachpappe bitumenhaltig / teerhaltig', price: '€ 485,50 / € 1.899,41 je t, Mindestgebühr € 50,00 / € 380,00' },
  { item: 'Altreifen bis Pkw-/Motorradgröße ohne / mit Felge', price: '€ 5,00 / € 9,50 pro Stück' },
];
const ACC_SMALL = { tuinafval: 'max. 1 m³; € 5,00 je Anlieferung', 'grof-restafval': 'nur mit Bestellkarte oder Onlineformular, max. 3 m³',
  banden: 'nur Pkw-/Motorradreifen, max. 8 Stück; € 5,00 ohne / € 9,50 mit Felge', puin: 'max. 0,5 m³; € 30,80 je Anlieferung',
  'bouw-sloopafval': 'z. B. Fenster, Türen, Rohre; max. 2 m Kantenlänge, max. 0,5 m³', elektrisch: '', papier: 'max. 1 m³',
  pmd: 'nur gelegentliche Mehrmengen aus Privathaushalten', lampen: 'haushaltsübliche Mengen', textiel: '', cd: '',
  batterijen: 'nur haushaltsübliche Gerätebatterien, keine Industrie- oder Fahrzeugbatterien', glas: 'Weiß-, Grün- und Braunglas' };
const ACC_BIG = { ...ACC_SMALL, tuinafval: 'max. 3 m³; bis 1 m³ € 5,00, bis 3 m³ € 15,00', 'grof-restafval': 'mit Bestellkarte oder Onlineformular; haushaltsübliche Mehrmengen € 231,50 je t',
  puin: 'max. 1 m³; € 61,60 je Anlieferung', 'bouw-sloopafval': 'z. B. Fenster, Türen, Rohre; max. 2 m Kantenlänge, max. 1,5 m³',
  boomstronken: 'Stammholz und Wurzelstöcke bis 50 cm Durchmesser; € 114,50 je t', asbest: 'nur in zugelassenen Asbestsäcken, haushaltsübliche Mengen, nicht samstags; € 282,60 je t',
  mineralwolle: 'nur in verschlossenen Kunststoffsäcken, max. 3 m³; € 450,60 je t', dakleer: 'max. 1 m³; bitumenhaltig € 485,50 je t, teerhaltig € 1.899,41 je t' };
const close = X({ '2026-12-24': 0, '2026-12-31': 0 });
const base = {
  operator: 'Zweckverband Abfallwirtschaft Oberes Elbtal (ZAOE)', appointment: 'none', phone: '0351 40404-0',
  access: 'Alle Bewohner des Verbandsgebiets (Landkreise Meißen und Sächsische Schweiz-Osterzgebirge) können jeden Wertstoffhof nutzen. Sperrmüll nur gegen Abgabe der Bestellkarte oder mit Onlineformular.',
  fees: FEES_SMALL, fees_source_url: GEB, fees_year: 2027, accepts_source_url: annahme, checked_at: '2026-12-18',
  exceptions: close, exceptions_source_url: src, source_url: src,
};
const small = { ...base, accepts: A(ACC_SMALL), not_accepted: ['asbest', 'mineralwolle', 'dakleer', 'boomstronken'], none: ['payment', 'holidays'], limits: 'Grünabfälle max. 1 m³, Sperrmüll max. 3 m³, Bauschutt und Baumischabfälle je max. 0,5 m³, Altreifen max. 8 Stück, Papier max. 1 m³.' };
const big = {
  ...base, hazardous: false, accepts: A(ACC_BIG), fees: FEES_BIG, none: ['holidays'],
  limits: 'Grünabfälle max. 3 m³, Sperrmüll haushaltsübliche Mehrmengen, Bauschutt max. 1 m³, Baumischabfälle max. 1,5 m³, Altreifen max. 8 Stück.',
  notes: ['Annahme auch von Asbest (nur in zugelassenen Asbestsäcken, nicht samstags), Dämmmaterial, Dachpappe sowie Stammholz/Wurzelstöcken.'],
};
const ec = { payment: 'Bezahlung mit EC-Karte (Girocard/Debitkarte) vor Ort möglich, keine Kreditkarten.', none: ['holidays'] };
const smallH = H('mo 13:00-18:00; mi 13:00-18:00; fr 13:00-18:00; sa 08:00-12:00');
const winter = (spec) => [{ label: 'Winter-Öffnungszeit (16.11. bis 28.02.)', hours: H(spec), period: { from: '11-16', to: '02-28' } }];
const M = { kreis: '14627', serves: ['14628'] }, S = { kreis: '14628', serves: ['14627'] };
export default [
  // Landkreis Meißen
  L({ ...big, ...ec, ...M, city: 'Niederau', district: 'Gröbern', site: 'groebern', accepts: A({ ...ACC_BIG, zonnepanelen: 'auch Nachtspeicherheizgeräte (verpackt)', batterijen: ACC_SMALL.batterijen + '; auch Fahrrad- und Rollerakkus' }), name: 'Wertstoffhof Gröbern', address: 'Radeburger Str. 65, 01689 Niederau',
    hours: H('mo 08:00-17:00; di 08:00-18:00; mi-fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo 08:00-16:00; di 08:00-18:00; mi-fr 08:00-16:00; sa 08:00-12:00'),
    notes: [...big.notes, 'Nachtspeicherheizgeräte (verpackt) nur hier; Photovoltaikmodule nur hier und in Pirna-Copitz.'] }),
  L({ ...small, ...ec, ...M, city: 'Stauchitz', district: 'Groptitz', site: 'groptitz', name: 'Wertstoffhof Groptitz', address: 'Altweidaer Straße 2, 01594 Stauchitz, OT Groptitz', hours: smallH }),
  L({ ...small, ...M, city: 'Lampertswalde', district: 'Quersa', site: 'quersa-interim', name: 'Interimsstandort Quersa (Ersatz für Wertstoffhof Großenhain)', address: 'Mühlbacher Weg 3, 01561 Lampertswalde',
    hours: H('mo-fr 09:00-16:00'), exceptions: undefined, exceptions_source_url: undefined,
    accepts: A({ tuinafval: 'Weihnachtsbäume nur im Januar', metaal: '', 'harde-kunststof': 'Kunststoffabfälle', vlakglas: 'Glasabfälle (keine Glasverpackungen)', banden: '', puin: '', 'bouw-sloopafval': '', 'grof-restafval': '' }),
    not_accepted: ['elektrisch', 'batterijen', 'papier', 'textiel', 'glas', 'pmd', 'cd'],
    accepts_source_url: 'https://www.zaoe.de/aktuelles/news/artikel/wertstoffhof-grossenhain-wird-modernisiert/',
    none: ['payment', 'exceptions', 'holidays'],
    notes: ['Übergangsstandort auf dem Gelände der Firma Remondis, solange der Wertstoffhof Großenhain modernisiert wird (Wiedereröffnung voraussichtlich 30.04.2027).'],
    source_url: 'https://www.zaoe.de/aktuelles/news/artikel/wertstoffhof-grossenhain-wird-modernisiert/' }),
  L({ ...small, ...M, city: 'Meißen', site: 'am-wall', name: 'Wertstoffhof Meißen', address: 'Am Wall 7, 01662 Meißen', hours: smallH }),
  L({ ...small, ...M, city: 'Nossen', site: 'steinbuschstrasse', name: 'Wertstoffhof Nossen', address: 'Steinbuschstraße 40, 01683 Nossen', hours: smallH }),
  // Wertstoffhof Weinböhla (Spitzgrundstraße 32) removed in round 8: closes 31.12.2026 (ZAOE "Adressen und Öffnungszeiten");
  // successor in Coswig (Ziegelweg, "Frühjahr 2027") not added yet.
  // Landkreis Sächsische Schweiz-Osterzgebirge
  L({ ...big, ...ec, ...S, city: 'Dohma', district: 'Kleincotta', site: 'kleincotta', accepts: A({ ...ACC_BIG, batterijen: ACC_SMALL.batterijen + '; auch Fahrrad- und Rollerakkus' }), name: 'Wertstoffhof Kleincotta', address: 'Cotta B 40, 01796 Dohma',
    hours: H('mo-mi 08:00-17:00; do 08:00-18:00; fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-12:00') }),
  L({ ...big, ...ec, ...S, city: 'Freital', district: 'Saugrund', site: 'saugrund', name: 'Wertstoffhof Saugrund', address: 'Schachtstraße 107, 01705 Freital',
    hours: H('mo-di 08:00-17:00; mi 08:00-18:00; do-fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo-di 08:00-16:00; mi 08:00-18:00; do-fr 08:00-16:00; sa 08:00-12:00') }),
  L({ ...small, ...S, city: 'Altenberg', site: 'zinnwalder-strasse', accepts: A({ ...ACC_SMALL, elektrisch: 'keine Großgeräte ab 50 cm Kantenlänge' }), name: 'Wertstoffhof Altenberg', address: 'Zinnwalder Straße 5 a, 01773 Altenberg', hours: smallH,
    alt_hours: [{ label: 'Winterpause (Dezember bis März)', hours: H(''), period: { from: '12-01', to: '03-31' } }],
    hours_note: 'Nur von April bis 30. November geöffnet.', notes: ['Keine Elektrogroßgeräte ab 50 cm Kantenlänge.'] }),
  L({ ...small, ...S, city: 'Glashütte', district: 'Cunnersdorf', site: 'cunnersdorf', name: 'Wertstoffhof Cunnersdorf', address: 'Lange Straße 77, 01768 Glashütte, OT Cunnersdorf', hours: smallH }),
  L({ ...small, ...ec, ...S, city: 'Pirna', district: 'Copitz', site: 'copitz', accepts: A({ ...ACC_SMALL, zonnepanelen: '' }), name: 'Wertstoffhof Pirna-Copitz', address: 'Nordstraße 5, 01796 Pirna',
    hours: H('mo 09:00-14:00; mi 13:00-18:00; fr 09:00-14:00; sa 08:00-12:00'),
    hours_note: 'Zusätzlich erweiterte Öffnungszeiten im Self-Service (Anmeldung beim ZAOE).', notes: ['Photovoltaikmodule werden hier angenommen.'] }),
];
