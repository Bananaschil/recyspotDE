import { H, L, X } from '../lib.mjs';
// Landkreis Neustadt a.d.Aisch-Bad Windsheim: Wertstoffhöfe + Wertstoffzentrum Dettendorf (Diespeck).
const src = 'https://www.kreis-nea.de/lebenslagen/abfallwirtschaft/annahmestellen-und-oeffnungszeiten/wertstoffhoefe';
const big = 'Restmüll, Holz und Fenster/A IV-Holz gegen Gebühr; Elektrogeräte werden angenommen.';
const common = { kreis: '09575', operator: 'Landkreis Neustadt a.d.Aisch-Bad Windsheim', source_url: src, notes: ['Keine Verpackungen (gehören in die Gelbe Tonne).'] };
const w = (city, site, address, hours, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours), ...extra,
  notes: [...common.notes, ...(extra.notes || [])],
});
const dec10 = { exceptions: X({ '2026-12-10': 0 }), exceptions_source_url: src };
export default [
  w('Bad Windsheim', 'walkmuehle', 'Walkmühle 8, 91438 Bad Windsheim', 'di 09:00-13:00; mi 15:00-19:00; do 09:00-13:00; fr 11:00-15:00; sa 09:00-13:00',
    { phone: '+49 9841 3995', ...dec10, notes: [big, 'Bauschutt gegen Gebühr.'] }),
  w('Burgbernheim', 'aumuehlweg', 'Aumühlweg, 91593 Burgbernheim', '',
    { phone: '+49 9843 2772', notes: ['Laut Landkreis vorübergehend geschlossen.'],
      hours_note: 'Nach einem Brand am 29.10.2026 bis auf Weiteres geschlossen (Stadt Burgbernheim); keine Öffnungszeiten veröffentlicht.',
      checked_at: '2026-12-18',
      verify: '[neu] Nach Brand am 29.10.2026 bis auf Weiteres geschlossen (Landkreis und https://www.burgbernheim.de/aktuelles/wertstoffhof-burgbernheim-bis-auf-weiteres-geschlossen-id_179/); Wiedereröffnung abwarten.' }),
  w('Burghaslach', 'nuernberger-strasse', 'Nürnberger Straße 27, 96152 Burghaslach', 'di 14:00-16:30; fr 15:00-18:00', { notes: [big, 'Bauschutt gegen Gebühr.'] }),
  L({ ...common, city: 'Diespeck', district: 'Dettendorf', site: 'wsz-dettendorf', name: 'Wertstoffzentrum (WSZ) Dettendorf - Kleinanlieferbereich',
    address: 'Deponiestraße 1, 91456 Diespeck', hours: H('mo-mi 08:30-12:30,13:30-16:00; do 13:30-18:30; fr 08:30-12:30,13:30-16:00; sa 08:30-14:00'),
    phone: '+49 9161 92-6354' }),
  w('Emskirchen', 'raiffeisenstrasse', 'Raiffeisenstraße 3, 91448 Emskirchen', 'mo 10:00-12:00; do 15:30-18:30; fr 15:00-17:00', { notes: ['Elektrogeräte werden angenommen.'] }),
  w('Markt Erlbach', 'staatsstrasse', 'An der Staatsstraße 2252, 91459 Markt Erlbach', 'mo,mi 09:00-12:00; fr 13:00-18:00; sa 09:00-12:00', { notes: [big] }),
  w('Neustadt a.d.Aisch', 'raiffeisenstrasse', 'Raiffeisenstr. 9, 91413 Neustadt a.d.Aisch', 'mo,mi 09:00-13:00; do 17:00-19:00; fr 13:00-16:00; sa 09:00-13:00', { notes: ['Elektrogeräte werden angenommen; Holz gegen Gebühr.'] }),
  w('Scheinfeld', 'bauhofstrasse', 'Bauhofstraße 2, 91443 Scheinfeld', 'di 09:00-12:30; mi 17:30-19:00; do 09:00-12:30; fr 10:00-14:00; sa 09:00-12:00',
    { phone: '+49 9161 92-6370', ...dec10, notes: [big, 'Bauschutt gegen Gebühr.'] }),
  w('Uehlfeld', 'rosenhofstrasse', 'Rosenhofstr. 6, 91486 Uehlfeld', 'di 10:00-12:00; fr 14:00-18:00', { notes: ['Elektrogeräte werden angenommen.'] }),
  w('Uffenheim', 'buchenweg', 'Buchenweg 3, 97215 Uffenheim', 'mo 09:00-12:30; mi 11:30-17:00; fr 09:00-15:00; sa 09:00-12:30',
    { phone: '+49 9161 92-6375', notes: [big, 'Bauschutt gegen Gebühr.'] }),
];
