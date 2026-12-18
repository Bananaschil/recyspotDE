import { H, X, L, A } from '../lib.mjs';
// Landkreis Roth: 3 Wertstoffhöfe + Umladestation/Wertstoffhof Pyras.
const src = 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen';
const feesUrl = 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen/recyclinghoefe';
const news = 'https://www.landratsamt-roth.de/news/wertstoffhoefe-schliessen-frueher';
const pyras = 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen/umladestation-pyras';
// Landkreis pages "Annahme": free and paid columns (same list for the three Höfe and Pyras).
const acc = (o = {}) => A({
  frituurvet: 'Altfett', metaal: 'Dosen, Aluminium', kurk: 'Flaschenkorken', tuinafval: 'Gartenabfälle, Grüngut', glas: 'Glasflaschen, Einwegglas', papier: 'Kartonagen, Papier, Bücher',
  folie: 'saubere Kunststofffolien', pmd: 'saubere Verpackungen (Kanister, Alu, Getränkekartons)', piepschuim: 'Styroporverpackungen', 'grof-restafval': 'kostenlos', kca: 'Problemabfälle kostenlos',
  elektrisch: 'kostenlos', textiel: 'Altkleider und Altschuhe', altolie: 'kostenpflichtig', ...o,
});
const common = {
  accepts: acc({ restafval: 'nur bis 240 Liter; € 5,00 / € 10,00 / € 15,00' }), accepts_source_url: feesUrl, not_accepted: ['asbest', 'mineralwolle'],
  none: ['payment', 'exceptions', 'holidays', 'access'], checked_at: '2026-12-18',
  kreis: '09576', operator: 'Landkreis Roth', appointment: 'none', hazardous: true,
  fees: [
    { item: 'Wertstoffe, Sperrmüll, Problemabfälle, Elektrogeräte, Altkleider', price: 'kostenlos' },
    { item: 'Restmüll bis 80 / 160 / 240 Liter', price: '€ 5,00 / € 10,00 / € 15,00 pauschal' },
  ],
  fees_source_url: feesUrl,
  limits: 'Restmüll nur bis max. 240 Liter.',
  hours_note: 'Anlieferstopp 15 Minuten vor Schließung. Kinder unter 14 Jahren dürfen das Fahrzeug nicht verlassen.',
  source_url: src,
};
export default [
  L({ ...common, city: 'Hilpoltstein', district: 'Pyras', site: 'pyras', name: 'Umladestation und Wertstoffhof Pyras', address: 'An der Kreisstraße zwischen Pyras und Hilpoltstein',
    hours: H('mo-fr 09:00-12:00,12:30-17:00; sa 09:00-12:00'), phone: '09171 / 81-2040',
    fees: [
      { item: 'Wertstoffe, Sperrmüll, Problemabfälle, Elektrogeräte, Altkleider', price: 'kostenlos' },
      { item: 'Restmüll unter 100 kg bis 80 / 160 / 240 Liter', price: '€ 5,00 / € 10,00 / € 15,00 pauschal' },
      { item: 'Restmüll und sonstige Abfälle ab 100 kg', price: '€ 200,00 /t' },
      { item: 'Asbesthaltige Abfälle unter 100 kg (Big-Bag 2 m³) / ab 100 kg', price: '€ 25,00 pro Big-Bag / € 240,00 /t' },
      { item: 'Künstliche Mineralfasern unter 100 kg (Big-Bag 1 m³) / ab 100 kg', price: '€ 25,00 pro Big-Bag / € 768,00 /t' },
      { item: 'Polystyrol-Dämmstoffe unter 100 kg: bis 80 l / bis 240 l / bis 1 m³ / über 1 m³', price: '€ 5,00 / € 10,00 / € 25,00 / € 45,00; ab 100 kg € 1.200,00 /t' },
    ],
    fees_year: 2027, fees_source_url: pyras, limits: undefined, none: ['payment', 'exceptions', 'holidays', 'limits', 'access'],
    accepts: acc({ restafval: 'ohne Mengenbegrenzung; unter 100 kg pauschal, sonst € 200,00 /t', asbest: '€ 25,00 pro Big-Bag unter 100 kg', mineralwolle: '€ 25,00 pro Big-Bag unter 100 kg' }),
    accepts_source_url: pyras, not_accepted: undefined,
    notes: ['Einzige Annahmestelle im Landkreis für asbesthaltige Abfälle und künstliche Mineralfasern.'],
    exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Georgensgmünd', site: 'am-sandwerk', name: 'Wertstoffhof Georgensgmünd', address: 'Am Sandwerk 2, 91166 Georgensgmünd',
    hours: H('mo-fr 09:00-12:00,12:30-16:00; sa 09:00-12:00'), phone: '09172 / 585', exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Wendelstein', site: 'wilhelm-maisel-strasse', name: 'Wertstoffhof Wendelstein', address: 'Wilhelm-Maisel-Straße 5, 90530 Wendelstein',
    hours: H('mo 13:00-18:00; di-fr 10:00-12:00,13:00-18:00; sa 08:00-13:00'), phone: '09129 / 3437', exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Büchenbach', site: 'industriestrasse', name: 'Wertstoffhof Büchenbach', address: 'Industriestraße, 91186 Büchenbach',
    hours: H('mo-fr 09:00-19:00; sa 09:00-17:00'), phone: '0176 / 1847 0091', exceptions: X({ '2026-12-09': 0 }), exceptions_source_url: news }),
];
