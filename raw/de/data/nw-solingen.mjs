import { H, L, A } from '../lib.mjs';
// Solingen: Technische Betriebe Solingen run the EntsorgungsZentrum Bärenloch with Wertstoffhof.
const src = 'https://service.solingen.de/detail/-/vr-bis-detail/einrichtung/653785/show';
const info = 'https://service.solingen.de/detail/-/vr-bis-detail/dienstleistung/663351/show';
export default [
  L({
    kreis: '05122', city: 'Solingen', site: 'baerenloch', name: 'EntsorgungsZentrum Bärenloch (Wertstoffhof)',
    operator: 'Technische Betriebe Solingen', address: 'Cronenberger Straße 177, 42651 Solingen',
    hours: H('mo-fr 07:30-15:45; sa 07:30-12:15'),
    appointment: 'none', phone: '0212 290-4664',
    access: 'Für Solinger Privathaushalte und Gewerbebetriebe.',
    fees: [
      { item: 'Wertstoffe, Elektrogeräte, Metallschrott, Papier, Altkleider (haushaltsübliche Mengen)', price: 'kostenlos' },
      { item: 'Grünschnitt bis 50 kg (Pkw)', price: 'kostenlos' },
      { item: 'Grünschnitt über 50 kg oder aus Anhänger, Holz, Kleinmöbel aus Holz, Altreifen', price: 'kostenpflichtig laut Preisliste' },
    ],
    fees_source_url: info, accepts_source_url: info, hazardous: false,
    accepts: A({ pmd: 'kostenlos', papier: 'kostenlos', textiel: 'kostenlos', batterijen: 'auch Lithium-Ionen-Akkus, kostenlos', cd: 'kostenlos', kurk: 'Naturkorken, kostenlos', glas: 'Verpackungsglas, kostenlos', elektrisch: 'kostenlos', 'koel-vries': 'kostenlos', lampen: 'kostenlos', metaal: 'kostenlos',
      tuinafval: 'bis 50 kg im Pkw kostenlos, darüber oder per Anhänger kostenpflichtig', banden: 'Auto-, Motorrad- und Fahrradreifen, kostenpflichtig', hout: 'kostenpflichtig', 'grof-restafval': 'nur zerlegte Kleinmöbel aus Holz, kostenpflichtig' }),
    not_accepted: ['asbest', 'mineralwolle'],
    limits: 'Haushaltsübliche Mengen; Grünschnitt kostenlos bis 50 kg, Äste max. 1,5 m lang und 15 cm dick, ohne Erde und Plastik.',
    none: ['payment', 'exceptions', 'holidays'],
    verify: '[quelle] Preisliste für kostenpflichtige Abfälle ist auf der Serviceseite verlinkt, aber nicht abrufbar.',
    notes: ['Keine Annahme von asbesthaltigen Abfällen, Dämmwolle, Glas- und Mineralfaser.', 'Grünschnitt: Äste max. 1,5 m lang und 15 cm dick.'],
    source_url: src, checked_at: '2026-12-18',
  }),
];
