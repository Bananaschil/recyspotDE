// Which verify flags hide a page from search engines (noindex)?
// Only doubts about the core facts do: regular opening hours, the address, whether the location is open
// or exists, and whether you need an appointment. Doubts about accepted waste, fees, amounts, the operator
// or holiday hours don't: the page is still useful and correct where it matters.
// [2027] (fees not yet published) and [saison] (other season's hours not yet published) never hide a page.
// The rest is sorted by keywords; OVERRIDES fix the cases the keywords get wrong (reviewed 2026-12-18).
// An override only applies while the flag text still starts the same; a changed flag is sorted afresh.
const HOL = /24\.\s?12|31\.\s?12|24 dec|31 dec|weihnacht|feiertag|silvester|jahreswechsel|zwischen den jahren|kerst|oud(ejaars| en nieuw)|nieuwjaar|feestdag|1\.\s?1\.|01\.01|27\.-30\.12/i;
const CORE = /öffnungszeit|zeiten|geöffnet|\bmo-|\bdi-|\bmi \d|\bsa[- ]|uhr\b|adresse|hausnummer|geschlossen|schließ|termin|ticket|buchung|öffnet|openingstijd|tijden|geopend|adres|huisnummer|gesloten|afspraak|\bopen\b|uur\b|zaterdag|maandag|dinsdag|woensdag|donderdag|vrijdag|existiert|bestaat/i;
const MINOR = {
 "luckau-wittmannsdorf": "[quelle] KAEV-Mitteilung zu Weihnachten 2026/27 nennt Luckau",
 "erbach-entsorgungszentrum": "[quelle] Standortseite nennt Problemstofftermin \"Samstag, 15",
 "munchen-steinhausen": "[neu] Problemstoffannahme wegen Umbau derzeit geschlossen, W",
 "kellmunz-a-d-iller-weiherstrasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "osterberg-babenhauser-strasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "buch-werkstrasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "illertissen-au": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "oberroth-dattenhauser-strasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "pfaffenhofen-a-d-roth-berg": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "holzheim-kirchstrasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "roggenburg-biberach": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "unterroth-bergenstetter-weg": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "wei-enhorn-memminger-strasse": "[quelle] Annahmeliste nur aus einem zweiten Block der AWB-Se",
 "pilsach-pilsach": "[quelle] Annahmeliste (Stand 07-2026) nennt nur Sperrmüll un",
 "bad-salzdetfurth-heinde": "[quelle] Kontaktseite: Heiligabend und Neujahr geschlossen; ",
 "brakel-wertstoffannahme-pahenwinkel": "[quelle] Kreisseite nennt als Juni-Termin weiterhin \"26.06.2",
 "rheine-mesum-moorstrasse": "[quelle] TBR-Seite nennt für Mesum nur Öffnungszeiten und Nu",
 "schwerte-schuetzenstrasse": "[quelle] Stadtseite (Ämter A–Z) nennt nur Adresse und Öffnun",
 "warendorf-neuwarendorf": "[quelle] Nur Öffnungszeiten auf der ECOWEST-Seite; auf waren",
 "dachsenhausen-ukea": "[quelle] Annahmeliste/Gebühren der UKEA laut rlk-abfall.de n",
 "torgau-gewerbering": "[quelle] A.TO-Meldung vom 16.12.2026 nennt Schließung \"am 24",
 "oschatz-rechau-zoeschau": "[quelle] A.TO-Meldung vom 16.12.2026 nennt Schließung \"am 24"
};
const FORCE_CORE = {
 "michelstadt-schrott-koch": "[quelle] Freitagnachmittag: Firmenseite schrottkoch.de 13:00",
 "hainburg-auf-das-loh": "[quelle] Einzige Quelle ist der MZV-Flyer 2024 (Text teils u",
 "hainburg-dieselstrasse": "[quelle] Einzige Quelle ist der MZV-Flyer 2024 (Text teils u",
 "delligsen-wsp-delligsen": "[quelle] Gebührenauszug nennt den Standort Deponie Delligsen",
 "rheinberg-bahnhofstrasse": "[quelle] Stadtseiten nennen nur das \"Betriebsgelände\" des DL",
 "lennestadt-altenhundem": "[quelle] Nur im Abfallsortierungsblatt der Gemeinde Kirchhun",
 "radeberg-zumpe-oststrasse": "[quelle] Abfallkalender 2027 nennt für Oststraße 1e Radeberg"
};

export function coreDoubt(l) {
  const v = l.verify;
  if (!v || /^\[(2027|saison)\]/.test(v)) return false;
  if (MINOR[l.id] && v.startsWith(MINOR[l.id])) return false;
  if (FORCE_CORE[l.id] && v.startsWith(FORCE_CORE[l.id])) return true;
  const text = v.replace(/^\[[^\]]+\]\s*/, '');
  // Holiday sentences don't count: only look at the rest.
  const rest = text.split(/(?<=[.;])\s+/).filter((s) => !HOL.test(s)).join(' ');
  return CORE.test(rest);
}
