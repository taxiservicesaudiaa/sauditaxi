# 104 · Riyadh–Makkah cluster rebuild (three pages)

Date: 2 December 2026 · Status: **implemented locally, not committed, not deployed, nothing submitted for indexing.**

Pages: `/routes/riyadh-to-makkah` (A) · `/routes/riyadh-airport-to-makkah` (B) · `/routes/makkah-to-riyadh` (C)

## 1. Files changed

New
- `data/riyadh-makkah/shared.ts`: cluster facts and sources (header comment), photos, vehicle bands, child-seat sentence.
- `data/riyadh-makkah/riyadh-to-makkah.ts` (RMK, RMK_FAQS)
- `data/riyadh-makkah/riyadh-airport-to-makkah.ts` (RAM, RAM_FAQS)
- `data/riyadh-makkah/makkah-to-riyadh.ts` (MKR, MKR_FAQS)
- `components/routes/riyadh-makkah/RiyadhMakkahRoadView.tsx` (A)
- `components/routes/riyadh-makkah/RuhMakkahArrivalView.tsx` (B)
- `components/routes/riyadh-makkah/MakkahRiyadhHomeView.tsx` (C)
- Images: `public/images/riyadh/al-muwayh-king-abdulaziz-palace.webp`, `public/images/taif/qarn-al-manazil-pilgrims-in-ihram.webp`, `public/images/makkah/makkah-aerial-view.webp`, `public/images/riyadh/king-khalid-airport-terminal-frontage.webp` (cropped copy of the existing RUH terminal photo, with the windscreen edges removed; the original file is untouched).

Modified
- `data/long-route-pages.ts`: the three entries now point to the new data. They have new mentions, places, image and serviceType. The view keys are unchanged.
- `app/(main)/routes/[slug]/page.tsx`: imports the three new views and renders them in the existing branches.
- `data/makkah-routes.ts` (A, C) and `data/routes.ts` (B): new metaTitle, metaDescription, distance, duration, intro, about, notes and lastUpdated. The slugs are unchanged.
- `data/photo-credits.ts`: three new groups on `/image-credits`.
- `components/makkah/TaifRiyadhRouteViews.tsx` and `data/makkah-pages/taif-riyadh-routes.ts`: removed the three old Riyadh views and their copy, which only these pages used. The Taif pages are unchanged; the build snapshot confirms this.

## 2–3. Keyword map

| Page | Search intent | Primary keyword | Secondary keywords (only where they fit) |
|---|---|---|---|
| A · riyadh-to-makkah | Starting from a Riyadh address, going by road to Makkah | Riyadh to Makkah private transfer | Riyadh to Makkah by road, distance, travel time, Riyadh to Makkah taxi or car, Umrah transport from Riyadh, private car from Riyadh to Makkah |
| B · riyadh-airport-to-makkah | "I've landed at RUH; how do I get to Makkah?" | Riyadh Airport to Makkah private transfer | RUH to Makkah, King Khalid Airport to Makkah, Riyadh Airport to Makkah by car, distance and travel time, road vs connecting flight |
| C · makkah-to-riyadh | Going home after Umrah | Makkah to Riyadh private transfer | Makkah to Riyadh by road, distance, travel time, Umrah return transport, Zamzam and luggage, private car from Makkah to Riyadh |

## 4. How cannibalisation was prevented

- **Each page has its own title, meta description, H1 and H2 set.** None of the H2s repeat across pages.
- **Each page owns a different subject:**
  - **A** owns the road journey: the town-by-town road, the example day, the miqat in detail, and drive vs fly.
  - **B** owns the decision after landing: three ways on from RUH, landing-time planning, terminals and pickup, and ihram after a flight. It does **not** retell the road. It summarises the road in one paragraph and links to A.
  - **C** owns departure: the checklist, luggage and Zamzam, the vehicle choice, families, the road home in brief (six stops, no miqat detail), the one-day rule, and the Madinah detour.
- **FAQs are written separately for each page.** Distance and time questions appear on all three but are worded for each journey (870 km / 900 km / 870 km reversed, with different time ranges).
- **Measured overlap is low.** The 5-gram Jaccard overlap between pages is 0.034–0.050, and most of that is shared site chrome such as the form labels.
- **No index-control changes:** no canonical changes, noindex, redirects or sitemap changes. All three pages stay self-canonical and indexable, with `en`/`ar` hreflang preserved.

## 5. Titles, descriptions, H1s

