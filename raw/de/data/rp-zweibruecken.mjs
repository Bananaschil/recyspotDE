import { H, X, L, A } from '../lib.mjs';
// Umwelt- und Servicebetrieb Zweibrücken (UBZ): Wertstoffhof Ixheim and Abfallwirtschaftszentrum (AWZ) Rechenbachtal.
const B = 'https://www.ubzzw.com/servicebereiche/abfall/';
const XMAS = 'https://www.ubzzw.com/servicebereiche/wertstoffhoff-und-abfallwirtschaftszentrum-weihnachten-und-silvester/';
const days = (list) => Object.fromEntries(list.map((d) => [d, 0]));
export default [
  L({
    kreis: '07320', city: 'Zweibrücken', district: 'Ixheim', site: 'wertstoffhof', name: 'Wertstoffhof Zweibrücken',
    operator: 'Umwelt- und Servicebetrieb Zweibrücken (UBZ)', address: 'Schlachthofstraße 12-16, 66482 Zweibrücken',
    hours: H('di-fr 09:00-17:00; sa 08:00-15:00'),
    appointment: 'none',
    access: 'Nur Zweibrücker Privathaushalte in haushaltsüblichen Mengen; Wertstoffe sauber und restentleert anliefern.',
    fees: [{ item: 'Speiseöle und -fette', price: 'kostenlos' }],
    fees_source_url: B + 'wertstoffhof/',
    exceptions: X(days(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-31', '2027-01-01', '2027-01-02'])),
    exceptions_source_url: XMAS,
    notes: [
      'Annahme u. a. Verpackungen (Alu, Blech, Kunststoff, Glas), Akten zur Vernichtung, CDs, Elektroschrott inkl. Kühl- und Weißgeräte, unbehandeltes Holz, Kleider, Kork, Papier, Schrott, Toner, Styropor, Speiseöl.',
      'Kleinmengen Auto- und Haushaltsbatterien sowie Leuchtstoffröhren.',
    ],
    accepts: A({ pmd: 'kostenlos', glas: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', hout: 'nur unbehandelt', textiel: 'kostenlos', kurk: 'kostenlos', papier: 'kostenlos', metaal: 'kostenlos', cartridges: 'kostenlos',
      piepschuim: 'kostenlos', frituurvet: 'kostenlos', batterijen: 'Kleinmengen', lampen: 'Kleinmengen' }),
    source_url: B + 'wertstoffhof/', checked_at: '2026-12-18',
  }),
  L({
    kreis: '07320', city: 'Zweibrücken', district: 'Mörsbach', site: 'awz-rechenbachtal', name: 'Abfallwirtschaftszentrum Rechenbachtal',
    operator: 'Umwelt- und Servicebetrieb Zweibrücken (UBZ)', address: 'Am Rechenbach, 66482 Zweibrücken',
    hours: H('mo-fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'),
    hours_note: 'Samstags nur Kleinanlieferer aus Zweibrücken.',
    appointment: 'none', appointment_note: 'Asbest und künstliche Mineralfasern nur Mo-Fr nach vorheriger Anmeldung (06332 9212-432 oder -435), nur von Zweibrücker Privathaushalten.',
    fees: [
      { item: 'Grün-, Garten-, Parkabfälle', price: '€ 51,00 pro Tonne' },
      { item: 'Altholz A2/A3', price: '€ 85,00 pro Tonne' },
      { item: 'Altholz A4', price: '€ 110,00 pro Tonne' },
    ],
    fees_source_url: B + 'awz-rechenbachtal/',
    exceptions: X(days(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-31', '2027-01-01', '2027-01-02'])),
    exceptions_source_url: XMAS,
    notes: [
      'Privat-Anlieferung u. a. von Altholz, Bauschutt, Erdaushub, Grünabfall (keine Wurzelstöcke), Restabfall, Papier und Sperrabfall.',
      'Kein Flachglas.',
      'Formulare (Entsorgungs-/Deponierungsauftrag) möglichst vorab ausfüllen; private Grünschnitt-Anlieferung ohne Formular.',
    ],
    accepts: A({ hout: 'A2/A3 85,00 € pro t', 'c-hout': 'A4 110,00 € pro t', puin: '', grond: '', tuinafval: '51,00 € pro t (privat ohne Entsorgungsauftrag)', restafval: '', papier: '', 'grof-restafval': '', asbest: 'nur Zweibrücker Privathaushalte, Mo-Fr nach Anmeldung', mineralwolle: 'nur Zweibrücker Privathaushalte, Mo-Fr nach Anmeldung' }),
    not_accepted: ['vlakglas', 'boomstronken'],
    phone: '06332 9212-435', source_url: B + 'awz-rechenbachtal/', checked_at: '2026-12-18',
  }),
];
