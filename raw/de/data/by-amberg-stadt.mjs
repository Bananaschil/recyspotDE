import { H, L, X, A } from '../lib.mjs';
// Stadt Amberg: two Wertstoffhöfe run for the city by Schmid & Zweck GmbH (amberg.de/abfallberatung).
// "Sommerzeit"/"Winterzeit" = clock-change based.
// Round 8: accepts, fees, access, payment and closures from the Benutzungsordnung (03.12.2024) and the Abfallgebührensatzung
// (zuletzt geändert Amtsblatt 20.11.2026; Wertstoffhof-Gebühren unverändert).
const src = 'https://amberg.de/abfallberatung';
const bo = 'https://amberg.de/fileadmin/Abfallberatung/Wertstoffhof_Benutzungsordnung.pdf';
const ACC = {
  frituurvet: 'Speiseöle und -fette', hout: 'unbehandelt, lackiert, beschichtet, verleimt; haushaltsübliche Menge bis 3 m³, nicht aus Gewerbe',
  'c-hout': 'mit Holzschutzmittel behandelt (z. B. Bahnschwellen, Zäune, Fensterrahmen ohne Glas): € 15,00 je Kofferraum, € 20,00 je volles Auto, € 25,00 je kleiner Anhänger, € 45,00 je großer Anhänger oder Kleintransporter',
  metaal: 'Eisen, Edelstahl, Kupfer, Aluminium, Messing, Altkabel (getrennt)', banden: 'Pkw-Reifen bis 80 cm Durchmesser: € 2,00 ohne Felge, € 4,00 mit Felge',
  textiel: 'Schuhe paarweise gebündelt; keine Lumpen', batterijen: 'Gerätebatterien kostenlos; Autobatterien € 3,10 je Stück; Lithiumbatterien Pole abkleben',
  puin: 'nur Kleinmengen bis 50 Liter', gft: 'auch Speisereste aus Privathaushalten', cd: 'ohne Hüllen', elektrisch: 'kostenlos aus privaten Haushalten', 'koel-vries': '',
  pmd: 'Gelbe Säcke', glas: 'Weiß-, Braun- und Grünglas', vlakglas: 'als Mischglas, z. B. Fensterscheiben ohne Kitt und Rahmen, Spiegel; nur haushaltsübliche Kleinmengen',
  tuinafval: 'Baum-, Strauch- und Grasschnitt ohne Mengenbeschränkung; keine Erde, Asche, Kompost', papier: 'nur Kartonagen, sauber und ohne Klebeband',
  kurk: 'Flaschenkorken, saubere Korkplatten', 'harde-kunststof': 'z. B. Blumenkästen, Eimer, Wannen, Gartenmöbel; kein Weichplastik, keine Baukunststoffe',
  lampen: 'Leuchtstoff-, Solariumröhren, Energiespar-, LED- und Metalldampflampen; keine Glüh- und Halogenlampen',
  piepschuim: 'nur Formteile aus Verpackungs-Styropor, kein Bau-Styropor', 'grof-restafval': 'nur ein sperriges Einzelteil, das in einen Pkw-Kofferraum passt (Ausnahme: 2 Matratzen)',
  matrassen: 'max. 2 Stück', cartridges: '',
};
const common = {
  kreis: '09361', city: 'Amberg', operator: 'Stadt Amberg (Betreiber: Schmid & Zweck GmbH)', phone: '09621 61084', appointment: 'none',
  fees: [
    { item: 'Wertstoffe aus Privathaushalten (Metall, Elektrogeräte, Glas, Kartonagen, Lampen, Styropor, Grüngut u. a.)', price: 'kostenlos' },
    { item: 'Autobatterie', price: '€ 3,10 pro Stück' },
    { item: 'Altholz A IV (behandeltes Holz)', price: '€ 15,00 pro Kofferraum-Ladung; € 20,00 pro komplett befülltes Auto; € 25,00 pro kleiner Anhänger; € 45,00 pro großer Anhänger oder Kleintransporter' },
    { item: 'Altreifen (bis 80 cm Durchmesser)', price: '€ 2,00 ohne Felge, € 4,00 mit Felge pro Stück' },
  ],
  fees_source_url: bo,
  limits: 'Nur haushaltsübliche Mengen; Sperrmüll nur ein sperriges Einzelteil, das in einen normalen Pkw-Kofferraum passt (Ausnahme: 2 Matratzen); Altholz max. 3 m³; Bauschutt max. 50 Liter; Mischglas nur in Kleinmengen. Abladen muss vor Ende der Öffnungszeit abgeschlossen sein.',
  payment: 'Gebühren bar vor Ort; Quittung auf Verlangen.',
  access: 'Für Privathaushalte und Kleingewerbetreibende aus der Stadt Amberg (überlassungspflichtige Grundstücke); Herkunft aus Amberg im Zweifel nachweisen. Wertstoffe sortenrein anliefern. Gewerbliches Grüngut nur am Wertstoffhof IG Nord mit Anlieferschein.',
  holidays: 'closed',
  hours_note: 'Fällt ein Öffnungstag auf einen Feiertag, entfällt er; am Ostersamstag, an Heiligabend und Silvester geschlossen.',
  exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-06': 0, '2027-03-26': 0, '2027-03-27': 0, '2027-03-29': 0, '2027-05-01': 0, '2027-05-06': 0, '2027-05-17': 0, '2027-05-27': 0, '2027-11-01': 0 }),
  exceptions_source_url: bo,
  accepts_source_url: src,
  source_url: src, checked_at: '2026-12-18',
};
const WINTER = (spec) => [{ label: 'Winterzeit', hours: H(spec), period: { wintertime: true, offset_days: 0 } }];
export default [
  L({ ...common, site: 'gailoh', district: 'Gailoh', name: 'Wertstoffhof Gailoh', address: 'Im Frauental 7, 92224 Amberg',
    hours: H('mo,mi,fr 10:00-12:00; di,do 16:00-18:00; sa 09:00-12:00'),
    alt_hours: WINTER('mo,mi,fr 10:00-12:00; di,do 15:00-17:00; sa 09:00-12:00'),
    accepts: A(ACC), not_accepted: ['zonnepanelen', 'kca'], hazardous: false,
    notes: ['Grüngut ohne Mengenbeschränkung aus an die Hausmüllabfuhr angeschlossenen Grundstücken (bei Anlieferung durch Dritte mit Annahmeschein).', 'Photovoltaikmodule, Nachtspeicherheizgeräte und Problemmüll nur am Wertstoffhof Industriegebiet Nord.'] }),
  L({ ...common, site: 'ig-nord', district: 'Industriegebiet Nord', name: 'Wertstoffhof Industriegebiet Nord', address: 'Max-Planck-Str. 25, 92224 Amberg',
    hours: H('mo,mi,fr 16:00-18:00; di,do 10:00-12:00; sa 13:00-16:00'),
    alt_hours: WINTER('mo,mi,fr 15:00-17:00; di,do 10:00-12:00; sa 13:00-16:00'),
    accepts: A({ ...ACC, zonnepanelen: 'mehr als 20 Stück nur nach Voranmeldung mit Herkunftsnachweis',
      kca: 'an den Problemmüllsammeltagen (letzter Samstag im Februar, Juni und Oktober, 8:00–12:30 Uhr); sonst nur nach Voranmeldung bei der Abfallberatung' }),
    hazardous: true,
    notes: ['Zufahrt über August-Borsig-Straße.', 'Nur hier: Photovoltaikmodule, Nachtspeicherheizgeräte (mit Herkunftsnachweis und Voranmeldung) und Problemmüll (Voranmeldung bei der Abfallberatung; Sammeltermine am letzten Samstag im Februar, Juni und Oktober, 8–12:30 Uhr).', 'Solarthermiekollektoren gegen Entgelt (bis 1 m² € 15, 1–2 m² € 30, 2–3 m² € 45 pro Stück).'] }),
];
