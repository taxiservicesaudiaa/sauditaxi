# 78 — Riyadh city hub rebuild, `/cities/riyadh` (local only)

The brief was labelled "Task 76"; it is filed as report 78. Reviewed 27 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited. No forms submitted.

## Audit and positioning

**Before:**
- The page was a generic **hotel-transfer directory** (`HotelTransferHubView`): H1 "Riyadh Airport Transfers", breadcrumb Home › Airport Transfers › Riyadh Hotel Transfers.
- It had a 22-hotel table (quote links only), shared VehicleOptions and HowItWorks sections, and a RouteGrid.
- FAQs came from `city-guides.ts` `hubFaqs`.
- Claims on it included "professional driver", "every major 3, 4 & 5-star hotel" and (in the fallback FAQs) "we track your flight … free waiting".
- Its intent overlapped the airport page.

**Now:** the **Riyadh city guide and navigation hub**, distinct from:
- `/taxi-service/riyadh`: the city transfer service (H1 "Private Transfers in Riyadh");
- `/airport-transfer/riyadh-airport`: RUH arrivals.

The hub explains districts, landmarks, the airport (briefly), hotel areas (keeping the hotel directory), journeys within the city, and intercity and border connections, and links out to the specialist pages rather than repeating them.

**H1:** "Riyadh City Guide: Districts, Landmarks and Private Transfers". The suggested "Private Transfers Across Riyadh" was not used because it is too close to the taxi page's "Private Transfers in Riyadh".

## Files

| File | Change |
|---|---|
| `data/riyadh-city-hub.ts` | **New.** Copy, verified facts, photos (7 reused from report 64 + 3 new), routes, 10 FAQs |
| `components/city-hub/RiyadhCityHubView.tsx` | **New.** Hub layout |
| `app/(main)/cities/[city]/page.tsx` | Riyadh metadata branch and render branch (breadcrumb, JSON-LD, hotel rows from `data/hotels.ts`). Jeddah, Makkah, Madinah and Dammam hubs unchanged |
| `data/photo-credits.ts` | "Riyadh City Guide" group |
| `public/images/riyadh/` | 3 new WebP photos: `masmak-fort.webp`, `national-museum-riyadh.webp`, `boulevard-city-globe.webp` |

Not modified: `data/hotels.ts`, `data/city-guides.ts` (the Riyadh `hubFaqs` there are no longer rendered on this page), shared components and Arabic files.

## Final page structure

