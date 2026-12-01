# 94 — Not-indexed pages: what to update first, and which cannibalized pages to redirect

Date: 1 December 2026 · Analysis only, nothing changed on the site

> **Superseded by report 95 (1 December 2026).** The owner approved an improvement-only strategy. The redirect proposals (section 4), the blog pruning option (section 6) and the "sitewide penalty" wording are **withdrawn**. See `95-recovery-plan.md`. The data in this report remains valid.

## What this is based on

- **Performance:** Search Console export `docs/saudiprivatetransfers.com-Performance-on-Search-2026-12-01.zip`, 30 August to 29 November 2026. Compared with the older export in `docs/search_data` (3 June to 6 August 2026).
- **Not-indexed list:** Search Console "Crawled – currently not indexed", 239 URLs (`…Coverage-Drilldown-2026-12-01.zip`).
- **Current site:** all 489 English pages checked one by one (report 93, `93-page-inventory.csv`).

## 1. What happened in September

| Period | Days | Impressions | Per day | Clicks |
|---|---|---|---|---|
| 3 Jun – 6 Aug | 65 | 6,982 | **107** | 74 |
| 30 Aug – 15 Sep | 17 | 165 | 9.7 | 3 |
| 16 Sep – 31 Oct | 46 | 262 | 5.7 | 4 |
| 1 – 29 Nov | 29 | 118 | 4.1 | 3 |

- **Size of the drop.** Impressions fell by about **95%** from early September and have not recovered. The second half of November is the lowest so far (2.4 a day).
- **Who lost the most.** Generic blog posts, mostly unrelated to transfers, went from 100–290 impressions each to about zero:
  - miqat locations, airport Wi-Fi, SIM cards, how much cash to carry, currency exchange, the August weather, entry requirements, the Masjid al-Haram guide.
  - The main money pages fell too: Madinah Airport 170 → 5, Dammam city 159 → 17, Khobar → Bahrain 120 → 0, Najran 108 → 4.
- **Likely cause.** A site-wide drop like this, across every section at once, is how Google's quality systems normally act. It re-rates the whole site rather than penalising single pages. The site matches the usual triggers:
  - **Size vs trust:** ≈490 English and ≈400 Arabic pages on a young domain.
  - **Off-topic, mass-produced blog posts:** posts like Wi-Fi, SIM, cash, currency, weather, digital nomads, school holidays, Expo and FIFA. Many were published in bulk in September–October, in English and Arabic.
  - **Near-duplicate pages:** ≈120 English pages compete for the same searches (report 93). Many routes, distance pages and point pages had thin, templated text with claims that weren't true (fixed price, flight tracking, rest stops).
- **What has been fixed already.** The rebuilds since 19 November address the quality of the money pages. Google has mostly **not seen them yet**: most not-indexed URLs were last crawled June–October, and the homepage on 10 September.
- **Recovery.** It usually comes after Google re-crawls the improved site and the next core update re-rates it. It takes weeks to months. Removing or merging weak pages is part of the fix.

**Technical checks (all fine):**

- The live homepage returns 200 with `index, follow`, a self-canonical and en/ar hreflang.
- `www` and `http` redirect correctly.
- robots.txt allows Googlebot (it only blocks AI-training bots).
- The 4 homepage entries on the not-indexed list are:
  - three are the `www` / `http` variants, which is normal;
  - **the main homepage itself was last crawled on 10 September**, before the rebuild on 26 November.

## 2. The 239 not-indexed URLs

| Group | URLs | Action |
|---|---|---|
| A. Rebuilt pages that Google hasn't re-crawled yet | 50 | Request indexing (section 5) |
| B. Not rebuilt yet | 79 | **Update** (section 3) or **redirect** (section 4) |
| C. Blog posts | 62 | Decision needed (section 6) |
| D. Already redirected (old hotel pages) | 48 | Nothing to do |

## 3. Pages to update, in priority order

Figures are impressions: "now" is 30 Aug – 29 Nov, "before" is Jun–Aug. "Claims" is the number of old claims still on the page.

### Priority 1: money pages and core routes

