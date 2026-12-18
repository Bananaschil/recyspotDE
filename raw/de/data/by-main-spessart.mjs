import { H, L, A } from '../lib.mjs';
// Landkreis Main-Spessart: 15 Wertstoffhöfe des Landkreises (Abfallwirtschaft LRA Main-Spessart).
// Source: Abfallratgeber Main-Spessart (Stand 12/2026), Seite "Wertstoffhöfe im Landkreis Main-Spessart".
const src = 'https://www.main-spessart.de/media/www.main-spessart.de/org/med_335/22970_abfallratgeber_lramsp_12-2026.pdf';
const WINTER = { wintertime: true, offset_days: 0 };
const SEASON_VERIFY = '[quelle] Abfallratgeber 12/2026 und Abfallkalender 2026 nennen Sommer-/Winterzeit ohne Datum; Wechsel mit der Zeitumstellung angenommen.';
const ACC = {
  frituurvet: 'Altfett', hout: 'Altholz (Innenbereich)', papier: 'Papier, Pappe, Kartonagen', cd: 'CDs, DVDs', cartridges: 'Druckerpatronen', elektrisch: 'haushaltsübliche Geräte, kostenlos',
  tuinafval: 'nicht sperrige Garten- und Grünabfälle, € 2,50 je 100 Liter (an vielen Höfen)', metaal: 'Metallschrott', piepschuim: 'Styroporverpackungen', glas: '', pmd: 'Gelbe Säcke, Kunststoff- und Metallverpackungen',
};
const NA = ['puin', 'bouw-sloopafval', 'batterijen', 'lampen', 'zonnepanelen', 'kca', 'restafval', 'gft'];
const common = {
  accepts: A(ACC), not_accepted: [...NA, 'c-hout'], accepts_source_url: src, phone: '09353 793-1777',
  access: 'Nur Abfälle aus Privathaushalten; keine gewerblichen Abfälle.', none: ['limits', 'payment', 'exceptions', 'holidays'],
  checked_at: '2026-12-18', kreis: '09677', operator: 'Landratsamt Main-Spessart (Abfallwirtschaft)', appointment: 'none',
  fees: [
    { item: 'Garten- und Grünabfälle (nicht sperrig, z. B. Rasen- und Heckenschnitt, Laub)', price: '€ 2,50 je 100 Liter (nach Volumen geschätzt)' },
    { item: 'Gelbe Säcke und Papier/Pappe/Kartonagen in haushaltsüblichen Mengen', price: 'kostenlos' },
  ],
  fees_source_url: src,
  notes: [
    'Angenommen: Altfett, Altholz, Papier/Pappe/Kartonagen, CDs/DVDs, Druckerpatronen, Elektrogeräte, nicht sperrige Grünabfälle, Metallschrott, Styroporverpackungen, Glas-, Kunststoff- und Metallverpackungen.',
    'Nicht angenommen: Bauschutt, Baustellenabfälle, Dämmstoffe, Batterien, Gasentladungslampen, Nachtspeicheröfen, PV-Module, Problemabfälle, Restabfall.',
    'Keine Annahme von gewerblichen Abfällen.',
  ],
  source_url: src,
};
const r = (city, site, address, hours, extra = {}) => L({ ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours), ...extra });
const seasonal = (summer, winter) => ({
  hours: H(summer), alt_hours: [{ label: 'Winterzeit', hours: H(winter), period: WINTER }], verify: SEASON_VERIFY,
});
export default [
  r('Arnstein', 'am-alten-schwimmbad', 'Am alten Schwimmbad 8, Arnstein', 'mi,fr 15:00-17:00; sa 10:00-12:00'),
  r('Burgsinn', 'bauhof', 'Bahnhofstraße 3, Bauhof, Burgsinn', 'sa 09:00-12:00', {
    hours_note: 'Grüngut wird nur samstags von 12:15 bis 13:30 Uhr angenommen.',
    notes: [...common.notes, 'Kein Altholz in Burgsinn.'], accepts: A(Object.fromEntries(Object.entries(ACC).filter(([k]) => k !== 'hout'))), not_accepted: [...NA, 'hout', 'c-hout'],
  }),
  r('Esselbach', 'am-trieb', 'Am Trieb, neben der Bauschuttdeponie, Esselbach', '', seasonal('mo,fr 17:00-18:00; sa 09:00-13:00', 'sa 09:00-12:00')),
  r('Eußenheim', 'aschfeld', 'Ostertalstraße, auf der Bauschuttdeponie, Eußenheim-Aschfeld', '', {
    district: 'Aschfeld', name: 'Wertstoffhof Eußenheim-Aschfeld',
    ...seasonal('di,fr 15:00-18:00; sa 09:00-12:00', 'di,fr 14:00-17:00; sa 09:00-12:00'),
    verify: '[quelle] Sommer-/Winterzeit ohne Datum (Ratgeber 12/2026, Gemeinde Eußenheim), Zeitumstellung angenommen; Adresse laut Landkreis "Ostertalstraße", laut Gemeinde (https://www.eussenheim.de/seite/de/gemeinde/536/-/Bauschuttentsorgung.html) "Am Ibig".',
  }),
  r('Frammersbach', 'gewerbestrasse', 'Gewerbestraße 45, Frammersbach', '', seasonal('mi 14:00-17:00; sa 10:00-13:00', 'mi 13:00-16:00; sa 10:00-13:00')),
  r('Gemünden a. Main', 'am-schutzhafen', 'Am Schutzhafen 2, Gemünden', 'mi,fr 14:00-16:00; sa 10:00-13:00', { name: 'Wertstoffhof Gemünden' }),
  r('Karlstadt', 'abfallwirtschaftszentrum', 'Am Hammersteig 7a, 97753 Karlstadt', 'mo-fr 09:00-12:00,14:00-16:30', {
    name: 'Wertstoffhof Karlstadt am Abfallwirtschaftszentrum', phone: '09353/793-1777', hazardous: true,
    hours_note: 'Letzte Annahme 16:15 Uhr. Zusätzlich an einem Samstag im Monat 9:00 bis 12:00 Uhr (Termine online, in der Abfall-App oder bei der Abfallberatung).',
    notes: [...common.notes, 'Stationäre Sammelstelle für Problemabfälle am Abfallwirtschaftszentrum.', 'Altholz aus dem Außenbereich nur in Karlstadt und Marktheidenfeld.'],
    accepts: A({ ...ACC, 'c-hout': 'Altholz aus dem Außenbereich', kca: 'stationäre Problemabfall-Sammelstelle' }), not_accepted: NA.filter((k) => k !== 'kca'),
  }),
  r('Kreuzwertheim', 'im-furt', 'Im Furt, Kreuzwertheim', 'di,sa 10:00-12:00; do 15:00-17:00'),
  r('Lohr a. Main', 'bauhof', 'Wombacher Straße 3, Bauhof, Lohr', 'do 17:00-19:00; sa 09:00-12:00', { name: 'Wertstoffhof Lohr' }),
  r('Marktheidenfeld', 'eichenfuerst', 'Bauschuttdeponie Eichenfürst, Marktheidenfeld', 'mo,fr,sa 09:00-12:00; di 13:00-15:00', {
    district: 'Eichenfürst', notes: [...common.notes, 'Altholz aus dem Außenbereich nur in Karlstadt und Marktheidenfeld.'],
    accepts: A({ ...ACC, 'c-hout': 'Altholz aus dem Außenbereich' }), not_accepted: NA,
  }),
  r('Partenstein', 'am-lindenbrunnen', 'Am Lindenbrunnen 15, Partenstein', 'fr 10:00-12:00; sa 10:00-12:30'),
  r('Rieneck', 'bauhof', 'Am Bauhof 1, Bauhof, Rieneck', 'sa 09:00-12:00'),
  r('Steinfeld', 'bauhof', 'Waldzeller Straße 22, Bauhof, Steinfeld', 'mo 16:30-18:00'),
  r('Urspringen', 'am-mehlenweg', 'Am Mehlenweg, Urspringen', 'sa 09:00-11:00'),
  r('Zellingen', 'oberbachring', 'Oberbachring 1, Zellingen', 'mi 17:00-19:00; sa 09:00-13:00'),
];
