import { H, L, X, A } from '../lib.mjs';
// GfA Lüneburg gkAöR (Landkreis und Hansestadt Lüneburg): Entsorgungszentrum Bardowick + 3 Recyclinghöfe (Sa only).
const hoursUrl = 'https://gfa-lueneburg.de/kontakt/oeffnungszeiten.html';
const rhUrl = 'https://gfa-lueneburg.de/service/direktanlieferungen/recyclinghoefe.html';
// Round 8: Weihnachtsanzeige 2026 (Bild auf der Startseite); Gebührensatzung 2026 § 2 Abs. 2 (Selbstanlieferung: Entgelte der Anlage, Barzahlung); Kundeninformationen; Sammelstellenliste 2025.
const xUrl = 'https://gfa-lueneburg.de/wp-content/uploads/2026/11/Weihnachtsanzeige_2026.jpg';
const satzung = 'https://gfa-lueneburg.de/wp-content/uploads/2026/01/Abfallgebuehrensatzung_Landkreis_Lueneburg_2026_Lesefassung.pdf';
const common = { kreis: '03355', operator: 'GfA Lüneburg gkAöR', appointment: 'none', exceptions_source_url: xUrl,
  payment: 'Entgelte bei Selbstanlieferung grundsätzlich bar bei der Anlieferung.', payment_source_url: satzung,
  none: ['fees', 'holidays'], checked_at: '2026-12-18',
  verify: '[quelle] Keine veröffentlichte Entgeltliste für Selbstanlieferungen (Satzung verweist auf die Entgelte vor Ort).' };
const rh = {
  ...common, hours: H('sa 09:00-12:00'), source_url: rhUrl,
  access: 'Keine Gewerbekunden; nur Abfälle aus dem Landkreis Lüneburg (Benutzungsordnung).', phone: '04131 9232-0 (GfA)',
  accepts_source_url: rhUrl, exceptions: X({ '2026-12-26': 0, '2027-01-02': 0 }), hazardous: false,
  accepts: A({ hout: '', metaal: 'auch Aluminium, Kleinmetall, Kabelreste', papier: '', banden: '', puin: 'nur mineralisch, unverschmutzt', elektrisch: 'nur Kleingeräte', tuinafval: '', folie: 'nur saubere Folien', piepschuim: '', restafval: 'nur kleine Mengen (bis 1 m³ bzw. 10 Säcke), kein Anspruch auf Annahme' }),
  not_accepted: ['asbest', 'luiers', 'grond', 'kca', 'koel-vries', 'boomstronken'],
  limits: 'Wertstoffe (u. a. Altholz, Metalle, Papier, Altreifen, mineralischer Bauschutt, Elektrokleingeräte, Grünabfälle, Folien, Styropor) bis 2 m³; Restabfälle nur in kleinen Mengen.',
  notes: ['Keine Annahme von Asbest, Sonderabfällen, Haushaltsgroßgeräten, Bodenaushub und Stubben.', 'Teilweise Annahme gegen Entgelt.'],
};
export default [
  L({ ...common, city: 'Bardowick', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Bardowick (GfA-Zentraldeponie)', address: 'Adendorfer Weg 7, 21357 Bardowick', phone: '04131 92320',
    hours: H('mo-fr 07:00-16:30; sa 08:00-13:00'), hours_note: 'Samstags keine Annahme von gewerblichen Abfällen und Altakten, keine Entladung per Stapler.', source_url: hoursUrl,
    exceptions: X({ '2026-12-24': 0, '2026-12-25': 0, '2026-12-26': 0, '2026-12-31': 0, '2027-01-01': 0, '2027-01-02': 0 }), hazardous: true,
    accepts_source_url: 'https://gfa-lueneburg.de/service/downloads/direktanlieferungen-deponie-sammelstellen.html',
    accepts: A({ kca: 'Haushaltsübliche Mengen für Privathaushalte aus Hansestadt und Landkreis kostenlos', batterijen: '', lampen: 'auch Leuchtstoffröhren', elektrisch: 'Klein- und Großgeräte', cd: '', cartridges: '',
      tuinafval: 'kostenpflichtig', hout: '', 'bouw-sloopafval': 'Bau- und Renovierungsabfälle gegen Entgelt', asbest: 'nur verpackt in Big-Bags (max. 1.000 kg)', mineralwolle: 'in verschlossenen KMF-Big-Bags',
      vlakglas: 'Flachglas/Fenster', piepschuim: '', 'harde-kunststof': 'PVC' }),
    access: 'Kostenlose Sonderabfall-Abgabe nur für Privathaushalte aus Hansestadt und Landkreis Lüneburg; Wohnsitzprüfung möglich.',
    limits: 'Sonderabfälle nur in haushaltsüblichen Mengen; Asbest-Big-Bags max. 1.000 kg.' }),
  L({ ...rh, city: 'Bleckede', district: 'Nindorf', site: 'recyclinghof-nindorf', name: 'Recyclinghof Bleckede-Nindorf', address: 'Bei der ehemaligen Deponie, Bleckede-Nindorf' }),
  L({ ...rh, city: 'Amt Neuhaus', district: 'Zeetze', site: 'recyclinghof-zeetze', name: 'Recyclinghof Zeetze', address: 'An der Bäk 15 A, Zeetze' }),
  L({ ...rh, city: 'Amelinghausen', site: 'recyclinghof', name: 'Recyclinghof Amelinghausen', address: 'Hinter dem Klärwerk, Amelinghausen' }),
];