| | Title | Meta description | H1 |
|---|---|---|---|
| A | Riyadh to Makkah Private Transfer by Road \| Get a Free Quote | Private car from your Riyadh door to your Makkah hotel: about 870 km on Route 40, with prayer and meal breaks and the Qarn al-Manazil miqat stop. Get a quote. | Riyadh to Makkah Private Transfer by Road |
| B | Riyadh Airport (RUH) to Makkah Private Transfer \| Free Quote | Landed at King Khalid International Airport? Go on to Makkah by private car, about 900 km with the miqat on the way. Compare it with flying and get a quote. | Riyadh Airport to Makkah Private Transfer |
| C | Makkah to Riyadh Private Transfer After Umrah \| Free Quote | Going home after Umrah? A private car from your Makkah hotel to your door in Riyadh, with room for bags and Zamzam and stops when you need. Get a quote. | Makkah to Riyadh Private Transfer: Home After Umrah |

No kilometres appear in the titles, and every title ends with a call to action (owner rule).

## 6. Outlines

**A (2,160 words):**
1. Hero with a four-figure strip.
2. In short, plus an example day.
3. The road, town by town (9 stages).
4. Qarn al-Manazil: the miqat on your road.
5. Drive, or fly? (car / Jeddah / Taif).
6. Before you reach Makkah (permit, Hajj season, entry, hotel access).
7. Families, groups and luggage, plus the vehicle table.
8. How you book, plus the quote form.
9. Other journeys between Riyadh and Makkah.
10. FAQ (11).

**B (1,790 words):**
1. Hero with a trip card and summary.
2. Three ways on from Riyadh Airport.
3. Your landing time decides the plan.
4. Meeting at King Khalid International Airport (T1–T5, what to send, how pickup works).
5. Ihram when you land in Riyadh and go on by road.
6. The road itself (a summary that links to A).
7. After a long flight, is the road a good idea?, plus travellers and vehicles.
8. How you book, plus the quote form (with the flight field).
9. Related journeys.
10. FAQ (12).

**C (1,340 words):**
1. Hero with a luggage tag.
2. In short.
3. Before you leave Makkah (evening before / on the morning).
4. Bags, Zamzam and the right vehicle.
5. The road home (6 stops), plus the one-day rule.
6. Travelling home as a family.
7. Not going straight home? (Madinah).
8. How you book, plus the quote form.
9. More for your trip.
10. FAQ (11, always open).

## 7. Content gaps addressed

The old pages were short, about 6 FAQs each. They had:
- no route detail beyond four milestones;
- no Hajj-season or permit information;
- no flight-to-Taif option;
- no landing-time planning;
- no terminal or pickup process;
- no explanation of ihram after a flight;
- no luggage or Zamzam guidance beyond one line;
- no family section;
- no departure checklist.

The rebuild covers all of these. A's door-to-door estimate was revised from 9–10 h to 10–11 h, because 8–9½ h of measured driving plus meal, prayer and miqat stops doesn't fit in 9–10 h.

## 8. Design per page (brand palette only: midnight, brass, sand, offwhite, white)

- **A, "The long road":**
  - a full-bleed photo of the Tuwaiq Escarpment road under a midnight gradient;
  - a serif H1 and a glass strip of four figures;
  - an example-day clock;
  - a **vertical road** (dark asphalt bar with a dashed brass centre line) carrying the towns, with the miqat stage ringed in brass;
  - a dark miqat panel;
  - a three-column comparison table (cards on mobile);
  - large serif numerals for the "before Makkah" notes.
- **B, "From arrivals to the holy city":**
  - a light sand split hero (sans-serif bold H1) with the terminal photo and a floating RUH → Makkah trip card;
  - three "ways on" cards, with the road card highlighted in midnight;
  - a dawn-to-night gradient band with morning, afternoon and night cards (the night card links to the Riyadh hotel transfer and to A);
  - T1–T5 terminal tags;
  - a dark ihram panel with a four-step strip;
  - a numbered accordion FAQ.
- **C, "The journey home":**
  - a hillside Makkah hero with a **luggage-tag** card;
  - italic serif section headings;
  - a ruled-paper checklist;
  - a midnight vehicle planner;
  - a **horizontal** road home on desktop (vertical on mobile);
  - a family card grid;
  - a Riyadh-skyline band for the Madinah detour;
  - an always-open FAQ grid.

## 9. Images (all from Wikimedia Commons; credits on `/image-credits`)

