import { H, L, X, A } from '../lib.mjs';
// A+B Abfallwirtschafts- und Beschäftigungsbetrieb Landkreis Peine.
const base = 'https://www.ab-peine.de/Standorte/Wertstoffh%C3%B6fe/';
const common = {
  kreis: '03157', operator: 'A+B Abfallwirtschafts- und Beschäftigungsbetrieb Landkreis Peine', appointment: 'none',
  access: 'Nur Abfälle, die im Landkreis Peine angefallen sind.',
  fees: [
    { item: 'Altglas (Hohlglas), Altkleider, Papier/Pappe, Gelber Sack, Schrott/Metall', price: 'kostenlos' },
    { item: 'Garten-/Bioabfall bis 1 m³ / 1 bis max. 2 m³', price: '€ 10,00 / € 20,00' },
    { item: 'Altholz bis 1 m³ / 1 bis max. 2 m³', price: '€ 7,00 / € 11,00' },
    { item: 'Bauschutt (max. 1 m³)', price: '€ 10,00 pro Anlieferung' },
  ],
  payment: 'EC-Karte möglich (mobiles EC-Cash-Gerät); keine Kreditkarte.',
  limits: 'Garten-/Bioabfall und Altholz max. 2 m³, Bauschutt max. 1 m³ pro Anlieferung.',
  phone: '05171-7791-66',
  // Round 8: Meldung vom 16.12.2026 auf ab-peine.de/Aktuelles: AEZ und Wertstoffhöfe 24.-26.12. sowie 31.12. und 01.01. geschlossen.
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://www.ab-peine.de/Aktuelles/',
  none: ['holidays'], checked_at: '2026-12-18',
};
const acc = { glas: 'nur Hohlglas, kostenlos', textiel: 'kostenlos', papier: 'kostenlos', pmd: 'Gelber Sack kostenlos', metaal: 'kostenlos',
  tuinafval: 'bis 1 m³ 10,00 €, 1 bis 2 m³ 20,00 €', hout: 'behandelt/unbehandelt bis 1 m³ 7,00 €, 1 bis 2 m³ 11,00 €', puin: 'max. 1 m³, 10,00 € pro Anlieferung' };
