import { H, L, X, A } from '../lib.mjs';
// Rheingau-Taunus-Kreis (06439). The EAW (Eigenbetrieb Abfallwirtschaft Rheingau-Taunus-Kreis) runs all eight Wertstoffhöfe.
const base = 'https://www.eaw-rheingau-taunus.de/standorte/wertstoffhoefe/';
const feesUrl = 'https://www.eaw-rheingau-taunus.de/abfallsammlung/entgelte-und-gebuehren-wertstoffhoefe';
const op = 'EAW – Eigenbetrieb Abfallwirtschaft Rheingau-Taunus-Kreis';
const fees = [
  { item: 'Grünschnitt, Gartenabfälle privat bis 1 m³', price: 'kostenfrei; jeder weitere m³ 20,00 €' },
  { item: 'Renovierungsabfälle (Teppichboden, Fußboden, Matratzen u. Ä., max. 3 m³)', price: '5,60 € bis 0,1 m³; 56,00 € bis 1 m³' },
  { item: 'Bauschutt-Kleinmengen (max. 1 m³ pro Tag, kein Erdaushub)', price: '5,20 € bis 0,1 m³; 52,00 € bis 1 m³' },
  { item: 'Holz unbehandelt, behandelt oder kontaminiert (max. 3 m³)', price: '4,60 € bis 0,1 m³; 46,00 € bis 1 m³' },
  { item: 'Reifen bis 0,8 m / bis 1,2 m / über 1,2 m Durchmesser', price: '9,50 € / 16,00 € / 32,00 € pro Stück' },
  { item: 'Bleiakkumulatoren (Kfz-Batterien)', price: '12 € pro Stück' },
  { item: 'Batterien, CDs/DVDs, Elektrokleingeräte, Lampen, Metall, Glas, Korken, Papier, Pappe', price: 'kostenlos' },
];
const acc = (x = {}) => A({ batterijen: 'kostenlos', cd: 'kostenlos', elektrisch: 'kostenlos (Kleingeräte)', lampen: 'kostenlos', metaal: 'kostenlos', glas: 'kostenlos', kurk: 'kostenlos', papier: 'kostenlos', cartridges: 'kostenlos',
  puin: '5,20 € bis 0,1 m³ bis 52,00 € bis 1 m³ (max. 1 m³ pro Tag, kein Erdaushub)', 'bouw-sloopafval': '5,60 € bis 0,1 m³ bis 56,00 € bis 1 m³ (max. 3 m³ pro Tag)',
  hout: '4,60 € bis 0,1 m³ bis 46,00 € bis 1 m³ (max. 3 m³ pro Tag)', 'c-hout': '4,60 € bis 0,1 m³ bis 46,00 € bis 1 m³ (max. 3 m³ pro Tag)', banden: '9,50 € pro Stück bis 0,8 m Durchmesser', ...x });
const garden = { tuinafval: 'privat bis 1 m³ kostenfrei, jeder weitere m³ 20,00 €', textiel: 'kostenlos' };
const big = { 'koel-vries': 'kostenlos', frituurvet: 'kostenlos' };
const W = (slug, o) => L({ not_accepted: ['restafval', 'grond'], limits: 'Bauschutt max. 1 m³ pro Tag; Baustellenabfall und Holz max. 3 m³ pro Anlieferung.', none: ['access', 'holidays', 'exceptions'], checked_at: '2026-12-18', kreis: '06439', operator: op, appointment: 'none', phone: '06124/510 -495', payment: 'Nur bargeldlos',
  fees, fees_source_url: feesUrl, hours_note: 'Kurzfristige Änderungen der Öffnungszeiten auf der EAW-Startseite.',
  notes: ['Hausmüll wird nicht angenommen.', ...(o.notes || [])], source_url: base + slug, ...o, ...(o.notes ? { notes: ['Hausmüll wird nicht angenommen.', ...o.notes] } : {}) });
