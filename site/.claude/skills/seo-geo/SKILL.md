---
name: seo-geo
description: Make Recyspot pages rank in Google and Bing (SEO) and get cited by AI answers such as Google AI Overviews / AI Mode, ChatGPT search, Perplexity and Copilot (GEO). Use when creating or changing any page type, template, title, description, schema, sitemap, robots, internal links or hreflang, when adding data fields that show on pages, when planning content, and before every deploy (run `npm run check-seo`).
---

# SEO and GEO for Recyspot (state of practice: November 2026)

Rules are tagged by how solid the evidence is:
- **[Google]** stated in Google's own documentation or guidance.
- **[Study]** measured in a published study. Almost all GEO studies are vendor correlations, so treat them as direction, not law.
- **[Ours]** a house rule that follows from this site's situation.

## 1. The two things that can kill this site

### 1.1 Scaled content abuse (the real risk)
This is a programmatic site: 900+ pages from one JSON file. Google's spam policy targets pages "generated for the primary purpose of manipulating search rankings and not helping users", whether made by automation, people or both **[Google]**. It was enforced hard in the March, June and August 2026 spam updates; templated location pages and thin affiliate pages were the common casualties, and a hit is site-wide and takes months to recover from.

What keeps us on the right side:
1. **Every page must hold facts you can't get from the template alone.** A page that only swaps the city name and an hours table is the textbook pattern. See section 3 for the minimum content per page.
2. **No page without verified data.** `verify` → `noindex` → out of the sitemap (automatic). Never publish a city page as a placeholder.
3. **No AI-written filler.** Every sentence is generated from a data field or states a specific, sourced fact. If a sentence would be equally true on every page, it belongs in the footer or nowhere.
4. **Affiliate blocks stay secondary.** One lead block, below the park information. A page whose main content is the partner block is "thin affiliation" **[Google]**.
5. **Grow in batches.** Add an operator at a time, check Search Console → Pages after each batch. If "Crawled – currently not indexed" climbs above ~30% of a template's URLs, stop adding and enrich instead.
6. The test before shipping any new page type: *would this page deserve to exist if search engines did not?*

### 1.2 Zero-click
For "openingsuren recyclagepark X", Google increasingly answers on the results page from the operator's site and the park's Google Business Profile, and click-through drops sharply when an AI Overview appears **[Study]**. We cannot win on hours alone. Our reason to exist is what neither the operator page nor a Business Profile gives in one place:
- all parks of a city side by side, with which is open now and which is open on Saturday/Sunday;
- who may enter (residents only? ID card? which neighbouring parks you may also use);
- fees per waste type and free quotas, comparable across operators;
- appointment and vehicle rules (trailer, van, height limit);
- closures on public holidays and seasonal hours;
- the nearest alternative when a park is closed.

Build toward these. They are also the "non-commodity" content Google says AI search rewards **[Google]**.

## 2. Current state (audit of 16 Nov 2026) and priorities

Already in place: static HTML, unique title/H1/description per page, canonical, reciprocal `nl-BE`/`fr-BE` hreflang, `RecyclingCenter` + `BreadcrumbList` JSON-LD, sitemap without noindex pages and with `lastmod` from `checked_at`, `robots.txt` with AI search crawlers allowed, source link + check date on every location.

Weak spots, in priority order:
1. **Thin city pages.** Only 57 of 515 locations have `fees`; 247 have `access`. About 25 Flemish pages are under 120 words. Fees and access rules are set per operator, so one fee table per intercommunale fills dozens of pages. Do this before anything else: IVAREM, ILvA, IOK, Limburg.net, MIWA, IGEAN, Verko, IMOG, EcoWerf, IVIO, IVBO, IVM, IDM, MIROM, IVVO, then the Walloon intercommunales (Intradel, BEP, Tibi, Idelux, Ipalle, InBW, Hygea).
2. **No coordinates.** Add `lat`/`lng` (from the official page or the address) → `geo` in schema, a map link, and "nearest other parks" links.
3. **No holiday closures.** Add `closed_dates` per operator (official holiday lists) → banner on the page and `specialOpeningHoursSpecification` in schema.
4. **No question or comparison pages** (section 5).
5. **Titles over 65 characters** on long place names; **province and home descriptions** too long (`/fr/recyparcs/henegouwen/` is 570 characters).
6. **Dutch pages cover 6 of ~360 milieustraten.**

