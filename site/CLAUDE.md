# CLAUDE.md: Recyspot

Read `docs/BRIEFING.md` before doing anything substantial. It explains the why: market, data, money, SEO/GEO and competition. This file is the short version, so keep it short.

## What this is
A static Dutch/French directory of **milieustraten (NL)** and **recyclageparken / containerparken (Flanders, BE)**. It shows opening hours, appointment rules, what to bring and fees per waste type. Revenue comes from lead partners (woningontruiming, afvalcontainer, verhuizen) shown on every page.

## Stack
- Astro 7, fully static, deployed on Vercel. No server, no database yet.
- Data: `src/data/locations.json`, one record per location.
- Pages: `/milieustraat/[city]/` (NL), `/recyclagepark/[city]/` and `/fr/recyparc/[city]/` (every Belgian city in both languages, linked with hreflang), province hubs `/recyclageparken/[province]/` and `/fr/recyparcs/[province]/`, home `/` and `/fr/`.
- Raw collection scripts live outside the site in `raw/` (one builder per operator, `raw/merge.py` writes `src/data/locations.json`).
- Config (site name, domain, partner links): `src/config.mjs`.

## Commands
- `npm run check-data`: validates the JSON and lists open `verify` items. Run it before every build.
- `npm run build`: builds static output to `dist/`.
- `npm run check-seo`: audits `dist/` (titles, descriptions, h1, canonical, hreflang, sitemap vs noindex, JSON-LD, thin pages). Run after every build; zero errors before deploy.
- `npm run dev`: local dev server.

## Non-negotiable rules
1. **Official sources only.** Every value comes from the gemeente, the stad or the waste operator (Cure, IVAGO, IVBO, EcoWerf, Limburg.net…). Never copy from aggregators (grofvuil1.nl, recyclingplatform.nl, openingsuren.vlaanderen, openingsurengids.be…). They are often wrong, and copying them can infringe EU database rights.
2. Every record has `source_url` and `checked_at`. Fees from a different page get `fees_source_url`.
3. If two official pages disagree, or a value is unclear, set `verify` with a one-line reason. Cities with any `verify` item are rendered with `noindex` automatically. Never guess.
4. Accuracy is the product. If you can't confirm a value, leave the field empty rather than filling it in.
5. Partner links always get `rel="sponsored nofollow"`. The lead block stays hidden when a partner `url` is empty.
6. Copy is Dutch on Dutch-language pages and French on `/fr/` pages (labels in `i18n.mjs`, never machine-translated free text). NL pages use "openingstijden / kosten / milieustraat". BE pages use "openingsuren / tarieven / recyclagepark" (and mention "containerpark" in the copy, because Flemish people search for both).

## Skills in this repo
- `.claude/skills/add-locations/`: how to research and add new locations or cities.
- `.claude/skills/seo-geo/`: how to make pages rank in Google and get cited by AI assistants.

## Next tasks
**Follow `docs/LAUNCH.md`.** It is the ordered runbook: launch-readiness, deploy to Vercel, indexing, partner links, then the remaining data (the Netherlands and about 20 Flemish towns). Belgium (Wallonia, Brussels, most of Flanders) is already collected: 515 locations.
Never create accounts or enter passwords for Herbert. Tell him what to do and wait.
