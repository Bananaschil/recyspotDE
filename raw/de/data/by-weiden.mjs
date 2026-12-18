import { A, H, L, X } from '../lib.mjs';
// Stadt Weiden i.d.OPf.: two Wertstoffhöfe of the Stadt Weiden, from the city's AWIDO Abfall-App web version
// (embedded on weiden.de/umwelt/abfall-und-entsorgung/wertstoffsammelstellen). Hours "ab 01.04.2026", ganzjährig.
// Round 8: accepted lists from the AWIDO detail popups; access/fees from the Abfallwirtschafts- und Gebührensatzung
// (Bringsystem, §§ 11-12: haushaltsübliche Mengen, only Überlassungsberechtigte; no separate fee);
// Christmas 2026 openings from the city news "Sauberer Jahreswechsel" (18.12.2026).
const src = 'https://portal.awido.de/Customer/weiden/v3/Recycling.aspx';
const common = {
  kreis: '09363', city: 'Weiden i.d.OPf.', operator: 'Stadt Weiden', phone: '0961 3901912', appointment: 'none', source_url: src,
  access: 'Nur für Überlassungsberechtigte aus dem Stadtgebiet Weiden (Privathaushalte), nur haushaltsübliche Mengen.',
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen', price: 'keine gesonderte Gebühr (über die Müllgebühr abgegolten)' }],
  fees_source_url: 'https://www.weiden.de/fileadmin/user_upload/A_Stadt-Rathaus-Buerger/A03_Rathaus/Stadtrecht/S283.pdf',
  // Open 19.12., 22.12., 23.12., 29.12., 30.12., 02.01. and from 05.01.; closed on the Di-Sa days in between.
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 }),
  exceptions_source_url: 'https://www.weiden.de/stadt/willkommen/aktuelles/sauberer-jahreswechsel',
  none: ['payment', 'holidays'],
  checked_at: '2026-12-18',
};
export default [
  L({ ...common, site: 'ost', name: 'Wertstoffhof Ost', address: 'Vohenstraußer Straße 12, Weiden i.d.OPf.',
    hours: H('di,mi,fr 08:00-12:30,13:15-16:00; do 09:00-12:30,13:15-18:00; sa 08:00-13:30'),
    accepts: A({
      papier: 'Altpapier und Kartonagen', glas: 'nur Hohlglas', pmd: '', textiel: '',
      elektrisch: 'nur Kleingeräte bis max. 25 cm Kantenlänge', batterijen: 'auch Autobatterien und Akkus; kostenlos in haushaltsüblichen Mengen',
      puin: 'bis 0,25 m³', cd: 'ohne Hülle', tuinafval: 'bis 1 m³', kurk: '', metaal: 'Schrott', frituurvet: '', cartridges: '',
    }),
    limits: 'Bauschutt bis 0,25 m³, Gartenabfälle bis 1 m³; Elektrokleingeräte bis 25 cm Kantenlänge; nur haushaltsübliche Mengen.',
    notes: ['Elektrokleingeräte, Batterien und Akkus auf den Annahmetisch legen bzw. dem Personal übergeben.', 'Auf dem Gelände nur Schrittgeschwindigkeit.'],
    lat: 49.678491, lng: 12.179452 }),
  L({ ...common, site: 'west', name: 'Wertstoffhof West', address: 'Pressather Straße (nach Dehner), Weiden i.d.OPf.',
    hours: H('di,do,fr 08:00-12:30,13:15-16:00; mi 09:00-12:30,13:15-18:00; sa 08:00-13:30'),
    accepts: A({
      papier: 'Altpapier und Kartonagen', glas: 'nur Hohlglas', pmd: '', textiel: 'Alttextilien und Altschuhe', metaal: 'Aluminium',
      elektrisch: 'nur Kleingeräte bis max. 25 cm Kantenlänge, keine Geräte mit Akku', batterijen: 'nur Haushaltsbatterien, keine Akkus',
    }),
    limits: 'Elektrokleingeräte bis 25 cm Kantenlänge; keine Akkus und keine Geräte mit Akku; nur haushaltsübliche Mengen.',
    notes: ['Akkus und Geräte mit Akku (z. B. Handys) zum Wertstoffhof Ost oder zu den Elektrogeräte-Sammelstellen bringen.'],
    lat: 49.686783, lng: 12.128075 }),
];