| Page | Now | Before | Notes |
|---|---|---|---|
| `/routes/bahrain-airport-to-dammam` | 24 | 57 | Rebuild with the Bahrain cluster |
| `/routes/dammam-airport-to-bahrain` | 6 | 69 | Bahrain cluster |
| `/routes/manama-to-dammam` | 0 | 42 | Bahrain cluster |
| `/routes/riyadh-to-bahrain` | 1 | 23 | Bahrain cluster |
| `/routes/dammam-to-bahrain` | 0 | 0 | Bahrain cluster |
| `/routes/dammam-airport-to-khobar` | 1 | 73 | Core DMM route |
| `/routes/khobar-to-dammam-airport` | 6 | 12 | Its return |
| `/contact` | 26 | 19 | Position 3. Quick improvement: more real company details. |
| `/terms-and-conditions` | 6 | 4 | Check it matches the quotation-based policy |
| `/airport-transfer/hail-airport` | 2 | 48 | 16 claims |
| `/airport-transfer/yanbu-airport` | 7 | 21 | 12 claims |
| `/taxi-service/buraidah` | 0 | 52 | 8 claims |
| `/taxi-service/taif` | 0 | 5 | Taif Airport already rebuilt |
| `/routes/hofuf-to-riyadh` / `/routes/riyadh-to-hofuf` | 9 / 1 | 17 / 18 | Riyadh–Eastern corridor |
| `/routes/riyadh-to-khobar` | 3 | 13 | 12 claims |
| `/jeddah/jeddah-airport-to-jeddah-corniche` | 0 | 58 | Best Jeddah point page |
| `/jeddah/jeddah-airport-to-al-balad` | 0 | 13 | |
| `/routes/madinah-to-jeddah-airport` | 0 | 7 | Reverse of rebuilt pages |
| `/routes/madinah-to-alula` | 7 | 0 | |
| `/routes/riyadh-to-taif` | 1 | 13 | |

### Priority 2: Saudi-side border routes (can be done now, same wording as the rebuilt border pages)

- `/routes/riyadh-to-al-batha-border`
- `/routes/al-batha-border-to-dammam`
- `/routes/al-batha-border-to-riyadh`
- `/routes/dammam-airport-to-khafji-border`
- `/routes/dammam-to-khafji-border`

### Priority 3: cross-border routes (need your answer on cross-border service first)

- `/routes/al-khobar-to-doha` (7 now / 36 before), `/routes/riyadh-to-qatar-border` (5 / 35)
- `/routes/dammam-to-kuwait-city` (3 / 36), `/routes/dammam-to-kuwait-airport`
- `/routes/doha-to-dammam-airport`, `/routes/doha-to-riyadh`
- `/routes/amman-to-tabuk` (3 / 28), `/routes/amman-to-alula`, `/routes/amman-to-madinah`
- `/routes/riyadh-to-abu-dhabi`, `/routes/riyadh-to-dubai`, `/routes/dubai-to-riyadh`, `/routes/dubai-to-dammam`, `/routes/dammam-to-dubai`, `/routes/jeddah-to-dubai`, `/routes/dubai-to-jeddah`

### Priority 4: short Eastern Province and AlUla / NEOM routes

- `saihat-to-dammam`, `dammam-airport-to-jubail`, `dammam-to-hofuf`, `khobar-to-dammam`, `dammam-to-khobar`, `dammam-airport-to-saihat`, `dammam-airport-to-dhahran`, `dammam-to-dhahran`
- `alula-airport-to-madinah`, `alula-airport-to-neom`, `alula-to-neom`, `neom-to-alula`, `jeddah-to-kaec`

### Priority 5: remaining point pages (after the redirects in section 4)

- **Jeddah:**
  - railway-station pages (3);
  - `hotels-to-red-sea-mall`, `hotels-to-king-fahd-fountain`, `hotels-to-jeddah-corniche`, `hotels-to-al-balad`;
  - `hotels-to-jeddah-islamic-port` and its return;
  - `jeddah-airport-to-jeddah-park`;
  - `jeddah-city-tour`, `half-day-jeddah-tour`;
  - `private-chauffeur-service-jeddah` (becomes the single chauffeur page).
- **Dammam:** `dammam-corniche-to-dammam-airport`, the business-district pair, `dammam-city-to-king-abdulaziz-port`.
- **Madinah:** `madinah-to-mount-uhud`.
- **Arabic (3):** Hofuf → Riyadh, Riyadh → Tabuk, Hail → Riyadh. Update them with their English pages.

## 4. Cannibalized pages to redirect (301)

