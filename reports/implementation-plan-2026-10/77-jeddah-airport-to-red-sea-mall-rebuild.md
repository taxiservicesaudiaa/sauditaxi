# 77 — Jeddah Airport to Red Sea Mall rebuild (local only)

**URL (unchanged):** `/jeddah/jeddah-airport-to-red-sea-mall`. The brief was labelled "Task 76"; it is filed as report 77 because report 76 is the Jeddah Airport → Port correction. Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited.

## Facts and confidence

| Fact | Source | Confidence |
|---|---|---|
| Red Sea Mall is on King Abdulaziz Road, Ash Shati district, northern Jeddah, near the northern Corniche | Wikipedia "Red Sea Mall"; SEDCO; Bayut; OSM (21.6278, 39.1113) | High |
| Opened 2008; developed by SEDCO | Wikipedia; SEDCO | High |
| Shops, restaurants and cafés, a supermarket, family entertainment, a cinema (VOX) | Wikipedia; Bayut; Thrillophilia | High (general); counts not used |
| Store count, screen count, attached hotel name | Sources conflict (100+ vs 600+; 11 vs 12 screens; "Elaf" vs "Joudyan") | **Not stated** |
| Opening hours | Not verified | **Not stated** (check the mall's channels, especially in Ramadan and on holidays) |
| King Abdulaziz International Airport (JED) terminals changing in 2026 | Khaleej Times; Wego (report 75) | Medium; travellers told to confirm with their airline |

## Route figures

OSRM and Valhalla. Terminal 1 at 21.6673, 39.1712; the mall at 21.6278, 39.1113.

| Route | OSRM | Valhalla |
|---|---|---|
| Terminal 1 → mall | 19.6 km, 25 min (via Medina Road, Al-Salam Street, King Abdulaziz Road) | 21.9 km, 36 min |
| Mall → Terminal 1 | 19.2 km, 25 min | 20.7 km, 36 min |
| North Terminal → mall | 17.1 km, 29 min | 29.1 km, 72 min |

**Published:** about **20–22 km, roughly 25–35 minutes from Terminal 1** in normal traffic, longer at busy times or from another terminal. **Old figures (~12 km, 15–20 min) understated both.**

## Files changed

| File | Change |
|---|---|
| `data/jeddah-airport-to-red-sea-mall.ts` | **New.** Copy, facts, routing notes, photos, coordinates, 8 FAQs |
| `components/point-transfer-v2/JeddahAirportRedSeaMallView.tsx` | **New.** Dedicated layout |
| `app/(main)/[city]/[route]/page.tsx` | Import and a path branch with this page's JSON-LD |
| `data/point-transfer-v2/jeddah.ts` | **This entry only**: meta, figures; old blocks and FAQs removed (no longer rendered) |
| `data/photo-credits.ts` | "Jeddah Airport to Red Sea Mall" group |
| `public/images/jeddah/` | 2 new WebP photos |

## Page structure

The page follows the journey: land → arrival procedures → private transfer → mall → onward.

1. **Hero.** Red Sea Mall at dusk, H1 "Jeddah Airport to Red Sea Mall Private Transfer", intro, Get a Quote and All Jeddah Airport transfers, and a facts strip (from, to, distance, driving time).
2. **Why travellers go straight to the mall.** A direct answer; four reasons (a stop after landing, before hotel check-in, a long layover, families and groups); a **layover caution**: allow for arrival procedures, the drive both ways and airline check-in, and check that your ticket and visa let you leave the airport.
3. **What to expect after landing.** Arrival procedures → the pickup confirmed for your flight and terminal → the drive; the terminal-change note; Terminal 1 photo.
4. **The road from the airport to the mall.** Context and figures; an indicative map (Terminal 1 → mall, labelled "Not live navigation").
5. **What you will find at Red Sea Mall.** Verified facilities only; interior photo; **Shopping stop and onward journey** panel: include onward plans; the vehicle remaining available, waiting or a return are confirmed in the quotation and "not included automatically".
6. **Families, groups and luggage.** The six vehicle classes from `data/vehicles.ts`, and the child-seat wording.
7. **Related Jeddah transfers** (5).
8. **How to request your transfer** (5 steps) and the shared QuoteForm.
9. **FAQs** (8). **Final CTA.**

## Claims removed or rewritten

**Removed:**
- "Fixed Price" (meta title);
- "fixed prices, meet and greet" (meta description);
- "Meet and greet inside arrivals, flight tracking";
- "Free waiting time is built into the first part of any airport pickup";
- "Extended waiting (hold-the-car) can be agreed in advance at a fixed rate";
- "fits almost any schedule";
- "hold-the-car option … at a fixed rate";
- "fixed pricing with no night premium and no surge";
- "SUVs and vans … on request";
- "~12 km / 15–20 min".

**Now:** pickup arrangements are confirmed individually; waiting, return or onward journeys are confirmed in the quotation; layover visits are cautioned.

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: fixed, meet and greet, name board, flight tracking, free or included waiting, hold-the-car, no night premium, surge, on time, 24/7, guarantee, plus the old figures.

## Images

| File | Subject | Author | Licence |
|---|---|---|---|
| `red-sea-mall-entrance-dusk.webp` | Main entrance of Red Sea Mall at dusk (hero) | Arbitrarily0 | CC BY-SA 3.0 |
| `red-sea-mall-interior.webp` | Mall atrium | Ammar shaker | Public domain |
| (reused) `kaia-terminal-1-entrance.webp` | Terminal 1, King Abdulaziz International Airport | Tweenet | CC BY-SA 4.0 |

All are on `/image-credits`. They are genuine photos of the real mall and terminal; none implies our vehicles.

## SEO and structured data

- **Title:** "Jeddah Airport to Red Sea Mall Private Transfer | JED to Ash Shati".
- **Meta description:** verified figures and quotation wording.
- **Headings:** one H1; 9 H2s; H3s on cards.
- **Indexing tags:** canonical is this URL; hreflang en plus the existing Arabic page; `index, follow`; in the sitemap; no geo meta.
- **JSON-LD:**
  - BreadcrumbList;
  - WebPage (primaryImageOfPage with credit), with `mentions`:
    - **Airport** King Abdulaziz International Airport (JED/OEJN);
    - **ShoppingCenter** Red Sea Mall (address King Abdulaziz Road, Ash Shati, Jeddah; geo; sameAs Wikipedia, which returns 200);
    - City Jeddah;
  - Service (provider `#organization`, areaServed Jeddah);
  - FAQPage, 8 questions matching the visible text exactly.
- No new LocalBusiness: the site-wide node already exists and no business location applies.

## Internal links (6 unique, all exist; 0 missing)

`/` (breadcrumb), `/taxi-service/jeddah`, `/airport-transfer/jeddah-airport`, `/jeddah/hotels-to-red-sea-mall`, `/jeddah/jeddah-airport-to-mall-of-arabia`, `/jeddah/jeddah-airport-to-jeddah-corniche`.

## Form and anti-spam

- The shared QuoteForm is unchanged, prefilled **Pickup "Jeddah Airport"** and **Drop-off "Red Sea Mall"**, with the flight field shown.
- The message asks for flight details, passengers and luggage, and onward plans.
- `/api/leads` is unchanged; an empty POST returned 400 "Validation failed." No real enquiry was submitted.

## Technical results

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-76 build | **2 pages only**: this page and `image-credits` |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the map iframe is blank only in headless capture) |

## Unresolved operational questions (owner)

1. **Waiting at the mall and return:** do you offer the vehicle remaining available, or a later return or onward pickup? The page only invites the request.
2. **JED pickup:** the meeting arrangements at Jeddah Airport are not owner-confirmed, so the page says "confirmed with you individually".
3. **`/jeddah/hotels-to-red-sea-mall`** and the other Jeddah attraction pages (Mall of Arabia, Corniche, Al-Balad, King Fahd Fountain, Jeddah Park) were not reviewed. They probably carry similar template claims and unverified figures.
4. **Shared template:** `components/sections/HowItWorks.tsx` ("Your professional driver arrives on time …") remains on the other V2 pages (see report 76).

## Git status

Uncommitted, together with the work from reports 72–76.
- **New:** `data/jeddah-airport-to-red-sea-mall.ts`, `components/point-transfer-v2/JeddahAirportRedSeaMallView.tsx`, `public/images/jeddah/red-sea-mall-entrance-dusk.webp`, `public/images/jeddah/red-sea-mall-interior.webp`, this report.
- **Modified for this task:** `app/(main)/[city]/[route]/page.tsx`, `data/point-transfer-v2/jeddah.ts` (this entry only), `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