export default [
  W('wertstoffhof-idstein-1', { city: 'Idstein', site: 'l3023', name: 'Wertstoffhof Idstein', accepts: acc({ ...garden, ...big, boomstronken: '2,40 € bis 0,1 m³ bis 24,00 € bis 1 m³' }), address: 'L 3023 Richtung Heftrich, Idstein',
    hours: H('mo,di,mi,fr 07:30-16:00; do 10:00-18:00; sa 08:00-16:00'), notes: ['Auch Elektrogroß- und Kühlgeräte, Altfette/Speiseöle.'] }),
  W('wertstoffhof-aarbergen-kettenbach-3', { city: 'Aarbergen', district: 'Kettenbach', site: 'kettenbach', name: 'Wertstoffhof Aarbergen-Kettenbach', accepts: acc(),
    address: 'Nähe Kaolingrube, Aarbergen-Kettenbach', hours: H('mi 13:00-17:00; sa 09:00-13:00') }),
  W('wertstoffhof-niedernhausen-4', { city: 'Niedernhausen', site: 'zum-hammergrund', name: 'Wertstoffhof Niedernhausen', accepts: acc(garden),
    address: 'Zum Hammergrund 11 (neben dem Bauhof), Niedernhausen', hours: H('mi 15:00-18:30; fr 14:00-18:00; sa 09:00-16:00') }),
  W('wertstoffhof-taunusstein-orlen-5', { city: 'Taunusstein', district: 'Orlen', site: 'orlen', name: 'Wertstoffhof Taunusstein-Orlen', accepts: acc({ ...garden, ...big, asbest: '35,00 € pro 0,1 m³ (max. 0,5 m³, staubdicht verpackt)', mineralwolle: '15,00 € je 80-l-Sack (max. 1 m³, fest verschlossene PE-Säcke)' }),
    address: 'Auf dem Wachköppel, Hühnerstraße (B 417), Taunusstein-Orlen', hours: H('mo,mi,do,fr 07:30-16:00; di 10:00-18:00; sa 08:00-16:00'),
    notes: ['Auch Elektrogroß- und Kühlgeräte, Altfette/Speiseöle. Asbest-Kleinmengen (max. 0,5 m³, staubdicht verpackt) nur hier: 35,00 € pro 0,1 m³.'] }),
  W('wertstoffhof-eltville-6', { city: 'Eltville am Rhein', site: 'wiesweg', name: 'Wertstoffhof Eltville', accepts: acc({ ...garden, ...big }),
    address: 'Wiesweg, neben dem Bauhof (Nähe Schulzentrum), Eltville', hours: H('mo,di,do,fr 15:00-18:00; mi 10:00-18:00; sa 09:00-16:00') }),
  W('wertstoffhof-geisenheim-7', { city: 'Geisenheim', site: 'neuer-friedhof', name: 'Wertstoffhof Geisenheim', accepts: acc(garden), payment: 'Nur Barzahlung',
    address: 'Am Neuen Friedhof, Geisenheim', hours: H('di 09:00-12:30; do 13:00-17:00; sa 09:00-13:00') }),
  W('wertstoffhof-lorch-8', { city: 'Lorch', site: 'wispertal', name: 'Wertstoffhof Lorch', accepts: acc(garden), exceptions: X({ '2026-12-19': 0 }), exceptions_source_url: 'https://www.eaw-rheingau-taunus.de/der-eaw/presse-und-infos/eaw-wertstoffhof-in-lorch-bleibt-am-19-12-2026-ges-210',
    address: 'Gewerbepark Wispertal, Lorch', hours: H('di,do 14:00-18:00; sa 09:00-13:00') }),
  W('wertstoffhof-oestrich-winkel-9', { city: 'Oestrich-Winkel', district: 'Oestrich', site: 'im-gottestal', name: 'Wertstoffhof Oestrich-Winkel', accepts: acc(garden), payment: 'Nur Barzahlung',
    address: 'Im Gottestal, Oestrich-Winkel', hours: H('di 13:00-17:00; do 09:00-12:30; sa 09:00-13:00') }),
];
