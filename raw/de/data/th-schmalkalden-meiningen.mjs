import { A, H, L, X } from '../lib.mjs';
// Kreiswerke Schmalkalden-Meiningen GmbH (KWSM): four Wertstoffhöfe of the Landkreis (run together with the Kommunen).
const src = 'https://www.kwsm.de/service/buergerinformationen/wertstoffhoefe/';
// Round 8: kostenfrei list from the Wertstoffhöfe page; holiday news of 18.12.2026 (Schmalkalden closed 24.12.–04.01.,
// all Höfe closed on gesetzliche Feiertage).
const XMAS = 'https://www.kwsm.de/wertstoffhof-schmalkalden-ueber-die-festtage-geschlossen-ersatzangebot-der-ssr-am-eichenrain/';
const common = {
  accepts: A({ metaal: 'Haushaltsschrott', elektrisch: '', 'koel-vries': 'bis 400 l Fassungsvermögen', pmd: 'Leichtverpackungen', glas: 'Hohlglas',
    papier: 'auch Pappe und Kartonagen', frituurvet: 'Speisefette aus Haushalten (Öli-Eimer)', cd: 'ohne Hüllen', batterijen: 'auch Akkus; keine Kfz-Starter- oder Bleibatterien',
    cartridges: 'Tonerpatronen, Kartuschen, Trommeleinheiten', lampen: 'Leuchtstoffröhren, Energiesparlampen, LEDs' }),
  phone: '03683 40910', limits: 'Kühlgeräte bis 400 l Fassungsvermögen; Sperrmüll-Selbstanlieferung nur mit vorab beantragtem Anlieferschein.',
  holidays: 'closed', exceptions: X({ '2026-12-25': 0, '2026-12-26': 0, '2027-01-01': 0 }), exceptions_source_url: XMAS,
  none: ['access', 'payment'], checked_at: '2026-12-18',
  kreis: '16066', operator: 'Kreiswerke Schmalkalden-Meiningen GmbH', appointment: 'none',
  fees: [{ item: 'Haushaltsschrott, Elektrogeräte (inkl. Kühlgeräte bis 400 l), Leichtverpackungen, Hohlglas, Papier/Pappe, PUR-Schaumdosen, Speisefette, CDs/DVDs, Batterien, Tonerkartuschen, Leuchtstoffröhren/Energiesparlampen/LEDs', price: 'kostenlos' }],
  fees_source_url: src,
  notes: ['Für Sperrmüll-Selbstanlieferung gelten besondere Vorgaben (Anlieferschein).', 'Keine Kfz-Starterbatterien oder andere Bleibatterien.'],
  source_url: src,
};
export default [
  L({ ...common, city: 'Meiningen', site: 'tongraben', name: 'Wertstoffhof Meiningen', address: '5. Tongraben 1, 98617 Meiningen', hours: H('mo-fr 07:00-16:30') }),
  L({ ...common, city: 'Schmalkalden', site: 'asbacher-strasse', name: 'Wertstoffhof Schmalkalden', address: 'An der Asbacher Straße 16, 98574 Schmalkalden', hours: H('di,mi,fr 10:00-14:00; do 14:00-18:00'),
    exceptions: X(Object.fromEntries(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-04'].map((d) => [d, 0]))),
    hours_note: 'Vom 24.12.2026 bis 04.01.2027 geschlossen; Wertstoffe in dieser Zeit ersatzweise auf dem Betriebshof der SSR Schmalkalden, Eichenrain 15.' }),
  L({ ...common, city: 'Zella-Mehlis', site: 'heinrich-ehrhardt-strasse', name: 'Wertstoffhof Zella-Mehlis', address: 'Heinrich-Ehrhardt-Straße 82c, 98544 Zella-Mehlis',
    hours: H('di 09:00-16:00; mi,do 13:00-16:00; fr 13:00-18:00'),
    alt_hours: [{ label: 'April bis Oktober (mit Samstagsöffnung)', hours: H('di 09:00-16:00; mi,do 13:00-16:00; fr 13:00-18:00; sa 10:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
  L({ ...common, city: 'Kaltennordheim', site: 'in-der-aue', name: 'Wertstoffhof Kaltennordheim', address: 'In der Aue 20, 36452 Kaltennordheim', hours: H('di,do 08:00-12:00; mi,fr 14:00-18:00') }),
];
