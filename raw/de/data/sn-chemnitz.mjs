import { A, H, L, X } from '../lib.mjs';
// Chemnitz: 5 Wertstoffhöfe of the ASR (Abfallentsorgungs- und Stadtreinigungsbetrieb der Stadt Chemnitz).
// Coordinates from the "Route planen" links on the source page.
const src = 'https://www.asr-chemnitz.de/leistungen/abfallentsorgung/wertstoffhoefe';
const common = {
  kreis: '14511', city: 'Chemnitz', operator: 'Abfallentsorgungs- und Stadtreinigungsbetrieb der Stadt Chemnitz (ASR)', appointment: 'none', phone: '0371 4095-777',
  hours: H('mo-di 08:00-18:00; mi 10:00-19:00; do-fr 08:00-18:00; sa 07:00-15:00'),
  limits: 'Annahme in haushaltsüblichen Mengen; Sperrabfall und sperrige Pflanzenabfälle je bis 2 m³ pro Anlieferung und Tag. Keine Bauabfälle und Restabfälle.',
  fees: [
    { item: 'Sperrabfall, Elektrogeräte, Metallschrott, Papier/Pappe, Glas, Textilien, Hartkunststoffe, Flachglas, Gerätebatterien (haushaltsübliche Mengen)', price: 'kostenlos' },
    { item: 'Pkw-Reifen ohne Felge', price: '€ 3,80 pro Stück' },
    { item: 'Pkw-Räder mit Felge', price: '€ 4,80 pro Stück' },
    { item: 'Grüngut-Sack 60 l', price: '€ 1,00 pro Sack' },
    { item: 'Demontierte Elektrogeräte', price: 'gebührenpflichtig' },
    { item: 'Gehäckselte Pflanzenabfälle', price: 'nur in gebührenpflichtigen Grüngut-Säcken (Kassenautomat am Wertstoffhof)' },
  ],
  fees_source_url: 'https://www.asr-chemnitz.de/leistungen/abfallentsorgung/entgelte', source_url: src,
  // Round 8: Annahmespektrum on src; closures from the ASR start page (Dezember 2026).
  accepts: A({ textiel: 'Kleidung, Schuhe (paarweise), auch Federbetten (verpackt) und nicht gebrauchsfähige Alttextilien', cd: '',
    elektrisch: 'kostenlos; demontierte Geräte gebührenpflichtig', 'koel-vries': 'kostenlos', lampen: 'Leuchtstoffröhren, LED, Energiesparlampen; keine Glühlampen',
    vlakglas: 'nur ohne Fremdanhaftungen (z. B. Aquariumglas, Einlegeböden)', batterijen: 'Gerätebatterien; keine Fahrzeug- oder Industriebatterien', glas: 'Flaschen und Gläser ohne Restinhalt',
    kurk: 'Naturkorken', 'harde-kunststof': 'z. B. Eimer, Wannen, Plastikstühle', metaal: 'Stahl, Alu, Buntmetalle; Draht bis 10 kg', hout: 'Möbel und Möbelteile aus Holz',
    papier: 'auch Pappe und Kartonagen', banden: 'Reifen € 3,80, Räder € 4,80 pro Stück', tuinafval: 'sperriger Baum- und Strauchschnitt bis 2 m³; gehäckselte Pflanzenabfälle nur im Grüngut-Sack (€ 1,00)',
    frituurvet: 'nur aus Privathaushalten (Öli-System)', 'grof-restafval': 'bis 2 m³ pro Anlieferung und Tag', cartridges: '' }),
  not_accepted: ['c-hout', 'restafval', 'bouw-sloopafval', 'puin'], accepts_source_url: src,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }), exceptions_source_url: 'https://www.asr-chemnitz.de/startseite',
  none: ['payment', 'access', 'holidays'], checked_at: '2026-12-18',
};
export default [
  L({ ...common, site: 'blankenburgstrasse', name: 'Wertstoffhof Blankenburgstraße', address: 'Blankenburgstraße 62, 09114 Chemnitz', lat: 50.859344, lng: 12.913619,
    accepts: [...common.accepts, ...A({ zonnepanelen: 'nur nach Voranmeldung' })],
    notes: ['Photovoltaikmodule und Nachtspeicherheizgeräte nur hier nach Voranmeldung.'] }),
  L({ ...common, site: 'weisser-weg', name: 'Wertstoffhof Weißer Weg', address: 'Weißer Weg, 09131 Chemnitz', lat: 50.852147, lng: 12.974517 }),
  L({ ...common, site: 'jaegerschloesschenstrasse', name: 'Wertstoffhof Jägerschlößchenstraße', address: 'Jägerschlößchenstraße 15 a, 09125 Chemnitz', lat: 50.8018, lng: 12.943446 }),
  L({ ...common, site: 'strasse-usti-nad-labem', name: 'Wertstoffhof Straße Usti nad Labem', address: 'Straße Usti nad Labem 30, 09119 Chemnitz', lat: 50.809172, lng: 12.883488 }),
  L({ ...common, site: 'kalkstrasse', name: 'Wertstoffhof Kalkstraße', address: 'Kalkstraße 47, 09116 Chemnitz', lat: 50.831722, lng: 12.864292 }),
];
