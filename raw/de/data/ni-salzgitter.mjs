import { H, L, A } from '../lib.mjs';
const kl = 'https://entsorgungszentrum.de/preislisten/kleinliefermengen/';
// Stadt Salzgitter: the only public drop-off is the Abfallentsorgungsanlage Diebesstieg, run by Entsorgungszentrum Salzgitter GmbH (EZS).
export default [
  L({ kreis: '03102', city: 'Salzgitter', site: 'diebesstieg', name: 'Abfallentsorgungsanlage Diebesstieg',
    operator: 'Entsorgungszentrum Salzgitter GmbH (EZS)', address: 'Diebesstieg 50, 38229 Salzgitter', phone: '0800-3974624',
    hours: H('mo-fr 07:30-16:30; sa 08:00-13:00'),
    alt_hours: [{ label: 'Sommerzeit (1. April bis 31. Oktober)', hours: H('mo-fr 07:00-17:30; sa 08:00-13:00'), period: { from: '04-01', to: '10-31' } }],
    appointment: 'required',
    appointment_note: 'Privatkunden aus Salzgitter liefern Grünschnitt und sonstige Abfälle nur nach vorheriger Online-Reservierung eines Zeitraums an; Gewerbe über die Waage mit Anlieferungserklärung.',
    appointment_url: 'https://entsorgungszentrum.de/zeitraum-reservierung-auswahl/',
    access: 'Abfälle aus Haushaltungen und Gewerbe; laut Reservierungsseite nur Abfälle aus Salzgitter und der Samtgemeinde Baddeckenstedt.',
    payment: 'Kontaktlose Zahlung mit EC-/Girocard wird ausdrücklich empfohlen.', // Zahlung und Herkunft: https://entsorgungszentrum.de/zeitraum-reservierung-auswahl/
    hazardous: true,
    fees: [
      { item: 'Rasen-/Strauchschnitt unter 1 m³ / über 1 m³ unter 200 kg / über 200 kg', price: '€ 7,00 / € 14,00 pauschal / € 85,00 pro t' },
      { item: 'Baustellenabfälle, Holz, Haushaltsauflösungen unter 1 m³ / über 1 m³ unter 200 kg / über 200 kg', price: '€ 7,00 / € 28,00 pauschal / € 266,00 pro t' },
      { item: 'Sperrmüll unter 1 m³ / über 1 m³ unter 300 kg / über 300 kg', price: '€ 7,00 / € 28,00 pauschal / € 266,00 pro t' },
      { item: 'Bauschuttgemische bis 200 kg / darüber', price: '€ 7,00 pauschal / € 61,00 pro t' },
      { item: 'Baumstämme, Baumstümpfe', price: '€ 0,85 je angefangene 10 kg' },
      { item: 'Sonderabfälle aus Privathaushalten (außer Altöl und Reifen)', price: 'kostenlos' },
      { item: 'Elektroaltgeräte aus privaten Haushalten', price: 'kostenlos' }],
    fees_source_url: kl,
    accepts: A({ tuinafval: 'unter 1 m³ 7,00 €, bis 200 kg 14,00 €, darüber 85,00 €/t', 'bouw-sloopafval': 'unter 1 m³ 7,00 €, bis 200 kg 28,00 €, darüber 266,00 €/t',
      hout: 'Mischholz wie Baustellenabfälle', 'c-hout': 'belastetes Holz', 'grof-restafval': 'unter 1 m³ 7,00 €, bis 300 kg 28,00 €, darüber 266,00 €/t',
      puin: 'Bauschuttgemische bis 200 kg 7,00 €, darüber 61,00 €/t', boomstronken: '0,85 € je angefangene 10 kg', 'harde-kunststof': '', papier: '', metaal: '',
      elektrisch: 'aus Privathaushalten kostenlos', 'koel-vries': 'Elektrogroßgeräte kostenlos', glas: '', textiel: '', banden: 'gebührenpflichtig', mineralwolle: 'Dämmmaterial',
      kca: 'Sonderabfallzwischenlager; private Sonderabfälle außer Altöl und Reifen kostenlos', altolie: 'gebührenpflichtig' }),
    accepts_source_url: 'https://entsorgungszentrum.de/privatkunden/kleinanlieferplatz/',
    none: ['exceptions', 'holidays'], checked_at: '2026-12-18',
    limits: 'Kleinmengen unter 1 m³ zur Pauschalgebühr am Informationsschalter; größere Mengen und Gewerbe über die Waage.',
    notes: ['Kleinanlieferplatz u. a. für Bauschutt, Hartkunststoff, Papier, Sperrmüll, Holz, Baustellenabfall und Metallschrott.', 'Sonderabfallannahme auf der Anlage.'],
    source_url: 'https://www.salzgitter.de/leben/srb/diebesstieg.php' }),
];
