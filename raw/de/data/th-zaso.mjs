import { A, H, L, R, X } from '../lib.mjs';
// Zweckverband Abfallwirtschaft Saale-Orla (ZASO): Saalfeld-Rudolstadt (16073) + Saale-Orla-Kreis (16075).
// Hours/operators from the ZASO location list (AWIDO, embedded on zaso-online.de), detail popups.
const src = 'https://www.zaso-online.de/entsorgungsanlagen/uebersicht';
const info = 'https://www.zaso-online.de/entsorgungsanlagen/wertstoffhoefe';
// Round 8: "Angenommen wird" from the AWIDO detail popups (client zaso); Übergabestellen (Kühlgeräte, PV-Module) and the
// closure on 02.01.2027 from the Abfallterminheft 2026; 2027 Schadstoffmobil dates on the Höfe from the AWIDO popups.
const AWIDO = 'https://awido.cubefour.de/Customer/zaso/v3/Recycling.aspx';
const HEFT = 'https://www.zaso-online.de/images/stories/Abfallterminheft/2026/Abfallterminheft_SLF-RU_2026_Web.pdf';
const BASE = {
  tuinafval: 'mit der gültigen grünen Grünschnittkarte, max. 10 m³ pro Jahr und Haushalt',
  'grof-restafval': 'mit der gültigen gelben Sperrmüllkarte, max. 2,5 m³ pro Anlieferung und 10 m³ pro Jahr und Haushalt',
  metaal: '', elektrisch: '', pmd: 'auch Verbundverpackungen (Tetrapacks)', glas: 'Verpackungsglas', piepschuim: 'Verpackungsstyropor',
  papier: 'auch Pappe', cd: '', lampen: 'Energiesparlampen', batterijen: '', gft: 'Nahrungs- und Küchenabfälle; Fallobst max. 10 l pro Anlieferung',
  frituurvet: 'über den Ölibehälter',
};
const UEB = { 'koel-vries': '', zonnepanelen: '' }; // Übergabestelle (all Höfe except Schmiedefeld)
const mobil = (dates, time) => ({ kca: `nur über das Schadstoffmobil auf dem Wertstoffhof, ${time} Uhr am ${dates}` });
const z = (extra = {}, no = []) => ({ accepts: A(Object.fromEntries(Object.entries({ ...BASE, ...extra }).filter(([, v]) => v !== undefined))), not_accepted: ['restafval', 'bouw-sloopafval', ...no], accepts_source_url: AWIDO,
  exceptions: X({ '2027-01-02': 0 }), exceptions_source_url: HEFT, none: ['payment', 'holidays'], checked_at: '2026-12-18' });
