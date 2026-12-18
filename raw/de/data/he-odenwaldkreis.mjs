import { H, X, L, A } from '../lib.mjs';
// Odenwaldkreis (06437): no public Wertstoffhof. The MZVO (Müllabfuhr-Zweckverband Odenwald) Abfall-ABC refers residents
// to the private firms below for Altholz, Metall/Schrott, Altreifen, Bauabfälle etc. and lists them as "Private Entsorger im
// Odenwaldkreis" with hours (user decision, round 5: such private Höfe count).
const ABC = 'https://www.mzvo.de/abfall-abc/';
const EL = 'https://www.mzvo.de/elektroschrott-und-batterien/';
const ELS = 'https://www.mzvo.de/sammelstellen-elektroschrott-und-batterien/';
const common = { kreis: '06437', appointment: 'none', checked_at: '2026-12-16' };
const ref = (what) => `Der Müllabfuhr-Zweckverband Odenwald (MZVO) verweist im Abfall-ABC für ${what} auf diesen privaten Entsorger und nennt ihn in der Liste „Private Entsorger im Odenwaldkreis“: ${ABC}`;

export default [
  L({ ...common,
    city: 'Michelstadt', site: 'reso',
    name: 'RESO Zentrale Annahmestelle Michelstadt', operator: 'RESO GmbH',
    address: 'Relystraße 14, 64720 Michelstadt',
    hours: H('mo-fr 06:00-18:00; sa 08:00-12:00'),
    hours_note: 'Ganzjährig geöffnet; Elektroabgabe nur Mo-Fr 08:00-17:00.',
    access: 'Zentrale Annahmestelle des MZVO für die Direktanlieferung von Elektroaltgeräten und Sammelstelle für Elektrokleingeräte und Batterien für Erbach und Michelstadt. Holz, Metall, Bauschutt u. a. als privater Entsorger kostenpflichtig.',
    fees: [{ item: 'Elektrokleingeräte und Batterien (Sammelstelle)', price: 'kostenlos' }],
    fees_source_url: EL,
    phone: '06061 96000',
    notes: [
      ref('Altholz, Altmetall, Altreifen, Bauschutt, Baustellenabfälle und Sperriges'),
      `Der MZVO nennt RESO als zentrale Annahmestelle für die Direktanlieferung von Elektroaltgeräten: ${EL} und ${ELS}`,
    ],
    accepts: A({ elektrisch: 'kostenlos (Mo-Fr 08:00-17:00)', 'koel-vries': '', batterijen: 'kostenlos', hout: 'kostenpflichtig', metaal: '', banden: 'kostenpflichtig', puin: 'kostenpflichtig', 'bouw-sloopafval': 'kostenpflichtig', 'grof-restafval': 'kostenpflichtig' }),
    source_url: 'https://www.reso-gmbh.de/wertstoffhof/', // read in the browser 2026-12-18: Hof Mo-Fr 6-18, Sa 8-12; Elektroabgabe Mo-Fr 8-17 (both MZVO lists are right)
    checked_at: '2026-12-18',
  }),
  L({ ...common,
    city: 'Michelstadt', site: 'inast',
    name: 'INAST Wertstoffhof Michelstadt', operator: 'INAST GmbH',
    address: 'Pelarstraße 16, 64720 Michelstadt',
    hours: H('mo-do 07:30-17:00; fr 07:30-16:00'),
    access: 'Privater Entsorger; Anlieferung kostenpflichtig.',
    phone: '06061 94300',
    notes: [ref('Altholz, Altmetall, Altreifen, Bauschutt, Baustellenabfälle und Sperriges')],
    accepts: A({ hout: 'kostenpflichtig', metaal: '', banden: 'kostenpflichtig', puin: 'kostenpflichtig', 'bouw-sloopafval': 'kostenpflichtig', 'grof-restafval': 'kostenpflichtig' }), checked_at: '2026-12-18',
    source_url: ABC,
  }),
  L({ ...common,
    city: 'Bad König', site: 'bcd',
    name: 'BCD Recyclinghof Bad König', operator: 'BCD Containerdienst GmbH & Co. KG',
    address: 'Zeller Gewerbezentrum 27, 64732 Bad König',
    hours: H('mo-fr 07:00-12:30,13:00-17:00; sa 07:30-12:00'),
    hours_note: 'Letzte Annahme 30 Minuten vor der Mittagspause bzw. vor Betriebsschluss.',
    access: 'Privater Entsorger für Privat- und Gewerbekunden; Anlieferung kostenpflichtig. Kein Elektroschrott.',
    phone: '06063 913547',
    exceptions: X({
      '2026-12-23': 0, '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0,
      '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-04': 0, '2027-01-05': 0, '2027-01-06': 0,
    }),
    exceptions_source_url: 'https://www.bcdcontainerdienst.de/',
    notes: [
      ref('Altholz, Altmetall, Altreifen, Bauschutt, Baustellenabfälle und Sperriges'),
      'Nimmt laut Firma u. a. Bauschutt, Erdaushub, Bau- und Abbruchabfälle, Gipskarton, Grünschnitt, Holz, Papier/Kartonagen und Sperrmüll an; Metallankauf.',
      'Betriebsferien 23.12.2026 bis 06.01.2027.',
    ],
    accepts: A({ puin: '', grond: '', 'bouw-sloopafval': '', gips: '', tuinafval: '', hout: '', papier: '', 'grof-restafval': '', metaal: 'Ankauf' }), not_accepted: ['elektrisch'],
    source_url: 'https://www.bcdcontainerdienst.de/',
  }),
  L({ ...common,
    city: 'Michelstadt', site: 'schrott-koch',
    name: 'KOCH Schrott- und Metallhandel', operator: 'KOCH Schrott- & Metallhandelsgesellschaft mbH',
    address: 'Hammerweg 32, 64720 Michelstadt',
    hours: H('mo-do 07:00-11:30,13:00-16:30; fr 07:00-11:30,13:00-15:30'),
    access: 'Schrott- und Metallhandel (Ankauf von Schrott und Altmetallen).',
    phone: '06061 3857',
    notes: [ref('Altmetall, Aluminium, Autoteile und anderen Schrott')],
    hours_note: 'Weihnachtsferien: nach dem 18.12.2026 geschlossen, wieder geöffnet ab Montag, 04.01.2027.',
    exceptions: X({ '2026-12-21': 0, '2026-12-22': 0, '2026-12-23': 0, '2026-12-24': 0, '2026-12-28': 0, '2026-12-29': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0 }),
    exceptions_source_url: 'https://schrottkoch.de/',
    accepts: A({ metaal: 'Ankauf' }),
    source_url: 'https://schrottkoch.de/', checked_at: '2026-12-18',
    verify: '[quelle] Freitagnachmittag: Firmenseite schrottkoch.de 13:00-15:30, MZVO-Liste Private Entsorger (mzvo.de/abfall-abc) 13:00-15:00.',
  }),
];
