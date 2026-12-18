import { H, L, A } from '../lib.mjs';
// Stadt Ansbach: Wertstoffhof der Stadt Ansbach (ansbach.de); details from the Wegweiser 2026 (Stadt Ansbach Tiefbauamt).
// The Bauschuttdeponie Haldenweg is a landfill, not a Hof, and is left out.
const src = 'https://www.ansbach.de/B%C3%BCrger/Rathaus-Service/B%C3%BCrgerservice-Online-Dienste/Wo-finden-Sie-uns-/Wertstoffhof.php?ModID=9&FID=2595.193.1';
const weg = 'https://www.ansbach.de/media/custom/2595_7319_1.PDF';
export default [
  L({
    kreis: '09561', city: 'Ansbach', site: 'adalbert-pilipp-strasse', name: 'Wertstoffhof der Stadt Ansbach',
    operator: 'Stadt Ansbach', address: 'Adalbert-Pilipp-Straße 48, 91522 Ansbach', phone: '0981 97780820',
    hours: H('di 09:00-17:00; mi 09:00-12:00; do 09:00-18:00; fr 09:00-15:00; sa 08:00-12:00'), appointment: 'none',
    hours_note: 'Problemmüllannahme nur Do 13–18 Uhr und Sa 8–12 Uhr.',
    access: 'Für Ansbacher Bürger, die an die städtische Müllabfuhr angeschlossen sind; mit auswärtigem Fahrzeug Personalausweis bzw. Vollmacht vorlegen.',
    hazardous: true,
    fees: [
      { item: 'Bauschutt bis 30 Liter', price: 'kostenlos' },
      { item: 'Bauschutt bis 60 Liter', price: '€ 7,00' },
      { item: 'Problemabfall in haushaltsüblichen Mengen (30 L bzw. 30 kg pro Monat)', price: 'kostenlos' },
      { item: 'Zusätzlicher Restabfall', price: '€ 5,50 pro städtischem Restabfallsack' },
    ],
    fees_source_url: weg,
    limits: 'Sperrmüll max. 1 m³ (Pkw-Anhängerladung), einmal im Monat, zerlegt und sortiert; Bauschutt über 60 Liter nicht am Wertstoffhof; Altöl max. 20 Liter.',
    notes: ['Keine Bau- und Renovierungsabfälle (Fenster, Türstöcke, Bauholz) und keine Haushaltsauflösungen.', 'Gelbe Säcke werden nicht angenommen.', 'Das Personal hilft nicht verpflichtend beim Ausladen; Begleitperson mitbringen.'],
    accepts: A({
      metaal: 'Schrott, Metall, Kabelreste, Töpfe', batterijen: 'alle Altbatterien kostenlos; Lithiumbatterien über 500 g möglichst zum Händler', elektrisch: 'aus Privathaushalten kostenlos (keine zerlegten Nachtspeicheröfen)',
      'koel-vries': 'kostenlos', lampen: 'Leuchtstoffröhren, Energiesparlampen, LED', zonnepanelen: 'vorher telefonisch Menge abstimmen', cd: 'ohne Hüllen', cartridges: '', kurk: '',
      papier: 'Pappe, Papier, Kartonagen', frituurvet: 'Speisefette und -öle', piepschuim: 'unverschmutzte Verpackungen', pmd: 'sortiert (keine Gelben Säcke)',
      'harde-kunststof': 'kleine Mengen', hout: 'Möbelholz, Obstkisten, Einwegpaletten (max. 2); kein Bauholz', 'grof-restafval': 'max. 1 m³ (Pkw-Anhänger), einmal im Monat, zerlegt und sortiert',
      matrassen: '', tapijt: 'Teppichböden kostenpflichtig', textiel: 'Federbetten, Gardinen; unbrauchbare Kleidung kostenpflichtig',
      restafval: '€ 5,50 pro städtischem Restabfallsack', puin: 'bis 30 Liter kostenlos, bis 60 Liter € 7,00', kca: 'nur Do 13–18 Uhr und Sa 8–12 Uhr', altolie: 'max. 20 Liter',
    }),
    accepts_source_url: weg,
    not_accepted: ['bouw-sloopafval'],
    none: ['payment', 'exceptions', 'holidays'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
