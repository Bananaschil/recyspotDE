import { H, L } from '../lib.mjs';
// GfA Lüneburg gkAöR (Landkreis und Hansestadt Lüneburg): Entsorgungszentrum Bardowick + 3 Recyclinghöfe (Sa only).
const hoursUrl = 'https://gfa-lueneburg.de/kontakt/oeffnungszeiten.html';
const rhUrl = 'https://gfa-lueneburg.de/service/direktanlieferungen/recyclinghoefe.html';
const common = { kreis: '03355', operator: 'GfA Lüneburg gkAöR', appointment: 'none' };
const rh = {
  ...common, hours: H('sa 09:00-12:00'), source_url: rhUrl,
  access: 'Keine Gewerbekunden.',
  limits: 'Wertstoffe (u. a. Altholz, Metalle, Papier, Altreifen, mineralischer Bauschutt, Elektrokleingeräte, Grünabfälle, Folien, Styropor) bis 2 m³; Restabfälle nur in kleinen Mengen.',
  notes: ['Keine Annahme von Asbest, Sonderabfällen, Haushaltsgroßgeräten, Bodenaushub und Stubben.', 'Teilweise Annahme gegen Entgelt.'],
};
export default [
  L({ ...common, city: 'Bardowick', site: 'entsorgungszentrum', name: 'Entsorgungszentrum Bardowick (GfA-Zentraldeponie)', address: 'Adendorfer Weg 7, 21357 Bardowick', phone: '04131 92320',
    hours: H('mo-fr 07:00-16:30; sa 08:00-13:00'), hours_note: 'Samstags keine Annahme von gewerblichen Abfällen und Altakten, keine Entladung per Stapler.', source_url: hoursUrl }),
  L({ ...rh, city: 'Bleckede', district: 'Nindorf', site: 'recyclinghof-nindorf', name: 'Recyclinghof Bleckede-Nindorf', address: 'Bei der ehemaligen Deponie, Bleckede-Nindorf' }),
  L({ ...rh, city: 'Amt Neuhaus', district: 'Zeetze', site: 'recyclinghof-zeetze', name: 'Recyclinghof Zeetze', address: 'An der Bäk 15 A, Zeetze' }),
  L({ ...rh, city: 'Amelinghausen', site: 'recyclinghof', name: 'Recyclinghof Amelinghausen', address: 'Hinter dem Klärwerk, Amelinghausen' }),
];
