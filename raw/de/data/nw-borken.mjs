import { H, L } from '../lib.mjs';
// Kreis Borken: the Entsorgungsgesellschaft Westmünsterland (EGW) runs Wertstoffhöfe in most Kommunen.
// Bocholt (ESB) and Isselburg run their own. Südlohn and Velen use the EGW site Gescher, Estern 41.
const k = '05554';
const egw = 'https://egw.de/wertstoffhoefe/';
const flyer = (f) => `https://egw.de/wp-content/uploads/sites/14/${f}`;
const common = {
  kreis: k, operator: 'Entsorgungsgesellschaft Westmünsterland mbH (EGW)', appointment: 'none',
  access: 'Private und (klein-)gewerbliche Anlieferer aus dem Kreis Borken; kostenfreie Annahme nur für Abfälle aus privaten Haushalten der eigenen Kommune; Personalausweis mitbringen.',
  notes: ['Nicht alle Abfälle sind kostenlos; Einzelheiten im Flyer des Standorts.'],
  source_url: egw, checked_at: '2026-12-16',
};
const site = (city, slug, name, address, hours, f, extra = {}) =>
  L({ ...common, city, site: slug, name, address, hours: H(hours), fees_source_url: flyer(f), ...extra });
export default [
  site('Borken', 'einsteinstrasse', 'EGW-Wertstoffhof Borken', 'Einsteinstraße 23, 46325 Borken', 'mo-fr 14:00-18:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Borken.pdf',
    { phone: '02861 6054747', hazardous: true, notes: ['Nicht alle Abfälle sind kostenlos; Einzelheiten im Flyer des Standorts.', 'Schadstoffannahme dienstags 14:00-18:00 Uhr.'] }),
  site('Gescher', 'estern', 'EGW-Wertstoffhof Gescher', 'Estern 41, 48712 Gescher', 'mo-fr 08:00-16:30; sa 08:00-13:00', '2025/12/Wertstoffhof-Gescher.pdf',
    { notes: ['Nicht alle Abfälle sind kostenlos; Einzelheiten im Flyer des Standorts.', 'Auch Wertstoffhof für Südlohn und Velen.'] }),
  site('Gronau', 'eper-strasse', 'EGW-Wertstoffhof Gronau', 'Eper Straße 73-77, 48599 Gronau', 'mo-do 13:00-17:30; fr 08:30-17:30; sa 08:30-15:30', '2026/04/Wertstoffhof-Gronau.pdf'),
  site('Heiden', 'siemensstrasse', 'EGW-Wertstoffhof Heiden', 'Siemensstraße 31, 46359 Heiden', 'fr 13:00-18:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Heiden.pdf'),
  site('Legden', 'zur-dinkel', 'EGW-Wertstoffhof Legden', 'Zur Dinkel 22, 48739 Legden', 'mi 16:00-19:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Legden.pdf'),
  site('Raesfeld', 'steenbreede', 'EGW-Wertstoffhof Raesfeld', 'Steenbreede 9, 46348 Raesfeld', 'mi 16:00-19:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Raesfeld.pdf'),
  site('Rhede', 'zum-kottland', 'EGW-Wertstoffhof Rhede', 'Zum Kottland 8, 46414 Rhede', 'mo-fr 08:30-17:30; sa 09:00-13:00', '2025/12/Wertstoffhof-Rhede.pdf'),
  site('Schöppingen', 'in-den-kaempen', 'EGW-Wertstoffhof Schöppingen', 'In den Kämpen 50, 48624 Schöppingen', 'mo 15:00-18:00; fr 15:00-18:00; sa 09:00-13:00', '2025/12/Wertstoffhof-Schoeppingen.pdf'),
  site('Stadtlohn', 'schuetzenweg', 'EGW-Wertstoffhof Stadtlohn', 'Schützenweg 41, 48703 Stadtlohn', 'fr 13:00-18:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Stadtlohn.pdf'),
  site('Vreden', 'ellewick', 'EGW-Wertstoffhof Vreden', 'Ellewick 3b, 48691 Vreden', 'mi 13:00-18:00; fr 13:00-18:00; sa 08:00-13:00', '2025/12/Wertstoffhof-Vreden.pdf',
    { district: 'Ellewick' }),
  L({ kreis: k, city: 'Bocholt', site: 'schaffeldstrasse', name: 'ESB-Wertstoffhof Bocholt', operator: 'Entsorgungs- und Servicebetrieb Bocholt (ESB)',
    address: 'Schaffeldstraße 74, 46395 Bocholt', appointment: 'none', phone: '02871 953-3401',
    hours: H('di-fr 09:00-18:00; sa 09:00-13:00'), hazardous: true,
    fees: [{ item: 'Restmüll bis 0,2 m³', price: '5,00 €' }, { item: 'Restmüll 0,2-0,5 m³', price: '10,00 €' }, { item: 'Restmüll 0,5-1,0 m³', price: '15,00 €' }],
    fees_source_url: 'https://www.bocholt.de/muellabfuhr/_/Abfallkalender_2026_89066%20(002).pdf',
    limits: 'Grünabfall in haushaltsüblichen Mengen bis 2 m³; Leichtverpackungen max. 20 Säcke pro Anlieferung.',
    notes: ['Elektrogeräte, Grünabfall (ganzjährig) und Schadstoffe in der Schadstoffbox.', 'Bei Containertransporten kurze Sperrungen möglich.'],
    source_url: 'https://www.bocholt.de/muellabfuhr/_/Abfallkalender_2026_89066%20(002).pdf', checked_at: '2026-12-16' }),
  L({ kreis: k, city: 'Isselburg', site: 'huettenstrasse', name: 'Wertstoffhof der Stadt Isselburg', operator: 'Stadt Isselburg',
    address: 'Hüttenstraße 25, Isselburg', appointment: 'none', phone: '0162 7496944',
    hours: H('di 14:00-17:00; fr 14:00-18:00; sa 09:00-13:00'),
    alt_hours: [{ label: 'Winterzeit', hours: H('di 14:00-17:00; fr 14:00-17:00; sa 09:00-13:00'), period: { wintertime: true, offset_days: 0 } }],
    access: 'Nur für Bürgerinnen und Bürger der Stadt Isselburg; Personalausweis mitbringen.',
    payment: 'Nur bargeldlos',
    fees: [{ item: 'Grün- und Baumschnitt, Äste', price: 'kostenfrei' }, { item: 'Rasenschnitt', price: '1,50 € je Abfallsack' },
      { item: 'Bauschutt und Baumischabfälle (bis 3 m³), Altholz, Styropor', price: 'gebührenpflichtig' }],
    fees_source_url: 'https://www.isselburg.de/de/optigov/?ansicht=dienstleistung&eintrag=69',
    limits: 'Bauschutt und Baumischabfälle bis 3 m³.',
    notes: ['Auch Sperrgut, Altmetall, Elektrogeräte und Kartonagen.'],
    source_url: 'https://www.isselburg.de/de-wAssets/docs/rathaus/Abfallkalender-2026.pdf', checked_at: '2026-12-16' }),
  L({ kreis: k, city: 'Reken', site: 'gewerbering', name: 'Wertstoffhof der Gemeinde Reken', operator: 'Gemeinde Reken',
    address: 'Gewerbering 3, 48734 Reken', appointment: 'none',
    hours: H('fr 15:00-17:00; sa 08:00-13:00'),
    notes: ['Auf dem Betriebsgelände der Firma Logermann.', 'Annahme u. a. von Baumischabfall, Bauschutt, sauberem Rigips, Erde und Steinen, Grünabfall, Sperrmüll, Altholz und Elektroschrott.', 'Sperrgut kostenlos gegen Vorlage der ausgefüllten Sperrmüllkarte.'],
    source_url: 'https://www.reken.de/de/leben/gemeindeinfos/abfallkalender.php', checked_at: '2026-12-18' }),
  L({ kreis: k, city: 'Ahaus', site: 'max-planck-strasse', name: 'Wertstoffhof der Stadt Ahaus', operator: 'Stenau Entsorgungs- und Kreislaufwirtschaft GmbH & Co. KG (im Auftrag der Stadt Ahaus)',
    address: 'Max-Planck-Straße 1, 48683 Ahaus', appointment: 'none',
    hours: H('di-do 13:00-17:00; fr 13:00-18:00; sa 09:00-14:00'),
    access: 'Ausschließlich für Ahauser Privatpersonen; Personalausweis bereithalten.',
    limits: 'Ohne Sondergebühr max. 3 m³ pro Anlieferung.',
    notes: ['Ohne Sondergebühr: sperrige Grün- und Gartenabfälle (kein Rasenschnitt, keine Wurzelballen), Altholz aus dem Haushalt, Sperrmüll, Elektroaltgeräte, Altmetall, Altpapier, Verpackungen.', 'Keine Gewerbe- und Baumischabfälle, kein Bauschutt, keine Fenster und Türen.', 'Kostenloser Kompost (max. 1 m³) für Ahauser Bürger.'],
    source_url: 'https://ahaus.optigov.app/api/download/dokument/109', checked_at: '2026-12-18' }),
];
