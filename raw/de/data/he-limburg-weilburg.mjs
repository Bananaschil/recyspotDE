import { H, L, R, A } from '../lib.mjs';
// Landkreis Limburg-Weilburg (06533). The Abfallwirtschaftsbetrieb (AWB) of the Landkreis runs one central Abfall- und
// Wertstoffzentrum (AWZ) at the Kreisabfalldeponie in Beselich-Obertiefenbach; per the Kreis, all Selbstanlieferungen
// (except Grünschnitt -> Kompostwerke, Schadstoffe -> Schadstoffmobil) go there.
const src = 'https://www.landkreis-limburg-weilburg.de/leben-im-landkreis/abfallwirtschaft/info-service/entsorgungsstandorte';
export default [
  L({
    kreis: '06533', city: 'Beselich', district: 'Obertiefenbach', site: 'awz', name: 'Abfall- und Wertstoffzentrum (AWZ) Beselich',
    operator: 'Abfallwirtschaftsbetrieb des Landkreises Limburg-Weilburg', address: 'Kreisabfalldeponie, Beselich-Obertiefenbach',
    hours: H('mo-fr 07:30-15:45'), appointment: 'none',
    rules: [R('08:00-12:00', { dates: ['2026-12-19', '2027-01-09', '2027-01-23', '2027-02-06', '2027-02-20', '2027-03-06', '2027-03-20', '2027-04-10', '2027-04-24', '2027-05-15', '2027-05-22', '2027-06-05', '2027-06-19', '2027-07-03', '2027-07-17', '2027-08-07', '2027-08-21', '2027-09-04', '2027-09-18', '2027-10-09', '2027-10-23', '2027-11-06', '2027-11-20', '2027-12-04', '2027-12-18'] })],
    hours_note: 'Zusätzlich an ausgewählten Samstagen 08:00-12:00 Uhr (etwa alle zwei Wochen; Terminliste bis Dezember 2027 auf der Kreisseite).',
    access: 'Für Bürgerinnen und Bürger des Landkreises; Anmeldung und Verwiegung an der Einfahrt. Nur haushaltsübliche Mengen.',
    limits: 'Bauschutt und Erdaushub ohne Analyse max. 2 Tonnen pro Haushalt und Jahr.',
    fees: [
      { item: 'Altpapier, Altkleider, Altmetall, Altglas, Elektroaltgeräte, Korken, Toner, CDs/DVDs, Batterien, Lampen', price: 'kosten- bzw. gebührenfrei' },
      { item: 'Verkaufsverpackungen (Gelber Sack)', price: 'gebührenfrei' },
      { item: 'Kleinmengen unter 100 kg und unter 300 l (je Fraktion)', price: '4,50 €' },
      { item: 'Kleinmengen unter 100 kg und über 300 l (je Fraktion)', price: '9,50 €' },
    ],
    fees_source_url: 'https://www.landkreis-limburg-weilburg.de/fileadmin/landkreis/awb/pdf/251218_preisliste_wertstoffhof_2026.pdf',
    notes: ['Kein Grünschnitt (Kompostwerke Beselich und Weinbach-Gräveneck). Annahme u. a. von Bauschutt, Erde, Bauabfällen, Holz, Hausmüll/Sperrmüll, Asbest und Mineralfasern (gebührenpflichtig, Preisliste).'],
    accepts: A({ papier: 'kostenfrei', textiel: 'kostenfrei', metaal: 'kostenfrei', glas: 'kostenfrei', elektrisch: 'kostenfrei', kurk: 'kostenfrei', cartridges: 'kostenfrei', cd: 'kostenfrei', batterijen: 'kostenfrei', lampen: 'kostenfrei', pmd: 'gebührenfrei',
    puin: 'gebührenpflichtig', grond: 'gebührenpflichtig', 'bouw-sloopafval': 'gebührenpflichtig', hout: 'gebührenpflichtig', restafval: 'gebührenpflichtig', 'grof-restafval': 'gebührenpflichtig', asbest: 'gebührenpflichtig', mineralwolle: 'gebührenpflichtig' }),
    not_accepted: ['tuinafval', 'kca'],
    source_url: src,
  }),
];
