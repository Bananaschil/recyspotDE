import { A, H, X, L } from '../lib.mjs';
// Landkreis Zwickau has no classic Wertstoffhöfe; the Landkreis lists six Annahmestellen (run by contractors) for
// Elektrogeräte, Batterien, Textilien and Schrott. Source: PDF "Annahmestellen des Landkreises Zwickau", Stand 02.12.2026.
const pdf = 'https://www.landkreis-zwickau.de/download/abfall/Annahmestellen.pdf';
const common = {
  kreis: '14524', appointment: 'none', source_url: pdf, exceptions_source_url: pdf,
  fees: [{ item: 'Elektro(nik)-Altgeräte, Batterien, Alttextilien, Schrott', price: 'kostenlos (über die Sockelgebühr abgegolten)' }],
  fees_source_url: 'https://www.landkreis-zwickau.de/annahmestellen.php',
  notes: ['Annahmestelle des Landkreises für Elektrogeräte, Batterien, Textilien und Schrott; kein klassischer Wertstoffhof.'],
};
// Round 8: accepts from the per-site "Annahmespektrum" in the same PDF; the Landkreis page and PDF name no limits,
// access rules, payment or holiday rule (all free, covered by the Sockelgebühr).
const T = { elektrisch: 'kostenlos', batterijen: 'Geräte- und LV-Batterien, kostenlos', cd: 'auch DVDs und Blu-rays', textiel: 'gebrauchsfähig und unverschmutzt, auch Schuhe', metaal: 'kostenlos' };
const ACC = (o = T, no) => ({ accepts: A(o), ...(no ? { not_accepted: no } : {}), accepts_source_url: pdf, none: ['limits', 'access', 'payment', 'holidays'], checked_at: '2026-12-18' });
const full = 'Angenommen: Elektrogeräte, Schrott, Montageschaumdosen, Gerätebatterien und -akkus, LV-Batterien, CDs/DVDs/Blu-rays, Schuhe und Textilien.';
const range = (from, to, v = 0) => { const o = {}; for (let d = new Date(from + 'T12:00:00Z'); d <= new Date(to + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) o[d.toISOString().slice(0, 10)] = v; return o; };
export default [
  L({ ...common, city: 'Glauchau', site: 'kecl', name: 'Annahmestelle KECL Glauchau', operator: 'KECL GmbH (im Auftrag des Landkreises Zwickau)', address: 'Ringstraße 36, 08371 Glauchau', phone: '03763 404-202',
    hours: H('mo 13:00-16:00; di,do 09:00-12:00,13:00-18:00'), hours_note: full, exceptions: X(range('2026-12-24', '2026-12-31')), ...ACC() }),
  L({ ...common, city: 'Limbach-Oberfrohna', site: 'kecl', name: 'Annahmestelle KECL Limbach-Oberfrohna (Außenstelle)', operator: 'KECL GmbH (im Auftrag des Landkreises Zwickau)',
    address: 'Burgstädter Straße (zwischen Bauhof und Tankstelle), 09212 Limbach-Oberfrohna', phone: '03763 404-202',
    hours: H('mi 09:00-12:00,13:00-17:30'), hours_note: 'Angenommen: Elektrogeräte (ohne Photovoltaikmodule), Gerätebatterien und -akkus, LV-Batterien, CDs/DVDs/Blu-rays, Schuhe und Textilien.',
    exceptions: X(range('2026-12-23', '2026-12-30')), ...ACC({ elektrisch: 'ohne Photovoltaikmodule', batterijen: T.batterijen, cd: T.cd, textiel: T.textiel }, ['metaal', 'zonnepanelen']) }),
  L({ ...common, city: 'Werdau', district: 'Steinpleis', site: 'recom-steinpleis', name: 'Annahmestelle Recom Steinpleis', operator: 'Recom Entsorgung (im Auftrag des Landkreises Zwickau)', address: 'Freistraße 5 F, 08412 Werdau OT Steinpleis', phone: '03761 5440',
    hours: H('mo-do 07:00-11:30,12:00-15:45; fr 07:00-11:30,12:00-13:15'), hours_note: full,
    exceptions: X({ '2026-12-23': '11:30', ...range('2026-12-24', '2026-12-31') }), ...ACC() }),
  L({ ...common, city: 'Zwickau', site: 'veolia-flurstrasse', name: 'Annahmestelle Veolia Zwickau', operator: 'Veolia Umweltservice Ost GmbH, Betrieb Zwickau (im Auftrag des Landkreises Zwickau)', address: 'Flurstraße abseits, 08056 Zwickau', phone: '0375 27732-0',
    hours: H('mo-fr 09:00-12:00,13:00-18:00; sa 09:00-13:00'), hours_note: full,
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), ...ACC() }),
  L({ ...common, city: 'Crimmitschau', site: 'wertstoffzentrum', name: 'Wertstoffzentrum Zwickauer Land, Betriebsstätte Crimmitschau', operator: 'Wertstoffzentrum Zwickauer Land GmbH (im Auftrag des Landkreises Zwickau)', address: 'Gewerbering 28, 08451 Crimmitschau', phone: '03762 9509-0',
    hours: H('mo 09:00-12:00,13:00-16:00; di 09:00-12:00,13:00-18:00; mi-fr 09:00-12:00,13:00-16:00'), hours_note: full,
    exceptions: X({ ...range('2026-12-21', '2026-12-23', '15:00'), ...range('2026-12-24', '2026-12-31') }), ...ACC() }),
  L({ ...common, city: 'Reinsdorf', site: 'zas-loessnitzer-strasse', name: 'Annahmestelle ZAS Reinsdorf', operator: 'Zweckverband Abfallwirtschaft Südwestsachsen (ZAS)', address: 'Lößnitzer Straße 98, 08141 Reinsdorf', phone: '037603 550199',
    hours: H('mi-do 09:00-18:00'), hours_note: 'Angenommen: Elektrogeräte, Schrott, Gerätebatterien und -akkus, CDs/DVDs/Blu-rays, Schuhe und Textilien.',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), ...ACC({ ...T, batterijen: 'Gerätebatterien und -akkus' }) }),
];
