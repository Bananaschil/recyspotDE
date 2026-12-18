import { H, L, X, A } from '../lib.mjs';
// Landkreis Neustadt a.d.Aisch-Bad Windsheim: Wertstoffhöfe + Wertstoffzentrum Dettendorf (Diespeck).
const src = 'https://www.kreis-nea.de/lebenslagen/abfallwirtschaft/annahmestellen-und-oeffnungszeiten/wertstoffhoefe';
const big = 'Restmüll, Holz und Fenster/A IV-Holz gegen Gebühr; Elektrogeräte werden angenommen.';
const ags = 'https://www.kreis-nea.de/fileadmin/0_Kreis-Nea/Dokumente/Satzungen/gebuehrensatzung_abfallentsorgung_ab_20250101.pdf';
const eva = 'https://www.kreis-nea.de/lebenslagen/abfallwirtschaft/annahmestellen-und-oeffnungszeiten/energie-und-verwertungsanlage-dettendorf';
// Landkreis table "Welcher Wertstoffhof nimmt was an?" (column "alle" plus per-Hof rows).
const ALL = {
  textiel: 'tragbare Altkleider und Schuhe', batterijen: 'Batterien und Akkus', 'harde-kunststof': 'Nichtverpackungskunststoffe (Eimer, Kanister, Wäschekörbe, Blumentöpfe)', cd: 'CDs/DVDs',
  metaal: 'Metallschrott, Draht, Metallbänder', cartridges: 'Toner und Patronen', vlakglas: 'Flach-, Isolier-, Draht-, Verbundglas und Spiegel', frituurvet: 'Frittierfett',
  folie: 'Nichtverpackungsfolien, ab 200 Liter gegen Gebühr', papier: 'Papier, Pappe, Kartonage',
};
const acc = (o = {}) => A({ ...ALL, ...(o.elek ? { elektrisch: 'Groß- und Kleingeräte' } : {}), ...(o.holz ? { hout: 'gegen Gebühr' } : {}), ...(o.aiv ? { 'c-hout': 'Fenster und A-IV-Holz gegen Gebühr' } : {}),
  ...(o.rest ? { restafval: 'gegen Gebühr' } : {}), ...(o.bau ? { puin: 'gegen Gebühr' } : {}), ...(o.extra || {}) });
