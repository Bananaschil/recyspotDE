import { H, L, X, A } from '../lib.mjs';
const src = 'https://stadtbauhof.bayreuth.de/abfall/entsorgungseinrichtungen/';
const detail = 'https://stadtbauhof.bayreuth.de/abfall/entsorgungseinrichtungen/staedtischer-wertstoffhof/';
export default [
  L({
    kreis: '09462', city: 'Bayreuth', site: 'drossenfelder-strasse',
    name: 'Wertstoffhof der Stadt Bayreuth', operator: 'Stadt Bayreuth (Stadtbauhof)',
    address: 'Drossenfelder Straße 4, 95445 Bayreuth',
    hours: H('mo-fr 10:00-17:30; sa 09:00-13:00'),
    hours_note: 'Von 13:00 bis 14:00 Uhr keine Annahme von Problemmüll.',
    hazardous: true,
    phone: '+49 921 251845',
    limits: 'Gartenabfälle bis 0,5 m³; Bauschutt bis 50 l; Sperrmüll nur ein kleineres Einzelstück (z. B. ein Stuhl).',
    notes: [
      'Problemabfälle, Elektro-Altgeräte und Kunststoff-Gebrauchsgegenstände (PE/PP) werden angenommen.',
      'Größere Mengen brennbaren Sperrmülls nimmt die Müllumladestation kostenlos von Bayreuther Haushalten an.',
    ],
    accepts: A({
      pmd: 'Verkaufsverpackungen, befüllte Gelbe Säcke', piepschuim: 'kein Baustyropor', papier: '', glas: 'farbsortiert', metaal: 'Dosen, Eisenschrott, Kupfer, Messing, Edelstahl, Aluminium, Kabelabfälle',
      tuinafval: 'bis 0,5 m³', textiel: 'nur saubere, tragbare Kleidung und paarweise Schuhe', kca: 'am Annahme-Container (13–14 Uhr keine Annahme)', batterijen: 'Haushaltsbatterien',
      elektrisch: '', 'koel-vries': '', lampen: 'Leuchtstoffröhren, Energiesparlampen, LED-Lampen', cd: '', kurk: 'sauberer Kork', cartridges: '', frituurvet: '',
      'harde-kunststof': 'nur PE und PP, kostenlos; keine Kfz-Teile', puin: 'bis 50 Liter, max. Kantenlänge 50 cm, unvermischt', 'grof-restafval': 'nur ein kleinerer Gegenstand (z. B. 1 Stuhl)',
    }),
    accepts_source_url: detail,
    not_accepted: ['gips', 'tapijt', 'matrassen'],
    fees: [{ item: 'Gebrauchsgegenstände aus Kunststoff (PE/PP)', price: 'kostenlos' }], fees_source_url: detail,
    access: 'Für Haushalte der Stadt Bayreuth; Formular „Herkunftsnachweis für den Wertstoffhof“ auf der Website des Stadtbauhofs.',
    appointment: 'none', none: ['payment', 'holidays'], checked_at: '2026-12-18',
    exceptions: X({ '2026-12-24': 0, '2026-12-31': 0, '2027-01-02': 0 }),
    exceptions_source_url: src,
    source_url: src,
  }),
];
