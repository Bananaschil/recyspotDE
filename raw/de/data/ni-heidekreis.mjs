import { H, X, L } from '../lib.mjs';
// Heidekreis: Abfallwirtschaft Heidekreis (AHK, AöR). Wertstoffhöfe Hillern, Honerdingen and Abfallannahme Schwarmstedt.
const src = 'https://www.ahk-heidekreis.de/fuer-privatkunden/oeffnungszeiten-annahmestellen.html';
const sperr = 'https://www.ahk-heidekreis.de/sperrmuell-1/selber-bringen.html';
const common = {
  kreis: '03358', operator: 'Abfallwirtschaft Heidekreis (AHK)', appointment: 'none', phone: '0800 1123811',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-03': 0 }),
  exceptions_source_url: src, source_url: src,
};
const whHours = H('mo,di 09:00-16:30; mi 09:00-13:30; do,fr 09:00-16:30; sa 09:00-12:30');
const sperrNote = 'Sperrmüll-Selbstanlieferung mit Personalausweis; jährliche Freimenge 6 m³ je gezahlter Grundgebühr (gilt für Abholung und Selbstanlieferung zusammen).';
export default [
  L({ ...common, city: 'Schneverdingen', district: 'Hillern', site: 'wertstoffhof-hillern', name: 'Wertstoffhof Schneverdingen-Hillern', address: 'Hillern Nr. 11, 29640 Schneverdingen',
    hours: whHours, hours_note: 'Samstags keine Annahme von Asbestabfällen.', fees_source_url: sperr,
    notes: [sperrNote] }),
  L({ ...common, city: 'Walsrode', district: 'Honerdingen', site: 'wertstoffhof-honerdingen', name: 'Wertstoffhof Walsrode-Honerdingen', address: 'Eisenweg 4, 29664 Walsrode',
    hours: whHours, hours_note: 'Samstags keine landwirtschaftlichen Silofolien.', fees_source_url: sperr,
    notes: [sperrNote, 'Keine Annahme von Altreifen, Asbest, Baumstubben, Altöl/Kraftstoffen und Bodenaushub.'] }),
  L({ ...common, city: 'Schwarmstedt', site: 'abfallannahme', name: 'Abfallannahme Schwarmstedt', address: 'Am Varrenbruch 16, 29690 Schwarmstedt',
    hours: H('mi,fr 13:00-16:30'),
    notes: ['Keine Annahme von Altreifen, Asbest, Baumstubben, Bauschutt, Bodenaushub, landwirtschaftlichen Folien, Gelben Säcken, Grüngut und Sonderabfällen.'] }),
];