1. **Hero.** Riyadh skyline photo, breadcrumbs (Home › City Transfers › Riyadh City Guide), H1, intro, Get a Riyadh Quote and Explore Riyadh transfers, and a facts strip (capital, RUH, At-Turaif UNESCO 2010, business heart).
2. **On-this-page navigation** (8 anchors).
3. **Understanding Riyadh.** From an oasis town in the Najd to the capital; the historic sites; how the modern city is laid out around its roads.
4. **Important areas and districts** (6 photo cards, each with what it is known for and why visitors go): Olaya and King Fahd Road; KAFD (link: airport to KAFD); Diplomatic Quarter; Diriyah (link: Riyadh to Diriyah); the historic centre (ad-Dirah and Al-Murabba); Riyadh Front and the airport road. Al Malaz was considered but left out because the evidence was thin.
5. **Landmarks and attractions** (6 photo cards with area): At-Turaif, Masmak Fort, the National Museum, the Kingdom Centre, KAFD, Boulevard City. Note: tickets, tours and hours are arranged with each site.
6. **Arriving in Riyadh.** A short RUH introduction with verified distances; pickup confirmed individually; links to the RUH page and the airport-to-exhibition-centre page.
7. **Hotels and accommodation areas.** Three areas, plus the **preserved 22-hotel directory** (area, stars, approximate distance and time from RUH from the existing `data/hotels.ts`, and the same quote links). Improvements: hotel names marked up as row headers, combined distance and time column, "Confirmed in quotation" where unverified.
8. **Private transfers within Riyadh.** Six journey types and a link to `/taxi-service/riyadh`.
9. **Intercity journeys** (17 links grouped East / West / North and north-west / South). No figures; each route page holds its own.
10. **Border and international connections.** "To the Saudi side of the border" (Al Batha, Salwa) and "Across the border to a city" (Bahrain, Doha, Dubai, Abu Dhabi, Kuwait City). The scope was checked against each route's own intro. Plus the border-transfers hub.
11. **Choosing a vehicle.** The six classes from `data/vehicles.ts` with practical fit, and the child-seat wording.
12. **How booking works** (the brief's 4 steps) and the shared QuoteForm (pickup prefilled "Riyadh").
13. **Riyadh travel guides** (4 existing blog posts).
14. **FAQs** (10).
15. **Final CTA:** "Explore Riyadh with a Private Transfer", with Get a Riyadh Quote and the Riyadh service page.

## Research and sources

| Fact | Source |
|---|---|
| Riyadh is the capital, Riyadh Region | General; report 64 |
| At-Turaif, Diriyah: UNESCO 2010; first Saudi capital | Report 64 (UNESCO record) |
| Masmak Fort: ad-Dirah, c. 1865, 1902 recapture, museum since 1995 | Wikipedia "Al Masmak Palace"; Arab News |
| National Museum: established 1999 in the King Abdulaziz Historical Center, Al-Murabba | Wikipedia; Arab News |
| Olaya: business centre; Kingdom Centre beside King Fahd Road | Wikipedia; report 64 |
| Diplomatic Quarter: north-west, established 1978, embassies | Wikipedia "Diplomatic Quarter (Riyadh)" |
| Boulevard City: Hittin, opened 2019, mainly open in Riyadh Season (October–March) | Wikipedia; Saudipedia |
| Distances (RUH → Kingdom Centre 37 km, KAFD 32–33, DQ 46–49, At-Turaif 38–39, Riyadh Front 22; Olaya → KAFD 9–10, DQ 10–13, Diriyah 16–18) | OSRM / Valhalla, report 64 |
| Hotel distances and times | Existing `data/hotels.ts` (approximate; not re-verified here) |

Not stated (conflicting or unverified): population, embassy counts, building heights, opening hours, ticket prices.

## Images

| File | Subject | Author | Licence |
|---|---|---|---|
| `masmak-fort.webp` | Masmak Fort | Francisco Anzola | CC BY 2.0 |
| `national-museum-riyadh.webp` | National Museum of Saudi Arabia | Sammy Six | CC BY 2.0 |
| `boulevard-city-globe.webp` | Boulevard City globe | Derivator2017 | CC0 (English Wikipedia file page) |
| Reused from report 64 | Skyline, Kingdom Centre, KAFD, Diplomatic Quarter view, At-Turaif, Diriyah gardens, RUH terminal | As credited in `riyadh-city-page.ts` | CC licences |

All are listed on `/image-credits` under "Riyadh City Guide". No AI images.

## Metadata and schema

- **Title:** "Riyadh City Guide | Districts, Landmarks, Hotels & Private Transfers".
- **Meta description:** distinct from the taxi and airport pages.
- **Indexing tags:** OG image is the skyline; canonical `/cities/riyadh`; hreflang en plus the existing Arabic URL; `index, follow`; in the sitemap; no geo meta.
- **JSON-LD:**
  - **BreadcrumbList**;
  - **WebPage** with `about` **City Riyadh** (sameAs Wikipedia, in Saudi Arabia) and `mentions`:
    - At-Turaif District and Masmak Fort (LandmarksOrHistoricalBuildings);
    - the National Museum (Museum);
    - the Kingdom Centre, KAFD and the Diplomatic Quarter (Place);
    - King Khalid International Airport (Airport, RUH/OERK);
    - all `sameAs` URLs return 200;
  - **ItemList** of the 17 intercity route pages shown;
  - **FAQPage**, 10 questions matching the visible text exactly.
- Removed for this page: the generic TaxiService and "Airport Hotel Transfers" Service nodes (airport intent belongs to the RUH page). No ratings, reviews, prices or partnerships.

## Internal links

58 unique, all checked against the build; 0 missing:
- 22 hotel quote links (`/get-quote?…`, unchanged pattern);
- 17 intercity routes;
- 7 border routes plus `/border-transfers`;
- `/taxi-service/riyadh`, `/airport-transfer/riyadh-airport`;
- `/riyadh/king-khalid-airport-to-kafd`, `/riyadh/king-khalid-airport-to-ricec-exhibition-center`;
- `/routes/riyadh-to-diriyah`;
- 4 blog guides;
- `/city-transfers`, `/`.

## Technical results

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-77 build | **2 pages only**: `/cities/riyadh` and `/image-credits` |
| Headings | One H1; 13 H2s; H3s on cards |
| Content | About 2,100 words, server-rendered |
| Images | 16, all with alt text except the decorative CTA background |
| Claims scan | 0 hits. Checked terms: fixed, toll-free, 24/7, flight tracking, name board, free or included waiting, professional driver, on time, partner, guided tour, tickets included, day rate |
| Form | Shared QuoteForm and `/api/leads` unchanged; an empty POST returned 400 "Validation failed." |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the hotel table scrolls inside its own container) |

Screenshots were reviewed locally; they are not stored in the repo.

## Unresolved questions and related-page notes

1. **Arabic alternate:** hreflang points to the existing Arabic page (`/ar/نقل-فنادق-الرياض`, "Riyadh hotel transfers"), which still has the old hotel-transfer intent. Its content no longer mirrors the new English hub. It needs an Arabic task.
2. **Hotel figures:** the 22 hotels' RUH distances and times come from `data/hotels.ts` and were not re-verified here; they are labelled "approx.".
3. **Hotel transfer pages** (`/riyadh/king-khalid-airport-to-{hotel}`) currently return 301 on the live site, so the directory links to quotes, not to those pages (unchanged behaviour). Worth checking why.
4. **Other `/cities` hubs** (Jeddah, Makkah, Dammam) still use the generic hotel-directory template with "professional driver" and (Dammam) "flight tracking" wording.
5. **`city-guides.ts` Riyadh `hubFaqs`** are now unused by this page; they were left in place.

## Git status

Uncommitted, together with the work from reports 72–77.
- **New:** `data/riyadh-city-hub.ts`, `components/city-hub/RiyadhCityHubView.tsx`, 3 images in `public/images/riyadh/`, this report.
- **Modified for this task:** `app/(main)/cities/[city]/page.tsx`, `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