## 3. Page specs

### 3.1 City page (`/recyclagepark/[city]/`, `/fr/recyparc/[city]/`, `/milieustraat/[city]/`)
- **Title** ≤ 65 chars: `Recyclagepark {City}: openingsuren, tarieven en afspraak`. If over 65, drop "en afspraak", then shorten to `Recyclagepark {City}: openingsuren en tarieven`. Never truncate mid-word.
- **H1** = the title's first part plus the same intent; exactly one per page.
- **Meta description** 120–158 chars, generated, cut at a word boundary. Lead with the fact people want (number of parks, Sunday/Saturday, appointment), not with the site name. Google rewrites descriptions freely, so do not over-invest.
- **Answer block at the very top** (the `.lede`), 40–80 words, full sentences, each true on its own if quoted alone: how many parks, where, today's hours, weekend opening, appointment yes/no, who may enter, cheapest/free rule. AI answers quote the top of the page far more than the rest and favour direct "X is Y" statements **[Study]**. Name the park and the city in each sentence; no "it", "here" or "this park".
- **Per location card**: name, address, operator, hours table (semantic `<table>` with `<th scope="row">`), seasonal table when `alt_hours` exists, appointment rule, access rule, fees, payment methods, limits, phone, source link, `gecontroleerd op {date}`.
- **Fees as a table** when present: waste type | price | unit | free quota. Tables and concrete numbers get extracted and cited more than prose **[Study]**.
- **"Open now" badge** is progressive enhancement only. The hours must be in the HTML: AI crawlers do not run JavaScript **[Study]**.
- **Links out of the page**: other parks of the same operator the resident may use, nearest 3 parks in other municipalities (once geocoded), the province hub, relevant question pages. Descriptive anchor text ("Recyclagepark Aalst"), never "klik hier".
- **Minimum to be indexable [Ours]**: hours + address + source + check date + at least two of {access rule, appointment rule, fees, limits, phone}. A city that fails this stays `noindex` until enriched. Add this rule to `needsVerification` when the fee/access backlog is done.
- **Closed parks**: keep the URL, say it is closed in the first sentence, give the replacement park and link it. Do not delete (people still search for it).

### 3.2 Province hub (`/recyclageparken/[province]/`, `/fr/recyparcs/[province]/`)
- Title `Recyclageparken {Provincie}: alle {n} parken met openingsuren`.
- Description ≤ 158 chars: count of parks and municipalities, how many open on Saturday and Sunday. Do **not** list place names in the description.
- Intro of 2–3 generated sentences with real numbers (parks, operators, how many need an appointment, how many open on Sunday).
- A sortable-looking but static table: municipality | parks | operator | Saturday | Sunday | appointment. This is the page that can earn links and citations, because nobody else has the comparison.
- Hubs with fewer than 5 municipalities (Brussels, Waals-Brabant today) need the operator explanation and the table to avoid being thin.

### 3.3 Home (`/`, `/fr/`)
- Title ≤ 65: `Recyclageparken en milieustraten: openingsuren en tarieven`.
- One paragraph stating what the site is, how many parks, how data is sourced and how often checked. Links to all province hubs. `WebSite` + `Organization` JSON-LD here only.
- No giant keyword list of cities. Link provinces; provinces link cities.

### 3.4 Operator pages (to build) `/beheerder/[operator]/`
One per intercommunale: which municipalities, which parks a resident may use, the fee table, access system (eID, badge, quota), holiday closures, source. High value, low duplication, and where the fee data naturally lives.

### 3.5 Question and comparison pages (to build)
See section 5. Each: a 2-sentence answer at the top, then the table that proves it, then the method and check date.

