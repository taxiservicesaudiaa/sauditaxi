# 93 — What's left to rebuild, in what order, and how much cannibalization we have

Date: 1 December 2026 · Analysis only, nothing changed on the site

## What this is based on

- **Not-indexed list:** Google Search Console "Crawled – currently not indexed" export (`docs/saudiprivatetransfers.com-Coverage-Drilldown-2026-12-01.zip`), 239 URLs.
- **The live site as it is now:** all 489 English pages in the sitemap, checked page by page for last-modified date, rebuilt or not, and old wording (fixed price, flight tracking, rest stops and so on).
- **Search demand:** the only Performance export available is `docs/search_data` (the 3 months to **8 August 2026**). The new Performance zip was not in the docs folder; only the Coverage zip was there. The August numbers predate almost all rebuilds, so they show demand, not current results. With a fresh export I can re-rank.

The full page-by-page list is in `93-page-inventory.csv`, next to this report.

## 1. The not-indexed list (239 URLs)

The list grew from 34 URLs (4 September) to 253 (23 November), and was 239 on 26 November.

| Group | URLs | What it means | Action |
|---|---|---|---|
| Already redirected (301) | 48 | Old hotel-to-airport pages (Riyadh, Makkah, Jeddah, Dammam, Madinah, plus 5 Arabic) that now point to the hotel hubs | None. Google drops them over time. |
| Rebuilt after Google last crawled them | about 60 | City, airport, border, Makkah, hub and rebuilt route pages. Most were last crawled June–September, before the rebuild. | Ask Google to re-crawl (URL Inspection → Request indexing), a few per day, starting with the money pages. |
| Not rebuilt | about 70 | Routes, Jeddah and Dammam point pages, Contact, Terms and others | Rebuild in the order below. |
| Blog posts | 62 (of 127) | Old wording, and many overlap with route pages (section 3) | Blog edits are off-limits under the current rules. Decision needed (section 4). |

When Google last crawled these URLs:

| Month | URLs |
|---|---|
| June | 4 |
| July | 82 |
| August | 32 |
| September | 71 |
| October | 34 |
| November | 16 |

So **most of the list was judged on the old pages**.

## 2. What is left to rebuild (English)

| Section | Pages | Rebuilt | Left | Left with old claims | On the not-indexed list |
|---|---|---|---|---|---|
| Routes | 194 | 55 | **139** | 122 | 70 |
| Distance pages | 50 | 4 | **46** | 21 | 0 |
| Jeddah point pages | 28 | 3 | **25** | 12 | 19 |
| Dammam point pages | 14 | 0 | **14** | 7 | 5 |
| City taxi pages | 19 | 9 | **10** | 9 | 10 |
| Airport pages | 13 | 7 | **6** | 6 | 5 |
| Border pages | 6 | 3 | **3** | 3 | 3 |
| Madinah / Riyadh / AlUla point pages | 9 | 0 | **9** | 3 | 1 |
| Cities hubs | 5 | 4 | **1** (Dammam) | 1 | 2 |
| Hub, service and company pages | 11 | 0 | **11** | 6 | 3 |
| Blog | 127 | 14 | 113 | 112 | 61 |

Already done: Makkah (all 10), Umrah, Hajj and Ziyarat services, homepage, the main cities (Riyadh, Jeddah, Makkah, Khobar, Hofuf, Jubail, Abha, Jazan, Khamis Mushait), the main airports (Jeddah, Riyadh, Dammam, Tabuk, Taif) and 33 long-distance routes.

## 3. Priority list

How I ranked:

- commercial value (bookings);
- search demand (August impressions);
- whether Google is currently refusing to index the page;
- how much risky old wording it still has.

### Priority 1: money pages with real demand that still carry old claims

