import { H, X, L, R, A } from '../lib.mjs';
const src = 'https://www.wuerzburg.de/themen/umwelt-klima/abfall-und-stadtreinigung/unser-service/wertstoffhfe/informationen-zu-den-wertstoffhfen';
const ACC = {
  'grof-restafval': 'Sperrmüll, Möbel, Bettgestelle', hout: 'Möbelholz in haushaltsüblichen Mengen', elektrisch: 'inkl. Großgeräte, TV/Monitore', 'koel-vries': '', metaal: 'inkl. Autofelgen, Dosen, Aluminium',
  tapijt: 'PVC- und Teppichböden', matrassen: 'Matratzen und Federbetten', papier: 'haushaltsübliche Mengen', pmd: 'Gelbe Säcke', 'harde-kunststof': 'Hartplastik', piepschuim: 'nur sauberes weißes Styropor',
  vlakglas: '2 Scheiben ohne Rahmen', glas: 'Hohlglas', puin: 'mineralisch, bis 50 Liter pro Jahr kostenlos', textiel: 'Textilien, Schuhe', kca: 'Problemmüll, auch für Landkreisbürger', batterijen: 'auch Kfz-Batterien (max. 2)',
  lampen: 'Leuchtstoffröhren (max. 20), LED, Energiesparlampen', altolie: 'max. 10 Liter', banden: 'Pkw-Reifen € 2,50, mit Felge € 3,50 (max. 8)', restafval: '€ 3,50 pro 80-l-Sack',
};
const common = {
  kreis: '09663', city: 'Würzburg', operator: 'Die Stadtreiniger – Eigenbetrieb der Stadt Würzburg', appointment: 'none',
  access: 'Nur für Bürgerinnen und Bürger Würzburgs; Nachweis mitbringen (z. B. Personalausweis, ggf. Vollmacht). Problemmüll dürfen auch Bürger des Landkreises Würzburg anliefern.',
  fees: [
    { item: 'Sperrmüll, Wertstoffe, Problemmüll, Elektrogeräte (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Restmüll', price: '€ 3,50 pro Sack' },
    { item: 'Pkw-Reifen ohne/mit Felge (max. 8 Stück)', price: '€ 2,50 / € 3,50 pro Stück' },
    { item: 'Tür, Türzarge, Fenster, Fensterrahmen (je max. 1 Stück)', price: '€ 3,50 pro Stück' },
    { item: 'Bauschutt bis 50 Liter pro Jahr', price: 'kostenlos' },
  ],
  fees_source_url: src,
  limits: 'Haushaltsübliche Mengen. Fahrzeuge bis 3,5 t zul. Gesamtgewicht und max. 2,20 m Breite; größere Fahrzeuge vorher beim Kundenbüro anfragen (0931 37 44 44).',
  hazardous: true,
  phone: '0931 37 44 44',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: src,
  notes: ['Flüssigkeiten in dichten Gefäßen anliefern.'],
  accepts_source_url: src, none: ['payment', 'holidays'], checked_at: '2026-12-18',
  source_url: src,
};
export default [
  L({ ...common, site: 'gattingerstrasse', district: 'Würzburg-Ost', name: 'Wertstoffhof Gattingerstraße', address: 'Gattingerstr. 29, Würzburg',
    hours: H('mo-fr 09:00-17:00; sa 09:00-14:00'), notes: [...common.notes, 'Beim Gewerbegebiet WÜ-Ost, in der Zufahrt zum Müllheizkraftwerk.'],
    accepts: A(ACC), not_accepted: ['c-hout', 'tuinafval'] }),
  L({ ...common, site: 'edith-stein-strasse', district: 'Heuchelhof', name: 'Wertstoffhof Edith-Stein-Straße', address: 'Edith-Stein-Str. 7, Würzburg',
    hours: H('mi-fr 09:00-17:00; sa 09:00-14:00'), rules: [R('sa 09:00-17:00', { nth: [1], period: { from: '03-01', to: '11-30' }, label: 'März bis November' })],
    hours_note: 'März bis November am ersten Samstag im Monat 9:00–17:00 Uhr.',
    accepts: A({ ...ACC, tuinafval: 'Grüngut bis 1 m³ (Pkw-Anhänger) kostenlos' }), not_accepted: ['c-hout'] }),
];
