import { H, X, L } from '../lib.mjs';
// Landkreis Zwickau has no classic Wertstoffhöfe; the Landkreis lists six Annahmestellen (run by contractors) for
// Elektrogeräte, Batterien, Textilien and Schrott. Source: PDF "Annahmestellen des Landkreises Zwickau", Stand 02.12.2026.
const pdf = 'https://www.landkreis-zwickau.de/download/abfall/Annahmestellen.pdf';
const common = {
  kreis: '14524', appointment: 'none', source_url: pdf, exceptions_source_url: pdf,
  fees: [{ item: 'Elektro(nik)-Altgeräte, Batterien, Alttextilien, Schrott', price: 'kostenlos (über die Sockelgebühr abgegolten)' }],
  fees_source_url: 'https://www.landkreis-zwickau.de/annahmestellen.php',
  notes: ['Annahmestelle des Landkreises für Elektrogeräte, Batterien, Textilien und Schrott; kein klassischer Wertstoffhof.'],
};
const full = 'Angenommen: Elektrogeräte, Schrott, Montageschaumdosen, Gerätebatterien und -akkus, LV-Batterien, CDs/DVDs/Blu-rays, Schuhe und Textilien.';
const range = (from, to, v = 0) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = v; return o; };
export default [
  L({ ...common, city: 'Glauchau', site: 'kecl', name: 'Annahmestelle KECL Glauchau', operator: 'KECL GmbH (im Auftrag des Landkreises Zwickau)', address: 'Ringstraße 36, 08371 Glauchau', phone: '03763 404-202',
    hours: H('mo 13:00-16:00; di,do 09:00-12:00,13:00-18:00'), hours_note: full, exceptions: X(range('2026-12-24', '2026-12-31')) }),
  L({ ...common, city: 'Limbach-Oberfrohna', site: 'kecl', name: 'Annahmestelle KECL Limbach-Oberfrohna (Außenstelle)', operator: 'KECL GmbH (im Auftrag des Landkreises Zwickau)',
    address: 'Burgstädter Straße (zwischen Bauhof und Tankstelle), 09212 Limbach-Oberfrohna', phone: '03763 404-202',
    hours: H('mi 09:00-12:00,13:00-17:30'), hours_note: 'Angenommen: Elektrogeräte (ohne Photovoltaikmodule), Gerätebatterien und -akkus, LV-Batterien, CDs/DVDs/Blu-rays, Schuhe und Textilien.',
    exceptions: X(range('2026-12-23', '2026-12-30')) }),
  L({ ...common, city: 'Werdau', district: 'Steinpleis', site: 'recom-steinpleis', name: 'Annahmestelle Recom Steinpleis', operator: 'Recom Entsorgung (im Auftrag des Landkreises Zwickau)', address: 'Freistraße 5 F, 08412 Werdau OT Steinpleis', phone: '03761 5440',
    hours: H('mo-do 07:00-11:30,12:00-15:45; fr 07:00-11:30,12:00-13:15'), hours_note: full,
    exceptions: X({ '2026-12-23': '11:30', ...range('2026-12-24', '2026-12-31') }) }),
  L({ ...common, city: 'Zwickau', site: 'veolia-flurstrasse', name: 'Annahmestelle Veolia Zwickau', operator: 'Veolia Umweltservice Ost GmbH, Betrieb Zwickau (im Auftrag des Landkreises Zwickau)', address: 'Flurstraße abseits, 08056 Zwickau', phone: '0375 27732-0',
    hours: H('mo-fr 09:00-12:00,13:00-18:00; sa 09:00-13:00'), hours_note: full,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }) }),
  L({ ...common, city: 'Crimmitschau', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Zwickauer Land, Betriebsstätte Crimmitschau', operator: 'Wertstoffzentrum Zwickauer Land GmbH (im Auftrag des Landkreises Zwickau)', address: 'Gewerbering 28, 08451 Crimmitschau', phone: '03762 9509-0',
    hours: H('mo 09:00-12:00,13:00-16:00; di 09:00-12:00,13:00-18:00; mi-fr 09:00-12:00,13:00-16:00'), hours_note: full,
    exceptions: X({ ...range('2026-12-21', '2026-12-23', '15:00'), ...range('2026-12-24', '2026-12-31') }) }),
  L({ ...common, city: 'Reinsdorf', site: 'zas-loessnitzer-strasse', name: 'Annahmestelle ZAS Reinsdorf', operator: 'Zweckverband Abfallwirtschaft Südwestsachsen (ZAS)', address: 'Lößnitzer Straße 98, 08141 Reinsdorf', phone: '037603 550199',
    hours: H('mi-do 09:00-18:00'), hours_note: 'Angenommen: Elektrogeräte, Schrott, Gerätebatterien und -akkus, CDs/DVDs/Blu-rays, Schuhe und Textilien.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }) }),
];
