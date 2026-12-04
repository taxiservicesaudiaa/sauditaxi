# 110 · Riyadh to Kuwait and Kuwait to Riyadh rebuilds

Date: 4 December 2026 · Status: **implemented locally, not committed, not deployed.**

URLs kept as they were: `/routes/riyadh-to-kuwait-city` and `/routes/kuwait-city-to-riyadh`. No new URLs, redirects or removals.

## Owner confirmations (4 Dec 2026)
- **Kuwait → Riyadh:** the same car from the Kuwait address to the Riyadh address.
- **Riyadh → Kuwait:** collected in Riyadh and driven to the Kuwait address.
- **Fare:** GMC Yukon / Chevrolet Tahoe, **300 KD (about 3,650 SAR)** one way, up to 7 passengers, the same in both directions. Other cars on request.
- **Included:** fuel, tolls and cross-border insurance; vehicle-side border help; luggage help; free waiting if the border is slow.
- **Payment:** to the driver at the end of the trip, in KWD or SAR.
- **Left out on purpose:** the cancellation policy, and "Arabic & English drivers" (the pages say Arabic and Urdu).

## Titles and descriptions
Each title has the primary keyword, a secondary keyword and a call to action, and no price.

| Page | Title | H1 |
|---|---|---|
| Riyadh to Kuwait | Riyadh to Kuwait City Taxi & Private Transfer \| Book Now | Riyadh to Kuwait Taxi by Road |
| Kuwait to Riyadh | Kuwait to Riyadh Taxi & Private Car by Road \| Book Today | Kuwait to Riyadh Private Taxi |

The old records said "~650 km, 6.5–7 hours" and "~500 km, 5 hours". Both are now "≈680–715 km, about 7½ h driving + border", from measured routing.

## Riyadh to Kuwait: the "postcard" design
Short page: about 1,770 words, 11 images.
1. A light sand hero with a three-photo Kuwait mosaic (Kuwait Towers, the skyline, Dasman beach) and a tilted brass "300 KD per car" stamp.
2. An answer-first summary and four stats: ≈715 km, about 7½ h, Al Khafji → Nuwaiseeb, no clock change.
3. "The road in three legs", with a proportional bar: Highway 40, the desert link via Al Nairyah to Highway 95, then into Kuwait. Shown with photos of a Highway 40 service station and a Kuwait highway at night.
4. One large fare card, with the inclusions beside it.
5. A dark border section: two posts, what the driver does and what you bring, and links to Absher and the Kuwait Visa Portal.
6. "Where in Kuwait?": three photo cards (Kuwait City, Salmiya, KWI), four more areas with distances, and a strip of Kuwait photos.
7. The rest of the page: drive or fly, travellers, the 24/7 contact band, booking steps, 8 links, the quote form and 14 FAQs.

## Kuwait to Riyadh: the "kilometre markers" design
About 1,520 words, 9 images.
1. A dark hero with the Liberation Tower in an arched brass frame, and a fare pill.
2. Three answer cards (how far, how long, how much), then the summary.
3. "Collected anywhere in Kuwait": a photo collage and a table of measured distances from 8 pickup areas.
4. The drive as a dashed vertical road with kilometre markers at 0, ≈105, ≈250, ≈445 and ≈714 km, with photos.
5. "Entering Saudi Arabia by road": four checklist cards, a driver panel, and links to KSA Visa and ZATCA.
6. A full-width brass fare band.
7. Riyadh drop-offs including RUH Terminals 1 and 2, "Why not just fly?", and three notes (stops, child seats, drivers).
8. The rest of the page: the 24/7 contact band over a Grand Mosque photo, 8 links, the quote form and 12 FAQs.

## Facts and sources
- **Routing (OSRM, 4 Dec 2026):**
  - Kuwait City → central Riyadh is 714.2 km / 456 min. Central Riyadh → Kuwait City is 715.5 km.
  - The other pickup areas: Salmiya 705.7, Jabriya 707.8, Salwa 701.1, KWI 709.3, Fahaheel 678.8, Mangaf 679.4 and Jahra 709.0 km.
  - The Riyadh drop-offs: KAFD 710.3, Olaya 714.6, RUH T2 708.4, Diplomatic Quarter 724.3 and Diriyah 716.5 km.
  - The roads, in order: Kuwait Route 40 ≈105 km to Nuwaiseeb / Al Khafji, Highway 95 ≈104 km, road 603 ≈36 km to Al Nairyah, road 75 ≈192 km, then Highway 40 ≈256 km.
  - The reference page's "~650 km, 7–8 h" was not used.
- **Flights:** KWI–RUH is about 1 h 20 min (flightconnections, wingie).
- **Time zones:** both countries are on UTC+3.
- **Not claimed:**
  - border waiting times;
  - guaranteed arrival times;
  - passenger visa help;
  - flight tracking;
  - English-speaking drivers;
  - the cancellation policy;
  - licensing.

## Schema
- **Service:** `serviceType` "Cross-border Transfer", with one `Offer` of 300 KWD on each page.
- **WebPage:** 12 and 13 `mentions`. All `sameAs` links return 200. Nuwaiseeb has no article, so it was left out.
- **FAQPage:** 14 and 12 questions, all matching the visible text exactly.

## Images
Twelve freely licensed photos are in `public/images/kuwait/`, all credited on `/image-credits`.

| File | Author | Licence |
|---|---|---|
| Kuwait Towers (day) | Richard Bartz | CC BY-SA 3.0 |
| Kuwait Towers (night) | Lensofasif | CC BY-SA 4.0 |
| Kuwait City skyline from Sharq | Zairon | CC BY 4.0 |
| Kuwait highway at night | Fawaz | CC BY 2.0 |
| Liberation Tower | Anielparur | CC BY-SA 4.0 |
| Dasman beach | Diego Delso | CC BY-SA 4.0 |
| Seif Palace | Diego Delso | CC BY-SA 4.0 |
| Al Hamra Tower | Rob Faulkner | CC BY 2.0 |
| Souq Sharq marina | Zairon | CC BY 4.0 |
| Grand Mosque | Zairon | CC BY 4.0 |
| Souq Al-Mubarakiya | Zairon | CC BY 4.0 |
| Salmiya waterfront | Steve & Jem Copley | CC BY-SA 2.0 |

Reused photos, already credited: the Highway 40 service station, the Riyadh skyline at dusk and KAFD.

## Checks
- **Build:** 906/906 pages.
- **Both pages:**
  - one H1;
  - 10 internal links, none broken;
  - no broken images;
  - canonical is self, `index, follow`, hreflang en and ar, no geo meta;
  - in the sitemap;
  - no "guide" wording, no "subject to availability", no cancellation wording.
- **Layout:** no overflow at 390 or 1440 px.
- **Overlap:**
  - Riyadh to Kuwait vs Kuwait to Riyadh: 0.100.
  - Against the Dubai pages: 0.039–0.067.
- **Side effect:** route cards on 8 other pages now show the corrected distance and duration. These are the Dammam ⇄ Kuwait City and Dammam ⇄ Kuwait Airport routes, Riyadh ⇄ Doha, Riyadh ⇄ Abu Dhabi, and `/cities/dammam`.
