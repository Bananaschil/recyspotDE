import { H, L, A } from '../lib.mjs';
// Landkreis Bad Kreuznach: Wertstoffhöfe of the Abfallwirtschaftsbetrieb (AWB), delivery only with a booked slot
// (Terminland). The AWB website/app (awb-kh.de -> abfall-app-bad-kreuznach.de) is a JS app that cannot be read, so the
// booking windows come from the Kreis's Abfallwirtschaftskonzept (draft Nov. 2025, Tabelle 2) and Kreis press releases.
// Waldlaubersheim left out: under reconstruction since 25.09.2026 (Mo-Fr closed, Sa only green waste), reopening not
// confirmed and no address on a readable official page.
const AWK = 'https://www.kreis-badkreuznach.de/fileadmin/media/downloads/01_Bekanntmachungen/AWB/251126_Entwurf-Abfallwirtschaftskonzept2026-2030.pdf';
const NEWS = 'https://www.kreis-badkreuznach.de/neuigkeiten/';
const BOOK = 'https://www.terminland.de/awb-kreis-badkreuznach/';
const common = {
  kreis: '07133', operator: 'Abfallwirtschaftsbetrieb Landkreis Bad Kreuznach (AWB)', phone: '0671 803 1954',
  appointment: 'required', appointment_url: BOOK,
  appointment_note: 'Anlieferung nur mit gebuchtem Termin (online über Terminland oder telefonisch beim AWB). Je PKW-Kofferraumladung ein Termin mit 10 Minuten Abladezeit; bei deutlich mehr bitte zwei Termine buchen.',
  hours_note: 'Angegeben sind die Zeiten, in denen Anliefertermine buchbar sind. Ohne Termin keine Anlieferung.',
  access: 'Abfälle und Wertstoffe von Privathaushalten aus dem Landkreis Bad Kreuznach in haushaltsüblichen Mengen; vorsortiert anliefern.',
  fees: [
    { item: 'Möbel, E-Schrott, Metall, Papier/Pappe, Baum-, Strauch- und Heckenschnitt', price: 'kostenfrei' },
    { item: 'Bauschutt (unbelastet), max. 100 Liter pro Tag', price: '4,00 € pro 50 Liter' },
  ],
  fees_source_url: BOOK,
  accepts: A({ 'grof-restafval': 'kostenfrei (Möbel)', elektrisch: 'kostenfrei', metaal: 'kostenfrei', papier: 'kostenfrei', tuinafval: 'kostenfrei (Baum-, Strauch-, Heckenschnitt)', hout: '20,00 € je angefangenem 0,5 m³',
    'harde-kunststof': 'Mindestgebühr 40,00 €', restafval: 'in Säcken, Mindestgebühr 40,00 €', puin: '4,00 € pro 50 l, max. 100 l pro Tag' }),
  accepts_source_url: BOOK,
  checked_at: '2026-12-18',
};
export default [
  L({ ...common, city: 'Bad Kreuznach', site: 'kompostwerk', name: 'Wertstoffhof Bad Kreuznach',
    address: 'Kompostwerk, Gensinger Straße, Bad Kreuznach',
    location_hint: 'Auf dem Gelände des Kompostwerks/der Umladestation des AWB; Abfahrt Kompostwerk/AWB an der Gensinger Straße (Nähe Michelinstraße).',
    hours: H('mo-fr 08:30-16:30; sa 08:30-14:00'),
    notes: ['Mit Fahrzeugwaage.'],
    source_url: AWK,
    verify: '[blocked] Buchungszeiten nur aus dem Entwurf des Abfallwirtschaftskonzepts (Nov. 2025), Adresse ohne Hausnummer; aktuelle Angaben nur in der JS-App https://abfall-app-bad-kreuznach.de/ (nicht maschinell lesbar).', checked_at: '2026-12-18' }),
  L({ ...common, city: 'Bad Sobernheim', district: 'Dörndich', site: 'doerndich', name: 'Wertstoffhof Bad Sobernheim (Dörndich)',
    address: 'Dörndich, Bad Sobernheim',
    hours: H('di-fr 08:30-16:30; sa 08:30-14:00'),
    payment: 'Kostenpflichtige Anlieferungen nur mit EC-Karte, kein Bargeld.',
    source_url: AWK,
    verify: '[blocked] Buchungszeiten nur aus dem Entwurf des Abfallwirtschaftskonzepts (Nov. 2025), Adresse nur „Dörndich“; aktuelle Angaben nur in der JS-App https://abfall-app-bad-kreuznach.de/ (nicht maschinell lesbar).', checked_at: '2026-12-18' }),
  L({ ...common, city: 'Meisenheim', site: 'wertstoffhof', name: 'Wertstoffhof Meisenheim',
    address: 'Zwischen Callbach und Meisenheim, Meisenheim',
    hours: H('di,fr 12:00-17:00; sa 08:30-14:00'),
    notes: ['Mit Fahrzeugwaage.'],
    source_url: AWK,
    verify: '[blocked] Buchungszeiten nur aus dem Entwurf des Abfallwirtschaftskonzepts (Nov. 2025); Lage und aktuelle Angaben nur in der JS-App https://abfall-app-bad-kreuznach.de/ (nicht maschinell lesbar).', checked_at: '2026-12-18' }),
  L({ ...common, city: 'Kirn', site: 'kallenfelser-strasse', name: 'Wertstoffhof Kirn',
    address: 'Kallenfelser Straße 97, Kirn',
    hours: H('di,fr 12:00-17:00; sa 08:30-13:30'),
    payment: 'Nur EC-Karte, kein Bargeld.',
    accepts: A({ 'grof-restafval': 'kostenfrei (Möbel)', elektrisch: 'kostenfrei', metaal: 'kostenfrei' }),
    notes: ['Angenommen werden Holz, Metall, Reifen, Papier, Bauschutt, Sperrmüll, Restabfall, E-Schrott und Altkleider.', 'Kein Grünschnitt (dafür Grünschnittplatz Oberhausen).', 'Pilotbetrieb mit externem Dienstleister; ersetzt den früheren mobilen Wertstoffhof.'],
    source_url: NEWS,
    verify: '[neu] Neuer Hof laut Kreismeldung vom 02.09.2026 „voraussichtlich ab 1. November“ mit geplanten Zeiten; Eröffnung und endgültige Zeiten nicht bestätigt, Terminland-Hinweis nennt weiter den mobilen Hof (nur Möbel, E-Schrott, Metall).', checked_at: '2026-12-18' }),
];
