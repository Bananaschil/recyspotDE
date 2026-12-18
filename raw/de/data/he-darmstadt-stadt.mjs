import { H, X, L } from '../lib.mjs';
// Wissenschaftsstadt Darmstadt (06411). EAD (Eigenbetrieb für kommunale Aufgaben und Dienstleistungen) runs the Recyclinghof
// on the EAD-Gelände and the Darmstädter Recycling Zentrum (DRZ) in Arheilgen.
const src = 'https://ead.darmstadt.de/leistungen-informationen/kreislaufwirtschaft/recyclinghof/';
const closed = 'https://ead.darmstadt.de/schliesszeiten/';
const sheet = 'https://ead.darmstadt.de/fileadmin/user_upload/Servicedatenblatt_OEffnungszeiten.pdf';
const xmas = X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0 });
export default [
  L({
    kreis: '06411', city: 'Darmstadt', site: 'recyclinghof-sensfelderweg', name: 'Recyclinghof Darmstadt (EAD)',
    operator: 'EAD – Eigenbetrieb für kommunale Aufgaben und Dienstleistungen der Wissenschaftsstadt Darmstadt',
    address: 'Sensfelderweg 33, 64293 Darmstadt', phone: '06151 / 13 46 000',
    hours: H('mo,di,do 08:00-17:00; mi 13:00-18:00; fr 08:00-16:00; sa 09:00-13:00'), appointment: 'none',
    hours_note: 'Über separate Zufahrt auf dem EAD-Gelände. Geschlossen an Feiertagen, Karsamstag, Heinerfest-Montag, am Umwelt- und Familientag sowie an Heiligabend und Silvester.',
    exceptions: xmas, exceptions_source_url: closed,
    access: 'Für Darmstädter Bürgerinnen und Bürger sowie kleingewerbliche Betriebe; Personalausweis bei der Anlieferung vorzeigen.',
    limits: 'Max. 1 m³ pro Anlieferer.',
    fees_source_url: 'https://ead.darmstadt.de/fileadmin/user_upload/EAD/Dateien/Abfall-A-Z/Recyclinghof_01.23.pdf', // Abgabe teilweise kostenpflichtig
    hazardous: true,
    notes: ['Annahme u. a. von Bauschutt/Baumischabfällen, Mischkunststoffen, Metall, Altholz, Altpapier, Sperrmüll, Fenstern und Türen, Altreifen und Elektroschrott.',
      'Sonderabfallsammelstelle auf dem Gelände: Di, Fr 10-14 Uhr, Mi 13-18 Uhr, 1. Samstag im Monat 9-13 Uhr.'],
    source_url: src,
  }),
  L({
    kreis: '06411', city: 'Darmstadt', district: 'Arheilgen', site: 'drz-roentgenstrasse', name: 'Darmstädter Recycling Zentrum (DRZ)',
    operator: 'DRZ Darmstädter Recycling Zentrum GmbH (je 50 % EAD Darmstadt und Meinhardt Städtereinigung)',
    address: 'Röntgenstraße 12, 64291 Darmstadt-Arheilgen', phone: '06151 39677-15',
    hours: H('mo-fr 06:00-16:00; sa 08:00-12:00'), appointment: 'none',
    hours_note: 'Geschlossen an Feiertagen sowie an Heiligabend und Silvester.',
    exceptions: xmas, exceptions_source_url: sheet,
    fees: [
      { item: 'Sperrmüll', price: '276,96 € pro t' },
      { item: 'Baumischabfall', price: '284,48 € pro t' },
      { item: 'Bauschutt ohne Fremdstoffe', price: '69,00 € pro t' },
      { item: 'Holz A I-A III', price: '77,05 € pro t' },
      { item: 'Reifen ohne / mit Felge', price: '3,00 € / 6,50 € pro Stück' },
      { item: 'Papier/Kartonagen, Metallschrott, Verpackungen', price: 'kostenlos' },
    ],
    fees_source_url: 'https://www.drz-gmbh.de/fileadmin/user_upload/Dokumente/Preisliste/2027_Preisliste_DRZ.pdf',
    limits: 'Abrechnung nach Gewicht; laut Preisliste gilt ein Mindestgewicht von 200 kg für die Abrechnung.',
    notes: ['Preise für Endkunden laut Preisliste ab 01.01.2027 (inkl. MwSt.).', 'Keine Annahme von Asbest, Eternit, Dachpappe, Bitumenbahnen, Kühl- und Gefriergeräten, E-Herden, Trocknern und Waschmaschinen.'],
    source_url: 'https://www.drz-gmbh.de/das-unternehmen/oeffnungszeiten', checked_at: '2026-12-18',
  }),
];
