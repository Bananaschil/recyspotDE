import { H, L, X, A } from '../lib.mjs';
// Stadt Fürth, Amt für Abfallwirtschaft: two Recyclinghöfe.
const base = 'https://www.fuerth.de/service-fuerther-rathaus/aemter-von-a-bis-z/detail/';
const gebuehren = 'https://www.fuerth.de/umwelt-abfall/abfall-und-recycling/gebuehren/';
const bo = 'https://www.fuerth.de/fileadmin/redaktion/03-Umwelt/02-Dokumente-Allgemein/Abfallwirtschaft/Betriebsordnung-Entsorgungsanlagen.pdf';
const fees = [
  { item: 'Abfälle zur Beseitigung (Restabfall, Baustellenabfall) bis 300 Liter', price: 'kostenlos' },
  { item: 'Abfälle zur Beseitigung über 300 Liter bis 1 m³', price: '€ 11,00' },
  { item: 'Altreifen ohne Felge / mit Felge', price: '€ 6,50 / € 8,50 pro Reifen' },
  { item: 'Sonderabfall (nur Recyclinghof Atzenhof)', price: 'kostenlos' },
  { item: 'Alle anderen Abfälle zur Verwertung', price: 'kostenlos' },
];
const acc = (o) => A({
  'bouw-sloopafval': 'Baustellenabfall; bis 300 Liter kostenlos, bis 1 m³ € 11,00', restafval: 'bis 300 Liter kostenlos, bis 1 m³ € 11,00', 'grof-restafval': 'Sperrmüll kostenlos',
  elektrisch: '', lampen: '', metaal: '', hout: '', papier: 'Papier und Kartonagen', 'harde-kunststof': 'Kunststoffe', banden: '€ 6,50 ohne, € 8,50 mit Felge',
  frituurvet: 'Speisefette und -öle', kca: 'Dispersionsfarbe', ...o,
});
const common = { kreis: '09563', fees, fees_source_url: gebuehren, accepts_source_url: gebuehren, holidays: 'closed', checked_at: '2026-12-18',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-06': 0 }),
  hours_note: 'An gesetzlichen Feiertagen sowie Heiligabend und Silvester geschlossen (Betriebsordnung); am Samstag, 2. Januar 2027 geschlossen.', city: 'Fürth', operator: 'Stadt Fürth, Amt für Abfallwirtschaft', appointment: 'none', access: 'Für Personen, die in Fürth wohnen.' };
export default [
  L({ ...common, site: 'sued', name: 'Recyclinghof Süd', address: 'Karolinenstraße 148, 90763 Fürth', phone: '(0911) 7066-66',
    hours: H('mo-fr 10:00-18:00; sa 09:00-15:00'), lat: 49.465397, lng: 11.006597,
    limits: 'Gartenabfälle nur in kleinen Mengen bis 100 Liter.',
    accepts: acc({ cd: '', glas: '', textiel: 'Kleidung', kca: 'nur Dispersionsfarbe', tuinafval: 'Laub, Gras, Strauch- und Baumschnitt, max. 100 Liter' }), accepts_source_url: base + 'recyclinghof-sued-314729/',
    not_accepted: ['kurk', 'gft', 'grond'], none: ['payment'],
    notes: ['Kein Sonderabfall.', 'Keine Annahme von Kork.'], source_url: base + 'recyclinghof-sued-314729/' }),
  L({ ...common, site: 'atzenhof', district: 'Atzenhof', name: 'Recyclinghof Atzenhof', address: 'Vacher Straße 333, 90768 Fürth', phone: '(0911) 9741260',
    hours: H('mo-fr 08:00-12:00,13:00-16:00; sa 08:00-13:00'), lat: 49.509142, lng: 10.965032, hazardous: true,
    payment: 'Bar und EC-Karte',
    limits: 'Keine Fahrzeuge über 3,5 t zulässiges Gesamtgewicht oder über 8 m Gesamtlänge.',
    accepts: acc({ kca: 'Sonderabfall nur Mo–Fr, kostenlos' }), accepts_source_url: base + 'recyclinghof-atzenhof-314728/', not_accepted: ['textiel', 'cd'],
    notes: ['Sonderabfall nur Montag bis Freitag, nicht samstags.', 'Keine Altkleider und CDs.'], source_url: base + 'recyclinghof-atzenhof-314728/' }),
];
