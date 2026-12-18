import { H, L, X, A } from '../lib.mjs';
// Landkreis Weißenburg-Gunzenhausen: Recycling- und Wertstoffhöfe as listed by the Landratsamt (Kommunale Abfallwirtschaft).
// Each POI page gives hours, address and GPS (degrees/minutes/seconds, converted below).
const base = 'https://www.landkreis-wug.de/poi/';
const list = 'https://www.landkreis-wug.de/abfall/recyclinghoefe-und-wertstoffhoefe/';
const broschuere = 'https://www.landkreis-wug.de/timm/download.php?file=data/lk_docs/landratsamt/abfall-und-kreislaufwirtschaft/2027_abfallbroschuere.pdf';
const dms = (d, m, s) => Math.round((d + m / 60 + s / 3600) * 1e6) / 1e6;
const LIMIT = 'Nur Kleinmengen bis max. 2 m³; größere Mengen über Entsorgungsfachbetriebe.';
const VARIES = 'Öffnungszeiten können an Feier- und Brückentagen abweichen.';
const FEES = [
  { item: 'Abfälle aus Bau- und Renovierungsmaßnahmen (Bodenbeläge, Tapetenreste u. ä.)', price: '€ 30,- pro m³' },
  { item: 'Bau- und Abbruchholz A I–A III (Innenbereich)', price: '€ 30,- pro m³' },
  { item: 'Bauschutt mineralisch (max. 1 m³)', price: '€ 50,- pro m³, € 1,50 pro Eimer' },
  { item: 'Bauschutt gipshaltig (max. 1 m³)', price: '€ 70,- pro m³, € 2,- pro Eimer' },
  { item: 'Imprägnierte Hölzer aus dem Außenbereich A IV', price: '€ 40,- pro m³' },
  { item: 'Verschmutzte, nicht verwertbare Folien', price: '€ 30,- pro m³' },
  { item: 'Unbrauchbare Altkleider und -schuhe', price: '€ 4,- pro Sack (ca. 60 l)' },
  { item: 'Papier, Pappe, Elektrogeräte, Sperrmüll, Glas, Metall u. a. Wertstoffe', price: 'kostenlos' },
];
// Accepted items from each Hof's Landkreis POI page ("Folgende Wertstoffe können Sie hier abgeben", € = kostenpflichtig).
const accG = (o = {}) => A({
  metaal: 'Aluminium, Buntmetalle, Eisenschrott, Dosen', hout: 'Möbelholz kostenlos; Bau- und Abbruchholz A I–A III € 30,- /m³', textiel: 'unbrauchbare Altkleider und -schuhe € 4,- pro Sack',
  batterijen: 'keine Autobatterien', 'bouw-sloopafval': 'Baustellenmischabfälle € 30,- /m³', cd: '', elektrisch: '', lampen: 'Energiesparlampen, LED-Lampen', glas: 'Behälterglas', kurk: '',
  papier: 'Papier, Pappe, Kartonagen', frituurvet: 'Speisefette und -öle (kein Mineralöl)', 'grof-restafval': 'Sperrmüll', piepschuim: 'Styropor und Dämmstoffe € 30,- /m³',
  cartridges: 'Tintenpatronen, Toner', folie: 'saubere Verpackungsfolien',
  ...(o.flach === false ? {} : { vlakglas: 'kostenpflichtig' }), ...(o.aiv ? { 'c-hout': 'A IV € 40,- /m³' } : {}), ...(o.extra || {}),
});
const accK = (o = {}) => accG({ aiv: true, extra: {
  puin: 'nur Kleinmengen, sortenrein; € 50,- /m³ bzw. € 1,50 pro Eimer', gips: 'gipshaltiger Bauschutt € 70,- /m³ bzw. € 2,- pro Eimer', pmd: 'Gelbe Säcke', lampen: 'Energiesparlampen, LED, Leuchtstoffröhren',
  ...(o.kmf === false ? {} : { mineralwolle: 'nur staubdicht in Säcken (max. 200 l)', 'koel-vries': '' }), ...(o.pv ? { zonnepanelen: 'größere Mengen nach Absprache' } : {}),
} });
const NA = ['dakleer', 'restafval'];
// Kreis-run Höfe: closed on Sundays/holidays and on 24.12./31.12.
const kreisHof = {
  kreis: '09577', operator: 'Landkreis Weißenburg-Gunzenhausen (Kommunale Abfallwirtschaft)', appointment: 'none',
  access: 'Abfälle vorsortiert anliefern; kostenpflichtige Abfälle vor dem Entladen an der Kasse bezahlen.',
  limits: LIMIT, fees: FEES, fees_source_url: broschuere,
  hours_note: `An Sonn- und Feiertagen sowie am 24. und 31. Dezember geschlossen. ${VARIES}`,
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }),
  checked_at: '2026-12-18', holidays: 'closed', none: ['payment'], accepts_source_url: list, not_accepted: NA,
};
const gemHof = ({ extra = [], ...o }) => L({
  kreis: '09577', appointment: 'none', limits: LIMIT, hours_note: VARIES, phone: '09831 8802-0', fees: FEES, fees_source_url: broschuere,
  not_accepted: ['koel-vries', ...NA], none: ['payment', 'access', 'exceptions', 'holidays'],
  notes: ['Keine Kühl- und Gefriergeräte und keine Leuchtstoffröhren; weitere Abgabemöglichkeiten an den Recyclinghöfen Gunzenhausen und Weißenburg.', ...extra],
  checked_at: '2026-12-18', ...o,
});
export default [
  L({ ...kreisHof, city: 'Gunzenhausen', site: 'recyclinghof', name: 'Recyclinghof Gunzenhausen',
    address: 'Alemannenstraße 26, 91710 Gunzenhausen', phone: '09831 8802-100',
    hours: H('di,mi,fr 08:30-12:00,13:00-17:00; do 08:30-13:30; sa 08:30-13:00'),
    notes: ['Mit angeschlossenem Gebrauchtwarenmarkt.', 'Auch Bauschutt, Baustellenmischabfälle, Dämmstoffe, Flachglas, Mineralfaserabfälle, PV-Module, Kühlgeräte und Sperrmüll (teils kostenpflichtig).', 'Ausgabe von Tonnen und Gelben Säcken.'],
    lat: dms(49, 7, 23.95), lng: dms(10, 45, 29.63), accepts: accK({ pv: true }), accepts_source_url: base + 'recyclinghof_gunzenhausen-41763/', source_url: base + 'recyclinghof_gunzenhausen-41763/' }),
  L({ ...kreisHof, city: 'Weißenburg i. Bay.', site: 'recyclinghof', name: 'Recyclinghof Weißenburg',
    address: 'Adolph-Kolping-Straße 9, 91781 Weißenburg i. Bay.', phone: '09141 81464',
    hours: H('di,mi,fr 08:30-12:00,13:00-17:00; do 08:30-13:30; sa 08:30-13:00'),
    notes: ['Mit angeschlossenem Gebrauchtwarenmarkt.', 'Ausgabe von Tonnen und Gelben Säcken.'],
    lat: dms(49, 1, 7.69), lng: dms(10, 57, 50.88), accepts: accK({ pv: true }), accepts_source_url: base + 'recyclinghof_weissenburg-41765/', source_url: base + 'recyclinghof_weissenburg-41765/' }),
  L({ ...kreisHof, city: 'Treuchtlingen', site: 'wertstoffhof', name: 'Wertstoffhof Treuchtlingen',
    address: 'Dietfurter Straße, 91757 Treuchtlingen', phone: '09142 2049112',
    hours: H('mi,fr 08:30-12:00,13:00-17:00; sa 08:30-13:00'),
    lat: dms(48, 56, 50.18), lng: dms(10, 54, 47.87), accepts: accK(), accepts_source_url: base + 'wertstoffhof_treuchtlingen-41817/', source_url: base + 'wertstoffhof_treuchtlingen-41817/' }),
  L({ ...kreisHof, city: 'Pleinfeld', site: 'wertstoffhof', name: 'Wertstoffhof Pleinfeld', operator: 'Markt Pleinfeld / Landkreis Weißenburg-Gunzenhausen',
    address: 'Mühlstraße, 91785 Pleinfeld', phone: '09831 8802-0',
    hours: H('di 13:30-17:00; do 08:00-13:30; sa 08:00-13:00'),
    notes: ['An der ehemaligen Kläranlage.', 'Keine Kühl- und Gefriergeräte, keine Leuchtstoffröhren.'],
    lat: dms(49, 6, 37.41), lng: dms(10, 59, 31.7), accepts: accK({ kmf: false }), accepts_source_url: base + 'wertstoffhof_pleinfeld-41811/', source_url: base + 'wertstoffhof_pleinfeld-41811/' }),
  gemHof({ city: 'Dittenheim', site: 'wertstoffhof', name: 'Wertstoffhof Dittenheim', operator: 'Verwaltungsgemeinschaft Altmühltal',
    address: 'Windsfelder Straße 11, 91723 Dittenheim', hours: H('sa 10:00-12:00'), extra: ['Im Bauhof Dittenheim.'],
    lat: dms(49, 3, 29.56), lng: dms(10, 47, 33.97), accepts: accG(), accepts_source_url: base + 'wertstoffhof_dittenheim-41791/', source_url: base + 'wertstoffhof_dittenheim-41791/' }),
  gemHof({ city: 'Haundorf', site: 'wertstoffhof', name: 'Wertstoffhof Haundorf', operator: 'Gemeinde Haundorf (VG Gunzenhausen)',
    address: 'Aue 18, 91729 Haundorf', hours: H('sa 13:30-14:30'), extra: ['Im Bauhof.'],
    lat: dms(49, 10, 38.96), lng: dms(10, 46, 53.68), accepts: accG(), accepts_source_url: base + 'wertstoffhof_haundorf-41795/', source_url: base + 'wertstoffhof_haundorf-41795/' }),
  gemHof({ city: 'Heidenheim', site: 'wertstoffhof', name: 'Wertstoffhof Heidenheim', operator: 'Markt Heidenheim (VG Hahnenkamm)',
    address: 'An der Kläranlage, 91719 Heidenheim', hours: H('mi 13:00-15:00; sa 09:00-11:00'),
    lat: dms(49, 0, 16.01), lng: dms(10, 44, 15.3), accepts: accG({ flach: false }), accepts_source_url: base + 'wertstoffhof_heidenheim-41797/', source_url: base + 'wertstoffhof_heidenheim-41797/' }),
  gemHof({ city: 'Langenaltheim', site: 'wertstoffhof', name: 'Wertstoffhof Langenaltheim', operator: 'Gemeinde Langenaltheim',
    address: 'Solastraße 4, 91799 Langenaltheim', hours: H('sa 13:00-14:30'),
    alt_hours: [{ label: '1. April bis 30. September', hours: H('sa 12:30-14:30'), period: { from: '04-01', to: '09-30' } }],
    lat: dms(48, 53, 32.76), lng: dms(10, 56, 24.7), accepts: accG({ aiv: true }), accepts_source_url: base + 'wertstoffhof_langenaltheim-41799/', source_url: base + 'wertstoffhof_langenaltheim-41799/' }),
  gemHof({ city: 'Meinheim', site: 'wertstoffhof', name: 'Wertstoffhof Meinheim', operator: 'Gemeinde Meinheim (VG Altmühltal)',
    address: 'Froschwasen 5, 91802 Meinheim', hours: H('sa 10:00-12:00'), extra: ['Am Bauhof.'],
    // Hours/site confirmed 2026-12-18 by VG Altmühltal and Abfallbroschüre 2027 ("Im neuen Bauhof", Sa 10-12); the old
    // Landkreis POI page (Bauschutt-Deponie, Sa 11-12) is gone, so its coordinates were dropped.
    none: ['payment', 'access', 'exceptions', 'holidays', 'accepts'], not_accepted: undefined,
    source_url: 'https://www.vgem-altmuehltal.de/verwaltungsgemeinschaft/ver-und-entsorgung', checked_at: '2026-12-18' }),
  gemHof({ city: 'Markt Berolzheim', site: 'bauhof', name: 'Wertstoffhof Markt Berolzheim', operator: 'Markt Berolzheim (VG Altmühltal)',
    address: 'Am Bauhof (bei der Kläranlage), Markt Berolzheim', hours: H('sa 10:00-12:00'),
    extra: ['Annahmestelle des Giftmobils (Abfallbroschüre 2027).'], none: ['payment', 'access', 'exceptions', 'holidays', 'accepts'], not_accepted: undefined, source_url: 'https://www.vgem-altmuehltal.de/verwaltungsgemeinschaft/ver-und-entsorgung' }),
  gemHof({ city: 'Nennslingen', site: 'wertstoffhof', name: 'Wertstoffhof Nennslingen', operator: 'Verwaltungsgemeinschaft Nennslingen',
    address: 'Gersdorfer Straße, 91790 Nennslingen', hours: H('sa 09:00-12:00'),
    hours_note: `Von Ende Dezember bis Anfang Februar geschlossen (Abfallbroschüre 2027: 22.12.–31.01.). ${VARIES}`,
    extra: ['An der ehemaligen Bauschutt-Deponie.'],
    lat: dms(49, 2, 43.52), lng: dms(11, 8, 31.36), accepts: accG(), exceptions: X({ '2026-12-26': 0, '2027-01-02': 0, '2027-01-09': 0, '2027-01-16': 0, '2027-01-23': 0, '2027-01-30': 0 }), exceptions_source_url: broschuere, none: ['payment', 'access', 'holidays'], accepts_source_url: base + 'wertstoffhof_nennslingen-41805/', source_url: base + 'wertstoffhof_nennslingen-41805/' }),
  gemHof({ city: 'Pappenheim', site: 'wertstoffhof', name: 'Wertstoffhof Pappenheim', operator: 'Stadt Pappenheim',
    address: 'Rindertalstraße 1, 91788 Pappenheim', hours: H('mi 13:00-15:00; sa 09:00-11:00'), extra: ['Im Bauhof.'],
    lat: dms(48, 56, 26.46), lng: dms(10, 58, 38.04), accepts: accG(), accepts_source_url: base + 'wertstoffhof_pappenheim-41807/', source_url: base + 'wertstoffhof_pappenheim-41807/' }),
  gemHof({ city: 'Polsingen', district: 'Ursheim', site: 'ursheim', name: 'Wertstoffhof Polsingen / Ursheim', operator: 'Gemeinde Polsingen',
    address: 'Hahnenkammstr. 2, 91805 Polsingen-Ursheim', hours: H('sa 08:30-11:30'), extra: ['Im Bauhof.'],
    lat: dms(48, 56, 22.2), lng: dms(10, 43, 0.26), accepts: accG({ aiv: true, extra: { puin: 'kostenpflichtig', mineralwolle: 'kostenpflichtig, staubdicht verpackt' } }), accepts_source_url: base + 'wertstoffhof_polsingen_ursheim-41813/', source_url: base + 'wertstoffhof_polsingen_ursheim-41813/' }),
  gemHof({ city: 'Solnhofen', site: 'wertstoffhof', name: 'Wertstoffhof Solnhofen', operator: 'Gemeinde Solnhofen',
    address: 'Amselleite, 91807 Solnhofen', hours: H('sa 10:00-12:00'),
    alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('mi 17:00-18:00; sa 10:00-12:00'), period: { from: '04-01', to: '10-31' } }],
    extra: ['Vor der Kläranlage (Amselleite 50).'],
    lat: dms(48, 53, 33.65), lng: dms(10, 59, 48.63), accepts: accG({ aiv: true }), accepts_source_url: base + 'wertstoffhof_solnhofen-41815/', source_url: base + 'wertstoffhof_solnhofen-41815/' }),
];