### 3.6 Trust pages
`/over/` (who runs the site, a real name, how data is collected, how often checked, how to report an error), `/contact/`, `/privacy/`, `/disclaimer/`, all in NL and FR and linked in every footer. Named authorship and a visible method raise both ranking trust and AI citation rates **[Study]**. Affiliate disclosure in the footer and next to the lead block.

## 4. Technical rules

**Indexing**
- `noindex` pages never appear in the sitemap; indexable pages always do. `npm run check-seo` enforces it.
- Sitemap `lastmod` = newest `checked_at` on the page. **Only change `checked_at` when the source was actually re-checked.** Google treats fake freshness as spam, and wrong hours destroy the product **[Google]**.
- Canonical = self, absolute, with trailing slash. One URL per page; no query-string variants.
- Redirect, never delete: if a slug changes, add a 308 in `vercel.json`.

**Languages**
- Belgian pages: `hreflang="nl-BE"` and `fr-BE`, each page listing itself and the other, reciprocal. Add `x-default` pointing to the language of the park's region (NL for Flanders, FR for Wallonia).
- Dutch (NL) milieustraat pages have no alternate. `<html lang>`: `nl-BE`, `fr-BE` or `nl`.
- French pages of Flemish towns and Dutch pages of Walloon towns are legitimate (language-border and Brussels-area residents) but low-demand. Keep them factual; if Google leaves them unindexed, that is fine. Never machine-translate free text into them: only translated labels plus data.
- Place names: use `placenames.mjs` exonyms in titles and H1 (Bruxelles/Brussel, Liège/Luik, Mons/Bergen).

**Structured data** (JSON-LD, must mirror what is visible)
- `RecyclingCenter` per location: `name`, `address` (PostalAddress with `addressCountry`), `telephone`, `url` (our page), `sameAs` (the official page), `openingHoursSpecification` (24h `HH:MM`), `geo` when known, `specialOpeningHoursSpecification` for holiday closures, `areaServed`.
- `BreadcrumbList` on every non-home page. `WebSite` + `Organization` on home. `ItemList` on province hubs.
- `FAQPage`: optional. Google stopped showing FAQ rich results on 7 May 2026 **[Google]**; the markup is still valid and harmless, and other engines may read it, but it earns no visible result. Only mark up questions that are answered visibly on the page.
- There is no special "AI schema". Google says accurate normal structured data is enough **[Google]**. Studies disagree on whether schema raises LLM citations at all **[Study]**; we keep it because it is cheap and helps Google and Bing understand hours.
- Validate changed templates with the Schema.org validator and Google's Rich Results Test.

**Crawlers**
- `robots.txt` (generated by `src/pages/robots.txt.js`) allows everything. Keep `OAI-SearchBot` and `Bingbot` allowed: `OAI-SearchBot` decides whether ChatGPT search can use us, and ChatGPT search and Copilot lean on Bing's index. `GPTBot` is training only; we allow it too (being in the training data is not harmful for a facts site).
- Bing Webmaster Tools is as important as Search Console for this reason. Submit the sitemap in both.
- **IndexNow** on every deploy with the URLs whose data changed (Bing, Yandex, Seznam, Naver; Google does not support it).
- If the site ever sits behind Cloudflare, switch off its default AI-bot blocking.

**Speed**
- Static HTML, system fonts, no framework JS, no images above the fold. Keep first contentful paint well under 1 s; fast pages are cited more **[Study]**. Ads (later) go below the hours and must reserve their height to avoid layout shift.

**Things that are not worth time**
- `llms.txt`: Google says it is not needed, and a 300K-domain study found no link with citations. A 20-line file is harmless; do not build `llms-full.txt` or markdown mirrors.
- "Chunking" content for AI, rewriting for every query variant, keyword density: Google says its systems do not need this **[Google]**.
- Hidden text for AI, cloaked "AI versions" of pages, fake reviews, bought links: spam.

## 5. Content that earns rankings, links and citations

