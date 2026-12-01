# 95 — Search recovery plan (improvement only)

Date: 1 December 2026 · Replaces the redirect and pruning proposals in report 94 · **No website change is authorised by this plan.** Each rebuild needs its own approval.

Companion files:

- `95-indexing-request-schedule.md`: the day-by-day list for the 47 rebuilt pages. **Prepared, not submitted.**
- `95-cross-border-claims-register.md`: what the cross-border pages say today, and the questions to confirm.
- `93-page-inventory.csv` and report 94: the underlying data (page status, impressions, not-indexed list).

## 1. Conditions this plan follows

1. No page is deleted.
2. No redirects for existing pages. **The redirect proposals in report 94 (section 4) are withdrawn.**
3. No noindex or canonical changes that alter indexability without your separate approval.
4. Every URL stays, including distance pages and blog posts.
5. Nothing is removed from the sitemap.
6. Pages are improved by their own search intent. Booking pages, distance guides, city guides and blog posts each get a distinct purpose.
7. Internal links are improved, and inaccurate or unsupported claims are corrected.
8. The September decline is **a possible explanation, not a confirmed diagnosis** (section 2).
9. Indexing requests are prepared but **not submitted** until you say so.
10. Order: Madinah Airport first, then the Bahrain / Causeway cluster.
11. All work stays local: no commit, push or deploy.
12. Cross-border routes: existing claims are documented first, and you confirm the real service before anything changes.

## 2. What the data shows, and what it doesn't

**Observed (Search Console):**

- Average impressions fell from about 107 a day (3 June – 6 August) to about 6 a day (30 August – 29 November). Clicks fell from 74 to 10.
- The fall began around the start of September and affected every section: blog, routes, city and airport pages.
- 239 URLs are "Crawled – currently not indexed". Most were last crawled June–October. The homepage was last crawled on 10 September, before its rebuild on 26 November.

**Possible explanations (not confirmed):**

- A change in how Google assesses the site as a whole, perhaps during a Google update in that period. Factors that can contribute:
  - many similar programmatic pages;
  - off-topic blog posts;
  - claims we have since found to be inaccurate.
- Other possible factors not yet ruled out:
  - normal ranking volatility for a young domain;
  - seasonality (summer travel and Umrah demand);
  - the gap between the two exports (7–29 August is missing);
  - changes in how pages were served (the Workers / prerender changes of 4–6 October);
  - competitors.
- We **can't prove a sitewide penalty** from this data. There is no manual action in the information provided; this can be checked under Search Console → Security & Manual actions.

**How we will tell if it's working:**

- Track weekly, by page group (rebuilt vs not rebuilt): impressions, clicks, average position, indexed count, and the "Crawled – currently not indexed" count.
- Compare rebuilt pages with similar pages that haven't been rebuilt yet.

## 3. One clear purpose per page type (instead of redirects)

Cannibalization (report 93: about 120 English pages in overlapping groups) is handled by **giving each page a distinct job** and linking them in a clear hierarchy.

| Page type | Its job | What it links to |
|---|---|---|
| **Booking page** (`/routes/…`, `/airport-transfer/…`, `/taxi-service/…`, service pages) | Book a transfer: what's included, pickup and drop-off, vehicles, quotation, FAQs about booking | The related distance guide (for detail), the city guide, the reverse route |
| **Distance guide** (`/distance/…`) | Answer "how far / how long": verified road distance, driving-time range, road, alternatives (flight, train, bus), stops, map | **One clear link to the booking page** ("Book this journey"). No booking-style sections that copy the route page. |
| **City guide** (`/cities/…`) | Hotels and areas, where things are, airport and station access | The city's booking page and the main routes |
| **City booking page** (`/taxi-service/…`) | Book transfers in and from the city | The city guide for hotels and areas |
| **Reverse routes** (A→B vs B→A) | Content specific to each direction (where the pickup is, what happens on arrival) | Each other |
| **Blog post** | Informational. Answers a traveller's question (documents, rituals, causeway rules, arrival tips). No booking claims. | The one relevant booking page, in context |
| **Point page** (`/jeddah/…`, `/dammam/…`, `/madinah/…`, `/riyadh/…`) | One specific local journey (e.g. JED → Corniche), with local detail | The airport or city booking page |

Near-identical sets stay live but each gets its own angle:

