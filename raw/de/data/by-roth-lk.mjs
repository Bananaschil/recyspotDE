import { H, X, L } from '../lib.mjs';
// Landkreis Roth: 3 Wertstoffhöfe + Umladestation/Wertstoffhof Pyras.
const src = 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen';
const feesUrl = 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen/recyclinghoefe';
const news = 'https://www.landratsamt-roth.de/news/wertstoffhoefe-schliessen-frueher';
const common = {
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
    fees: [{ item: 'Wertstoffe, Sperrmüll, Problemabfälle, Elektrogeräte', price: 'kostenlos' }, { item: 'Restmüll, asbesthaltige Abfälle, künstliche Mineralfasern', price: 'kostenpflichtig' }],
    fees_source_url: 'https://www.landratsamt-roth.de/themen/bauen-wohnen/abfall/entsorgungseinrichtungen/umladestation-pyras', limits: undefined,
    notes: ['Einzige Annahmestelle im Landkreis für asbesthaltige Abfälle und künstliche Mineralfasern.'],
    exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Georgensgmünd', site: 'am-sandwerk', name: 'Wertstoffhof Georgensgmünd', address: 'Am Sandwerk 2, 91166 Georgensgmünd',
    hours: H('mo-fr 09:00-12:00,12:30-16:00; sa 09:00-12:00'), phone: '09172 / 585', exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Wendelstein', site: 'wilhelm-maisel-strasse', name: 'Wertstoffhof Wendelstein', address: 'Wilhelm-Maisel-Straße 5, 90530 Wendelstein',
    hours: H('mo 13:00-18:00; di-fr 10:00-12:00,13:00-18:00; sa 08:00-13:00'), phone: '09129 / 3437', exceptions: X({ '2026-12-09': '15:00' }), exceptions_source_url: news }),
  L({ ...common, city: 'Büchenbach', site: 'industriestrasse', name: 'Wertstoffhof Büchenbach', address: 'Industriestraße, 91186 Büchenbach',
    hours: H('mo-fr 09:00-19:00; sa 09:00-17:00'), phone: '0176 / 1847 0091', exceptions: X({ '2026-12-09': 0 }), exceptions_source_url: news }),
];