Pages only we can build, straight from the data (each needs ≥ 10 rows of real data before it ships):
- "Welke recyclageparken zijn op zondag open?" per province and for Flanders/Wallonia.
- "Recyclageparken zonder afspraak" / "met afspraak".
- "Wat kost het recyclagepark? Tarieven per intercommunale vergeleken" (grofvuil, steenpuin, groenafval, asbest).
- "Waar kan ik met asbest / autobanden / gasflessen / matrassen terecht in {provincie}?" (needs an `accepted` field per operator).
- "Recyclagepark open op {feestdag}" pages, published 3–4 weeks before: Kerstvakantie, Nieuwjaar, Pasen, Hemelvaart, 21 juli, 11 november. Update them, keep the URL year-free (`/recyclagepark-open-kerstvakantie/`), put the year in the title.
- "Met een aanhangwagen of bestelwagen naar het recyclagepark: regels per beheerder".
- French equivalents for Wallonia and Brussels ("recyparc ouvert le dimanche", "tarifs recyparc", "recyparc sans rendez-vous").

Original data is what gets cited: sites with their own data are cited several times more often than plain directories **[Study]**. So publish one small "state of" page per year with numbers nobody else has (share of parks open on Sunday, share needing an appointment, price range for grofvuil per province) and pitch it to regional press.

Keywords: Flemings search "containerpark" far more than "recyclagepark"; H1 uses the official "recyclagepark", the answer block and one H2 mention "containerpark". Wallonia: "recyparc" (official) plus "parc à conteneurs". NL: "milieustraat", plus the local name where it differs ("afvalbrengstation", "milieupark", "recyclingstation"). Use the name the operator uses in the park name, the generic term in the title.

## 6. Off-site: mentions beat links for AI

- Brand mentions correlate with AI visibility far more than backlinks do **[Study]**. Use one name everywhere, spelled the same.
- Ask operators and municipalities to link "een fout melden / overzicht openingsuren" after every correction we send them.
- Regional press and neighbourhood sites: pitch the Sunday list, the fee comparison and the holiday overview, each time with one local number.
- Reddit (r/belgium, r/Belgium2, r/thenetherlands) and Facebook neighbourhood groups: answer real questions with the fact first and the link second, from a personal account. Never mass-post. Reddit is still among the most cited sources **[Study]**.
- Do not create Google Business Profiles for parks we do not run. Do suggest edits to wrong hours in existing ones; it is fair use of our data and it builds nothing for us, so only when cheap.
- `Organization` `sameAs` to our own profiles once they exist.

## 7. Measuring

Monthly, write the numbers in `docs/seo-log.md`:
- Search Console: indexed vs. "Crawled – not indexed" per template, top queries, clicks per page type. AI Overview / AI Mode traffic is included in Search Console totals.
- Bing Webmaster: indexed pages, IndexNow submissions, and its AI performance report for Copilot citations.
- Vercel Analytics referrers: chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com.
- 15 fixed test prompts in ChatGPT, Perplexity and Google AI Mode ("is het recyclagepark in Aalst zondag open?", "wat kost grofvuil in het containerpark van Gent?", "recyparc Namur horaires samedi"). Record: cited yes/no, and who is cited instead. Engines overlap little, so check each **[Study]**.
- Any page with impressions but position > 20 for 3 months: enrich or merge, do not leave it.

## 8. Before every deploy

1. `npm run check-data`
2. `npm run build`
3. `npm run check-seo` → zero errors. Warnings about title/description length and thin pages are the to-do list; do not let the thin-page count grow.
4. For a new or changed template: open one built page and read the first 80 words aloud. If it does not answer "can I go there now, and what do I need?", fix the template.
5. After deploy: IndexNow ping for changed URLs.

## 9. Hard don'ts
- No pages for places without verified data, no "coming soon" pages.
- No copied text from operator sites beyond facts (hours, prices, rules are facts; their sentences are theirs).
- No aggregator data, ever.
- No doorway variants ("containerpark {city}" and "recyclagepark {city}" as separate pages): one page per city per language.
- No changing `checked_at` without checking.
- No ads or lead blocks above the hours.