| # | Page | Demand (Aug) | Problem |
|---|---|---|---|
| 1 | `/airport-transfer/madinah-airport` | 170 impressions, position 60 | Highest-demand page not yet rebuilt; 13 old claims |
| 2 | `/taxi-service/madinah` + decide its role vs `/cities/madinah` | 18 impressions, position 86 | Overlaps the rebuilt Madinah hub |
| 3 | `/taxi-service/dammam` + `/cities/dammam` | 159 impressions, position 65 | Eastern Province anchor; two hubs competing |
| 4 | **Bahrain / causeway cluster**: `/routes/khobar-to-bahrain` (120), `/routes/dammam-airport-to-bahrain` (69, not indexed), `/routes/bahrain-to-khobar` (66), `/routes/bahrain-airport-to-dammam` (57, not indexed), `/routes/manama-to-dammam` (42, not indexed), `/border-transfers/bahrain-causeway` | About 370 impressions together | Biggest demand cluster on the site, and 27 pages compete for it (section 4) |
| 5 | `/routes/dammam-airport-to-khobar` (73, not indexed) and `/routes/khobar-to-dammam-airport` (not indexed) | 85 | Core DMM airport route |
| 6 | `/taxi-service/najran` | 108 impressions, **7 clicks, position 8** | Best-performing unrebuilt page. Rebuild carefully and keep what works. |
| 7 | Hub pages: `/airport-transfers` (101), `/border-transfers` (58, position 8), `/services` (53), `/intercity-transfers` (37, 6 claims), `/services/hotel-transfers` (32), `/city-transfers`, `/get-quote`, `/about`, `/contact` (not indexed) | About 350 | They organise internal linking for everything else. Several still say "fixed price". |

### Priority 2: second-tier cities and airports, and the Riyadh–Eastern corridor

| Group | Pages |
|---|---|
| Airports | `/airport-transfer/hail-airport` (48, 3 clicks, not indexed), `alula-airport` (34), `yanbu-airport` (21, not indexed), `red-sea-airport`, `neom-bay-airport` |
| City pages | `buraidah` (52, not indexed), `alula`, `hail`, `tabuk`, `taif` (not indexed), `yanbu`, and `al-ahsa` (merge decision with Hofuf) |
| Riyadh ↔ Eastern Province routes | `khobar-to-riyadh` (47), `riyadh-to-jubail` (32), `riyadh-to-dammam` (29), `riyadh-to-khobar` (not indexed), `riyadh-to-hofuf` / `hofuf-to-riyadh` (both not indexed) |
| Reverse pages of routes already rebuilt (still show old figures and claims) | `madinah-to-jeddah` (420 km, fixed price), `madinah-to-riyadh` (850 km, fixed price), `madinah-to-jeddah-airport` (not indexed), `riyadh-to-jeddah`, `jeddah-to-riyadh` |
| Jeddah point pages with demand | `jeddah-airport-to-jeddah-corniche` (58, not indexed), the Al-Balad pair |

### Priority 3: owner decision first, then rebuild

**Cross-border routes into Qatar, Kuwait, UAE and Jordan** (about 30 pages):

- `dammam-to-kuwait-city` (13 claims), `doha-to-al-khobar`, `al-khobar-to-doha`, `doha-to-riyadh`, `riyadh-to-qatar-border`, `dammam-to-dubai`, `amman-to-tabuk` and others.
- They describe driving into or out of the neighbouring country, which contradicts the Saudi-side wording now on the UAE, Qatar and Jordan border pages.
- We need to know whether you do cross-border trips (and pickups abroad) before rebuilding them.

### Priority 4: low value, consolidate rather than rebuild one by one

- **Distance pages (46):** zero impressions. Almost each one duplicates a route page (section 4).
- **Dammam point pages (14):** zero impressions, mostly A→B / B→A pairs.
- **Jeddah chauffeur pages (4):** `private-chauffeur-service-jeddah`, `executive-car-service-jeddah`, `hourly-chauffeur-jeddah`, `business-transfers-jeddah`. All not indexed, near-identical, low demand.
- **Madinah / Riyadh / AlUla point pages (9):** near-zero impressions.

## 4. How much cannibalization?

### Overall

About **a quarter of English pages (≈120 of 489)** compete with at least one other page for the same search.

| Type | Count | Seriousness |
|---|---|---|
| Same journey, same direction, on 2–3 pages | **51 groups, 110 URLs** | High |
| …route page + distance page | 35 groups | High: the distance page has zero impressions and splits the route page's signals |
| …route + distance + blog post | 6 groups (Jeddah→Madinah, Jeddah→Taif, Riyadh→Dammam, Makkah→Madinah, Riyadh→AlUla, Jeddah→Yanbu) | High |
| …route + blog post | 5 groups (Madinah→Yanbu, Jeddah→AlUla, Riyadh→Abha, Dammam→Jubail, Jeddah→Riyadh) | Medium |
| Two city hubs for one city: `/cities/X` and `/taxi-service/X` | Riyadh, Jeddah, Makkah, Madinah, Dammam | Medium (fine if roles differ: city guide vs booking page) |
| Two city pages for one place | `/taxi-service/hofuf` and `/taxi-service/al-ahsa` | High |
| A→B and B→A pages with practically the same title | 56 pairs | Low to medium (fine once each direction has its own content) |
| Near-identical thin pages | 4 Jeddah chauffeur pages; Dammam point pairs (e.g. `king-abdulaziz-port-to-dammam-hotels` vs `…-to-dammam-city`) | High |