const accKlein = A({ ...acc, elektrisch: 'nur Kleingeräte bis 50 cm Kantenlänge' });
const klein = 'Elektrokleingeräte bis 50 cm Kantenlänge; Großgeräte, Bildschirme und Lampen nur in Peine und Stedum. Flachglas nur in Stedum.';
export default [
  L({ ...common, city: 'Hohenhameln', district: 'Stedum-Bekum', site: 'stedum', name: 'Wertstoffhof im Abfallentsorgungszentrum Stedum', address: 'Hildesheimer Straße 15, 31249 Hohenhameln',
    hours: H('mo-di 08:00-16:00; mi 08:00-17:00; do-fr 08:00-16:00; sa 08:00-12:00'), hazardous: true,
    fees: [...common.fees,
      { item: 'Restabfall Kleinanlieferung bis 60 kg (ohne Verwiegung)', price: '€ 10,50 pro Anlieferung' },
      { item: 'Restabfall über 60 kg bis 200 kg', price: '€ 23,50 pro Anlieferung' },
      { item: 'Restabfall über 200 kg', price: '€ 11,00 Verwiegung + € 135,00/t' },
      { item: 'Rigips/Gipskarton, Ytong/Gasbeton (max. 1 m³)', price: '€ 10,00 pro Anlieferung' },
      { item: 'Fenster (klein / mittel / groß / Übergröße)', price: '€ 1,50 / € 3,00 / € 5,00 / € 10,00 pro Stück' },
      { item: 'Altreifen Pkw ohne / mit Felge', price: '€ 2,00 / € 3,00 pro Stück' },
      { item: 'Altreifen Lkw ohne / mit Felge', price: '€ 8,00 / € 12,50 pro Stück' },
      { item: 'Traktorreifen', price: '€ 17,50 bis € 47,50 pro Stück' }],
    fees_year: 2026, fees_source_url: base + 'Wertstoffhof-im-Abfallentsorgungszentrum/',
    accepts: A({ ...acc, elektrisch: 'alle Elektroaltgeräte', 'koel-vries': '', lampen: 'bis 20 Stück kostenlos', vlakglas: '',
      restafval: 'bis 60 kg 10,50 €, bis 200 kg 23,50 €, darüber 11,00 € + 135,00 €/t', 'grof-restafval': 'mit Formular an der Einfahrt, nach Verwiegung',
      gips: 'Rigips/Gipskarton max. 1 m³, 10,00 € pro Anlieferung', banden: 'Pkw 2,00–3,00 €, max. 20 Pkw-Reifen', kca: 'Sonderabfallzwischenlager, Zufahrt über die Waage' }),
    limits: 'Garten-/Bioabfall und Altholz max. 2 m³, Bauschutt, Gipskarton und Gasbeton max. 1 m³ pro Anlieferung; max. 20 Pkw-Reifen.',
    payment: 'Grünabfall-SB-Bereich (nur Pkw ohne Anhänger): Kassenautomat, keine Barzahlung.',
    notes: ['Gebührenpflichtiger Bereich über Waage; Sperrmüll mit Formular an der Einfahrt.', 'Sonderabfallzwischenlager auf dem Gelände.', 'Alle Elektroaltgeräte, Flachglas und Lampen.'],
    source_url: base + 'Wertstoffhof-im-Abfallentsorgungszentrum/' }),
  L({ ...common, city: 'Peine', district: 'Peine-Süd', site: 'fritz-stegen-allee', name: 'Wertstoffhof Peine', address: 'Fritz-Stegen-Allee, 31226 Peine',
    hours: H('di-fr 08:00-16:00; sa 08:00-12:00'), accepts: A({ ...acc, elektrisch: 'alle Elektroaltgeräte', 'koel-vries': '', lampen: 'bis 20 Stück kostenlos' }), not_accepted: ['vlakglas'], notes: ['Lampen bis 20 Stück kostenlos.', 'Flachglas nur in Stedum.'], fees_source_url: base + 'Wertstoffhof-Peine/', source_url: base + 'Wertstoffhof-Peine/' }),
  L({ ...common, city: 'Edemissen', site: 'muedesser-strasse', name: 'Wertstoffhof Edemissen', address: 'Mödesser Straße, 31234 Edemissen', location_hint: 'Richtung Kläranlage.',
    hours: H('fr 09:00-16:00; sa 08:00-12:00'), accepts: accKlein, not_accepted: ['vlakglas', 'koel-vries', 'lampen'], notes: [klein], fees_source_url: base + 'Wertstoffhof-Edemissen/', source_url: base + 'Wertstoffhof-Edemissen/' }),
  L({ ...common, city: 'Lengede', district: 'Broistedt', site: 'broistedt', name: 'Wertstoffhof Lengede', address: 'Vechelder Straße 26, 38268 Lengede-Broistedt',
    hours: H('mo 09:00-17:00; fr 09:00-17:00; sa 08:00-12:00'), accepts: accKlein, not_accepted: ['vlakglas', 'koel-vries', 'lampen'], notes: [klein], fees_source_url: base + 'Wertstoffhof-Lengede/', source_url: base + 'Wertstoffhof-Lengede/' }),
  L({ ...common, city: 'Vechelde', district: 'Wedtlenstedt', site: 'wedtlenstedt', name: 'Wertstoffhof Wedtlenstedt', address: 'Landstraße von Vechelade nach Bortfeld, 38159 Vechelde-Wedtlenstedt',
    hours: H('do 09:00-16:30; fr 08:00-15:30; sa 08:00-12:00'), accepts: accKlein, not_accepted: ['vlakglas', 'koel-vries', 'lampen'], notes: [klein], fees_source_url: base + 'Wertstoffhof-Wedtlenstedt/', source_url: base + 'Wertstoffhof-Wedtlenstedt/' }),
];