Rules I used:

- Redirect only when a stronger page already serves **the same search**.
- Keep reverse-direction pages (A→B vs B→A). They are different journeys.
- Every Arabic partner page is redirected to the Arabic version of the target, so hreflang stays consistent.

### Redirect now: clear duplicates, almost no traffic

| From | To | Why |
|---|---|---|
| `/taxi-service/al-ahsa` | `/taxi-service/hofuf` | Same place. The Hofuf page is rebuilt. |
| `/jeddah/executive-car-service-jeddah` | `/jeddah/private-chauffeur-service-jeddah` | Near-identical, all not indexed |
| `/jeddah/hourly-chauffeur-jeddah` | `/jeddah/private-chauffeur-service-jeddah` | Same |
| `/jeddah/business-transfers-jeddah` | `/jeddah/private-chauffeur-service-jeddah` | Same |
| `/routes/riyadh-airport-to-riyadh` | `/airport-transfer/riyadh-airport` | Same intent as the rebuilt RUH page |
| `/routes/riyadh-to-riyadh-airport` | `/airport-transfer/riyadh-airport` | Same |
| `/routes/madinah-airport-to-madinah` | `/airport-transfer/madinah-airport` | Same (do it with the Madinah Airport rebuild) |
| `/routes/madinah-to-madinah-airport` | `/airport-transfer/madinah-airport` | Same |
| `/routes/alula-airport-to-alula` | `/airport-transfer/alula-airport` | Same |
| `/routes/alula-to-alula-airport` | `/airport-transfer/alula-airport` | Same |
| `/dammam/dammam-airport-to-hotels` | `/airport-transfer/dammam-airport` | Same intent as the rebuilt DMM page |
| `/dammam/hotels-to-dammam-airport` | `/airport-transfer/dammam-airport` | Same |
| `/dammam/dammam-airport-to-dammam-city` | `/airport-transfer/dammam-airport` | Same |
| `/dammam/dammam-city-to-dammam-airport` | `/airport-transfer/dammam-airport` | Same |
| `/dammam/king-abdulaziz-port-to-dammam-hotels` | `/dammam/king-abdulaziz-port-to-dammam-city` | Duplicate pair |
| `/dammam/dammam-hotels-to-king-abdulaziz-port` | `/dammam/dammam-city-to-king-abdulaziz-port` | Duplicate pair |

16 English URLs, plus their Arabic partners where they exist.

### Redirect if you agree: the distance pages (46)

- 46 English `/distance/…` pages (the 4 rebuilt ones excluded) each duplicate a route page.
- They had **zero impressions in both periods**.
- **Proposal:** redirect each one to its route page (for example `/distance/riyadh-to-dammam-distance` → `/routes/riyadh-to-dammam`), and the 50 Arabic distance pages to the matching Arabic route pages.
- This removes about 90 thin URLs in one step.

### Redirect if you agree: blog posts that copy a route or airport page (19)

| Blog post | Redirect to |
|---|---|
| `jeddah-to-madinah-transfer-guide` | `/routes/jeddah-to-madinah` |
| `jeddah-to-taif-taxi-guide` | `/routes/jeddah-to-taif` |
| `riyadh-to-dammam-taxi-guide` | `/routes/riyadh-to-dammam` |
| `makkah-to-madinah-private-taxi-guide` | `/routes/makkah-to-madinah` |
| `riyadh-to-alula-road-trip-guide` | `/routes/riyadh-to-alula` |
| `jeddah-to-yanbu-transfer-guide` | `/routes/jeddah-to-yanbu` |
| `madinah-to-yanbu-transfer-guide` | `/routes/madinah-to-yanbu` |
| `jeddah-to-alula-transport-options` | `/routes/jeddah-to-alula` |
| `riyadh-to-abha-transfer-guide` | `/routes/riyadh-to-abha` |
| `dammam-to-jubail-transfer-guide` | `/routes/dammam-to-jubail` |
| `jeddah-to-riyadh-transfer-guide` | `/routes/jeddah-to-riyadh` |
| `jeddah-airport-to-makkah-taxi-service-guide` | `/makkah/jeddah-airport-to-makkah-umrah` |
| `vip-transfer-jeddah-airport-to-makkah` | `/makkah/jeddah-airport-to-makkah-umrah` |
| `jeddah-airport-driver-meeting-point` | `/airport-transfer/jeddah-airport` |
| `riyadh-airport-driver-meeting-point` | `/airport-transfer/riyadh-airport` |
| `madinah-airport-driver-pickup-guide` | `/airport-transfer/madinah-airport` |
| `riyadh-airport-transfer-business-travelers` | `/airport-transfer/riyadh-airport` |
| `saudi-to-bahrain-taxi-king-fahd-causeway` | `/border-transfers/bahrain-causeway` |
| `king-fahd-international-airport-complete-guide` | `/airport-transfer/dammam-airport` |