### The biggest clusters by demand

1. **Bahrain / causeway: 27 pages.**
   - 11 route pages, 8 distance pages, 7 blog posts and `/border-transfers/bahrain-causeway`.
   - The blog `dammam-to-bahrain-travel-guide` (87 impressions) competes with `/routes/khobar-to-bahrain` (120).
   - The two causeway blogs (`king-fahd-causeway-guide`, `saudi-to-bahrain-taxi-king-fahd-causeway`) compete with the border page.
2. **Dammam Airport (DMM): 42 pages.**
   - 22 routes, 10 Dammam point pages, 6 distance pages, 3 blogs and the airport page.
   - The blog `king-fahd-international-airport-complete-guide` (60) competes with `/airport-transfer/dammam-airport` (55).
3. **Jeddah Airport.**
   - Blogs `what-to-do-after-landing-at-jeddah-airport` (142) and `jeddah-airport-arrival-guide-umrah` (139) get more impressions than `/airport-transfer/jeddah-airport` (59).
   - Plus `jeddah-airport-terminal-guide-jed`, `jeddah-airport-driver-meeting-point` and 8 Jeddah point pages.
4. **Jeddah Airport → Makkah: 6 pages.**
   - `/routes/jeddah-to-makkah`, `/makkah/jeddah-airport-to-makkah-umrah`, the distance page, and blogs `jeddah-airport-to-makkah-taxi-service-guide` and `vip-transfer-jeddah-airport-to-makkah`.
5. **Makkah ↔ Madinah: 8 pages.** 2 routes, 2 distance pages and 4 blogs (`makkah-madinah-train-vs-taxi` 25, `how-to-travel-between-makkah-madinah-jeddah` 11, `makkah-to-madinah-private-taxi-guide`, `umrah-transport-makkah-madinah-guide`).
6. **Riyadh Airport.** Route pages split across "riyadh-airport-to-riyadh" and "riyadh-to-riyadh-airport", plus 2 blog posts (`riyadh-airport-driver-meeting-point`, `riyadh-airport-transfer-business-travelers`).

### How to fix it within the current rules (no deleting, redirects or noindex)

1. **One main page per journey.**
   - The route page is the booking page.
   - Distance pages answer only "how far, how long" and link to the route page as the place to book.
   - Blog posts stay informational and link to the money page.
2. **Rebuild each cluster together**, so the pages get different jobs instead of being rewritten one at a time. For example, Bahrain: route pages for bookings, the border page as the hub, blogs for documents and causeway rules.
3. **Give each city hub a clear role**: `/cities/X` is the city guide, `/taxi-service/X` is the booking page. Then link between them in one direction.
4. **Merge in content, not by URL**, for near-identical pages (Jeddah chauffeur set, Hofuf / Al-Ahsa, Dammam point pairs): one strong page, and slim companion pages that point to it.

## 5. Decisions needed from you

1. **Performance zip.** Please add the new export to `docs` so the ranking reflects rebuilt pages.
2. **Blog posts.** The blog causes about a third of the high-demand overlap (Bahrain, DMM, JED, Makkah↔Madinah) and 61 posts are not indexed. May we edit blog posts (internal links and claim fixes, at least), or should they stay as they are?
3. **Canonical tags.** Can a duplicate page (for example a distance page, or `/taxi-service/al-ahsa`) carry a canonical tag pointing to its main page? That is gentler than a redirect but still changes indexability, so it's your call.
4. **Cross-border routes.** Do you drive into Bahrain, Qatar, Kuwait, the UAE or Jordan, or only to the Saudi side? This decides how the ~30 GCC and Jordan route pages are rebuilt.
5. **Re-crawl requests.** Shall I prepare a day-by-day list of rebuilt URLs to submit through URL Inspection? Nothing has been submitted so far.
