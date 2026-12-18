import { H, L } from '../lib.mjs';
// Stadt Weiden i.d.OPf.: two Wertstoffhöfe of the Stadt Weiden, from the city's AWIDO Abfall-App web version
// (embedded on weiden.de/umwelt/abfall-und-entsorgung/wertstoffsammelstellen). Hours "ab 01.04.2026", ganzjährig.
const src = 'https://portal.awido.de/Customer/weiden/v3/Recycling.aspx';
const common = { kreis: '09363', city: 'Weiden i.d.OPf.', operator: 'Stadt Weiden', phone: '0961 3901912', appointment: 'none', source_url: src, checked_at: '2026-12-16' };
export default [
  L({ ...common, site: 'ost', name: 'Wertstoffhof Ost', address: 'Vohenstraußer Straße 12, Weiden i.d.OPf.',
    hours: H('di,mi,fr 08:00-12:30,13:15-16:00; do 09:00-12:30,13:15-18:00; sa 08:00-13:30'),
    limits: 'Bauschutt bis 0,25 m³, Gartenabfälle bis 1 m³; Elektrokleingeräte bis 25 cm Kantenlänge.',
    notes: ['Angenommen: Altpapier, Kartonagen, Hohlglas, Gelber Sack, Alttextilien, Elektrokleingeräte, Autobatterien, Batterien und Akkus, Bauschutt, CDs, Gartenabfälle, Korken, Schrott, Speiseöle/-fette, Tinten- und Tonerkartuschen.', 'Elektrokleingeräte, Batterien und Akkus auf den Annahmetisch legen bzw. dem Personal übergeben.'],
    lat: 49.678491, lng: 12.179452 }),
  L({ ...common, site: 'west', name: 'Wertstoffhof West', address: 'Pressather Straße (nach Dehner), Weiden i.d.OPf.',
    hours: H('di,do,fr 08:00-12:30,13:15-16:00; mi 09:00-12:30,13:15-18:00; sa 08:00-13:30'),
    limits: 'Elektrokleingeräte bis 25 cm Kantenlänge.',
    notes: ['Angenommen: Altpapier, Kartonagen, Hohlglas, Gelber Sack, Alttextilien, Altschuhe, Aluminium, Elektrokleingeräte, Haushaltsbatterien.', 'Keine Akkus und keine Geräte mit Akku (dafür Wertstoffhof Ost).'],
    lat: 49.686783, lng: 12.128075 }),
];
