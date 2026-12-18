import { H, L, R, A } from '../lib.mjs';
// Landkreis Altötting: Wertstoffhöfe Plus E (mit Elektrogeräte-Annahme) und Wertstoffhöfe ohne E-Annahme.
// Sources: LRA Altötting Abfallinfo PDFs (Stand 2024), linked from the Abfallwirtschaft page.
const srcE = 'https://www.lra-aoe.de/wp-content/uploads/abfallinfo_wertstoffhoefe_plus_e_2024.pdf';
const srcO = 'https://www.lra-aoe.de/wp-content/uploads/abfallinfo_wertstoffhoefe_ohnee_2024.pdf';
const base = { checked_at: '2026-12-18', kreis: '09171', operator: 'Landratsamt Altötting (Abfallwirtschaft)', appointment: 'none',
  none: ['fees', 'limits', 'payment', 'phone', 'access', 'exceptions', 'holidays'] };
// Round 8 (2026-12-18): accepts derived from each Hof's "Angenommen" list (LRA Abfallinfo PDFs); the PDFs publish no fees, limits or contact.
const KW = [[/Elektro- und Elektronikgeräte/, 'elektrisch', ''], [/Altglas/, 'glas', 'farbsortiert'], [/Altmetall/, 'metaal', ''], [/Altkleider/, 'textiel', 'Altkleider und Schuhe'],
  [/Batterien/, 'batterijen', ''], [/CDs/, 'cd', ''], [/Leuchtstoffröhren|Energiesparlampen|LEDs/, 'lampen', ''], [/Kunststoffgegenstände/, 'harde-kunststof', 'PE/PP/PS'],
  [/Bleiakkus/, 'batterijen', 'auch Bleiakkus'], [/Motorenöle/, 'altolie', 'Motorenöle'], [/Speiseöle/, 'frituurvet', ''], [/Küchenabfälle/, 'gft', 'Küchenabfälle'],
  [/Grüngut|Baum- und Strauchschnitt/, 'tuinafval', ''], [/Bauschutt/, 'puin', ''], [/Papier/, 'papier', '']];