const fees = [
  { item: 'Wertstoffe ohne Verpackungen (Papier, Metall, Glas, Elektrogeräte usw.)', price: 'kostenlos (über die Jahresgebühr abgedeckt)' },
  { item: 'Restmüll aus Haushalten bis Pkw-Kofferraummenge (max. 500 Liter)', price: '€ 5,00 bis € 15,00 pauschal; sonst € 299,00 /t' },
  { item: 'Holz, Fenster/A-IV-Holz, Bauschutt, Nichtverpackungsfolien ab 200 Liter', price: 'gebührenpflichtig (Betrag nicht veröffentlicht)' },
];
const common = { kreis: '09575', operator: 'Landkreis Neustadt a.d.Aisch-Bad Windsheim', source_url: src, notes: ['Keine Verpackungen (gehören in die Gelbe Tonne).'],
  fees, fees_source_url: ags, accepts_source_url: src, not_accepted: ['pmd'], appointment: 'none', holidays: 'closed', checked_at: '2026-12-18',
  limits: 'Restmüll bis Pkw-Kofferraummenge (max. 500 Liter) zum Pauschalpreis; Nichtverpackungsfolien ab 200 Liter gegen Gebühr.',
  phone: '09161 92-6390', none: ['payment', 'access'],
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0 }), exceptions_source_url: src };
// Höfe whose note names only "an den Feiertagen geschlossen" (not 24./31.12.).
const feiertage = { exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0, '2027-01-06': 0 }) };
const w = (city, site, address, hours, extra = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours), ...extra,
  notes: [...common.notes, ...(extra.notes || [])],
});
export default [
  w('Bad Windsheim', 'walkmuehle', 'Walkmühle 8, 91438 Bad Windsheim', 'di 09:00-13:00; mi 15:00-19:00; do 09:00-13:00; fr 11:00-15:00; sa 09:00-13:00',
    { phone: '+49 9841 3995', accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1, bau: 1 }), notes: [big, 'Bauschutt gegen Gebühr.'] }),
  w('Burgbernheim', 'aumuehlweg', 'Aumühlweg, 91593 Burgbernheim', '',
    { phone: '+49 9843 2772', notes: ['Laut Landkreis vorübergehend geschlossen.'], accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1 }), exceptions: undefined, holidays: undefined, none: ['payment', 'access', 'exceptions', 'holidays'],
      hours_note: 'Nach einem Brand am 29.10.2026 bis auf Weiteres geschlossen (Stadt Burgbernheim); keine Öffnungszeiten veröffentlicht.',
      checked_at: '2026-12-18',
      verify: '[neu] Nach Brand am 29.10.2026 bis auf Weiteres geschlossen (Landkreis und https://www.burgbernheim.de/aktuelles/wertstoffhof-burgbernheim-bis-auf-weiteres-geschlossen-id_179/); Wiedereröffnung abwarten.' }),
  w('Burghaslach', 'nuernberger-strasse', 'Nürnberger Straße 27, 96152 Burghaslach', 'di 14:00-16:30; fr 15:00-18:00', { ...feiertage, accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1, bau: 1 }), notes: [big, 'Bauschutt gegen Gebühr.'] }),
  L({ ...common, city: 'Diespeck', district: 'Dettendorf', site: 'wsz-dettendorf', name: 'Wertstoffzentrum (WSZ) Dettendorf - Kleinanlieferbereich',
    address: 'Deponiestraße 1, 91456 Diespeck', hours: H('mo-mi 08:30-12:30,13:30-16:00; do 13:30-18:30; fr 08:30-12:30,13:30-16:00; sa 08:30-14:00'),
    phone: '+49 9161 92-6354', accepts_source_url: eva,
    accepts: acc({ rest: 1, extra: { 'grof-restafval': 'kostenlos mit Berechtigung (Sperrmüll)', puin: 'Bauschutt/Erdaushub € 32,00 /t, recyclingfähig € 25,00 /t', grond: '€ 32,00 /t',
      asbest: 'Altdeponie, nur Di–Do; € 167,00 /t', mineralwolle: 'Altdeponie, nur Di–Do; verpresst € 167,00 /t, sonst € 341,00 /t', tuinafval: 'bis 3 m³ pro Tag kostenlos' } }),
    hours_note: 'Asbest und künstliche Mineralfasern nur Di–Do 08:00–11:45 und 13:00–15:30 Uhr (Altdeponie); Großmengen nur mit Voranmeldung.' }),
  w('Emskirchen', 'raiffeisenstrasse', 'Raiffeisenstraße 3, 91448 Emskirchen', 'mo 10:00-12:00; do 15:30-18:30; fr 15:00-17:00', { accepts: acc({ elek: 1 }), notes: ['Elektrogeräte werden angenommen.'] }),
  w('Markt Erlbach', 'staatsstrasse', 'An der Staatsstraße 2252, 91459 Markt Erlbach', 'mo,mi 09:00-12:00; fr 13:00-18:00; sa 09:00-12:00', { accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1 }), notes: [big] }),
  w('Neustadt a.d.Aisch', 'raiffeisenstrasse', 'Raiffeisenstr. 9, 91413 Neustadt a.d.Aisch', 'mo,mi 09:00-13:00; do 17:00-19:00; fr 13:00-16:00; sa 09:00-13:00', { accepts: acc({ elek: 1, holz: 1 }), notes: ['Elektrogeräte werden angenommen; Holz gegen Gebühr.'] }),
  w('Scheinfeld', 'bauhofstrasse', 'Bauhofstraße 2, 91443 Scheinfeld', 'di 09:00-12:30; mi 17:30-19:00; do 09:00-12:30; fr 10:00-14:00; sa 09:00-12:00',
    { phone: '+49 9161 92-6370', accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1, bau: 1 }), notes: [big, 'Bauschutt gegen Gebühr.'] }),
  w('Uehlfeld', 'rosenhofstrasse', 'Rosenhofstr. 6, 91486 Uehlfeld', 'di 10:00-12:00; fr 14:00-18:00', { ...feiertage, accepts: acc({ elek: 1 }), notes: ['Elektrogeräte werden angenommen.'] }),
  w('Uffenheim', 'buchenweg', 'Buchenweg 3, 97215 Uffenheim', 'mo 09:00-12:30; mi 11:30-17:00; fr 09:00-15:00; sa 09:00-12:30',
    { phone: '+49 9161 92-6375', ...feiertage, accepts: acc({ elek: 1, holz: 1, aiv: 1, rest: 1, bau: 1 }), notes: [big, 'Bauschutt gegen Gebühr.'] }),
];
