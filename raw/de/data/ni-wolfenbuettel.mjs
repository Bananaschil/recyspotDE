import { H, L, R } from '../lib.mjs';
// Abfallwirtschaftsbetrieb Landkreis Wolfenbüttel (ALW).
// Recyclinghof Linden (In den Schönen Morgen, Wolfenbüttel) is closed for rebuilding from 17.08.2026 for about 12 months; not listed.
const hoursUrl = 'https://www.alw-wf.de/index.php/oeffnungszeiten';
const common = { kreis: '03158', operator: 'Abfallwirtschaftsbetrieb Landkreis Wolfenbüttel (ALW)', appointment: 'none', phone: '05331 84-999' };
export default [
  L({ ...common, city: 'Börßum', district: 'Bornum', site: 'evz-bornum', name: 'Entsorgungs- und Verwertungszentrum (EVZ) Bornum',
    address: 'Entsorgungs- und Verwertungszentrum Bornum, 38312 Börßum-Bornum',
    hours: H('mo-do 07:30-16:30; fr 07:30-14:00; sa 08:30-13:00'), hazardous: true,
    access: 'Private und gewerbliche Anlieferer.',
    hours_note: 'Bei hohem Andrang endet der Einlass eine halbe Stunde vor Schließung; Annahme von Asbest und Mineralfasern endet 1 Stunde vor Schließung.',
    notes: ['Während der Schließung des Recyclinghofs Linden uneingeschränkte Annahme aller Abfallarten.', 'Recyclinghof, Sonderabfallzwischenlager (Kleinstmengen gefährlicher Abfälle), Holzplatz und Kompostwerk auf dem Gelände.', 'Gewerbliche Abfälle nur hier.'],
    fees_source_url: 'https://www.alw-wf.de/index.php/satzungen',
    lat: 52.080838, lng: 10.609335,
    source_url: hoursUrl }),
  L({ ...common, city: 'Elbe', district: 'Klein Elbe', site: 'klein-elbe', name: 'Recyclinghof Klein Elbe', address: 'Recyclinghof Klein Elbe, 38274 Elbe',
    hours: H('mo-do 09:00-15:00; fr 09:00-12:30'),
    alt_hours: [{ label: 'Sommer (1. April bis 31. Oktober)', hours: H('mo-mi 09:00-15:00; do 09:00-17:00; fr 09:00-12:30'), period: { from: '04-01', to: '10-31' } }],
    rules: [R('sa 09:00-12:00', { nth: [1] })],
    hours_note: 'Zusätzlich ganzjährig am 1. Samstag im Monat 9:00-12:00 Uhr. Schadstoffannahme nur donnerstags und freitags.',
    hazardous: true, limits: 'Annahme bis max. 1 m³.',
    access: 'Sonderabfälle nur in Kleinmengen aus Privathaushalten; gewerbliche Sonderabfälle nur im EVZ Bornum.',
    fees: [{ item: 'Leuchtstoffröhren, Kühlgeräte, Styropor, Sonderabfall, Elektroschrott, Sperrmüll (jeweils aus Privathaushalten)', price: 'kostenlos' },
      { item: 'Folien (unverschmutzt), Schrott/Metall, Tintenpatronen, CDs, Federbetten, Korken, Altkleider, Altschuhe, Pappe, Zeitungspapier', price: 'kostenlos' }],
    fees_source_url: 'https://www.alw-wf.de/index.php/79-deponien/211-recyclinghof-klein-elbe-1',
    notes: ['Angenommen werden u. a. Sperrmüll, Bauabfälle, Bauschutt, Papier, Glas, Altkleider, Elektro- und Kühlgeräte, Folien, Gartenabfälle, Reifen und Verpackungen.'],
    lat: 52.075959, lng: 10.258177,
    source_url: hoursUrl }),
  L({ ...common, city: 'Dettum', district: 'Weferlingen', site: 'bodenlager-weferlingen', name: 'Bodenlager Weferlingen', address: 'Bodenlager Weferlingen 1, 38173 Dettum-Weferlingen',
    hours: H('mo 07:30-15:30; di-do 07:30-16:00; fr 07:30-13:00'),
    rules: [R('sa 09:00-12:00', { nth: [1] })],
    hours_note: 'Zusätzlich am 1. Samstag im Monat 9:00-12:00 Uhr. Schadstoffmobil jeden 1. Dienstag im Monat 11:00-15:00 Uhr.',
    fees: [{ item: 'Alttextilien, Papier/Pappe/Karton, Altglas', price: 'kostenlos' }, { item: 'Grünabfälle, Baum- und Strauchschnitt bis 1 m³', price: 'geringe Gebühr' }],
    fees_source_url: 'https://www.alw-wf.de/index.php/79-deponien/184-bodenlager-weferlingen',
    notes: ['Während der Schließung des Recyclinghofs Linden: Grünschnitt, Papier, Altglas, Alttextilien, Sperrmüll, Metallschrott und Altholz (A II-A III).'],
    lat: 52.163219, lng: 10.69042,
    source_url: hoursUrl }),
];
