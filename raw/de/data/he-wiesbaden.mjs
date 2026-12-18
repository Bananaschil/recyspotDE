import { H, L, X, A } from '../lib.mjs';
// Wiesbaden (06414): ELW – Entsorgungsbetriebe der Landeshauptstadt Wiesbaden. Three Wertstoffhöfe + Kleinannahmestelle auf der Deponie.
const src = 'https://www.elw.de/wertstoffhoefe/kleinannahmestelle';
const flyer = 'https://www.elw.de/fileadmin/elw_webseite/PDF/Wertstoffhofflyer_2026_02.pdf';
const fees = [
  { item: 'Altglas, Altpapier, Altkleider, Elektrogeräte, Metalle, Grünabfall, Bauschutt (sortenrein), Möbel/Sperrmüll', price: 'kostenlos (bis 700 l)' },
  { item: 'Hausmüll und Abfälle zur Verbrennung (Staffelpreis A)', price: '7,50 € je angefangene 80 l' },
  { item: 'Bauabfälle gemischt, Renovierungsabfall, Gipskarton, Holz unbehandelt (Staffelpreis B)', price: '10,40 € je angefangene 80 l' },
  { item: 'KMF (Mineralwolle) im KMF-Sack', price: '23,40 € pro 700-l-Sack' },
  { item: 'PKW-Reifen ohne / mit Felge', price: '5,20 € / 10,50 € pro Stück' },
];
const common = {
  kreis: '06414', city: 'Wiesbaden', operator: 'ELW – Entsorgungsbetriebe der Landeshauptstadt Wiesbaden', appointment: 'none',
  access: 'Nur für Wiesbadenerinnen und Wiesbadener; Abfälle aus anderen Städten und Gemeinden werden nicht angenommen.',
  fees, fees_source_url: flyer, payment: 'Kartenzahlung möglich', source_url: src,
  accepts: A({ glas: 'kostenfrei', textiel: 'kostenfrei', papier: 'kostenfrei', puin: 'kostenfrei (sortenrein, ohne Anhaftungen)', cd: 'kostenfrei', elektrisch: 'kostenfrei', 'koel-vries': 'kostenfrei', tuinafval: 'kostenfrei (Äste bis 12 cm)',
    metaal: 'kostenfrei', 'grof-restafval': 'kostenfrei (Möbel)', matrassen: 'kostenfrei', kurk: 'kostenfrei (Flaschenkorken)', restafval: '7,50 € je angefangene 80 l', 'bouw-sloopafval': '10,40 € je angefangene 80 l',
    gips: '10,40 € je angefangene 80 l', tapijt: '10,40 € je angefangene 80 l', vlakglas: '10,40 € je angefangene 80 l', dakleer: '10,40 € je angefangene 80 l', hout: 'Staffelpreis', 'c-hout': 'Staffelpreis',
    mineralwolle: '23,40 € pro 700-l-KMF-Sack', banden: '5,20 € ohne / 10,50 € mit Felge pro Stück' }),
  accepts_source_url: flyer,
  exceptions: X({ '2026-12-24': 0, '2026-12-31': 0 }), exceptions_source_url: 'https://www.elw.de/aktuelle-meldungen/leerungstermine-rund-um-weihnachten-und-silvester',
  none: ['holidays'], checked_at: '2026-12-18',
  verify: '[2027] ELW und Grünflächenamt werden zum 1. Januar 2027 der Eigenbetrieb „Stadtservice Wiesbaden“; Betreibername und Website danach prüfen. https://www.elw.de/aktuelle-meldungen/die-elw-und-das-gruenflaechenamt-werden-zum-1-januar-2027-der-stadtservice-wiesbaden',
};
const hof = (r) => L({
  ...common, hours: H('di-fr 08:30-17:00; sa 08:30-16:00'),
  limits: 'Max. 700 l (eine Kofferraumladung) pro Anlieferung; größere Mengen nur an der Kleinannahmestelle der Deponie.',
  notes: ['Sonderabfälle nur, wenn das Schadstoffmobil vor Ort ist (einmal im Monat mittwochs 9-15 Uhr).', ...(r.notes || [])], ...r,
});
export default [
  hof({ site: 'nordenstadt', district: 'Nordenstadt', name: 'Wertstoffhof Nordenstadt', address: 'Borsigstraße, 65205 Wiesbaden', phone: '06122 5059815',
    lat: 50.057884, lng: 8.3269506, notes: ['Sonderabfälle nur, wenn das Schadstoffmobil vor Ort ist (einmal im Monat mittwochs 9-15 Uhr).', 'Einfahrt mit Anhänger möglich. Gewerbebetriebe dürfen hier anliefern (mit Gewerbeschein).'] }),
  hof({ site: 'dotzheim', district: 'Dotzheim', name: 'Wertstoffhof Dotzheim', address: 'Willi-Werner-Straße 11, 65199 Wiesbaden', phone: '0611 318700', lat: 50.0695458, lng: 8.1986516 }),
  hof({ site: 'bierstadt', district: 'Bierstadt', name: 'Wertstoffhof Bierstadt', address: 'Kloppenheimer Straße 30, 65191 Wiesbaden', phone: '0611 7153-9624', lat: 50.0862629, lng: 8.2910526 }),
  L({ ...common, site: 'deponie', name: 'Kleinannahmestelle auf der Deponie', address: 'Deponiestraße 15, 65205 Wiesbaden', phone: '0611 7153-8856',
    hours: H('mo-fr 07:00-15:30; sa 08:00-13:00'), hours_note: 'Samstags ist die Waage der Deponie geschlossen.', hazardous: true,
    limits: 'Mengen über 700 l (bis 5 m³) werden nur hier angenommen.',
    notes: ['Einfahrt mit Anhänger möglich. Gewerbebetriebe dürfen hier anliefern (mit Gewerbeschein).', 'Sonderabfallkleinannahme am selben Standort zu denselben Zeiten.', 'Asbest nur nach den Anlieferbedingungen der ELW.'],
    lat: 50.0429106, lng: 8.2642515 }),
];
