import { H, X, L } from '../lib.mjs';
// ZAOE (Zweckverband Abfallwirtschaft Oberes Elbtal): Wertstoffhöfe in Landkreis Meißen (14627) and
// Sächsische Schweiz-Osterzgebirge (14628). Source: "Adressen und Öffnungszeiten" + "Annahme von Abfällen".
const src = 'https://www.zaoe.de/entsorgung/am-wertstoffhof/alle-wertstoffhoefe/';
const annahme = 'https://www.zaoe.de/entsorgung/am-wertstoffhof/annahme-von-abfaellen/';
const close = X({ '2026-12-24': 0, '2026-12-31': 0 });
const base = {
  operator: 'Zweckverband Abfallwirtschaft Oberes Elbtal (ZAOE)', appointment: 'none', phone: '0351 40404-0',
  access: 'Alle Bewohner des Verbandsgebiets (Landkreise Meißen und Sächsische Schweiz-Osterzgebirge) können jeden Wertstoffhof nutzen. Sperrmüll nur gegen Abgabe der Bestellkarte oder mit Onlineformular.',
  fees: [{ item: 'Abfälle laut Annahmeliste', price: 'teils gebührenfrei, teils gebührenpflichtig nach Gebührensatzung des ZAOE' }],
  fees_source_url: annahme,
  exceptions: close, exceptions_source_url: src, source_url: src,
};
const small = { ...base, limits: 'Grünabfälle max. 1 m³, Sperrmüll max. 3 m³, Bauschutt und Baumischabfälle je max. 0,5 m³, Altreifen max. 8 Stück, Papier max. 1 m³.' };
const big = {
  ...base, hazardous: false,
  limits: 'Grünabfälle max. 3 m³, Sperrmüll haushaltsübliche Mehrmengen, Bauschutt max. 1 m³, Baumischabfälle max. 1,5 m³, Altreifen max. 8 Stück.',
  notes: ['Annahme auch von Asbest (nur in zugelassenen Asbestsäcken, nicht samstags), Dämmmaterial, Dachpappe sowie Stammholz/Wurzelstöcken.'],
};
const ec = { payment: 'Bezahlung mit EC-Karte vor Ort möglich.' };
const smallH = H('mo 13:00-18:00; mi 13:00-18:00; fr 13:00-18:00; sa 08:00-12:00');
const winter = (spec) => [{ label: 'Winter-Öffnungszeit (16.11. bis 28.02.)', hours: H(spec), period: { from: '11-16', to: '02-28' } }];
const M = { kreis: '14627', serves: ['14628'] }, S = { kreis: '14628', serves: ['14627'] };
export default [
  // Landkreis Meißen
  L({ ...big, ...ec, ...M, city: 'Niederau', district: 'Gröbern', site: 'groebern', name: 'Wertstoffhof Gröbern', address: 'Radeburger Str. 65, 01689 Niederau',
    hours: H('mo 08:00-17:00; di 08:00-18:00; mi-fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo 08:00-16:00; di 08:00-18:00; mi-fr 08:00-16:00; sa 08:00-12:00'),
    notes: [...big.notes, 'Nachtspeicherheizgeräte (verpackt) nur hier; Photovoltaikmodule nur hier und in Pirna-Copitz.'] }),
  L({ ...small, ...ec, ...M, city: 'Stauchitz', district: 'Groptitz', site: 'groptitz', name: 'Wertstoffhof Groptitz', address: 'Altweidaer Straße 2, 01594 Stauchitz, OT Groptitz', hours: smallH }),
  L({ ...small, ...M, city: 'Lampertswalde', district: 'Quersa', site: 'quersa-interim', name: 'Interimsstandort Quersa (Ersatz für Wertstoffhof Großenhain)', address: 'Mühlbacher Weg 3, 01561 Lampertswalde',
    hours: H('mo-fr 09:00-16:00'), exceptions: undefined, exceptions_source_url: undefined,
    notes: ['Übergangsstandort auf dem Gelände der Firma Remondis, solange der Wertstoffhof Großenhain modernisiert wird (Wiedereröffnung voraussichtlich 30.04.2027).'],
    source_url: 'https://www.zaoe.de/aktuelles/news/artikel/wertstoffhof-grossenhain-wird-modernisiert/' }),
  L({ ...small, ...M, city: 'Meißen', site: 'am-wall', name: 'Wertstoffhof Meißen', address: 'Am Wall 7, 01662 Meißen', hours: smallH }),
  L({ ...small, ...M, city: 'Nossen', site: 'steinbuschstrasse', name: 'Wertstoffhof Nossen', address: 'Steinbuschstraße 40, 01683 Nossen', hours: smallH }),
  L({ ...small, ...M, city: 'Weinböhla', site: 'spitzgrundstrasse', name: 'Wertstoffhof Weinböhla', address: 'Spitzgrundstraße 32, 01689 Weinböhla', hours: smallH,
    notes: ['Schließt zum 31.12.2026. Neuer Standort ab Frühjahr 2027: Ziegelweg 2 (Ecke Auerstraße), 01640 Coswig.', 'Keine Bau- und Abbruchabfälle, keine Elektrogroßgeräte ab 50 cm Kantenlänge.'] }),
  // Landkreis Sächsische Schweiz-Osterzgebirge
  L({ ...big, ...ec, ...S, city: 'Dohma', district: 'Kleincotta', site: 'kleincotta', name: 'Wertstoffhof Kleincotta', address: 'Cotta B 40, 01796 Dohma',
    hours: H('mo-mi 08:00-17:00; do 08:00-18:00; fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo-mi 08:00-16:00; do 08:00-18:00; fr 08:00-16:00; sa 08:00-12:00') }),
  L({ ...big, ...S, city: 'Freital', district: 'Saugrund', site: 'saugrund', name: 'Wertstoffhof Saugrund', address: 'Schachtstraße 107, 01705 Freital',
    hours: H('mo-di 08:00-17:00; mi 08:00-18:00; do-fr 08:00-17:00; sa 08:00-12:00'), alt_hours: winter('mo-di 08:00-16:00; mi 08:00-18:00; do-fr 08:00-16:00; sa 08:00-12:00') }),
  L({ ...small, ...S, city: 'Altenberg', site: 'zinnwalder-strasse', name: 'Wertstoffhof Altenberg', address: 'Zinnwalder Straße 5 a, 01773 Altenberg', hours: smallH,
    alt_hours: [{ label: 'Winterpause (Dezember bis März)', hours: H(''), period: { from: '12-01', to: '03-31' } }],
    hours_note: 'Nur von April bis 30. November geöffnet.', notes: ['Keine Elektrogroßgeräte ab 50 cm Kantenlänge.'] }),
  L({ ...small, ...S, city: 'Glashütte', district: 'Cunnersdorf', site: 'cunnersdorf', name: 'Wertstoffhof Cunnersdorf', address: 'Lange Straße 77, 01768 Glashütte, OT Cunnersdorf', hours: smallH }),
  L({ ...small, ...ec, ...S, city: 'Pirna', district: 'Copitz', site: 'copitz', name: 'Wertstoffhof Pirna-Copitz', address: 'Nordstraße 5, 01796 Pirna',
    hours: H('mo 09:00-14:00; mi 13:00-18:00; fr 09:00-14:00; sa 08:00-12:00'),
    hours_note: 'Zusätzlich erweiterte Öffnungszeiten im Self-Service (Anmeldung beim ZAOE).', notes: ['Photovoltaikmodule werden hier angenommen.'] }),
];
