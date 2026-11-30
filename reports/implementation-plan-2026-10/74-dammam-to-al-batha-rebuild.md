# 74 — Dammam to Al Batha Border route page rebuild (local only)

**URL:** `/routes/dammam-to-al-batha-border` (English). Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited. No indexing requests.

## 1. Verified route distance and driving time

**Published:** **≈350–355 km, about 4 hours of driving**, mostly on **Route 95**. It is labelled as an estimate from central Dammam, which changes with the pickup point, traffic and road conditions, and border processing is not included.

The old figures ("~400 km, sources ~345–430 km", "~4–4.5 h") overstated the distance.

| From → to the Saudi-side Al Batha facility | OSRM | Valhalla |
|---|---|---|
| Central Dammam | 350 km, 241 min | 353 km, 244 min |
| Al Batha → central Dammam | 348 km, 240 min | 356 km, 236 min |
| Al Khobar | 347 km, 239 min | 348 km, 242 min |
| King Fahd International Airport (DMM) | 365 km, 249 min | 367 km, 248 min |
| Jubail | 418 km, 286 min | 427 km, 294 min |
| Central Riyadh (comparison) | 543 km, 396 min | 551 km, 396 min |

- **Pickup points:** Dammam and Al Khobar are almost identical. DMM adds about 15 km; Jubail adds about 70 km and 45 min.
- **Riyadh comparison:** same endpoints on both sides. Dammam is about 200 km shorter and about 2½ h less driving.

## 2. Routing sources and endpoints

- **Services:** OSRM (router.project-osrm.org) and Valhalla (valhalla1.openstreetmap.de), with road names.
- **Endpoints (Nominatim):**
  - central Dammam 26.4367, 50.1039;
  - **Al Batha border facility "منفذ البطحاء الحدودي", Route 95, Al-Udeid Governorate, Eastern Province: 24.1269, 51.5784**;
  - Al Khobar 26.3040, 50.1960; DMM 26.4674, 49.7989; Jubail 27.0007, 49.6532; Riyadh 24.7136, 46.6753.
- **Corridor check:** OSRM geometry sampled and reverse-geocoded. Dammam → Dhahran → Abqaiq Governorate → about 10 km north of Salwa → Al-Udeid Governorate → Al Batha. Route 95 carries about 300 km of the drive.
- **Riyadh:** Route 10 east, then Route 65.

## 3. Official border sources consulted

| Topic | Source | Outcome |
|---|---|---|
| UAE entry permits, visas, ports | **ICP**, icp.gov.ae (home page read: HTTP 200, "last updated 26/11/2026"; no land-port or vehicle-insurance text on it) | Linked as the official source |
| UAE visa / visa-free entry; driving into the UAE | **u.ae** (the specific pages now return 404; government.ae returns a certificate error) | Not quotable. Only general statements are used, and the u.ae portal is linked |
| GCC citizens' entry | u.ae wording as shown in search results ("GCC citizens … passport or national ID") | Used softly ("Or, for GCC citizens, the identity document accepted for entry"). Not published as a legal statement |
| Saudi exit for residents | Saudi Gazette and Gulf News reports on the Jawazat / Absher exit and re-entry visa | Stated as "generally need a valid exit and re-entry visa". Absher linked |
| Vehicle insurance at Al Ghuwaifat | ICP rule from 26 June 2023, as reported by Khaleej Times and Gulf News | Mentioned only for travellers continuing in their own vehicle ("the UAE has its own rules for foreign vehicles, including insurance"). Our vehicle does not cross |
| Only land crossing | Saudipedia; Wikipedia "Ghuwaifat" | "Al Batha is the land crossing between Saudi Arabia and the UAE" |
| **Current crossing status** | **Conflicting**: one crisis page reported closure to civilian traffic "as of 20 March"; October 2026 sources describe it as open | **No status claim.** The page tells travellers to check the current status before travelling. **Owner must confirm** (see §13) |

Not stated, because it couldn't be verified officially: passport-validity periods, visa-on-arrival lists, fees, processing times and operating hours.

**Link note:** `absher.sa` did not resolve from the test machine (common outside Saudi Arabia). The domain is the official Absher portal.

## 4. What the service covers and excludes

**Covers (shown as "Our Saudi-side transfer"):**
- pickup at the confirmed Dammam address;
- a private road journey to Al Batha;
- a vehicle agreed for passengers and luggage;
- drop-off at the Saudi-side border facility;
- a quotation reviewed and confirmed before travel.

**Arranged separately:**
- Saudi exit and UAE entry procedures;
- visas and entry permits;
- UAE-side transport;
- any separate vehicle or handover;
- other border-authority requirements.

The endpoint is marked **"Our transfer ends here"**, and the UAE side is greyed out in the journey strip. "What happens at Al Batha" labels step 1 "Our service" and steps 2–4 "Authorities / your arrangements".

