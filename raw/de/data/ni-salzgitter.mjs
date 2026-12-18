import { H, L } from '../lib.mjs';
// Stadt Salzgitter: the only public drop-off is the Abfallentsorgungsanlage Diebesstieg, run by Entsorgungszentrum Salzgitter GmbH (EZS).
export default [
  L({ kreis: '03102', city: 'Salzgitter', site: 'diebesstieg', name: 'Abfallentsorgungsanlage Diebesstieg',
    operator: 'Entsorgungszentrum Salzgitter GmbH (EZS)', address: 'Diebesstieg 50, 38229 Salzgitter', phone: '0800-3974624',
    hours: H('mo-fr 07:30-16:30; sa 08:00-13:00'),
    alt_hours: [{ label: 'Sommerzeit (1. April bis 31. Oktober)', hours: H('mo-fr 07:00-17:30; sa 08:00-13:00'), period: { from: '04-01', to: '10-31' } }],
    appointment: 'required',
    appointment_note: 'Privatkunden aus Salzgitter liefern Grünschnitt und sonstige Abfälle nur nach vorheriger Online-Reservierung eines Zeitraums an; Gewerbe über die Waage mit Anlieferungserklärung.',
    appointment_url: 'https://entsorgungszentrum.de/zeitraum-reservierung-auswahl/',
    access: 'Abfälle aus Haushaltungen und Gewerbe.',
    hazardous: true,
    fees: [{ item: 'Sperrmüll', price: 'gebührenpflichtig laut Abfallentsorgungsgebührensatzung' }, { item: 'Elektroaltgeräte aus privaten Haushalten', price: 'kostenlos' }],
    fees_source_url: 'https://www.salzgitter.de/leben/srb/sperrmuell',
    limits: 'Kleinmengen unter 1 m³ zur Pauschalgebühr am Informationsschalter; größere Mengen und Gewerbe über die Waage.',
    notes: ['Kleinanlieferplatz u. a. für Bauschutt, Hartkunststoff, Papier, Sperrmüll, Holz, Baustellenabfall und Metallschrott.', 'Sonderabfallannahme auf der Anlage.'],
    source_url: 'https://www.salzgitter.de/leben/srb/diebesstieg.php' }),
];
