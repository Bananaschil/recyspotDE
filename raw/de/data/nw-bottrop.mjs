import { H, L } from '../lib.mjs';
// Hours confirmed on the BEST Hof pages (read in the browser 2026-12-18; automated reading hits a JS security check).
const src = 'https://www.bottrop.de/vv/produkte/dezernat3/best/Recyclinghoefe_und_Containerdienste.php';
const common = { kreis: '05512', city: 'Bottrop', operator: 'Bottroper Entsorgung und Stadtreinigung AöR (BEST)', appointment: 'none', source_url: src, checked_at: '2026-12-18' };
export default [
  L({ ...common, site: 'donnerberg', source_url: 'https://www.best-bottrop.de/Donnerberg-2225374954.html', name: 'Recyclinghof Donnerberg', address: 'Südring 73, 46242 Bottrop', phone: '02041 7969-97',
    hours: H('mo-fr 08:00-12:00,12:45-16:00; sa 08:00-12:00'), hazardous: true,
    access: 'Annahme von allen Abfällen aus Privathaushalten und Gewerbebetrieben.',
    notes: ['Schadstoffannahme dienstags und samstags (außer am 1. Samstag im Monat).'],
    verify: '[blocked] https://www.best-bottrop.de/Donnerberg-2225374954.html (JS-Sicherheitsprüfung): Annahmeliste, Gebühren, Zahlung, Feiertage, Weihnachten/Neujahr fehlen; Stadtseite nennt nur Zeiten und Zugang.' }),
  L({ ...common, site: 'kirchhellen', source_url: 'https://www.best-bottrop.de/Kirchhellen-0410235254.html', district: 'Kirchhellen', name: 'Recyclinghof Kirchhellen', address: 'Raiffeisenstr. 2b, 46244 Bottrop',
    hours: H('mi 10:00-14:30,15:00-17:00; sa 08:30-13:30'), hazardous: true,
    access: 'Abfälle aus Privathaushalten in Kofferraummengen.',
    notes: ['Zufahrt über den Getränkemarkt.', 'Schadstoffe nur am 1. Samstag im Monat 10:00-13:30 Uhr.'],
    verify: '[blocked] https://www.best-bottrop.de/Kirchhellen-0410235254.html (JS-Sicherheitsprüfung): Annahmeliste, Gebühren, Zahlung, Feiertage, Weihnachten/Neujahr fehlen.' }),
];