const accOf = (notes) => { const t = notes.filter((n) => /^Angenommen|Nur hier/.test(n)).join(' '); const o = {}; for (const [re, k, v] of KW) if (re.test(t) && (!(k in o) || v)) o[k] = v; return A(o); };
// Plus-E-Höfe open every other week (gerade/ungerade KW laut PDF): all their hours are `rules`.
const EH = (weeks) => [...['di', 'mi', 'do', 'fr'].map((d) => R(`${d} 08:30-12:00,13:00-18:00`, { weeks })), R('sa 08:00-13:00', { weeks })];
const E_ACC = 'Angenommen: Elektro- und Elektronikgeräte, Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Batterien, CDs, LEDs, Leuchtstoffröhren, Energiesparlampen, Kunststoffgegenstände (PE/PP/PS), Bleiakkus, Motorenöle, Speiseöle und -fette, Küchenabfälle (biologisch abbaubar).';
const e = (city, site, address, week, extra = {}) => L({
  ...base, city, site, name: `Wertstoffhof Plus E ${city}`, address, hours: H(''), rules: EH(week === 'geraden' ? 'even' : 'odd'),
  hours_note: `Nur in den ${week} Kalenderwochen geöffnet (Di–Fr 8:30–12:00 und 13:00–18:00, Sa 8:00–13:00 Uhr). Montag geschlossen.`,
  notes: [E_ACC], source_url: srcE, ...extra,
  accepts: accOf(extra.notes || [E_ACC]),
});
const o = (city, site, address, hours, accepted, extra = {}) => L({
  ...base, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours),
  notes: [`Angenommen: ${accepted}.`, 'Keine Annahme von Elektrogeräten.'], source_url: srcO, ...extra,
  accepts: accOf([`Angenommen: ${accepted}.`]), not_accepted: ['elektrisch'],
});
export default [
  e('Altötting', 'hans-sachs-strasse', 'Hans-Sachs-Straße 10, Altötting', 'geraden'),
  e('Burghausen', 'lindach', 'Gewerbepark Lindach A6, Burghausen', 'ungeraden', {
    hours_note: 'In den ungeraden Kalenderwochen geöffnet (Di–Fr 8:30–12:00 und 13:00–18:00, Sa 8:00–13:00 Uhr); von ca. Mitte April bis ca. Mitte November wöchentlich. Montag geschlossen.',
    checked_at: '2026-12-18',
    verify: '[saison] Wöchentliche Sommeröffnung nur ungefähr datiert (LRA-PDF: ca. Mitte April bis Mitte November; burghausen.de: ab 02.12.2025 nur ungerade KW, wöchentlich voraussichtlich ab Mitte April 2026); Daten zeigen ganzjährig nur ungerade KW.',
  }),
  e('Burgkirchen a.d. Alz', 'mozartstrasse', 'Mozartstraße 1c, Burgkirchen a.d. Alz', 'geraden', { name: 'Wertstoffhof Plus E Burgkirchen' }),
  e('Garching a.d. Alz', 'garchinger-strasse', 'Garchinger Straße 16a, Garching a.d. Alz', 'ungeraden', {
    name: 'Wertstoffhof Plus E Garching', notes: [E_ACC, 'Nur hier zusätzlich Papier, Pappe und Kartonagen (Presscontainer).'],
  }),
  e('Neuötting', 'innstrasse', 'Innstraße 21, Neuötting', 'ungeraden'),
  e('Töging a. Inn', 'weichselstrasse', 'Weichselstraße 10, Töging a. Inn', 'geraden', { name: 'Wertstoffhof Plus E Töging' }),
  o('Burgkirchen a.d. Alz', 'hirten-thal', 'Hirten/Thal, Burgkirchen a.d. Alz', 'di,do 17:00-19:00; sa 13:00-15:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Batterien, Energiesparlampen; Grüngut im Container im benachbarten Griesstätt 9', {
      district: 'Hirten/Thal', name: 'Wertstoffhof Burgkirchen Hirten/Thal',
      hours_note: 'Im Winter eingeschränkte Öffnungszeiten.', checked_at: '2026-12-18',
      verify: '[saison] Zeiten gelten laut LRA-Faltblatt Grüngut 2024 von März bis Oktober; die eingeschränkten Winterzeiten nennt keine offizielle Seite (auch burgkirchen.de nicht).',
    }),
  o('Emmerting', 'am-alzdamm', 'Am Alzdamm, Emmerting', 'sa 09:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Bauschutt (Kleinmengen), Batterien, Energiesparlampen, Grüngut, Schuhe'),
  o('Erlbach', 'klaeranlage', 'Bei der Kläranlage, Erlbach', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Batterien, Energiesparlampen; Baum- und Strauchschnitt nur 15.3.–30.4. und 1.10.–15.11.'),
  o('Feichten a.d. Alz', 'hauptstrasse', 'Hauptstraße, Feichten a.d. Alz', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Grüngut, Bauschutt, Batterien, Energiesparlampen'),
  o('Haiming', 'daxenthal', 'Daxenthal, Haiming', 'sa 08:30-11:30',
    'Altglas (farbsortiert), Altmetall, Altkleider, Grüngut, Bauschutt, Schuhe, Batterien, Energiesparlampen', {
      alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('mi 17:00-18:30; sa 08:30-11:30'), period: { from: '04-01', to: '10-31' } }],
    }),
  o('Kastl', 'am-bauhof', 'Am Bauhof, Kastl', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Grüngut, Batterien, Energiesparlampen'),
  o('Kirchweidach', 'leonhardistrasse', 'Leonhardistraße, Kirchweidach', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Bauschutt, Batterien, Energiesparlampen; Grüngut', {
      hours_note: 'Grüngutannahme in der Sommerzeit zusätzlich dienstags 17:00–18:30 Uhr.',
    }),
  o('Marktl', 'am-sportplatz', 'Am Sportplatz, Marktl', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Grüngut, Bauschutt, Batterien, Energiesparlampen'),
  o('Perach', 'schulsportplatz', 'Beim Schulsportplatz, Perach', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Grüngut, Bauschutt, Batterien, Energiesparlampen', {
      hours_note: 'November bis März nur an den Samstagen der ungeraden Kalenderwochen geöffnet.',
      alt_hours: [{ label: '15. April bis 30. September', hours: H('mi 18:30-19:30; sa 10:00-12:00'), period: { from: '04-15', to: '09-30' } },
        { label: 'November bis März (nur Samstage der ungeraden Kalenderwochen)', hours: H(''), period: { from: '11-01', to: '03-31' } }],
      rules: [R('sa 10:00-12:00', { weeks: 'odd', period: { from: '11-01', to: '03-31' }, label: 'November bis März' })],
    }),
  o('Pleiskirchen', 'braeustrasse', 'Bräustraße, Pleiskirchen', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Grüngut, Batterien, Energiesparlampen', {
      alt_hours: [{ label: 'Dezember bis Februar (nur 2. Samstag im Monat)', hours: H(''), period: { from: '12-01', to: '02-29' } }],
      rules: [R('sa 10:00-12:00', { nth: [2], period: { from: '12-01', to: '02-29' }, label: 'Dezember bis Februar' })],
      hours_note: 'Dezember bis Februar nur am 2. Samstag im Monat geöffnet. Grüngutannahme zusätzlich Mai bis September mittwochs 18:00–19:00 Uhr, im Oktober mittwochs 17:00–18:00 Uhr.',
    }),
  o('Reischach', 'oettinger-strasse', 'Öttinger Str. 22 (Bauhofgelände), Reischach', 'sa 09:00-11:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Grüngut, Batterien, Energiesparlampen', {
      alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('mi 17:00-19:00; sa 09:00-11:00'), period: { from: '04-01', to: '10-31' } }],
    }),
  o('Stammham', 'innstrasse', 'Innstraße, Stammham', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Batterien, Bauschutt, Grüngut, Energiesparlampen'),
  o('Teising', 'innstrasse', 'Innstraße, Teising', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Batterien, Energiesparlampen; Grüngut 1.4.–30.11.', {
      hours_note: 'Grüngutannahme vom 1. April bis 30. November zusätzlich dienstags 17:00–19:00 Uhr.',
    }),
  o('Tüßling', 'burgkirchener-strasse', 'Burgkirchener Straße, Tüßling', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Schuhe, Grüngut, Bauschutt, Batterien, Energiesparlampen', {
      alt_hours: [{ label: 'April bis November', hours: H('di,do 15:30-18:00; sa 10:00-12:00'), period: { from: '04-01', to: '11-30' } }],
    }),
  o('Unterneukirchen', 'am-bauhof', 'Am Bauhof, Unterneukirchen', 'sa 10:00-12:00',
    'Altglas (farbsortiert), Altmetall, Altkleider, Bauschutt (nur Kleinmengen), Batterien, Schuhe, Grüngut, Energiesparlampen'),
];
