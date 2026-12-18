import { H, L, X, A } from '../lib.mjs';
// Landkreis Hersfeld-Rotenburg (06632). The Abfallwirtschafts-Zweckverband (AZV) runs one Entsorgungszentrum with
// Wertstoffannahme (the only entry in the "Wertstoffhof" category of its Abfall-Navi). Städte/Gemeinden run own
// Recycling-/Bauhöfe; the AZV refers to the Gemeindeverwaltungen for them.
const src = 'https://www.azv-hef-rof.de/abfallentsorgung/wertstoffannahme';
export default [
  L({
    kreis: '06632', city: 'Ludwigsau', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Hersfeld-Rotenburg (Wertstoffannahme)',
    operator: 'Abfallwirtschafts-Zweckverband Landkreis Hersfeld-Rotenburg (AZV)', address: 'Hersfelder Straße 11, 36251 Ludwigsau-Friedlos', location_hint: 'Deponie „Am Mittelrück“; ab Bahnübergang der Beschilderung folgen.',
    phone: '06621 9237-59', lat: 50.891989, lng: 9.771918,
    hours: H('mo-fr 07:30-16:00; sa 08:00-12:00'), appointment: 'none',
    hours_note: 'Letzte Anlieferung 15 Minuten vor Schließung.',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.azv-hef-rof.de/abfallentsorgung/entsorgungszentrum',
    payment: 'EC-Karte oder Gebührenbescheid, kein Bargeld',
    fees: [{ item: 'Altmetalle, Altglas, Altpapier, Styropor, Verpackungsabfälle, Alttextilien, Elektroaltgeräte, Altbatterien', price: 'kostenfrei' }],
    fees_source_url: src,
    notes: ['Außerdem Anlieferung von Hausmüll, Sperrmüll, Bau- und Abbruchabfällen, Grünabfällen, Altholz und asbesthaltigen Abfällen (gebührenpflichtig). Anmeldeschein kann vorab ausgefüllt werden.'],
    accepts: A({ metaal: 'kostenfrei', glas: 'kostenfrei', papier: 'kostenfrei', piepschuim: 'kostenfrei', pmd: 'kostenfrei', textiel: 'kostenfrei', elektrisch: 'kostenfrei', batterijen: 'kostenfrei',
    restafval: 'gebührenpflichtig', 'grof-restafval': 'gebührenpflichtig', 'bouw-sloopafval': 'gebührenpflichtig', tuinafval: 'gebührenpflichtig', hout: 'gebührenpflichtig', asbest: 'gebührenpflichtig' }), none: ['limits', 'access', 'holidays'],
    source_url: src,
    checked_at: '2026-12-18',
  }),
  // --- Round 4 ---
  L({
    kreis: '06632', city: 'Heringen (Werra)', site: 'im-ried', name: 'Wertstoffhof "Im Ried" der Stadt Heringen',
    operator: 'Stadt Heringen (Werra)', address: 'Im Ried, Heringen (Werra)', phone: '06624 915851',
    hours: H(''), appointment: 'none',
    alt_hours: [{ label: 'März bis Mitte November', hours: H('mi 12:00-16:00; sa 09:00-14:00'), period: { from: '03-01', to: '11-15' } }],
    hours_note: 'Saisonbetrieb: letzter Annahmetag 2026 war Mittwoch, 11.11.2026; erster Annahmetag 2027 ist Mittwoch, 03.03.2027.',
    access: 'Annahmeschein (Herkunftsnachweis) auf der Stadtseite.',
    limits: 'Gras/Laub max. 1 m³; Hecken- und Baumschnitt max. 15 m³; Baustellenabfälle max. 1 m³. Wurzeln und Stämme max. 15 cm Durchmesser.',
    fees: [
      { item: 'Gras- und Laubkleinmengen', price: '3,00 € je angefangene 100 l' },
      { item: 'Hecken- und Baumschnitt bis 0,5 m³ / bis 1 m³ / jeder weitere m³', price: '4,00 € / 8,00 € / 8,00 €' },
      { item: 'Baustellenabfälle bis 50 l / 50-100 l / bis 0,25 m³ / bis 0,5 m³ / bis 1 m³', price: '3,00 € / 9,00 € / 19,00 € / 36,00 € / 72,00 €' },
      { item: 'Metallabfälle', price: 'kostenlos' },
    ],
    fees_source_url: 'https://webedit.dd-media.eu/webeditupload/heringen-de/dateien/St%C3%A4dt.%20Einrichtungen/Preisliste_Wertstoffhof_2025.pdf',
    notes: ['Kein Bauschutt, keine Sonderabfälle, keine Mineralwolle, kein Asbest.'],
    accepts: A({ tuinafval: 'Gras/Laub 3,00 € je angefangene 100 l; Hecken- und Baumschnitt 4,00 € bis 0,5 m³', 'bouw-sloopafval': '3,00 € bis 50 l bis 72,00 € bis 1 m³', metaal: 'kostenlos' }),
    not_accepted: ['puin', 'kca', 'mineralwolle', 'asbest'], none: ['payment', 'holidays', 'exceptions'],
    source_url: 'https://www.heringen.de/staedtische_einrichtungen/wertstoffhof_im_ried/wertstoffhof.html',
    verify: '[quelle] Keine Hausnummer auf einer offiziellen Seite (nur „Im Ried“); Saisongrenzen laut Stadtseite: letzter Tag 2026 am 11.11., erster Tag 2027 am 03.03.', checked_at: '2026-12-18',
  }),
  // --- Round 6 ---
  L({
    kreis: '06632', city: 'Bebra', site: 'mzv-wertstoffhof', name: 'Wertstoffhof des MZV Rotenburg',
    operator: 'Müllabhol-Zweckverband „Rotenburg“ (MZV), Sitz Bebra', address: 'Philipp-Reis-Str. 12, 36179 Bebra', phone: '+49 6622 9262-0',
    lat: 50.985076, lng: 9.777572,
    hours: H('mo-fr 08:00-12:00,14:00-16:00; sa 09:00-13:00'), appointment: 'none',
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: 'https://www.ronshausen.de/aktuelles/schliessung_wertstoffhof_und_verwaltung_des_mzv_ro_1.html',
    hours_note: 'Vom 24.12.2026 bis 03.01.2027 geschlossen.',
    fees: [
      { item: 'Grünabfälle', price: '4,50 € je 500 Liter (größere Mengen werden verwogen)' },
      { item: 'Elektro- und Elektronikschrott', price: 'kostenfrei' },
      { item: 'Sperrmüll', price: 'gebührenpflichtig' },
    ],
    fees_source_url: 'https://www.mzv-rotenburg-bebra.de/abfallberatung/gruenabfaelle/gruenabfaelle.html',
    notes: [
      'Der MZV ist für die Abfallabfuhr in Bebra, Ronshausen und Rotenburg an der Fulda zuständig.',
      'Annahme u. a. von Sperrmüll, Altholz, Altmetall, Altreifen, Altkleidern, Altglas, Papier/Pappe, Bauschutt, Bau- und Abbruchabfällen, Erdaushub, Grünabfall, Elektroschrott, Batterien, Leuchtstoffröhren, Kunststoffen, Flachglas, Rigips und Porenbeton. Geeichte Fahrzeugwaage; Verkauf von Erde und Rindenmulch.',
    ],
    accepts: A({ 'grof-restafval': 'gebührenpflichtig', hout: '', metaal: '', banden: '', textiel: '', glas: '', papier: '', puin: '', 'bouw-sloopafval': '', grond: '', tuinafval: '4,50 € je 500 l',
    elektrisch: 'kostenfrei', batterijen: '', lampen: '', 'harde-kunststof': '', vlakglas: '', gips: '' }), none: ['payment', 'limits', 'access', 'holidays'],
    source_url: 'https://www.mzv-rotenburg-bebra.de/abfallberatung/wertstoffhof/wertstoffhof.html',
    checked_at: '2026-12-18',
  }),
];