| Use | File | Author | Licence |
|---|---|---|---|
| A hero (existing) | Riyadh-Makkah Road near Tuwaiq Escarpment.JPG | Tliuska | CC BY-SA 3.0 |
| A road stage (new) | قصر الملك عبدالعزيز في المويه (2).jpg (photographer's signature strip cropped off) | عبدالإله الفارس | CC BY-SA 4.0 |
| A miqat panel (existing) | Meeqat Qarn al Manazil.jpg | King Eliot | CC BY-SA 4.0 |
| B hero (cropped copy of existing) | Riyadh 1749852957748.jpg | Kharbaan Ghaltaan | CC BY-SA 4.0 |
| B ihram panel (new) | Pilgrims at Megat al Sail.jpg | King Eliot | CC BY-SA 4.0 |
| C hero (new) | Makkah Aerial View.jpg | King Eliot | CC BY-SA 4.0 |
| C road (existing) | GO Gas Station at Highway 40 during sunset.jpg | Ahmed | CC BY 4.0 |
| C Madinah band (existing) | Riyadh skyline photo (RIYADH_PHOTOS.skyline) | as credited | as credited |

Rejected:
- "Miqat Qarn al-Manazil (2025)": the author is unknown.
- "Mecca.jpg": it shows the Quran Gate on the Jeddah road, which is not on this route.

All images are WebP, 65–214 KB. No AI imagery is used, and no hero is reused across the three pages.

## 10. Internal links (all checked against the build inventory)

- **A:**
  - B, C;
  - /blog/miqat-locations-for-umrah, /blog/nusuk-app-umrah-guide;
  - /makkah/jeddah-airport-to-makkah-umrah, /routes/taif-airport-to-makkah, /makkah/makkah-hotel-to-haram-transfer;
  - /taxi-service/riyadh, /taxi-service/makkah, /umrah-taxi-service, /routes/riyadh-to-madinah.
- **B:**
  - A (twice: the road summary and the "tomorrow" link), C;
  - /routes/riyadh-airport-to-riyadh, /airport-transfer/riyadh-airport;
  - /makkah/jeddah-airport-to-makkah-umrah, /routes/taif-airport-to-makkah.
- **C:**
  - A, B;
  - /routes/makkah-to-madinah, /routes/madinah-to-riyadh;
  - /taxi-service/makkah, /taxi-service/riyadh, /umrah-taxi-service;
  - /blog/umrah-with-children, /blog/umrah-for-elderly-pilgrims, /blog/what-to-pack-for-umrah-checklist.

Anchor text is different in each place.

## 11. Schema

The existing long-route generator is unchanged. Each page outputs:
- **BreadcrumbList.**
- **WebPage**, with:
  - `mentions`: A 11, B 10, C 8; `sameAs` only where the Wikipedia article returned 200 (Al-Quway'iyah has no article, so it has no `sameAs`);
  - `primaryImageOfPage`, with credit;
  - `dateModified` 2026-12-02.
- **Service** (Intercity Transfer, or Airport Transfer for B), with `areaServed` as geo-coordinate places.
- **FAQPage.** Every question and answer was checked against the visible text: A 11/11, B 12/12, C 11/11.

There are no prices, ratings, reviews or availability claims in the schema.

## 12. Forms

Each page renders the existing `QuoteForm` with the same props as before, so the backend, CRM and email are untouched:

| Page | serviceType | route | Pickup | Drop-off | Flight field |
|---|---|---|---|---|---|
| A | "Riyadh to Makkah transfer" | riyadh-to-makkah | Riyadh | Makkah | "airport" (default) |
| B | "Riyadh Airport to Makkah transfer" | riyadh-airport-to-makkah | King Khalid International Airport (RUH) | Makkah | "always" |
| C | "Makkah to Riyadh transfer" | makkah-to-riyadh | Makkah | Riyadh | "airport" (default) |

The forms render on all three built pages. No enquiry was submitted.

## 13. Sources

- **Routing:** OSRM and Valhalla, 2 Dec 2026. Distances: Kingdom Centre → Haram 872–873 km (859–885 km across Riyadh districts); RUH → Haram 903–904 km. Qarn al-Manazil is 789.5 km from Kingdom Centre, 820.6 km from RUH and 83.6 km from the Haram. Free-flow driving is 8.1–9.6 h (RUH 8.4–9.9 h).
- **Towns:** OpenStreetMap Overpass and Nominatim, which supplied the towns, the gap with no towns, and the province boundary.
- **Miqat:** Sahih al-Bukhari 1524 (Najd → Qarn); Wikipedia "As Sayl al Kabir"; Saudipedia "Qarn al-Manazil" and "Miqat Wadi Muharram"; Arab News (pilgrim facilities).
- **Ihram on flights:** Ministry of Hajj material on in-flight announcements; IslamQA 132269, which shows that scholars differ.
- **Permits:** a Nusuk permit is needed for Umrah, including for residents (Wego explainer). Makkah entry was restricted before Hajj 2026 (The National, 13 Apr 2026; Khaleej Times).
- **Flights:** Riyadh–Taif is flown non-stop by Saudia, flynas and flyadeal, about 1½ h (flight-schedule sites). Riyadh–Jeddah takes about 1¾–2 h (typical schedules).
- **RUH terminal use:** carried over from report 103 (Wikipedia, Dec 2026).

## 14. Unverified, or written conservatively

- **Riyadh–Jeddah flight time:** given as "about 1¾–2 hours" from typical schedules, without an airline source; the page tells travellers to check with their airline.
- **Hajj-season entry rules:** the page describes the 2026 pattern and says the dates change each year; no dates are published.
- **"Checkpoints may ask for ID"** and **"Makkah is open to Muslims only":** stated as general facts, without a specific official citation.
- **Miqat stop time (30–45 min) and the example-day times:** clearly marked as an illustration, not a timetable.
- **Ihram wording:** every ihram mention points to a scholar or the Ministry of Hajj and Umrah, and no ruling is given.
- **Things not claimed:** prices, inclusions, vehicle luggage capacities, waiting time, flight tracking, name boards, an arrivals-hall meeting, overnight stays, tolls, guaranteed times and 24/7.
- **Owner decisions still open:** TGA licensing, and price per vehicle and what it includes.

## 15. Shared components and other affected pages

- **No shared component was changed.** `QuoteForm`, kit, Breadcrumbs and the long-route schema generator are all untouched.
- **Build snapshot comparison** (900 pages against the previous build), five pages changed:
  - the three rebuilt pages;
  - `/image-credits`: new credit groups;
  - `/routes/riyadh-airport-to-jeddah`: its related-route card reads the Riyadh Airport → Makkah record, and now shows "≈900 km · 10½–12 hours with stops" instead of "900 km · 9½–10½ hours". This is expected and consistent.
- **Taif pages** (makkah-to-taif, taif-to-makkah, taif-airport-to-makkah): their HTML is unchanged.
- **Arabic pages:** they keep their own distance and duration, so they are not affected.

## 16. Checks

- TypeScript: `tsc --noEmit` passes.
- ESLint: 10 problems (6 errors, 4 warnings), the same pre-existing baseline. None are in the new files.
- `next build`: 906/906 pages generated.
- All three pages:
  - canonical is self, robots is `index, follow`;
  - hreflang `en,ar`;
  - no geo meta;
  - in the sitemap;
  - one H1;
  - no empty alt text;
  - no "guide" self-reference;
  - no claim-checker hits (the only hit is C's photo caption "A rest stop on Highway 40", which is not a claim).
- Layout: no horizontal overflow at 390 px or 1440 px, and no broken images.

## 17. Screenshots (scratchpad)

Folder: `C:\Users\MK\AppData\Local\Temp\claude\ff9e882e0e44a6e2\2866d763-abf8-4340-9db5-308a13d0a5a2\scratchpad\`

- **Full page:** `rmc_routes_riyadh-to-makkah-d.jpg` / `-m.jpg`, `rmc_routes_riyadh-airport-to-makkah-d.jpg` / `-m.jpg`, `rmc_routes_makkah-to-riyadh-d.jpg` / `-m.jpg`.
- **Desktop sections:** `sA-1440-hero.jpg`, `sA-1440-road-h.jpg`, `sA-1440-miqat-h.jpg`, `sA-1440-cmp-h.jpg`, `sB-1440-hero.jpg`, `sB-1440-ways-h.jpg`, `sB-1440-time-h.jpg`, `sB-1440-ihram-h.jpg`, `sC-1440-hero.jpg`, `sC-1440-chk-h.jpg`, `sC-1440-lug-h.jpg`, `sC-1440-home-h.jpg`.
- **Mobile:** `m-heroes.jpg`, `m-secs.jpg`.

The B hero screenshot was taken before the crop, so it still shows the windscreen corner. The crop is in the final build.
