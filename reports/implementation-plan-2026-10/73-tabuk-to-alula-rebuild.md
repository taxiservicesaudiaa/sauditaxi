# 73 — Tabuk to AlUla route page rebuild (local only)

**URL:** `/routes/tabuk-to-alula` (English). Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited. No indexing requests.

## 1. Facts verified and sources

- **Hejaz Railway:** built 1900–1908 from Damascus to Madinah. It reached Tabuk in 1906 and AlUla in 1907, and Mada'in Salih (Hegra) was one of its larger stations. Sources: Wikipedia "Hejaz railway" and the Saudi station list, Arab News, AramcoWorld (2026).
- **Hegra (Al-Hijr / Mada'in Salih):** Nabataean city with tombs cut into sandstone, 1st century BCE to 1st century CE. Saudi Arabia's first UNESCO World Heritage Site, inscribed 2008 (whc.unesco.org/en/list/1293; Asharq Al-Awsat; Saudipedia).
- **AlUla landmarks:** AlUla Old Town, Elephant Rock (Jabal AlFil), Jabal Ikmah and Dadan are on the Royal Commission for AlUla's landmark list (rcu.gov.sa).
- **Provinces:** Tabuk is in Tabuk Province; AlUla is in Madinah Province.
- **Not stated:** opening hours, ticket prices, rest-stop facilities, road conditions, and any drive-time guarantee.

## 2. Route distance and driving time

OSRM and Valhalla with alternatives; endpoints from Nominatim. Central Tabuk is 28.4013, 36.5670 and AlUla town 26.5589, 37.9597.

| Destination | Highway route (Route 15, the Tabuk–Madinah road, then Route 70) | More direct roads |
|---|---|---|
| AlUla town | OSRM 455 km / 353 min; Valhalla 498 km / 362 min | Valhalla 303 km / 342 min and 344 km / 371 min; OSRM 364 km / 358 min |
| AlUla Old Town | 446–487 km / 348–352 min | 294–335 km / 335–364 min |
| Hegra | 444–485 km / 354–358 min | 271–316 km / 322–354 min |
| Elephant Rock | 432–473 km / 334–339 min | 295–341 km / 334–366 min |
| Reverse: AlUla → Tabuk | 455–497 km / 351–361 min | 309–377 km / 353–378 min |

**Conclusion:**
- The distance depends heavily on the road taken; the time doesn't. Every option is about 5½–6¼ hours of driving.
- Published as **"about 300–460 km depending on the road"** and **"usually about 5½–6 hours of driving before any stops"**, with a note that these are estimates from two routing services, not a guaranteed time.
- The destination within AlUla changes the time only slightly.
- The old figures (~330 km, 3 h 30) understated the time by over 2 hours.

## 3. Files changed

| File | Change |
|---|---|
| `data/tabuk-to-alula-route.ts` | **New.** Copy, facts, routing notes, photos with credits, 10 FAQs |
| `components/routes/TabukAlulaRouteView.tsx` | **New.** Dedicated layout |
| `data/long-route-pages.ts` | `tabuk-to-alula` entry, view `"tabuk-alula"` |
| `app/(main)/routes/[slug]/page.tsx` | Import and one view branch (the existing long-route schema path is reused) |
| `data/routes.ts` | `tabuk-to-alula` record only, rewritten: figures, meta, notes, short sections and FAQs without the old claims |
| `data/photo-credits.ts` | "Tabuk to AlUla" group |
| `public/images/alula/` | **New.** 6 WebP photos |

**Shared-data dependency:** the record's `distance` and `duration` also appear on related-route cards. The build confirms 4 other pages now show "Tabuk to AlUla · 300–460 km · 5.5–6 hours" on those cards: `/routes/alula-to-tabuk`, `/routes/tabuk-to-madinah`, `/routes/tabuk-to-neom` and `/routes/tabuk-to-riyadh`. Their own content was not edited.

## 4. New page structure

Night, sandstone and dune palette.

1. **Hero.** AlUla valley photo, breadcrumbs, H1 "Private Transfer from Tabuk to AlUla", the brief's intro, Get a Quote and Transfers in AlUla, and a 3-fact strip (distance, driving time, journey type).
2. **The journey at a glance.** A direct answer, then three numbered photo stages: Leave Tabuk → South through the north-west → Arrive in AlUla. Followed by the estimate note.
3. **Why travel from Tabuk to AlUla?** The two anchors of the north-west, and the Hejaz Railway story with a 1906 Tabuk photo and the Hegra station. Four traveller types.
4. **The road journey through north-western Saudi Arabia.** The highway and more direct options with a similar time; the landscape; a note that the photos show the region, not points on the road.
5. **Arriving in AlUla.** Old Town, Hegra and Elephant Rock cards. A note that the transfer excludes sightseeing, guides, tickets and transport between attractions. Links to AlUla transfers and the AlUla travel guide.
6. **Who this journey suits** (4).
7. **Vehicle and luggage considerations.** The fleet table from `data/vehicles.ts` and the child-seat wording.
8. **Planning the return journey** (AlUla to Tabuk), alongside **Related journeys**: Tabuk Airport, Tabuk–NEOM, Tabuk–Madinah, Riyadh–AlUla, plus the Tabuk and AlUla city pages.
9. **How to request your transfer** (the brief's 4 steps) and the shared QuoteForm.
10. **FAQs** (10).
11. **Final CTA:** "Planning Your Journey from Tabuk to AlUla?"

## 5. Claims removed or rewritten

**Removed:**
- "fixed price agreed before travel";
- "fixed, all-in price";
- "fixed price does not change" for stops, and "traffic or a rest stop never changes what you pay";
- "We operate 24/7";
- "Our drivers know the northern roads";
- "English-speaking driver" and "No shared rides, fixed price" (meta description);
- "child seats can be arranged in advance" and "Larger vehicles are available";
- "at fixed prices with one operator";
- "local services handle onward trips to Hegra…";
- "~330 km, about 3 hr 30 min".

**Now:**
- pickup, destination, date, time, passengers and luggage are shared;
- a quotation is received before confirming;
- requested stops are discussed and confirmed in the quotation;
- the vehicle is confirmed according to the group, subject to availability;
- child seats use the owner wording.

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: fixed, all-in or all-inclusive, regardless, 24/7, prepay, rest stop, "know the roads", flight tracking, name board, guarantee, partner, plus the old figures.

## 6. Internal links (10 unique, all exist in the build; 0 missing)

- **Breadcrumb:** `/`, `/intercity-transfers`.
- **City pages:** `/taxi-service/alula`, `/taxi-service/tabuk`.
- **Guide:** `/blog/alula-travel-guide-2026`.
- **Routes:** `/routes/alula-to-tabuk`, `/routes/tabuk-to-neom`, `/routes/tabuk-to-madinah`, `/routes/riyadh-to-alula`.
- **Airport:** `/airport-transfer/tabuk-airport`.

## 7. Images, licences and credits

All are listed on `/image-credits` under "Tabuk to AlUla".

| File | Subject | Author | Licence |
|---|---|---|---|
| `alula-valley-above.webp` | AlUla valley from above (hero) | Sammy Six | CC BY 2.0 |
| `hejaz-railway-tabuk-1906.webp` | Track-laying near Tabuk, 1906 | Bernhard Moritz | Public domain |
| `hejaz-railway-station-hegra.webp` | Hejaz Railway station at Hegra | Richard Mortel | CC BY 2.0 |
| `wadi-ashar.webp` | Sandstone towers, Wadi Ashar, AlUla | Uhooep | CC BY-SA 4.0 |
| `alula-old-town.webp` | AlUla Old Town from the fort | Richard Mortel | CC BY 2.0 |
| `elephant-rock.webp` | Elephant Rock | Richard Mortel | CC BY 2.0 |
| (reused) Tabuk Castle, Hegra Qasr al-Farid | From the Tabuk Airport page | amanderson2; Ahmad AlHasanat | CC BY 2.0; CC BY-SA 4.0 |

- **Format:** WebP, 1280–1600 px wide.
- **Image honesty:** the page states that the photos show the region and AlUla, not points on the road.
- **Rejected:** a mountain-road photo whose location couldn't be verified. No AI imagery is used.

## 8. Schema and metadata

- **Title:** "Tabuk to AlUla Private Transfer | Distance, Time & Quotation".
- **Meta description:** "Request a private transfer from Tabuk to AlUla: about 300–460 km depending on the road, usually 5½–6 hours of driving. Share your pickup and AlUla hotel for a quotation."
- **JSON-LD** (existing long-route path):
  - BreadcrumbList;
  - WebPage (`dateModified` 2026-11-26, primaryImageOfPage with credit and licence);
  - Service ("Tabuk to AlUla Private Transfer", `areaServed` City nodes Tabuk and AlUla with coordinates);
  - FAQPage, 10 questions matching the visible FAQ exactly.
- No geo meta tags.
- No ratings, reviews, prices, addresses or partnerships.

## 9. Form functionality

- The shared QuoteForm is unchanged, prefilled **Pickup "Tabuk"** and **Drop-off "AlUla"**, with `route="tabuk-to-alula"`.
- Rendered fields: name, phone, email, pickup, drop-off, date, time, passengers, luggage, vehicle, flight (shown for airport trips) and message.
- It posts to the unchanged `/api/leads` (validation plus per-IP rate limit). An empty test POST returned 400 "Validation failed."
- No real lead was submitted.

## 10. TypeScript, lint and build

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (6 errors, 4 warnings), the same pre-existing set. New and changed files add none; the `getBorder` warning in the route page predates this task |
| Production build (isolated worktree with all current changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-72 build (build scripts excluded) | 7 pages, all explained: `tabuk-to-alula` (title, meta, JSON-LD, body); `image-credits`; the 4 route-card pages in §3; `airport-transfer/tabuk-airport` (the report-72 form placeholder wording fix made after that build) |
| Canonical | `/routes/tabuk-to-alula` |
| Hreflang | en plus the existing Arabic route (`/ar/نقل-من-تبوك-الى-العلا`) |
| Robots | `index, follow` |
| Sitemap | Included |
| H1 | One |
| H2 | 11 |
| Server-rendered | About 1,400 words |
| Alt text | Descriptive; the final CTA background is decorative |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the vehicle table scrolls inside its own container on small screens) |

## 11. Remaining inconsistencies on related pages (not edited)

1. **`/routes/alula-to-tabuk`** still shows "~330 km, approximately 3 hr 30 min of driving", "Fixed price" and other old claims. Routing for the reverse journey is the same: 309–497 km, 5¾–6¼ h. It should be rebuilt or corrected next.
2. **Tabuk route records** with unverified or understated figures, shown on related cards:

   | Route | Published | Routing (report 72, from TUU) |
   |---|---|---|
   | Tabuk to Riyadh | ~1,050 km / 10 h 30 | ≈1,355–1,365 km / 13–14 h |
   | Tabuk to Madinah | 680 km / 6 h 30 | ≈690–700 km / about 8 h |
   | Tabuk to NEOM and NEOM to Tabuk | 180 km / 2 h | 185–200 km / 2½–3¾ h by destination |

3. **Arabic counterpart** (`/ar/نقل-من-تبوك-الى-العلا`): not edited. It likely carries the old figures; it needs a separate Arabic task.

## 12. Git status

Uncommitted, together with the report-72 Tabuk Airport work.
- **New:** `data/tabuk-to-alula-route.ts`, `components/routes/TabukAlulaRouteView.tsx`, `public/images/alula/`, this report.
- **Modified for this task:** `data/long-route-pages.ts`, `app/(main)/routes/[slug]/page.tsx`, `data/routes.ts` (the `tabuk-to-alula` record only), `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
