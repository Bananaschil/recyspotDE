import { H, L, A } from '../lib.mjs';
// Landkreis Coburg: Wertstoffhöfe from the Landkreis's official AWIDO Abfall-App (linked on landkreis-coburg.de).
const src = 'https://awido.cubefour.de/Customer/coburg/v3/Recycling.aspx';
// Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026: seasonal Wednesday hours for Ebersdorf and Untersiemau.
const AMTSBLATT = 'https://ol.wittich.de/titel/2181/ausgabe/7/2026/artikel/00000000000052670526-OL-2181-2026-14-7-0';
// Abfallfibel 2026/2027 (Landkreis Coburg, Stand 18.08.2026), "Verwertung im Wertstoffhof": the column "Alle Sammelstellen"
// applies to every Hof; Flachglas, Rigips, Altreifen, Grüngut and Holz are marked per Hof only as graphics (not machine-readable).
const FIBEL = 'https://www.landkreis-coburg.de/fileadmin/Downloads/Leben/Bauen-Wohnen-Umwelt-Klima-Natur/Abfallwirtschaft/2026_08_18_Abfallfibel2026.pdf';
const accAll = {
  textiel: 'Altkleider und Altschuhe', metaal: 'Schrott, Aluminium, Dosen', gft: 'kompostierbare Küchenabfälle', elektrisch: '', 'koel-vries': 'auch Wärmepumpentrockner',
  lampen: 'Energiesparlampen, Neonröhren (als Elektroschrott)', batterijen: '', cd: '', piepschuim: 'frei von Aufklebern und Verschmutzungen', glas: '', frituurvet: 'Küchenfett',
};
const common = {
  kreis: '09473', operator: 'Landkreis Coburg', source_url: src, appointment: 'none',
  access: 'Für Bürgerinnen und Bürger des Landkreises Coburg; Nutzung über die Grundgebühr der Müllabfuhr abgedeckt.',
  limits: 'Nur haushaltsübliche Mengen.',
  phone: '09561 514-1323',
  notes: ['Die Nutzung der Wertstoffhöfe ist über die Grundgebühr der Müllabfuhr abgedeckt.',
    'Flachglas, saubere Rigipsplatten, Altreifen (€ 4,00 pro Reifen), Grüngut und unbehandeltes Holz nur an einzelnen Wertstoffhöfen (Übersicht in der Abfallfibel).',
    'Problemmüll: zweimal jährlich mobile Sammlung oder donnerstags 15–17 Uhr am Wertstoffhof der Stadt Coburg.'],
  fees: [{ item: 'Wertstoffe in haushaltsüblichen Mengen, Bauschutt (haushaltsübliche Kleinmengen)', price: 'kostenlos (über die Grundgebühr abgedeckt)' },
    { item: 'Altreifen (nur an einzelnen Wertstoffhöfen)', price: '€ 4,00 pro Reifen' }],
  fees_source_url: FIBEL, accepts_source_url: FIBEL,
  not_accepted: ['asbest'],
  none: ['payment', 'exceptions', 'holidays'],
  checked_at: '2026-12-18',
};
const bau = { puin: 'mineralischer Bauschutt in haushaltsüblichen Kleinmengen, kostenlos (kein Ytong)' };
const w = (city, site, address, hours, { noBau, ...extra } = {}) => L({ ...common, city, site, name: `Wertstoffhof ${city}`, address, hours: H(hours),
  accepts: A({ ...accAll, ...(noBau ? {} : bau) }), ...extra });
export default [
  w('Ahorn', 'bauhof', 'Bauhof, Finkenauer Straße, Ahorn', 'mi 16:00-18:00; sa 10:00-12:30'),
  w('Bad Rodach', 'elsaer-strasse', 'Elsaer Straße 7, Bad Rodach', 'mi 16:00-18:00; sa 10:00-12:00',
    { verify: '[quelle] Hausnummer: AWIDO-App Elsaer Straße 7, Abfallfibel 2026/2027 Elsaer Straße 2.' }),
  w('Dörfles-Esbach', 'bauhof', 'Bauhof, Dörfles-Esbach', 'di 15:00-17:00; sa 10:00-12:00'),
  w('Ebersdorf b. Coburg', 'alte-klaeranlage', 'Alte Kläranlage, Kellergasse, Ebersdorf b. Coburg', 'mi 16:00-18:30; sa 09:00-12:00',
    { alt_hours: [{ label: 'Winterzeit', hours: H('mi 15:30-18:00; sa 09:00-12:00'), period: { wintertime: true, offset_days: 0 } }],
      hours_note: 'Mittwochs Sommerzeit 16:00–18:30, Winterzeit 15:30–18:00 Uhr (Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026, Abfallfibel 2026/2027).',
      source_url: AMTSBLATT }),
  w('Grub am Forst', 'alter-bauhof', 'Alter Bauhof, Grub am Forst', 'mi 15:30-17:00; sa 10:00-11:30'),
  w('Itzgrund', 'kaltenbrunn', 'Bahnhofstr., Itzgrund-Kaltenbrunn', 'mi 16:00-18:00; sa 10:00-12:00', { district: 'Kaltenbrunn' }),
  w('Lautertal', 'unterlauter', 'Kläranlage, Lautertal-Unterlauter', 'mi 16:00-18:00; sa 10:00-12:00',
    { district: 'Unterlauter', alt_hours: [{ label: '1. April bis 31. Oktober', hours: H('mi 16:00-18:00; sa 13:00-16:00'), period: { from: '04-01', to: '10-31' } }] }),
  w('Meeder', 'am-bahnhof', 'Am Bahnhof, Meeder', 'mi 16:00-18:00; sa 10:00-12:00'),
  w('Neustadt b. Coburg', 'kompostplatz', 'Am Kompostplatz, Neustadt b. Coburg', 'mo 16:00-18:00; mi 15:00-17:00; sa 09:00-13:00',
    { noBau: true, not_accepted: ['asbest', 'puin'], notes: [...common.notes, 'Kein Bauschutt (in Neustadt b. Coburg Privatentsorgung).'] }),
  w('Rödental', 'moenchroedener-strasse', 'Mönchrödener Straße 4, Rödental', 'mo,mi,fr 14:00-18:00'),
  w('Seßlach', 'bauhof', 'Bauhof, Seßlach', 'mi 16:00-18:00; sa 10:00-12:00'),
  w('Sonnefeld', 'weidhaeuser-strasse', 'Weidhäuser Str. 58, Sonnefeld', 'mi 16:00-18:00; sa 09:30-12:00',
    { verify: '[quelle] Samstag: AWIDO-App 09:30–12:00, Abfallfibel 2026/2027 10:00–12:00 Uhr.' }),
  w('Untersiemau', 'am-bauhof', 'Am Bauhof, Untersiemau', 'mi 15:30-18:00; sa 09:30-12:00',
    { alt_hours: [{ label: 'Winterzeit', hours: H('mi 15:30-17:00; sa 09:30-12:00'), period: { wintertime: true, offset_days: 0 } }],
      hours_note: 'Mittwochs Sommerzeit 15:30–18:00, Winterzeit 15:30–17:00 Uhr (Amts- und Mitteilungsblatt der VGem Grub a. Forst 7/2026, Abfallfibel 2026/2027).',
      source_url: AMTSBLATT }),
  w('Weitramsdorf', 'weidach', 'Weidach, geg. Bauhof, Weitramsdorf', 'mi 16:00-18:00; sa 09:30-12:30',
    { district: 'Weidach', verify: '[quelle] Samstag: AWIDO-App 09:30–12:30, Abfallfibel 2026/2027 09:30–12:00 Uhr.' }),
];
