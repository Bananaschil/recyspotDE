import { H, X, L, R } from '../lib.mjs';
// Kreis Warendorf: all Recyclinghöfe are listed by the AWG Kreis Warendorf (ECOWEST Verbund, awg-waf.de -> ecowest-verbund.de).
const k = '05570';
const p = (s) => `https://www.ecowest-verbund.de/standorte/${s}`;
const awg = 'AWG Abfallwirtschaftsgesellschaft des Kreises Warendorf (ECOWEST Verbund)';
const common = { kreis: k, operator: awg, appointment: 'none', phone: '02524 9307-0', payment: 'EC-Kartenzahlung bevorzugt', checked_at: '2026-12-08' };
const close = 'Anlieferungen so planen, dass das Gelände zur Schließzeit verlassen ist.';
export default [
  L({ ...common, city: 'Ahlen', site: 'ostberg', name: 'Wertstoffhof Ahlen', operator: 'Ahlener Umweltbetriebe', phone: '02382 599141', payment: undefined,
    address: 'Ostberg 4, 59229 Ahlen', hours: H('di,mi 08:30-16:30; do 08:30-17:30; fr 08:30-16:30; sa 08:30-13:30'), source_url: p('wertstoffhof-ahlen') }),
  L({ ...common, city: 'Beckum', site: 'auf-dem-tigge', name: 'Recyclinghof Beckum', operator: 'Firma Franzpötter', phone: '02521 2081', payment: undefined,
    address: 'Auf dem Tigge 34, 59269 Beckum', hours: H('mo-fr 08:00-17:00; sa 08:00-13:00'), source_url: p('recyclinghof-beckum') }),
  L({ ...common, city: 'Beelen', site: 'tich', name: 'Recyclinghof Beelen', address: 'Tich 2, 48361 Beelen', hours: H('sa 09:00-13:00'), hours_note: close, source_url: p('recyclinghof-beelen') }),
  L({ ...common, city: 'Drensteinfurt', site: 'gildestrasse', name: 'Recyclinghof Drensteinfurt', address: 'Gildestraße 7 (Viehfeld II), 48317 Drensteinfurt',
    hours: H('di 15:00-18:00; sa 08:00-13:00'), hours_note: close,
    notes: ['Ab 2027 soll der Hof als autonomer Recyclinghof auch außerhalb der Öffnungszeiten nutzbar sein.'], source_url: p('recyclinghof-drensteinfurt') }),
  L({ ...common, city: 'Ennigerloh', site: 'westring', name: 'Entsorgungspunkt Ennigerloh', address: 'Westring 10, 59320 Ennigerloh',
    hours: H('mo-fr 08:00-17:00; sa 08:00-12:00'), source_url: p('entsorgungspunkt-ennigerloh') }),
  L({ ...common, city: 'Everswinkel', site: 'rott', name: 'Recyclinghof Everswinkel', address: 'Rott 10, 48351 Everswinkel', hours: H('di 16:00-18:00; sa 08:00-12:00'), hours_note: close, source_url: p('recyclinghof-everswinkel') }),
  L({ ...common, city: 'Oelde', site: 'am-landhagen', name: 'Recyclinghof Oelde', address: 'Am Landhagen 45, 59302 Oelde', hours: H('mi 12:30-18:00; sa 08:00-12:00'), hours_note: close,
    notes: ['Telefon Recyclinghof (außerhalb der Öffnungszeiten): 02522 3629.'], source_url: p('recyclinghof-oelde') }),
  L({ ...common, city: 'Ostbevern', site: 'westbeverner-strasse', name: 'Recyclinghof Ostbevern', address: 'Westbeverner Straße 45, 48346 Ostbevern', hours: H('mi 16:30-18:30; sa 08:30-14:00'), hours_note: close, source_url: p('recyclinghof-ostbevern') }),
  L({ ...common, city: 'Sassenberg', site: 'lappenbrink', name: 'Recyclinghof Sassenberg', address: 'Lappenbrink 82 b, 48336 Sassenberg', hours: H('do 14:00-19:00'), rules: [R('sa 09:00-12:00', { nth: [-1] })],
    hours_note: 'Zusätzlich am letzten Samstag im Monat 09:00-12:00 Uhr. ' + close, source_url: p('recyclinghof-sassenberg') }),
  L({ ...common, city: 'Sendenhorst', site: 'am-mergelberg', name: 'Recyclinghof Sendenhorst', address: 'Am Mergelberg 7, 48324 Sendenhorst', hours: H('mi 16:00-18:00; sa 10:00-13:00'), hours_note: close, source_url: p('recyclinghof-sendenhorst') }),
  L({ ...common, city: 'Sendenhorst', district: 'Albersloh', site: 'albersloh', name: 'Recyclinghof Albersloh', address: 'Buschkamp 18a, 48324 Sendenhorst', hours: H('di 16:00-18:00; sa 11:00-13:00'), hours_note: close, source_url: p('recyclinghof-albersloh') }),
  L({ ...common, city: 'Telgte', site: 'lise-meitner-strasse', name: 'Recyclinghof Telgte', address: 'Lise-Meitner-Straße 19, 48291 Telgte', hours: H('mi 15:00-18:00; fr 15:00-18:00; sa 08:00-12:00'), hours_note: close, source_url: p('recyclinghof-telgte') }),
  L({ ...common, city: 'Wadersloh', site: 'centraliapark', name: 'Recyclinghof Wadersloh', address: 'Centraliapark 10, 59329 Wadersloh', hours: H('di 13:00-18:00; do 13:00-18:00; sa 08:00-14:00'), hours_note: close, source_url: p('recyclinghof-wadersloh') }),
  L({ ...common, city: 'Warendorf', site: 'neuwarendorf', name: 'Wertstoffhof Warendorf', operator: 'Stadt Warendorf', phone: '02581 54-6666', payment: undefined,
    address: 'Neuwarendorf 113, 48231 Warendorf', hours: H('mi 14:00-17:00; fr 13:00-16:00; sa 09:00-13:00'),
    hours_note: 'Geschlossen an Feiertagen, Karsamstag und in der Woche zwischen Weihnachten und Neujahr.',
    exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2026-12-30': 0, '2027-01-01': 0 }), exceptions_source_url: p('wertstoffhof-warendorf'),
    source_url: p('wertstoffhof-warendorf') }),
].map((r) => { if (r.payment === undefined) delete r.payment; return r; });