### Do not redirect

| Pages | Why |
|---|---|
| A→B and B→A pairs | Different journeys |
| `/cities/X` vs `/taxi-service/X` | `/cities/X` is the hotel hub that the 48 old hotel pages already redirect to. Give them different roles instead. |
| `/routes/jeddah-to-makkah` and `/makkah/jeddah-airport-to-makkah-umrah` | Both rebuilt with separate intents (city vs airport) |
| `/routes/jeddah-airport-to-jeddah` | Rebuilt, Jeddah hotels from JED |

## 5. Request indexing for the rebuilt pages (Group A)

Use Search Console → URL Inspection → "Request indexing", about 10 a day.

| Day | Pages |
|---|---|
| 1 | `/` (homepage), `/umrah-taxi-service`, `/airport-transfer/jeddah-airport`, `/airport-transfer/taif-airport`, `/airport-transfer/tabuk-airport`, `/taxi-service/riyadh`, `/taxi-service/jeddah`, `/taxi-service/khobar`, `/routes/jeddah-to-taif`, `/routes/jeddah-to-madinah` |
| 2 | `/taxi-service/jubail`, `/taxi-service/jazan`, `/taxi-service/hofuf`, `/taxi-service/abha`, `/taxi-service/khamis-mushait`, `/routes/makkah-to-madinah`, `/routes/madinah-to-makkah`, `/routes/riyadh-to-madinah`, `/routes/riyadh-to-makkah`, `/routes/makkah-to-jeddah` |
| 3 | `/cities/madinah`, `/cities/riyadh`, `/border-transfers/qatar-border`, `/border-transfers/uae-border`, `/border-transfers/jordan-border`, `/routes/makkah-to-jeddah-airport`, `/routes/riyadh-airport-to-jeddah`, `/makkah/jeddah-airport-to-makkah-umrah`, `/routes/jubail-to-riyadh`, `/routes/riyadh-to-yanbu` |
| 4 | The rest of Group A: Makkah pages, Taif routes, the Jeddah port and Red Sea Mall pages, Tabuk–AlUla, Dammam–Batha, Dammam–Khafji, Jubail–Dammam |

After that, re-submit `sitemap.xml` in Search Console.

## 6. Blog decision (likely the biggest single factor)

**The situation**

- 62 blog posts are on the not-indexed list. The blog lost the most traffic: 1,647 → 58 impressions on these 62 posts.
- About 30 posts have nothing to do with booking a transfer:
  - Wi-Fi, SIM cards, cash, currency exchange, weather;
  - digital nomads, school holidays, National Day, Expo 2030, FIFA 2034;
  - tourism projects, cashless apps, AI travel planning, scams, solo-tourist safety, entry and visa rules.
- Content like this is what Google's quality systems count against a whole site.

**Options**

1. **Recommended.** Redirect the off-topic posts to `/blog` (or the closest service page), keep and improve the 20–30 posts that genuinely help transfer customers (Umrah transport, airport arrivals, causeway, child seats), and redirect the 19 duplicates in section 4.
2. Leave the blog as it is and rely on the money-page rebuilds. Recovery will probably be slower and weaker.

## 7. What I need from you

1. **Redirects.** OK to apply the 16 "redirect now" redirects (with their Arabic partners)?
2. **Distance pages.** Redirect all 46 (and the Arabic ones) to their route pages?
3. **Blog.** Option 1 (prune off-topic posts and redirect the 19 duplicates) or option 2 (leave)?
4. **Cross-border service.** Do you drive into Bahrain, Qatar, Kuwait, the UAE and Jordan, or only to the Saudi side? This decides Priority 3.
5. **Next rebuild.** Shall we start with Madinah Airport (not on the not-indexed list but the biggest loss: 170 → 5) and the Bahrain cluster?