| Set | Angle |
|---|---|
| `/taxi-service/al-ahsa` vs `/taxi-service/hofuf` | Al-Ahsa as the governorate and oasis region (villages, Jabal Al-Qarah, Al-Uqair); Hofuf as the city |
| The four Jeddah chauffeur pages (private chauffeur, executive car, hourly, business) | Each written for its own use case |
| The airport ↔ own-city route pages (Riyadh, Madinah, AlUla) | Specific districts and hotel areas, linking up to the airport page |
| The Dammam airport, hotels, city and port pairs | Each its own local journey |

## 4. Priority order

Each item is a separate rebuild that needs your approval before work starts.

| # | Rebuild | Why | Pre-condition |
|---|---|---|---|
| 1 | **`/airport-transfer/madinah-airport`** | Biggest single loss (170 → 5 impressions); 13 old claims | Your go-ahead. MED rules already confirmed: flight tracking and free waiting offered, no name boards. |
| 2 | **Bahrain / Causeway cluster** (11 routes + `/border-transfers/bahrain-causeway`) | Largest demand cluster; several pages not indexed | **Your answers in `95-cross-border-claims-register.md` §1** |
| 3 | Hub and company pages: `/airport-transfers`, `/border-transfers`, `/services`, `/services/hotel-transfers`, `/intercity-transfers`, `/city-transfers`, `/contact`, `/about`, `/terms-and-conditions` | They organise internal links; several still say "fixed price"; Contact ranks 3rd but isn't indexed | — |
| 4 | Dammam: `/taxi-service/dammam` (159 → 17) and a clear role for `/cities/dammam`; DMM ↔ Khobar routes | Eastern Province anchor | — |
| 5 | `/taxi-service/najran` | Best-performing unrebuilt page (7 clicks, position 8). Keep what works. | — |
| 6 | Second-tier airports (Hail, Yanbu, AlUla, Red Sea, NEOM Bay) and cities (Madinah, Buraidah, Taif, Tabuk, Hail, AlUla, Yanbu, Al-Ahsa) | Old claims, some not indexed | — |
| 7 | Riyadh ↔ Eastern Province routes; the reverse pages of rebuilt routes (Madinah → Jeddah, Madinah → Riyadh, Madinah → Jeddah Airport, Riyadh ↔ Jeddah) | Wrong figures and claims next to rebuilt pages | — |
| 8 | Saudi-side border routes (Batha, Khafji, Qatar border) | Fit with the rebuilt border pages | Confirmation of the service end-point (register §2) |
| 9 | Other cross-border routes (Doha, Kuwait, Dubai, Abu Dhabi, Amman) | Contradict the border pages | **Your answers per country (register §2)** |
| 10 | Distance guides (50), rewritten as distance guides (section 3) | Distinct purpose from route pages | — |
| 11 | Point pages (Jeddah, Dammam, Madinah, Riyadh, AlUla) | Local journeys | — |
| 12 | Blog: claim corrections and in-context links to one booking page; off-topic posts kept but checked for accuracy | Distinct informational purpose | Your approval of the blog scope (blog edits have been off-limits so far) |

Within each rebuild, the standing rules still apply:

- verified facts and distances;
- no "fixed price", "subject to availability" or unconfirmed operations;
- owner-confirmed operations only (24/7, stops on request, child-seat wording);
- brand colours, a distinct design, no Arabic changes unless approved.

## 5. Internal-link fixes (part of each rebuild)

- Every booking page links to its distance guide, city guide and reverse route, and the reverse is also true.
- The main hubs (`/airport-transfers`, `/intercity-transfers`, `/border-transfers`, `/umrah-taxi-service`) list their rebuilt pages first.
- No links to pages that contradict the rebuilt service (for example the Amman and Doha routes) until those pages are corrected.

## 6. Indexing requests

The prepared schedule is in `95-indexing-request-schedule.md`:

- 47 unique rebuilt URLs, about 10 a day over 5 days.
- The 3 extra rows were `www` / `http` homepage variants that already redirect.

**Nothing has been submitted.** When you approve:

1. Test each URL live first.
2. Request indexing.
3. Re-submit the sitemap after day 5.

Pages rebuilt later are added to the end.

## 7. Next step

Waiting for your approval to start **rebuild 1: `/airport-transfer/madinah-airport`**, as a separate, local-only task.

For rebuild 2 (Bahrain), please answer the six questions in `95-cross-border-claims-register.md` §1.
