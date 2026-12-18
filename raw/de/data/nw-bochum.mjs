import { H, X, L, A } from '../lib.mjs';
const src = 'https://www.usb-bochum.de/info/wertstoffhofe/';
const common = {
  kreis: '05911', city: 'Bochum', operator: 'USB Bochum GmbH', appointment: 'none',
  hours: H('mo-fr 07:30-20:00; sa 07:30-15:30'),
  hours_note: 'Anlieferungen können vor Ende der Öffnungszeit abgewiesen werden, wenn das Gelände bis zur Schließung nicht mehr verlassen werden kann.',
  access: 'Für Bochumer Bürgerinnen und Bürger; verwertbare Abfälle in haushaltsüblichen Mengen.',
  fees: [{ item: 'Wertstoffe, Altholz (unbehandelt), Papier, Glas, Grünabfälle, Pkw-Reifen, Elektrogeräte (bis 5 Stück), Metalle (bis ca. 2 m³)', price: 'kostenlos' }],
  fees_source_url: src,
  limits: 'Haushaltsübliche Mengen bis etwa 2 m³; bis zu 5 Elektro-Altgeräte.',
  phone: '0800 3336288',
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), exceptions_source_url: src,
  source_url: src, accepts_source_url: src, none: ['payment', 'holidays'], checked_at: '2026-12-18',
};
const base = { hout: 'unbehandelt, kostenlos', papier: 'kostenlos', banden: 'nur Pkw-Reifen, kostenlos', textiel: 'kostenlos', cd: 'kostenlos', elektrisch: 'bis 5 Geräte, kostenlos', glas: 'kein Fenster-, Spiegel- oder Kristallglas', tuinafval: 'kostenlos', kurk: 'kostenlos', 'koel-vries': 'kostenlos', pmd: 'kostenlos', lampen: 'Leuchtstofflampen, kostenlos', metaal: 'kostenlos', piepschuim: 'aus Verpackungen, kostenlos' };
const small = { 'grof-restafval': 'kleine Mengen bis 2 m³, Kantenlänge max. 1 m' };
const onlyHav = ['puin', 'bouw-sloopafval', 'restafval', 'c-hout'];
const acc = (extra, not) => ({ accepts: A({ ...base, ...extra }), not_accepted: not });
const walk = 'Gelände darf nicht befahren werden; Abfälle auf Karren umladen.';
const sperr = 'Sperrmüll in kleinen Mengen bis 2 m³, Kantenlänge max. 1 m.';
const prob = 'Annahme von Problemabfällen.';
export default [
  L({ ...common, site: 'havkenscheider-strasse', district: 'Kornharpen', name: 'Wertstoffhof Havkenscheider Straße', address: 'Brelohstraße 70, 44803 Bochum', hazardous: true,
    ...acc({ 'grof-restafval': 'auch größere Mengen (mit Termin)', 'c-hout': 'behandelte Hölzer', puin: 'gebührenpflichtig', 'bouw-sloopafval': 'Baumischabfälle, gebührenpflichtig', restafval: 'Kleinmenge bis 0,07 m³ € 3,50', kca: 'Problemabfälle', elektrisch: 'bis 20 Geräte, kostenlos' }, []),
    fees: [...common.fees, { item: 'Hausmüll/Restmüll (Kleinmenge bis 0,07 m³)', price: '3,50 €' }, { item: 'Bauschutt, Baumischabfälle, behandeltes Holz', price: 'gebührenpflichtig (Preise unter 0800 3336288)' }],
    limits: 'Größere Mengen (ab 2 m³, Transporter oder Anhänger) nur mit Termin; bis 20 Elektro-Altgeräte.',
    appointment_note: 'Größere Mengen nur mit Termin (0800 3336288 oder online).', appointment_url: 'https://www.usb-bochum.de/service/termine-vereinbaren/#wertstoffhof',
    notes: [prob, 'Sperrmüll, Bauschutt, Baumischabfall und Restmüll nur hier. Fahrzeugwaage Mo-Fr 07:30-19:00, Sa 07:30-14:00 (mit Termin).'] }),
  L({ ...common, site: 'brandwacht', name: 'Wertstoffhof Brandwacht', address: 'Brandwacht 49, 44894 Bochum', hazardous: false, ...acc(small, [...onlyHav, 'kca']), notes: [walk, sperr, 'Keine Problemabfälle.'] }),
  L({ ...common, site: 'in-der-provitze', name: 'Wertstoffhof In der Provitze', address: 'In der Provitze 20, 44809 Bochum', hazardous: false, ...acc({}, [...onlyHav, 'kca', 'grof-restafval']), notes: [walk] }),
  L({ ...common, site: 'schattbachstrasse', name: 'Wertstoffhof Schattbachstraße', address: 'Schattbachstraße 80, 44803 Bochum', hazardous: false, ...acc({}, [...onlyHav, 'kca', 'grof-restafval']), notes: [walk] }),
  L({ ...common, site: 'am-sattelgut', name: 'Wertstoffhof Am Sattelgut', address: 'Am Sattelgut 132, 44879 Bochum', hazardous: true, ...acc({ ...small, kca: 'Problemabfälle' }, onlyHav), notes: [walk, sperr, prob] }),
  L({ ...common, site: 'bluecherstrasse', name: 'Wertstoffhof Blücherstraße', address: 'Blücherstraße 53, 44866 Bochum', hazardous: true, ...acc({ ...small, kca: 'Problemabfälle' }, onlyHav), notes: [walk, sperr, prob] }),
];
