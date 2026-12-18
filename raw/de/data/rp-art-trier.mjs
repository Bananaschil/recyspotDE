import { H, L, X, A } from '../lib.mjs';
const xmas = X({ '2026-12-24': 0, '2026-12-31': '12:00' });
const artBase = { glas: 'kostenlos', hout: '', 'c-hout': '', textiel: '', papier: '', banden: '3,50 € ohne, 7,00 € mit Felge (Pkw)', asbest: 'nur privat, staubdicht in Big-Bags', batterijen: '', puin: '',
  'bouw-sloopafval': '', cd: '', dakleer: '', mineralwolle: '', cartridges: '', elektrisch: '', vlakglas: '', gft: 'in Biotüten', pmd: 'Gelbe Säcke', kurk: '', lampen: '', metaal: '', kca: '', restafval: '', 'grof-restafval': '', tuinafval: '', altolie: 'max. 10 l' };
const artAcc = (drop = [], x = {}) => A(Object.fromEntries(Object.entries({ ...artBase, ...x }).filter(([k]) => !drop.includes(k))));
// Zweckverband Abfallwirtschaft Region Trier (A.R.T.): Trier, Trier-Saarburg, Bernkastel-Wittlich, Vulkaneifel, Eifelkreis Bitburg-Prüm.
const OP = 'Zweckverband Abfallwirtschaft Region Trier (A.R.T.)';
const src = (p) => `https://www.art-trier.de/standort/${p}`;
const fee = (p) => `https://www.art-trier.de/anlieferungsgebuehren/${p}`;
const base = (p) => ({ exceptions: xmas, exceptions_source_url: src(p), checked_at: '2026-12-18', operator: OP, appointment: 'none', phone: '0651 9491 414', source_url: src(p), fees_source_url: fee(p), fees: [{ item: 'Anlieferungen', price: 'je nach Abfallart, siehe Anlieferungsgebühren' }] });
const evzNote = 'Annahme u. a. von Sperrabfall, Restabfall, Bauschutt, Baustellenabfällen, Altholz, Grüngut, Elektrogeräten, Metallen, Altpapier, Altglas, Altreifen und Asbest (Big-Bags).';
export default [
  L({
    ...base('wh-trier'), kreis: '07211', city: 'Trier', district: 'Trier-Nord', site: 'metternichstrasse', name: 'Wertstoffhof Trier', accepts: artAcc([], { 'bouw-sloopafval': 'max. 5 m³', puin: 'max. 1 m³', vlakglas: 'max. 1 m³' }),
    address: 'Metternichstraße 35, 54292 Trier', hours: H('mo-sa 08:00-16:00'), hazardous: true,
    limits: 'Bauschutt, Altfenster, Flachglas, Dachpappe und Dämmmaterial je max. 1 m³; Baustellenabfälle max. 5 m³.',
    notes: ['Annahme u. a. von Sperrabfall, Restabfall, Bauschutt, Altholz, Grüngut, Elektrogeräten, Metallen, Gelben Säcken, Altreifen, Gasflaschen und Problemabfällen aus Privathaushalten.'],
    lat: 49.769579, lng: 6.674278,
  }),
  L({
    ...base('evz-mertesdorf'), kreis: '07235', city: 'Mertesdorf', site: 'evz', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Mertesdorf', accepts: artAcc([], { grond: '', boomstronken: '', piepschuim: 'Baustyropor max. 0,5 m³', banden: 'max. 10 Stück', batterijen: 'max. 50 Stück', lampen: 'max. 20 Leuchtstoffröhren' }),
    address: 'Unter dem Galdberg 1, 54318 Mertesdorf', hours: H('mo-sa 08:00-16:00'), hazardous: true,
    hours_note: 'Samstags keine Anlieferung gewerblicher Abfälle zur Deponierung.',
    limits: 'Altöl max. 10 l; Altreifen max. 10 Stück; Batterien max. 50 Stück; Leuchtstoffröhren max. 20 Stück.',
    notes: [evzNote, 'Annahme von Problemabfällen.'], lat: 49.773728, lng: 6.759577,
  }),
  L({
    ...base('wh-wittlich'), kreis: '07231', city: 'Wittlich', site: 'otto-hahn-strasse', name: 'Wertstoffhof Wittlich', accepts: artAcc(),
    address: 'Otto-Hahn-Straße 35 a, 54516 Wittlich', hours: H('di-sa 08:00-16:00'), hazardous: true,
    hours_note: 'Problemabfälle aus Privathaushalten nur donnerstags und samstags 08:00-16:00 Uhr.',
    notes: ['Annahme u. a. von Sperrabfall, Restabfall, Elektrogeräten, Metallen und Problemabfällen.'], lat: 49.985811, lng: 6.917788,
  }),
  L({
    ...base('evz-sehlem'), kreis: '07231', city: 'Sehlem', site: 'evz', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Sehlem', accepts: artAcc([], { grond: '', piepschuim: 'Baustyropor max. 0,5 m³', banden: 'max. 10 Stück', vlakglas: 'nur aus privaten Haushalten' }),
    address: 'Am Orschbach 1, 54518 Sehlem', hours: H('mo-sa 08:00-16:00'), hazardous: true,
    hours_note: 'Problemabfälle nur mittwochs 08:00-16:00 Uhr. Samstags keine Anlieferung gewerblicher Abfälle zur Deponierung.',
    notes: [evzNote], lat: 49.88893, lng: 6.834911,
  }),
  L({
    ...base('evz-walsdorf'), kreis: '07233', city: 'Walsdorf', site: 'evz', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Walsdorf', accepts: artAcc(['glas', 'gft', 'tuinafval'], { puin: 'max. 1.000 kg', 'bouw-sloopafval': 'kleine haushaltsübliche Mengen', piepschuim: 'Baustyropor max. 0,5 m³', dakleer: 'nicht teerhaltig', mineralwolle: 'in Big Bags' }), not_accepted: ['tuinafval'],
    address: 'Im Hirschstück 7, 54578 Walsdorf', hours: H('mo-sa 08:00-16:00'), hazardous: true,
    hours_note: 'Problemabfälle nur am ersten Donnerstag im Monat 09:00-15:00 Uhr (bei Feiertag am folgenden Donnerstag). Altöl auch außerhalb dieser Tage.',
    notes: ['Keine Annahme von Grünabfall.', 'Baustellenabfälle nur in kleinen haushaltsüblichen Mengen nach Absprache.'], lat: 50.286606, lng: 6.70715,
  }),
  L({
    ...base('evz-rittersdorf'), kreis: '07232', city: 'Rittersdorf', district: 'Bildchen', site: 'evz', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Rittersdorf', accepts: artAcc([], { grond: '', gips: 'mit Baustellenabfällen', piepschuim: 'Baustyropor max. 0,5 m³', tuinafval: 'max. 2 m³ je Öffnungstag', metaal: 'keine Gasflaschen' }),
    address: 'An der L 9, Ortsteil Bildchen, 54636 Rittersdorf', hours: H('di-sa 08:00-16:00'), hazardous: true,
    hours_note: 'Problemabfälle (auch Altöl, max. 10 l) nur dienstags 08:00-16:00 Uhr.',
    notes: ['Annahme u. a. von Sperrabfall, Restabfall und Problemabfällen.'], lat: 49.990488, lng: 6.468759,
  }),
];