## 5. Files changed

| File | Change |
|---|---|
| `data/dammam-to-al-batha-route.ts` | **New.** Copy, facts, routing notes, photos, coordinates, 10 FAQs |
| `components/routes/DammamBathaRouteView.tsx` | **New.** Dedicated layout |
| `data/long-route-pages.ts` | New entry (view `"dammam-batha"`), plus two optional interface fields: `serviceType` and `mentions` (used only by this page) |
| `app/(main)/routes/[slug]/page.tsx` | Import and view branch. The long-route JSON-LD now emits `mentions` when set and uses `serviceType` when set; defaults are unchanged for every other page |
| `data/routes.ts` | `dammam-to-al-batha-border` record only: figures, meta, notes, short sections and FAQs; old `customLayout` removed (it is no longer rendered) |
| `data/photo-credits.ts` | "Dammam to Al Batha Border" group |
| `public/images/dammam/` | **New.** 2 WebP photos |

**Shared-data dependency:** the record's distance and duration appear on related-route cards. The build confirms 4 other pages now show "Dammam to Al Batha Border · 350–355 km · About 4 hours driving": `/cities/dammam`, `/routes/dammam-to-khafji-border`, `/routes/dammam-to-qatar-border` and `/routes/riyadh-to-al-batha-border`. Nothing else on them changed.

## 6. Page structure

Storytelling, with the key places named (Dammam, Dhahran, Route 95, Abqaiq, Salwa, Al-Udeid Governorate, Al Batha, Al Ghuwaifat, Al Dhafra Region).

