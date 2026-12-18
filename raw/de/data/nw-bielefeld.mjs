import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.bielefeld.de/wertstoffhoefe';
const common = {
  kreis: '05711', city: 'Bielefeld', operator: 'Umweltbetrieb der Stadt Bielefeld', appointment: 'none',
  hours: H('mo-fr 08:00-17:00; sa 08:00-15:00'),
  hours_note: 'Die Anlieferung muss bis zum Ende der Öffnungszeit abgeschlossen sein. Bei Service-Stopps (Verdichten der Container) ist der Hof kurzzeitig geschlossen; Online-Ampel auf der Website.',
  access: 'Für Bielefelder Privathaushalte, die an die städtische Abfallentsorgung angeschlossen sind; Abfälle selbst ausladen. Gewerbe zu anderen Bedingungen und Preisen.',
  fees: [
    { item: 'Papier/Pappe, Altglas, Speiseöl, CDs, Toner, Wertstoffe (bis 1 m³), Altkleider, Metallschrott, Elektrogeräte, Batterien', price: 'kostenlos' },
    { item: 'Hausmüll', price: '43,00 € pro m³' },
    { item: 'Sperrmüll (max. 4 m³)', price: '40,00 € pro m³' },
    { item: 'Grünabfälle', price: '16,00 € pro m³' },
    { item: 'Baumwurzeln bis 25 cm Durchmesser', price: '5,00 € pro Stück' },
    { item: 'Altholz A I–A III / A IV', price: '20,00 € / 50,00 € pro m³' },
    { item: 'Bauschutt verwertbar', price: '30,00 € pro m³' },
    { item: 'Baumischabfälle', price: '130,00 € pro m³' },
    { item: 'Dachpappe asbestfrei (nur Wertstoffhof Mitte)', price: '130,00 € pro m³' },
    { item: 'Fensterglas/Flachglas (nur Wertstoffhof Mitte)', price: '60,00 € pro m³' },
    { item: 'Holz-/Kunststofffenster (nur Wertstoffhof Mitte)', price: '70,00 € pro m³' },
    { item: 'Pkw-Reifen ohne / mit Felgen', price: '4,00 € / 5,00 € pro Stück' },
    { item: 'Lkw-/Treckerreifen ohne / mit Felgen', price: '12,00 € / 22,00 € pro Stück' },
    { item: 'Akten zur Vernichtung (nur Mitte)', price: '1,00 € pro kg' },
    { item: 'Datenträger zur Vernichtung mit Nachweis (nur Mitte)', price: '6,00 € pro Stück' },
    { item: 'Motoren-/Getriebeöl (nur Mitte)', price: '0,70 € pro kg' },
    { item: 'Binderfarbe', price: '0,40 € pro kg' },
  ],
  fees_source_url: src,
  limits: 'Haushaltsübliche Mengen, max. 4 m³ pro Tag; Autoreifen max. 12 Stück pro Tag; Wurzelstöcke max. 25 cm Durchmesser.',
  payment: 'Bar oder (bevorzugt) girocard/Debitkarte; keine Kreditkarten',
  source_url: src, checked_at: '2026-12-18', none: ['holidays'],
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: src,
};
const acc = { papier: 'kostenlos', glas: 'kostenlos', frituurvet: 'kostenlos', cd: 'kostenlos', cartridges: 'Tonerkartuschen, kostenlos', pmd: 'Wertstoffe bis 1 m³, kostenlos', 'harde-kunststof': 'Wertstoffe bis 1 m³, kostenlos', textiel: 'kostenlos', metaal: 'kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', batterijen: 'Trockenbatterien, kostenlos',
  restafval: '43,00 € pro m³', 'grof-restafval': '40,00 € pro m³ (max. 4 m³)', tuinafval: '16,00 € pro m³', boomstronken: 'bis 25 cm Ø, 5,00 € pro Stück', hout: 'A I–A III 20,00 € pro m³', 'c-hout': 'A IV 50,00 € pro m³ (keine Bahnschwellen)', puin: '30,00 € pro m³', 'bouw-sloopafval': '130,00 € pro m³', gips: 'Rigips als Baumischabfall, 130,00 € pro m³', banden: 'Pkw 4,00 € / 5,00 €; Lkw 12,00 € / 22,00 €' };
const accMitte = { ...acc, dakleer: 'asbestfrei, 130,00 € pro m³', vlakglas: '60,00 € pro m³', altolie: 'Gebinde max. 5 l kostenlos; Motoren-/Getriebeöl 0,70 € pro kg', kca: 'kostenlos (Schadstoffannahmestelle)' };
export default [
  L({ ...common, site: 'mitte', name: 'Wertstoffhof Mitte', address: 'Herforder Str. 220, 33609 Bielefeld', phone: '0521 51-3230', hazardous: true, accepts: A(accMitte),
    notes: ['Schadstoffannahmestelle. Altöl und Treibstoff bis 5 Liter Gebindegröße kostenlos.', 'Nur hier: Dachpappe (asbestfrei), Flachglas, Fenster, Akten- und Datenträgervernichtung, Motorenöl.'] }),
  L({ ...common, site: 'nord', name: 'Wertstoffhof Nord', address: 'Engersche Str. 245, 33611 Bielefeld', phone: '0521 51-23289', hazardous: false, accepts: A(acc), not_accepted: ['kca', 'dakleer', 'vlakglas', 'altolie'], notes: ['Keine Schadstoffannahme.'] }),
  L({ ...common, site: 'sued', name: 'Wertstoffhof Süd', address: 'Fabrikstr. 32, 33659 Bielefeld', phone: '0521 51-5303', hazardous: false, accepts: A(acc), not_accepted: ['kca', 'dakleer', 'vlakglas', 'altolie'], notes: ['Keine Schadstoffannahme.'] }),
];
