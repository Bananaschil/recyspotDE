import { A, H, L, X } from '../lib.mjs';
const flyer = 'https://landshut.de/sites/default/files/filemanager/Benutzerdaten/La10/Entsorgung/Flyer_PDFs/Flyer_WEZ.pdf';
// Stadt Landshut: Wertstoff- und Entsorgungszentrum (WEZ) der Bauamtlichen Betriebe.
const src = 'https://landshut.de/umwelt/abfall/entsorgungseinrichtungen';
export default [
  L({
    kreis: '09261', city: 'Landshut', site: 'wez',
    name: 'Wertstoff- und Entsorgungszentrum (WEZ)', operator: 'Stadt Landshut, Bauamtliche Betriebe',
    address: 'Äußere Parkstr. 1, 84032 Altdorf',
    hours: H('di,mi,fr 09:00-12:00,13:00-17:45; do 13:00-17:45; sa 08:30-13:30'),
    hours_note: 'An Brückentagen, Karsamstag, Heiligabend, Silvester und Faschingsdienstag kann das WEZ geschlossen sein (Ankündigung in Medien, Webseite und Abfall-App).',
    appointment: 'none',
    access: 'Nur private Haushalte der Stadt Landshut; Ausweis als Herkunftsnachweis mitbringen. Bürger des Landkreises Landshut dürfen nur Problemabfälle anliefern.',
    serves: ['09274'],
    hazardous: true,
    phone: '0871 88-1500',
    accepts: A({
      'grof-restafval': 'ca. 3 m³ pro Haushalt und Jahr kostenlos (z. B. Möbel, lose verlegte Teppiche)',
      glas: 'Verpackungsglas nach Farben sortiert', vlakglas: 'Kristall-, Blei- und Flachglas getrennt', textiel: 'in Tüten oder Säcken verpackt',
      gft: 'ohne Plastik- und Biotüten', cd: 'ohne Hülle', metaal: '', elektrisch: 'nur Geräte aus Privathaushalten; mehr als 20 Geräte vorher anmelden',
      pmd: 'richtig befüllte Gelbe Säcke', 'harde-kunststof': 'Kunststoffartikel wie Eimer, Gartenmöbel, Spielsachen', matrassen: 'haushaltsübliche Menge',
      papier: '', piepschuim: 'nur Styropor-Großteile aus Verpackungen', cartridges: '', frituurvet: 'im Mehrwegeimer „Öli“',
      tuinafval: 'max. 1 m³', tapijt: 'nur lose verlegt', kca: 'Problemabfallsammelstelle (Prosa)',
    }),
    accepts_source_url: flyer,
    not_accepted: ['hout', 'puin', 'bouw-sloopafval', 'gips', 'dakleer', 'mineralwolle', 'restafval'],
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-27': 0, '2026-12-28': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-03': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0 }),
    exceptions_source_url: src,
    none: ['payment', 'holidays'],
    fees: [{ item: 'Sperrmüll bis ca. 3 m³ pro Haushalt und Jahr sowie Wertstoffe', price: 'kostenlos (in der Restabfallgebühr enthalten)' }],
    fees_source_url: 'https://landshut.de/sites/default/files/filemanager/Benutzerdaten/La10/Entsorgung/Flyer_PDFs/Flyer_WEZ.pdf',
    limits: 'Ca. 3 m³ nicht verwertbarer Sperrmüll pro Haushalt und Jahr; größere Mengen kostenpflichtig zur Müllumladestation Wörth a.d. Isar.',
    notes: [
      'Keine Bau- und Renovierungsabfälle, kein Bauschutt, keine Fahrzeugteile, kein Altholz aus Abriss oder Renovierung, kein Hausmüll.',
      'E-Bike-Akkus werden nicht angenommen.',
      'Abfälle selbst entladen; bei schweren Teilen Hilfsperson mitbringen.',
      'Beauftragte Dritte dürfen Sperrmüll mit Herkunftsnachweis (Formular des WEZ) anliefern.',
      'Problemabfallsammelstelle (Prosa) im WEZ.',
    ],
    source_url: src,
    verify: '[quelle] landshut.de nennt für WEZ und Bauamtliche Betriebe durchweg "Äußere Parkstr. 1 (b), 84032 Altdorf"; ob das Gelände damit in der Gemeinde Altdorf (Kreis 09274) statt im Stadtgebiet liegt, sagt keine offizielle Seite ausdrücklich.',
    checked_at: '2026-12-18',
  }),
];
