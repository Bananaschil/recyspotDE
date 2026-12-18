# DE data: where it stands and how to resume

**Update 2026-12-18 (round 8, in the new repo `D:ecyspot DE`):** every field filled for every Hof (same schema as recyspot NL): `accepts` (fixed WASTE keys in `lib.mjs`, `A()`), `not_accepted`, `fees_year`, `holidays`, `none` (checked, not published). 3,514 locations; accepts on 3,413 (avg 13.5 types); 2027 fees on 347; 432 `verify` (saison 187, quelle 161, 2027 52, blocked 23, neu 9). The rise in verify is new findings, e.g. 106 ZAW Donau-Wald Höfe with winter hours only. Remaining gaps: `node raw/de/gaps.mjs` (accepts 88: Gießen 14, Südwestpfalz 10, Traunstein 19, Ravensburg Gemeinde-Höfe 20, singles). Coordinates: only 1,229 official; geocoding source not decided (Herbert: OSM/Nominatim vs official-only vs BKG licence). Removed in round 8: Weinböhla (ZAOE, closes 31.12.2026). Known new Höfe 2027: ZAOE Coswig and Neustadt/Sa., Lübbecke Borsigstraße, Karlsruhe Schäferstraße closes.

State on 2026-12-18 after round 7 (branch `de-data`; no PR, not merged): **3,514 locations, 386 of 400 Kreise done, 95.9% of the population, 187 records flagged `verify`.** 14 Kreise (3.4 million people) are still open; run `node raw/de/open.mjs` for the list.

**Is it finished? No.** The collection is about 96% done, and the data is not ready to publish. Four things are left (below). The German site itself does not exist yet: so far there is only data (`site/src/data/locations-de.json`).

## Recommended next step

Early January 2027, once the 2027 Abfallkalender and fee lists are online: a **2027 re-check round** with agents (point 3), starting with the `[2027]`, `[saison]` and `[neu]` flags from round 7. Building the German pages can happen any time after that; the NL site launches first (January 2027).

## Resume after a break

Background agents do not carry over to a new session. Start fresh ones instead.

1. `node raw/de/build.mjs`, then `node raw/de/open.mjs`. This lists the open Kreise per Land, with the latest status note for each.
2. Agent prompt pattern: "Read raw/de/AGENT-BRIEF.md (all Round sections) and follow it exactly. Your Kreise: … Status file `raw/de/status/<name>-r7.json` (or higher). Do not commit." Give each agent an explicit list of Kreis codes, and tell agents which files other agents are editing at the same time.
3. Status files: later rounds override earlier ones (any `-rN`). A note starting with `done` clears the Kreis; `none: <reason + official url>` means there is no public Hof and counts as done.
4. After each batch or usage-limit stop: check, build, commit (don't commit while another agent is mid-sweep over many files; commit only the finished agent's files then).
   - `for f in raw/de/data/*.mjs; do node --check $f || echo BAD $f; done`
   - `node raw/de/check-file.mjs raw/de/data/*.mjs` (OK, no ERROR)
   - `node raw/de/build.mjs`
   - commit `raw/de`, `site/src/data/locations-de.json` and `site/docs/COVERAGE-DE.md`

## Still to do

### 1. 14 partial Kreise (3.4 M people)
Round 6 (2026-12-18) checked every remaining Gemeinde that could be reached. What is left is almost only sites that cannot be read from here, even in Chrome:
- **Bad TLS certificates / unreachable:** abg-lippe.de (Lippe), wuelfrath.de (Mettmann), biebesheim.de (Groß-Gerau), liederbach.de (Main-Taunus), taufkirchen-mucl.de (München LK), abfallwirtschaft.wittmund.de (Langeoog/Spiekeroog), bad-laasphe.de (Siegen-Wittgenstein), gemeinde-neuberg.de (Main-Kinzig), malsfeld.de, schrecksbach.de, edermuende.de (Schwalm-Eder). ebsdorfergrund.de (Marburg-Biedenkopf) has only an IPv6 address, which this network cannot reach. Fix: e-mail the operator (Herbert sends it), try from another network, or wait.
- **emil-hille.de works again** (fixed 2026-12-18): Minden-Lübbecke is done.
- **Other gaps:** Bad Zwesten (site relaunched, no waste page), Jesberg (404), Waldeck-Frankenberg Geismar summer hours + street, Werra-Meißner and Hersfeld-Rotenburg Gemeinden with no findable waste page (see status notes), Bad Kreuznach Waldlaubersheim (closed for rebuilding; AWB app only lists containers), Siegen-Wittgenstein Netphen/Bad Laasphe (only paper referral / TLS).
- **Private Höfe:** only in Kreise without any public Hof (round-5 rule). Round 6 removed two private firms an agent had added in Schwalm-Eder and Hersfeld-Rotenburg.

