import { H, L } from '../lib.mjs';
// Kreiswerke Schmalkalden-Meiningen GmbH (KWSM): four Wertstoffhöfe of the Landkreis (run together with the Kommunen).
const src = 'https://www.kwsm.de/service/buergerinformationen/wertstoffhoefe/';
const common = {
  kreis: '16066', operator: 'Kreiswerke Schmalkalden-Meiningen GmbH', appointment: 'none',
  fees: [{ item: 'Haushaltsschrott, Elektrogeräte (inkl. Kühlgeräte bis 400 l), Leichtverpackungen, Hohlglas, Papier/Pappe, PUR-Schaumdosen, Speisefette, CDs/DVDs, Batterien, Tonerkartuschen, Leuchtstoffröhren/Energiesparlampen/LEDs', price: 'kostenlos' }],
  fees_source_url: src,
  notes: ['Für Sperrmüll-Selbstanlieferung gelten besondere Vorgaben (Anlieferschein).', 'Keine Kfz-Starterbatterien oder andere Bleibatterien.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Meiningen', site: 'tongraben', name: 'Wertstoffhof Meiningen', address: '5. Tongraben 1, 98617 Meiningen', hours: H('mo-fr 07:00-16:30') }),
  L({ ...common, city: 'Schmalkalden', site: 'asbacher-strasse', name: 'Wertstoffhof Schmalkalden', address: 'An der Asbacher Straße 16, 98574 Schmalkalden', hours: H('di,mi,fr 10:00-14:00; do 14:00-18:00') }),
  L({ ...common, city: 'Zella-Mehlis', site: 'heinrich-ehrhardt-strasse', name: 'Wertstoffhof Zella-Mehlis', address: 'Heinrich-Ehrhardt-Straße 82c, 98544 Zella-Mehlis',
    hours: H('di 09:00-16:00; mi,do 13:00-16:00; fr 13:00-18:00'),
    alt_hours: [{ label: 'April bis Oktober (mit Samstagsöffnung)', hours: H('di 09:00-16:00; mi,do 13:00-16:00; fr 13:00-18:00; sa 10:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
  L({ ...common, city: 'Kaltennordheim', site: 'in-der-aue', name: 'Wertstoffhof Kaltennordheim', address: 'In der Aue 20, 36452 Kaltennordheim', hours: H('di,do 08:00-12:00; mi,fr 14:00-18:00') }),
];
