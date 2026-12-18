import { H, X, L, A } from '../lib.mjs';
// Stadtkreis Ulm: 7 Recyclinghöfe der Entsorgungs-Betriebe der Stadt Ulm (EBU).
const SRC = 'https://www.ebu-ulm.de/abfall/recyclinghoefe.php';
const SMALL = H('di-fr 16:00-18:00; sa 10:00-13:00,14:00-16:00');
const MID = H('mo-fr 14:00-18:00; sa 09:00-13:00,14:00-18:00');
// Annahmeliste "Folgende Abfälle können Sie auf allen Recyclinghöfen anliefern" (Stand 2026-12-18).
const ACC = {
  'grof-restafval': '4 Anlieferungen je bis 1 m³ pro Jahr kostenlos, weitere 25 € pro m³',
  hout: '4 Anlieferungen je bis 1 m³ pro Jahr kostenlos, weitere 25 € pro m³',
  puin: '2 Anlieferungen je bis 0,5 m³ pro Jahr kostenlos, weitere 29 € pro 0,5 m³',
  textiel: '', batterijen: '', elektrisch: 'nur Elektrokleingeräte und IT-/Unterhaltungselektronik ohne Bildschirme', papier: '',
  'harde-kunststof': 'nach Annahmeliste', pmd: '', lampen: '', metaal: '', cartridges: '',
};
const NOT = ['altolie', 'banden', 'gasflessen', 'c-hout', 'asbest', 'mineralwolle'];
const SAT = '[quelle] Samstag: Seite Recyclinghöfe nennt 10-13 und 14-16 Uhr, die Tabelle auf der Startseite https://www.ebu-ulm.de/index.php 9-13 und 14-18 Uhr.';
const base = (o) => L({
  kreis: '08421', city: 'Ulm',
  operator: 'Entsorgungs-Betriebe der Stadt Ulm (EBU)',
  appointment: 'none',
  accepts: A(ACC),
  not_accepted: NOT,
  hazardous: false,
  phone: '0731 166-7777',
  access: 'Nur für Ulmer Privathaushalte und Ulmer Gewerbebetriebe in haushaltsüblichen Mengen. Aktuellen Abfallgebührenbescheid (Code wird gescannt) und Ausweis mitbringen.',
  limits: 'Haushaltsübliche Menge: 1 m³ Wertstoffe pro Anlieferung; Bauschutt max. 0,5 m³ pro Anlieferung (größere Mengen zur Bauschuttdeponie Donaustetten).',
  fees: [
    { item: 'Sperrmüll und Altholz: 4 Anlieferungen je bis 1 m³ pro Jahr', price: 'kostenlos' },
    { item: 'Bauschutt: 2 Anlieferungen je bis 0,5 m³ pro Jahr', price: 'kostenlos' },
    { item: 'Weitere Anlieferungen Sperrmüll/Altholz', price: '25 € pro m³' },
    { item: 'Weitere Anlieferungen Bauschutt', price: '29 € pro 0,5 m³' },
  ],
  fees_source_url: SRC,
  hours_note: 'Letzter Einlass 15 Minuten vor Schließung; Abladen muss bis Ende der Öffnungszeit beendet sein. Änderungen an Feiertagen veröffentlicht die EBU im Newsbereich.',
  notes: ['Abfälle vorsortiert in offenen Behältnissen oder transparenten Säcken anliefern; gemischte Anlieferungen oder geschlossene Säcke werden zurückgewiesen.', 'Personal hilft nicht beim Abladen.', 'Auch Altfenster und Kabel werden angenommen.', 'Asbest nur auf der Bauschuttdeponie Donaustetten.'],
  none: ['payment', 'exceptions', 'holidays'],
  checked_at: '2026-12-18',
  source_url: SRC,
  ...o,
});
export default [
  base({ district: 'Böfingen', site: 'boefingen', name: 'Recyclinghof Böfingen', address: 'Böfinger Steige 41, Ulm', hours: MID }),
  base({ district: 'Donaustetten', site: 'donaustetten', name: 'Recyclinghof Donaustetten', address: 'Bei der Bauschuttdeponie Donaustetten, Ulm', hours: SMALL }),
  base({ district: 'Einsingen', site: 'einsingen', name: 'Recyclinghof Einsingen', address: 'Am Bahnhof, Ulm-Einsingen', hours: SMALL, verify: SAT }),
  base({ district: 'Eselsberg', site: 'eselsberg', name: 'Recyclinghof Eselsberg', address: 'In der Wanne 90, Ulm', hours: MID }),
  base({
    district: 'Grimmelfingen', site: 'grimmelfingen', name: 'Recyclinghof Grimmelfingen', address: 'Kuhbergring 1, Ulm',
    hours: H('mo 13:00-18:00; di-sa 09:00-13:00,14:00-18:00'),
    hazardous: true,
    accepts: A({ ...ACC, elektrisch: 'auch Bildschirme und Elektrogroßgeräte', 'koel-vries': '', kca: 'max. 20 l bzw. 20 kg pro Monat, Behälter max. 15 l' }),
    limits: 'Haushaltsübliche Menge: 1 m³ Wertstoffe pro Anlieferung; Problemabfälle max. 20 l bzw. 20 kg pro Monat, Behälter max. 15 l; Bauschutt max. 0,5 m³ pro Anlieferung.',
    notes: ['Nur hier: Bildschirme, Elektrogroßgeräte, Kühlgeräte und Problemabfälle.', 'Abfälle vorsortiert in offenen Behältnissen oder transparenten Säcken anliefern (Säcke hier erhältlich, 25 Stück 8,40 €).', 'Personal hilft nicht beim Abladen.', 'Asbest nur auf der Bauschuttdeponie Donaustetten.'],
  }),
  base({ district: 'Jungingen', site: 'jungingen', name: 'Recyclinghof Jungingen', address: 'Albstraße 102, Ulm', hours: SMALL }),
  base({ district: 'Wiblingen', site: 'wiblingen', name: 'Recyclinghof Wiblingen', address: 'Wiblinger Ring 139, Ulm', hours: SMALL, verify: SAT }),
];