const common = {
  appointment: 'none',
  access: 'Kostenfreie Abgabe für Privathaushalte; Gewerbe nur Verpackungen, Papier/Pappe, Schrott, CDs/DVDs, Energiesparlampen, Batterien und Handys.',
  fees: [
    { item: 'Sperrmüll (mit gelber Sperrmüllkarte), Grünabfälle (mit grüner Grünschnittkarte), Altmetall, Elektrogeräte, Verpackungen, Papier/Pappe, CDs/DVDs, Energiesparlampen, Batterien, Handys', price: 'kostenlos (Privathaushalte)' },
  ],
  fees_source_url: info,
  limits: 'Sperrmüll max. 2,5 m³ pro Anlieferung und 10 m³ pro Jahr und Haushalt (gelbe Sperrmüllkarte); Grünabfälle max. 10 m³ pro Jahr und Haushalt (grüne Grünschnittkarte).',
  notes: ['Keine Annahme von Hausmüll, Bauabfällen und Schadstoffen; Hausmüll und Bauabfälle gegen Gebühr am ABZ Wiewärthe in Pößneck.', 'Gelbe Säcke erhältlich.'],
  source_url: src,
};
const noGreen = { ...common, fees: [{ item: 'Sperrmüll (mit gelber Sperrmüllkarte), Altmetall, Elektrogeräte, Verpackungen, Papier/Pappe, CDs/DVDs, Energiesparlampen, Batterien, Handys', price: 'kostenlos (Privathaushalte)' }], limits: 'Sperrmüll max. 2,5 m³ pro Anlieferung und 10 m³ pro Jahr und Haushalt (gelbe Sperrmüllkarte). Keine Grünabfallannahme.' };
export default [
  // Saalfeld-Rudolstadt
  L({ ...common, kreis: '16073', city: 'Saalfeld/Saale', site: 'industriestrasse', name: 'Wertstoffhof Saalfeld', operator: 'Zweckverband Abfallwirtschaft Saale-Orla (ZASO)',
    address: 'Industriestraße 3/5 (beim Kontor), 07318 Saalfeld/Saale', phone: '0172 3547063', lat: 50.658767, lng: 11.377972, ...z({ ...UEB, ...mobil('06.02., 03.04., 05.06., 07.08., 02.10. und 04.12.2027', '08:00–12:00') }),
    hours: H('mo,di,fr 09:00-17:00; do 09:00-18:00; sa 09:00-14:00') }),
  L({ ...common, kreis: '16073', city: 'Rudolstadt', district: 'Kirchhasel (Uhlstädt-Kirchhasel)', site: 'alt-saale', name: 'Wertstoffhof Rudolstadt', operator: 'Städtereinigung R. Ernst & Co. GmbH (im Auftrag des ZASO)',
    address: 'Alt Saale 10, 07407 Uhlstädt-Kirchhasel', phone: '03672 441-0', lat: 50.726095, lng: 11.374938, ...z({ ...UEB, ...mobil('13.02., 10.04., 12.06., 14.08., 09.10. und 11.12.2027', '08:00–12:00') }),
    hours: H('mo,mi,do 09:00-18:00; fr 08:00-17:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo,mi,do 09:00-18:00; fr 08:00-17:00; sa 08:00-15:00'), period: { from: '04-01', to: '10-31' } }] }),
  L({ ...common, kreis: '16073', city: 'Saalfeld/Saale', district: 'Schmiedefeld', site: 'schmiedefeld', name: 'Wertstoffhof Schmiedefeld', operator: 'Städtereinigung R. Ernst & Co. GmbH (im Auftrag des ZASO)',
    address: 'OT Schmiedefeld, Friedhofsweg 20, 07318 Saalfeld/Saale', phone: '03672 441-16', lat: 50.533375, lng: 11.210801,
    hours: H('di,mi 09:00-12:00,12:30-18:00'), rules: [R('sa 08:00-12:00,12:30-15:30', { nth: [1, 3] })],
    hours_note: 'Zusätzlich am 1. und 3. Samstag im Monat 08:00-12:00 und 12:30-15:30 Uhr.',
    ...z(mobil('06.03., 08.05., 03.07., 04.09. und 06.11.2027', '08:00–12:00'), ['koel-vries', 'zonnepanelen']) }),
  // Saale-Orla-Kreis
  L({ ...common, kreis: '16075', city: 'Pößneck', site: 'wiewaerthe', name: 'Wertstoffhof Pößneck', operator: 'Zweckverband Abfallwirtschaft Saale-Orla (ZASO)',
    address: 'Jenaer Straße 49, 07381 Pößneck', phone: '0172 3625493', lat: 50.710697, lng: 11.601583, ...z({ ...UEB, kca: 'an der stationären Schadstoffannahmestelle auf dem ABZ Wiewärthe (gleiches Gelände)' }),
    hours: H('mo-mi,fr 08:00-16:00; do 08:00-18:00; sa 08:00-13:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo-mi,fr 08:00-16:00; do 08:00-18:00; sa 08:00-15:00'), period: { from: '04-01', to: '10-31' } }],
    notes: ['Auf dem Gelände des Abfallbehandlungszentrums (ABZ) Wiewärthe: dort gegen Gebühr Hausmüll und Bauabfälle sowie stationäre Schadstoffannahme (Mo-Mi, Fr 08:00-16:00, Do 08:00-18:00).', 'Gelbe Säcke erhältlich.'] }),
  L({ ...common, kreis: '16075', city: 'Schleiz', site: 'industriestrasse', name: 'Wertstoffhof Schleiz', operator: 'Becker Umweltdienste Thüringen GmbH (im Auftrag des ZASO)',
    address: 'Industriestraße 13, 07907 Schleiz', phone: '03663 4135-0', lat: 50.552379, lng: 11.787562, ...z({ ...UEB, ...mobil('13.02., 10.04., 12.06., 14.08., 09.10. und 11.12.2027', '08:00–12:00') }),
    hours: H('mo 08:00-12:00,12:30-18:00; di-do 08:00-12:00,12:30-16:30; fr 08:00-12:00,12:30-16:00; sa 08:00-12:00'),
    alt_hours: [{ label: 'April bis Oktober', hours: H('mo 08:00-12:00,12:30-18:00; di-do 08:00-12:00,12:30-16:30; fr 08:00-12:00,12:30-16:00; sa 08:00-12:00,12:30-15:00'), period: { from: '04-01', to: '10-31' } }] }),
  L({ ...common, kreis: '16075', city: 'Neustadt an der Orla', district: 'Neunhofen', site: 'neunhofen', name: 'Wertstoffhof Neustadt', operator: 'Remondis Mitteldeutschland GmbH (im Auftrag des ZASO)',
    address: 'OT Neunhofen, Waldstraße 11, 07806 Neustadt an der Orla', phone: '036481 8477-10', lat: 50.729521, lng: 11.708492, ...z({ ...UEB, ...mobil('06.02., 03.04., 05.06., 07.08., 02.10. und 04.12.2027', '09:00–13:00') }),
    hours: H('mo 09:00-18:00; di 08:00-16:00; do 09:00-16:00; fr 08:00-15:00; sa 09:00-13:00') }),
  L({ ...noGreen, kreis: '16075', city: 'Bad Lobenstein', site: 'poststrasse', name: 'Wertstoffhof Bad Lobenstein', operator: 'Zweckverband Abfallwirtschaft Saale-Orla (ZASO)',
    address: 'Poststraße 39a, 07356 Bad Lobenstein', phone: '0173 3908217', lat: 50.46198, lng: 11.63247, ...z({ ...UEB, tuinafval: undefined, ...mobil('20.02., 17.04., 19.06., 21.08., 16.10. und 18.12.2027', '08:00–12:00') }, ['tuinafval']),
    hours: H('di,do 08:00-18:00; sa 08:00-12:00') }),
];
