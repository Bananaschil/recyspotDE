import { H, L, A } from '../lib.mjs';
// Eigenbetrieb Stadtentsorgung Neustadt (ESN): one Wertstoffhof in der Nachtweide.
const SRC = 'https://www.neustadt.eu/Service/Eigenbetrieb-Stadtentsorgung-Neustadt-ESN-/Wertstoffhof/?NavID=4057.183.1';
export default [
  L({
    kreis: '07316', city: 'Neustadt an der Weinstraße', site: 'nachtweide', name: 'Wertstoffhof Neustadt',
    operator: 'Eigenbetrieb Stadtentsorgung Neustadt (ESN)', address: 'Nachtweide 7b, Neustadt an der Weinstraße',
    hours: H('mo 07:15-11:45,13:00-16:30; di-fr 08:15-11:45,13:00-16:30; sa 08:00-12:30'),
    appointment: 'none',
    appointment_note: 'Samstags ist vor der Anlieferung eine Terminbuchung nötig (Grün- und Gartenabfall samstags weiterhin ohne Termin).',
    appointment_url: 'https://www.neustadt.eu/Service/Eigenbetrieb-Stadtentsorgung-Neustadt-ESN-/Wertstoffhof/index.php?La=1&object=tx,2636.10520.1&kuo=2&sub=0&NavID=4057.183',
    access: 'Zentrale Anlaufstelle für Neustadter Haushalte; gewerbliche Anlieferer aus Neustadt nach Preisliste.',
    fees: [
      { item: 'Sperrabfall (bis 200 kg), Glas, Papier, Batterien u. a. aus Neustadter Haushalten', price: 'kostenlos' },
      { item: 'Gewerbliche Anlieferungen und nicht andienungspflichtige Abfälle', price: 'nach Preisliste' },
    ],
    fees_source_url: 'https://www.neustadt.eu/index.php?La=1&NavID=4057.183&object=med,2636.10720.1.PDF',
    accepts: A({ 'grof-restafval': 'kostenlos bis 200 kg', glas: 'kostenlos', papier: 'kostenlos', batterijen: 'kostenlos', tuinafval: '' }),
    verify: '[quelle] Gebührenübersicht (https://www.neustadt.eu/index.php?La=1&object=tx,4057.854.1&kuo=2&NavID=4057.183.1&sub=0) und Preisliste-PDF liefern 404.',
    source_url: SRC, checked_at: '2026-12-18',
  }),
];