1. **Hero.** Central Dammam photo, breadcrumbs, H1 "Dammam to Al Batha Border Private Transfer", the brief's intro, Get a Quote and Complete UAE journey options, and a 4-fact strip (distance, driving time, ends at, service).
2. **The journey at a glance.** A direct answer; a three-stage strip ending at "Al Batha, Saudi side · Our transfer ends here", with a greyed-out "Al Ghuwaifat, UAE side"; pickup region, destination and main road; the estimate note.
3. **What this transfer covers.** Two panels: included and arranged separately.
4. **Why start from Dammam?** The consistent-endpoint comparison with Riyadh (two cards; the Riyadh card links to its page).
5. **The road from the Gulf coast to the Emirates.** The road story plus an **indicative Google map** between exact coordinates, labelled "Not live navigation".
6. **What happens when you reach Al Batha.** Four steps, the service-boundary note, and the "check the current status" line.
7. **Documents and preparation.** Four cards (passport or ID, UAE visa or permit, Saudi exit and re-entry, vehicle documents only if driving on); official links to ICP, u.ae and Absher; "don't send passport or visa documents through our form".
8. **Who this transfer suits**, with a Dammam Airport pickup panel.
9. **Vehicle and luggage considerations.** The six classes from `data/vehicles.ts`, and the child-seat wording.
10. **Need the complete journey into the UAE?** Dammam to Dubai as a separate journey; a note for Abu Dhabi (no Dammam page); the UAE border guide and the border-transfers hub. Alongside: **Related journeys**.
11. **How to request the transfer** (the brief's 5 steps) and the shared QuoteForm.
12. **FAQs** (10).
13. **Final CTA.**

## 7. Claims removed or rewritten

**Removed:**
- "Fixed price, comfortable vehicles, 24/7";
- "fixed price" (meta description);
- "Is the price fixed for the whole drive? Yes … regardless of traffic";
- "Yes, we run 24/7" for night departures;
- "Pack for a single planned rest stop";
- "get to the crossing before the busier mid-morning period";
- "roughly ninety minutes to two hours less than from Riyadh" (now about 2½ h, verified);
- "~400 km (sources ~345–430 km)" and "~4–4.5 h";
- crossing-time reports ("well under an hour to a few hours").

**Now:** quotation-based wording throughout; stops are "discussed and confirmed in your quotation"; no processing times, availability, UAE entry or onward transport is promised; the driver "cannot influence immigration or customs decisions".

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: fixed, all-in or all-inclusive, regardless, 24/7, around the clock, night, guarantee, rest stop, "crosses the border", visa or clearance service, flight tracking, name board, partner, plus the old figures.

## 8. Internal links (9 unique, all exist in the build; 0 missing)

- **Breadcrumb:** `/`, `/intercity-transfers`.
- **Routes:** `/routes/riyadh-to-al-batha-border`, `/routes/dammam-to-dubai`, `/routes/al-batha-border-to-dammam`.
- **Border guides:** `/border-transfers/uae-border`, `/border-transfers`.
- **Dammam pages:** `/airport-transfer/dammam-airport`, `/taxi-service/dammam`.

**External (new tab, `noopener`):** icp.gov.ae, u.ae, absher.sa.

No Dammam to Abu Dhabi page exists, so none is linked.

## 9. Images, licences and credits

On `/image-credits` under "Dammam to Al Batha Border".

| File | Subject | Author | Licence |
|---|---|---|---|
| `central-dammam-street.webp` | Street in central Dammam (hero) | علي عدنان الرمضان | CC BY-SA 4.0 |
| `dammam-airport-terminal.webp` | King Fahd International Airport terminal | Ciacho5 | CC BY-SA 3.0 |

No licensed photo of Al Batha, Salwa or Route 95 was found. Rub' al Khali desert photos were rejected as not representing the route. The road and border are shown with the indicative map and the service-boundary diagram. No image suggests that our vehicle crosses the border. No AI imagery is used.

## 10. Schema and metadata

- **Title:** "Dammam to Al Batha Border Private Transfer | Saudi-Side UAE Crossing".
- **Meta description:** "Private transfer from Dammam to the Saudi-side Al Batha border (Al Ghuwaifat): about 350–355 km, roughly 4 hours of driving. Where the service ends and what to prepare. Get a quotation."
- **JSON-LD:**
  - BreadcrumbList;
  - WebPage, with `mentions` **entities**:
    - **Place "Al Batha border crossing"** (alternateName منفذ البطحاء, geo 24.1269, 51.5784, in Eastern Province, Saudi Arabia);
    - **Place "Al Ghuwaifat"** (Al Dhafra Region, Abu Dhabi, UAE; sameAs Wikipedia);
    - **City "Dammam"** (sameAs Wikipedia);
  - Service "Dammam to Al Batha Border Private Transfer (Saudi side)", `serviceType` "Border Transfer", `areaServed` City Dammam (geo, Eastern Province), provider `#organization`;
  - FAQPage, 10 questions matching the visible text exactly.
- No ratings, reviews, prices, addresses, partnerships or availability claims.
- No geo meta tags.

## 11. Quote form and security

- The shared QuoteForm is unchanged, prefilled **Pickup "Dammam"** and **Drop-off "Al Batha Border"**, with `route="dammam-to-al-batha-border"`.
- Fields: name, phone, email, pickup, drop-off, date, time, passengers, luggage, vehicle, flight (airport trips) and message.
- The message prompt asks for onward UAE arrangements, luggage and stops, and says not to include passport or visa details.
- It posts to the unchanged `/api/leads` (validation plus per-IP rate limit). An empty test POST returned 400 "Validation failed."
- No real lead was submitted.

## 12. TypeScript, lint and production build

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all current changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-73 build (build scripts excluded) | 6 pages, all explained: this route (title, meta, JSON-LD, body), `image-credits`, and the 4 card pages in §5 |
| Canonical | `/routes/dammam-to-al-batha-border` |
| Hreflang | en plus the existing Arabic route |
| Robots | `index, follow` |
| Sitemap | Included |
| H1 | One |
| H2 | 13 |
| Server-rendered | About 1,750 words |
| Alt text | Both images |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow. The Google map frame does not render in headless capture; it is the same embed already used on the site's border pages |

A final wording change ("no separate Dammam to Abu Dhabi page") was made after the build. It is copy only, and TypeScript was re-run.

## 13. Remaining inconsistencies and owner decisions

1. **Crossing status (important):** reports conflict about a closure to civilian traffic in 2026. Please confirm that the Al Batha crossing is currently open for passenger travel and that you are taking bookings to it.
2. **`/routes/al-batha-border-to-dammam`** (reverse) still says ~400 km / 4 hours, "Fixed price … 24/7", "fare is fixed regardless of border delays" and "Pickup coordinated around your border clearance". Routing for the reverse journey is 348–356 km, about 4 h.
3. **`/routes/riyadh-to-al-batha-border`** says ~530 km / ~7–7.5 h. Routing is 543–551 km, about 6½ h of driving. Its body was not edited; only its related card for this route changed.
4. **`/routes/dammam-to-dubai`** says "drive the whole distance on a single fixed price" and "Fixed price" (meta). This page describes it only as a separate journey and makes no promise about it.
5. **Abu Dhabi:** there is no Dammam to Abu Dhabi page. Say if one should be created.
6. **Arabic counterpart** of this route: not edited; probably carries the old figures and claims.

## 14. Git status

Uncommitted, together with the report-72 (Tabuk Airport) and report-73 (Tabuk to AlUla) work.
- **New:** `data/dammam-to-al-batha-route.ts`, `components/routes/DammamBathaRouteView.tsx`, `public/images/dammam/`, this report.
- **Modified for this task:** `data/long-route-pages.ts`, `app/(main)/routes/[slug]/page.tsx`, `data/routes.ts` (this record only), `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