### 2. 187 `verify` records (round 7 done 2026-12-18)
Round 7 reviewed every flag; about 170 were resolved on a current official page. Every remaining flag starts with a tag:
- **[saison] 80:** only winter hours are published now; re-check in spring.
- **[quelle] 81:** official sources disagree or a detail (house number, PLZ) is missing.
- **[2027] 11:** dates or hours for 2027 not out yet; re-check in January.
- **[neu] 7:** Hof opening, rebuilding or closing (e.g. Lübbecke Borsigstraße opens 01.01.2027, Bürstadt Feb 2027, Battenberg Q1 2027, Kirn, Burgbernheim after a fire).
- **[blocked] 8:** RSAG Swisttal/Eitorf/Sankt Augustin (hours widget needs a token, also in Chrome), Dirks Erndtebrück (site does not load), Bad Kreuznach AWB app (3 Höfe, API 401), Kreiswerke Delitzsch (kwdz.de, needs the external-content cookie category: ask Herbert).
On the NL/BE site a city page with any `verify` is set to `noindex`; decide before the DE launch whether `[saison]` alone should block indexing.

Removed on purpose because they close before launch: Zell a. Main (Würzburg LK, 30.12.2026), Großaitingen, Hiltenfingen, Kleinaitingen, Klosterlechfeld (Augsburg LK, 31.12.2026), AWSH Stapelfeld (30.12.2026).

Decided by Herbert (2026-12-18): the Landshut Wertstoff-Entsorgungszentrum stays under Stadt Landshut (09261), although it is physically in Altdorf (09274), because only Stadt residents may use it.

### 3. 2027 re-check (before any DE launch)
- Fees and hours change around 1 January. Announced changes: Freudenstadt (8 RecyclingCenter + 11 RecyclingStationen), Karlsruhe (Hagsfeld closes), Lübbecke (new Hof Borsigstraße, in the data with `verify`: hours only "geplant", no house number), Arnsberg (new hours), Waldshut Gurtweil (closes), Ludwigsburg Kornwestheim (reopening?).
- **Winter hours only** (read from week-plan widgets in December): Heilbronn LK, Unterallgäu, Lörrach, Pfaffenhofen, Ortenau, Landsberg, Oberallgäu/Lindau (ZAK). Re-check summer hours in spring.
- **Date lists end** when the published dates end; refresh with the new Abfallkalender: Enzkreis, Limburg (AWZ Beselich), Südliche Weinstraße, Höxter, Aitrach, Gaienhofen, Öhningen, Rhön-Grabfeld, Sinntal.
- Christmas/New Year exceptions are missing for Berlin (BSR), München and Frankfurt.

### 4. The German site does not exist yet
No DE pages, copy, URL structure or SEO checks yet. `site/scripts/check-data.mjs` does not handle DE. The opening logic for `rules` is ready in `site/src/lib/season.mjs` (`ruleSpans`, `nextRuleDates`, `isOpenNow(hours, exceptions, now, rules)`); the pages can use `nextRuleDates` to show "Nächste Termine".

## Decisions taken (2026-12-16)
- **Irregular openings** go in `rules` (even/odd KW, n-th weekday, date lists; AGENT-BRIEF Round 5). Known gaps: Urbach ("2./4. zusammenhängender Fr+Sa" is not exact in months starting on a Saturday; explicit dates only for May 2027), Wunsiedel kurze/lange Woche (parity inferred from 2026, which had 53 weeks).
- **Kreise without a public Hof:** private Höfe count when an official page refers residents to them (Siegen-Wittgenstein, Odenwaldkreis); `operator` = firm, referral in `notes`, conditions in `access`. `none` only when an official page confirms there is no Hof (Kulmbach, Helmstedt, Cochem-Zell, Kyffhäuserkreis, Neustadt a.d.Waldnaab).
- **Cookie walls:** accept a single needed cookie category only with Herbert's okay per site (done for Landsberg, "Abfallplus" only; kwdz.de "external content" approved 2026-12-18).
- **Bad Kreuznach:** booking windows come from a draft Abfallwirtschaftskonzept (Nov 2025); `verify` on all 4 Höfe.
- **Temporarily closed Höfe** stay in with `verify` (Dillingen Bächingen/Haunsheim).
