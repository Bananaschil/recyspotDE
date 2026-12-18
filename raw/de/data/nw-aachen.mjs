import { H, X, L, A } from '../lib.mjs';
// Stadt Aachen (Aachener Stadtbetrieb): two Recyclinghöfe, only for Aachen residents.
const base = 'https://www.aachen.de/in-aachen-leben/sicherheit-ordnung/stadtbetrieb/recyclinghoefe/';
const common = {
  kreis: '05334', city: 'Aachen', operator: 'Stadt Aachen (Aachener Stadtbetrieb)', appointment: 'none',
  access: 'Nur für Privatpersonen aus der Stadt Aachen; auf Anfrage Personalausweis vorzeigen. Mit schriftlicher Anliefererlaubnis dürfen auch Bekannte/Verwandte von außerhalb für Aachener Haushalte anliefern.',
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'kostenlos' }],
  limits: 'Haushaltsübliche Mengen: Holz und Bauschutt je 0,5 m³ pro Monat, Grünschnitt 1 m³ pro Monat, Sperrgut max. 5 kleine Teile. Nur sortenreines Material.',
  notes: ['Keine Elektrogroßgeräte und keine Kühlgeräte (Abholung nach Anmeldung).'],
  phone: '0241 / 432-18666',
  accepts: A({ papier: 'kostenlos', pmd: 'befüllte Gelbe Säcke', textiel: 'tragbare Kleidung', puin: 'mineralisch, max. 0,5 m³ pro Monat (kein Bimsstein, Rigips, Leichtbausteine)', metaal: 'kostenlos', vlakglas: 'kostenlos', glas: 'kostenlos', hout: 'max. 0,5 m³ pro Monat', tuinafval: 'max. 1 m³ pro Monat', elektrisch: 'Kleingeräte, Fernseher und Monitore', 'grof-restafval': 'max. 5 kleine Teile', kurk: 'kostenlos', cd: 'kostenlos' }),
  not_accepted: ['koel-vries', 'gips'],
  holidays: 'closed', none: ['payment'], checked_at: '2026-12-18',
};
export default [
  L({ ...common, site: 'eilendorf', district: 'Eilendorf', name: 'Recyclinghof Eilendorf', address: 'Kellershaustraße 10, 52078 Aachen',
    hours: H('mo-fr 08:30-16:00; sa 08:30-14:30'),
    alt_hours: [{ label: 'Sommerzeit (1. April bis 15. Oktober)', hours: H('mo,mi,fr 08:30-16:00; di,do 08:30-18:00; sa 08:30-14:30'), period: { from: '04-01', to: '10-15' } }],
    hours_note: 'Samstags keine Fußgänger. Sonntags und an gesetzlichen Feiertagen geschlossen; Fettdonnerstag 08:30-12:30 Uhr; Rosenmontag, Heiligabend und Silvester geschlossen.',
    hazardous: true, accepts: [...(A({ papier: 'kostenlos', pmd: 'befüllte Gelbe Säcke', textiel: 'tragbare Kleidung', puin: 'mineralisch, max. 0,5 m³ pro Monat (kein Bimsstein, Rigips, Leichtbausteine)', metaal: 'kostenlos', vlakglas: 'kostenlos', glas: 'kostenlos', hout: 'max. 0,5 m³ pro Monat', tuinafval: 'max. 1 m³ pro Monat', elektrisch: 'Kleingeräte, Fernseher und Monitore', 'grof-restafval': 'max. 5 kleine Teile', kurk: 'kostenlos', cd: 'kostenlos' })), ...A({ kca: 'AWA-Schadstoffannahme, max. 15 Liter pro Monat und Haushalt' })],
    notes: [...common.notes, 'Schadstoffannahmestelle der AWA auf dem Gelände (für alle Bürger der Städteregion Aachen; max. 15 Liter pro Monat und Haushalt).'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-02-04': '12:30', '2027-02-08': 0 }), exceptions_source_url: base + 'recyclinghof-eilendorf/',
    source_url: base + 'recyclinghof-eilendorf/' }),
  L({ ...common, site: 'brand', district: 'Brand', name: 'Recyclinghof Brand', address: 'Camp Pirotte 50, 52078 Aachen', location_hint: 'Zufahrt über Debyestraße.',
    hours: H('mo,di,do,fr 08:00-16:00; mi 08:00-19:00; sa 08:30-14:00'),
    hours_note: 'Sonntags und an gesetzlichen Feiertagen geschlossen; Rosenmontag, Heiligabend und Silvester geschlossen.', hazardous: false,
    notes: [...common.notes, 'Schadstoffe nur am Recyclinghof Eilendorf oder beim Schadstoffmobil.'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-02-08': 0 }), exceptions_source_url: base + 'recyclinghof-brand/',
    source_url: base + 'recyclinghof-brand/' }),
];
