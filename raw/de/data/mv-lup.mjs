import { H, X, L, A } from '../lib.mjs';
// Ludwigslust-Parchim: 10 Wertstoffhöfe (ALP mbH) + Annahmestellen run by private firms for ALP AöR, read 2026-12-08.
// Annahmestellen that take only Grünabfall (Grabow, Marnitz, Neustadt-Glewe, Wittenburg) are left out.
const src = 'https://www.alp-lup.de/Abfallentsorgung/Wertstoffh%C3%B6fe-und-Annahmestellen/Adressen-%C3%96ffnungszeiten-Annahmespektrum/';
const info = 'https://www.alp-lup.de/Abfallentsorgung/Wertstoffh%C3%B6fe-und-Annahmestellen/Informationen-/';
const feesHof = [
  { item: 'Sperrmüll (bis 4 m³ pro Anlieferung und Tag), Haushaltsschrott, Elektrogeräte', price: 'kostenlos' },
  { item: 'Glas, Leichtverpackungen, Papier/Pappe, Alttextilien, Kunststoffabfälle, Druckerpatronen', price: 'kostenlos' },
  { item: 'Grünabfälle (bis 4 m³ pro Tag, Stamm bis 15 cm)', price: '€ 1,00 bis 125 l; € 4,00 je 0,5 m³; € 8,00 je m³' },
  { item: 'Baumischabfälle, Altreifen, Akten', price: 'gegen Entgelt (Preis telefonisch)' },
];
const feesStelle = [
  { item: 'Sperrmüll, Haushaltsschrott, Elektroaltgeräte', price: 'kostenlos' },
  { item: 'Grünabfälle (bis 4 m³ pro Tag, Stamm bis 15 cm)', price: '€ 1,00 bis 125 l; € 4,00 je 0,5 m³; € 8,00 je m³' },
];
const xmas = X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 });
const common = {
  kreis: '13076', appointment: 'none',
  access: 'Für Abfälle aus dem Entsorgungsgebiet Ludwigslust-Parchim in haushaltsüblichen Mengen.',
  payment: 'Bar oder bargeldlos (Karte, Smartphone)',
  fees_source_url: info, exceptions_source_url: src, source_url: src,
  limits: 'Sperrmüll bis 4 m³ pro Anlieferung und Tag; Grünabfälle bis 4 m³ pro Tag, Stammdurchmesser bis 15 cm.',
  none: ['holidays'], checked_at: '2026-12-18',
};
// Annahmespektrum laut Standortliste (src), Preise laut Informationsseite (info).
const gruen = '€ 1,00 bis 125 l; € 4,00 je 0,5 m³; € 8,00 je m³';
const accHof = (extra = {}) => A({
  tuinafval: gruen, 'grof-restafval': 'kostenlos', metaal: 'Haushaltsschrott kostenlos', elektrisch: 'kostenlos',
  papier: 'kostenlos', pmd: 'kostenlos', glas: 'kostenlos', textiel: 'Alttextilien und Schuhe kostenlos', cartridges: 'kostenlos', cd: 'kostenlos',
  frituurvet: 'Alt- und Frittierfett, Speiseöl', 'bouw-sloopafval': 'gegen Entgelt (Preis telefonisch)', banden: 'gegen Entgelt (Preis telefonisch)', ...extra,
});
const pv = { zonnepanelen: 'aus privater Nutzung, nur nach telefonischer Absprache (03874 4229-60)' };
const schutt = { puin: 'gegen Entgelt (Preis telefonisch)' };
const accStelle = (extra = {}) => A({ tuinafval: gruen, 'grof-restafval': 'kostenlos', metaal: 'Haushaltsschrott kostenlos', elektrisch: 'kostenlos', textiel: 'Alttextilien und Schuhe', cartridges: '', cd: '', ...extra });
const hof = (city, site, address, hours, { nameSuffix, ...extra } = {}) => L({
  ...common, city, site, name: `Wertstoffhof ${nameSuffix || city}`, operator: 'ALP Abfallwirtschaftsgesellschaft Ludwigslust-Parchim mbH',
  address, hours: H(hours), fees: feesHof, phone: '03874 422960', exceptions: xmas, accepts: accHof(), ...extra,
});
const stelle = (city, site, operator, address, hours, extra = {}) => L({
  ...common, city, site, name: `Annahmestelle ${city}`, operator: `${operator} (im Auftrag der ALP AöR)`, address, hours: H(hours), fees: feesStelle,
  notes: ['Annahmestelle: nur Sperrmüll, Haushaltsschrott, Elektroaltgeräte und Grünabfall.'], accepts: accStelle(),
  phone: '03871 722-7016 (ALP, Ansprechpartner Wertstoffhöfe und Annahmestellen)', ...extra,
});
export default [
  hof('Boizenburg/Elbe', 'wertstoffhof', 'Wiesenaue 1, Gewerbegebiet "Lindhorst", Boizenburg/Elbe', 'di,do 08:00-17:00; sa 09:00-13:00',
    { notes: ['Self-Service-Wertstoffhof: Termin außerhalb der Öffnungszeiten über die MAEX-App buchbar.'] }),
  hof('Brüel', 'wertstoffhof', 'Am Kreuzsee 35, Gewerbegebiet "Am Kreuzsee", Brüel', 'mo,mi 09:00-18:00; sa 08:00-12:00'),
  hof('Goldberg', 'wertstoffhof', 'Gewerbegebiet Neue Hoffnung 2, Goldberg', 'di,do 09:00-18:00; sa 08:00-12:00'),
  hof('Hagenow', 'wertstoffhof', 'Robert-Bosch-Str. 5, Gewerbegebiet Sudenhof, Hagenow', 'di,do 08:00-17:00; fr 13:00-17:00; sa 09:00-13:00'),
  hof('Neu Kaliß', 'wertstoffhof-heiddorf', 'Am Alten Postweg 7, Gewerbegebiet, Neu Kaliß OT Heiddorf', 'di,fr 08:00-17:00; sa 09:00-13:00', { district: 'Heiddorf', nameSuffix: 'Heiddorf' }),
  hof('Kobrow', 'wertstoffhof', 'Am Dorfteich 9, Kobrow II', 'di 13:00-16:00; do 13:00-17:00; fr 08:00-16:00; sa 08:00-12:00',
    { nameSuffix: 'Kobrow II', accepts: accHof({ ...pv, ...schutt }), notes: ['PV-Module aus privater Nutzung nur nach telefonischer Absprache.'] }),
  hof('Ludwigslust', 'wertstoffhof', 'Am Schlachthof 2, Ludwigslust', 'mo-mi 08:00-16:00; do,fr 08:00-17:00; sa 08:00-12:00',
    { accepts: accHof({ ...pv, ...schutt }), exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00', '2027-01-02': 0 }), notes: ['PV-Module aus privater Nutzung nur nach telefonischer Absprache.'] }),
  hof('Lübtheen', 'wertstoffhof', 'Der Heidkamp 10, Gewerbegebiet, Lübtheen', 'mo,mi 08:00-17:00; sa 09:00-13:00'),
  hof('Parchim', 'wertstoffhof', 'Paarscher Weg 64 (bei Paarsch), Parchim', 'mo-do 08:00-12:00,13:00-16:00; fr 08:00-12:00,13:00-17:00; sa 08:00-12:00',
    { accepts: accHof(pv), exceptions: X({ '2026-12-24': '12:00', '2026-12-31': '12:00', '2027-01-02': 0 }), notes: ['PV-Module aus privater Nutzung nur nach telefonischer Absprache.'] }),
  hof('Zarrentin am Schaalsee', 'wertstoffhof', 'Am Heegen 2 (über Ernst-Litfaß-Straße), Zarrentin am Schaalsee', 'mo,mi,fr 08:00-17:00; sa 08:00-12:00'),
  stelle('Crivitz', 'annahmestelle', 'Gollan Recycling GmbH', 'Ziegelei 4, Crivitz', 'mo-fr 08:00-16:00; sa 09:00-13:00',
    { exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-28': 0, '2026-12-30': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0, '2027-01-04': 0 }),
      hours_note: 'Vom 24.12.2026 bis 04.01.2027 geschlossen, nur am 29.12.2026 geöffnet.' }),
  stelle('Holthusen', 'annahmestelle', 'OTTO DÖRNER Entsorgung GmbH', 'Mittelweg 5, Holthusen', 'mo,mi,fr 09:00-17:00; sa 09:00-13:00',
    { accepts: accStelle({ papier: 'kostenlos', glas: 'kostenlos' }), exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }),
      hours_note: 'Ab 14.12.2026 verkürzte Öffnungszeiten von 9:00 bis 16:00 Uhr.',
      verify: '[quelle] ALP-Seite: ab 14.12.2026 verkürzt 09:00-16:00 Uhr ohne Enddatum; keine Betreiberseite mit Zeiten auffindbar.' }),
  stelle('Lübz', 'annahmestelle', 'Schrotthandel & Containerdienst Martins', 'Am Hafen 10a, Lübz', 'mo-fr 07:30-16:30',
    { accepts: accStelle({ zonnepanelen: 'aus privater Nutzung, nur nach telefonischer Absprache (038731 22406)' }), none: ['holidays', 'exceptions'], alt_hours: [{ label: '1. März bis 31. Oktober', hours: H('mo-fr 07:00-17:00; sa 08:00-12:00'), period: { from: '03-01', to: '10-31' } }],
      notes: ['Annahmestelle: nur Sperrmüll, Haushaltsschrott, Elektroaltgeräte und Grünabfall.', 'PV-Module aus privater Nutzung nur nach telefonischer Absprache (038731 22406).'],
      hours_note: 'Samstags nur vom 1. März bis 31. Oktober geöffnet.', checked_at: '2026-12-18' }),
  stelle('Plate', 'annahmestelle', 'ALP', 'Banzkower Straße, Ortsausgang Richtung Banzkow links, Plate', 'mi 13:00-17:00; sa 09:00-13:00',
    { operator: 'ALP Ludwigslust-Parchim',
      alt_hours: [
        { label: 'März bis Oktober', hours: H('mo,mi,fr 14:00-18:00; sa 09:00-13:00'), period: { from: '03-01', to: '10-31' } },
        { label: 'November', hours: H('mo,mi,fr 13:00-17:00; sa 09:00-13:00'), period: { from: '11-01', to: '11-30' } },
      ],
      exceptions: X({ '2026-12-23': 0, '2026-12-30': 0, '2027-01-02': 0 }),
      verify: '[quelle] ALP führt Plate als eigene Annahmestelle, nennt aber (anders als bei den übrigen) keinen Betreiber.' }),
  stelle('Plau am See', 'annahmestelle', 'Ebert Entsorgung', 'Zarchliner Weg 5, Plau am See', 'mo-fr 07:00-16:00; sa 08:00-11:30', { none: ['holidays', 'exceptions'] }),
];
