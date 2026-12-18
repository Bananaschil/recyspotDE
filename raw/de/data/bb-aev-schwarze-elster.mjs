import { H, X, L, R } from '../lib.mjs';
// Abfallentsorgungsverband Schwarze Elster (AEV): Landkreise Elbe-Elster (12062) and Oberspreewald-Lausitz (12066).
// Six Wertstoffhöfe; hours and closing days from the AEV Abfallkalender 2026 (current) and 2027, addresses/coords from the website.
const page = 'https://www.schwarze-elster.de/abfallentsorgung/wertstoffhoefe';
const k26 = 'https://www.schwarze-elster.de/_Resources/Persistent/b/8/0/f/b80f7371ba8bdcea20e77ecdecb9baafb4f9a5cf/Abfallkalender%202026.pdf';
const k27 = 'https://www.schwarze-elster.de/_Resources/Persistent/2/4/3/9/2439d8362b32796ad5787b0204067c596b677caf/Abfallkalender%202027.pdf';
const op = 'Abfallentsorgungsverband Schwarze Elster (AEV)';
// "Vom 23.12.2026 bis 02.01.2027 bleiben alle Wertstoffhöfe geschlossen" (Kalender 2026); same for 23.12.2027-02.01.2028 (Kalender 2027).
const days = (from, n) => Array.from({ length: n }, (_, i) => new Date(Date.UTC(...from.split('-').map((v, j) => (j === 1 ? v - 1 : +v))) + i * 864e5).toISOString().slice(0, 10));
const xmas = [...days('2026-12-23', 11), ...days('2027-12-23', 11)];
const ex = (...extra) => X(Object.fromEntries([...xmas, ...extra].sort().map((d) => [d, 0])));
const common = {
  operator: op, appointment: 'unknown',
  fees: [
    { item: 'Sperrmüll bis 6 m³', price: 'kostenlos' },
    { item: 'Leichtverpackungen, Papier/Pappe (private Haushalte), Elektrogeräte, Schrott, CDs/DVDs, Toner, Energiesparlampen, Alttextilien und Schuhe, Batterien', price: 'kostenlos' },
    { item: 'Altreifen, Bauabfälle (Baumischabfall, Bauschutt, belastetes Holz, Fenster, Flachglas, Fliesen usw.), Gipsabfälle, Gartenabfälle, gemischte Siedlungsabfälle, Sperrmüll über 6 m³', price: 'kostenpflichtig nach Preisliste des Wertstoffhofs' },
  ],
  fees_source_url: k27,
  exceptions_source_url: k26,
  notes: ['Abfälle vorsortiert anliefern; vermischte Abfälle werden zurückgewiesen.', 'Bei vollen Containern kann das Personal die Annahme verweigern.'],
};
export default [
  L({ ...common, kreis: '12062', city: 'Finsterwalde', site: 'am-hollaender', name: 'Wertstoffhof Finsterwalde',
    address: 'Am Holländer 19, 03238 Finsterwalde', phone: '0160 98 96 36 03',
    hours: H('mi 10:00-17:00; do 10:00-18:00; fr 10:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27', '2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 10.02., 03.03., 12.08. und 26.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Ofenschutt.', 'Auf dem Betriebsgelände der Fröschke FILA GmbH.'],
    lat: 51.64111, lng: 13.71545, source_url: page }),
  L({ ...common, kreis: '12062', city: 'Bad Liebenwerda', site: 'torgauer-strasse', name: 'Wertstoffhof Bad Liebenwerda',
    address: 'Torgauer Straße 79, 04924 Bad Liebenwerda', phone: '035341 47820',
    hours: H('di 12:00-17:00; do 12:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 02.02., 16.02., 03.08. und 17.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Bauschutt, Gartenabfällen und Ofenschutt.', 'Auf dem Gelände der Wuerth Baumaschinen GmbH.'],
    lat: 51.51624, lng: 13.38253, source_url: page }),
  L({ ...common, kreis: '12062', city: 'Herzberg (Elster)', site: 'osterodaer-strasse', name: 'Wertstoffhof Herzberg',
    address: 'Osterodaer Straße 10, 04916 Herzberg (Elster)', phone: '03535 24 55 50',
    hours: H('di 12:00-18:00; do 12:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme an jedem 2. Dienstag im Monat, 14:00-17:00 Uhr.', 'Von den kostenpflichtigen Abfällen nur gemischte Siedlungsabfälle und Sperrmüll über 6 m³.', 'Betriebsstätte der Remondis Brandenburg GmbH.'],
    lat: 51.69452, lng: 13.25793, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Lauchhammer', site: 'ikw-strasse', name: 'Wertstoffhof Lauchhammer',
    address: 'IKW-Straße 16-18, 01979 Lauchhammer', phone: '0175 24 35 19 6',
    hours: H('mo 11:30-17:00; di 11:30-18:00'), rules: [R('sa 08:00-12:00', { weeks: 'odd' })],
    hours_note: 'Zusätzlich samstags 08:00-12:00 Uhr, aber nur in ungeraden Kalenderwochen.',
    exceptions: ex(),
    notes: [...common.notes, 'Keine Annahme von Schadstoffen; Schadstoffannahme montags 15:00-18:00 Uhr bei der Entsorgungszentrum GmbH, Zur alten Post 2, 01979 Lauchhammer.', 'Keine Annahme von Asbest, Bitumenplatten, Dachpappe, Dämmmaterial und Ofenschutt.'],
    lat: 51.47749, lng: 13.78636, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Hörlitz', site: 'an-der-hochkippe', name: 'Wertstoffhof Hörlitz',
    address: 'An der Hochkippe 3, 01968 Hörlitz', phone: '0151 52 53 57 04',
    hours: H('mo 10:00-17:00; di 10:00-18:00; mi-fr 10:00-17:00; sa 08:00-12:00'),
    exceptions: ex('2027-03-27', '2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 11.02., 22.02., 09.08. und 23.08., jeweils 13:00-17:00 Uhr.'],
    lat: 51.51904, lng: 13.95394, source_url: page }),
  L({ ...common, kreis: '12066', city: 'Freienhufen', site: 'bergmannstrasse', name: 'Wertstoffhof Freienhufen',
    address: 'Bergmannstraße 44, 01983 Freienhufen', phone: '0151 62 67 39 15',
    hours: H('do 11:30-18:00; fr 11:30-17:00'),
    exceptions: ex('2027-11-26'), hazardous: true,
    notes: [...common.notes, 'Schadstoffannahme 2027 am 04.02., 18.02., 05.08. und 19.08., jeweils 13:00-17:00 Uhr.', 'Keine Annahme von Dachpappe und Ofenschutt.'],
    lat: 51.58206, lng: 13.98032, source_url: page }),
];
