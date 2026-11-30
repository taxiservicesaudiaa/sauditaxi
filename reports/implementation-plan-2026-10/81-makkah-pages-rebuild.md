# 81 — Makkah pages rebuild (local only)

Brief: rebuild every page linked to or about Makkah, as booking pages rather than guides. Reviewed 29 Nov 2026. Nothing has been committed, pushed or deployed. No Arabic files were edited and no forms were submitted. Blog posts were not touched.

## Pages rebuilt (35)

Each page has its own layout and short copy. It answers the question first, then gives a table or checklist, photos, links to related pages, the existing quote form and FAQs that match its schema exactly.

### Makkah city and local journeys
| URL | Focus | Design |
|---|---|---|
| `/taxi-service/makkah` | Rides within Makkah (the hub at `/cities/makkah` covers the wider city) | Maroon split hero, journeys table |
| `/makkah/makkah-hotel-to-haram-transfer` | Hotels beyond walking distance | Cream photo mosaic, district distance cards |
| `/makkah/makkah-train-station-to-haram-hotels` | Haramain station (Al-Rusaifah) ↔ hotels | Amber-on-black departures board |
| `/makkah/jeddah-airport-to-makkah-umrah` | JED arrivals for Umrah | Gate hero, five-step timeline |

### Makkah sites
| URL | Design |
|---|---|
| `/makkah/makkah-to-cave-of-hira` | Night-blue hero, morning timetable, climb checklist |
| `/makkah/makkah-to-jabal-thawr` | Sand split hero, Thawr vs Nour comparison table |
| `/makkah/makkah-to-mina` | Tent panorama, three photo stop cards, Hajj-days note |
| `/makkah/makkah-to-muzdalifah` | Dawn hero, road strip Mina → Muzdalifah → Arafat |
| `/makkah/makkah-to-arafat` | Warm hero, two stop cards (Jabal al-Rahmah, Namirah), heat checklist |
| `/makkah/makkah-historical-sites-tour` | Stone hero, four-place grid (exhibition, Jannat al-Mu'alla, Hira Cultural District, Al-Hudaybiyyah) |

### Routes
| URL | Design |
|---|---|
| `/routes/jeddah-to-makkah` | Road strip hero, distance by Jeddah district |
| `/routes/makkah-to-jeddah` | Centred hero, Jeddah destination grid |
| `/routes/makkah-to-jeddah-airport` | Dark hero, pickup-time factor table |
| `/routes/makkah-to-madinah` | Two-mosque split hero, checkout-day timeline, car vs train table |
| `/routes/madinah-to-makkah` | Dhul Hulaifah hero, kilometre line with the miqat, ihram packing list |
| `/routes/makkah-to-taif` | Al-Hada hero, zig-zag "road up", Taif places |
| `/routes/taif-to-makkah` | "Two roads, two miqats" cards (Wadi Muharram, Qarn al-Manazil) |
| `/routes/taif-airport-to-makkah` | Miqat hero, kilometre timeline from TIF |
| `/routes/riyadh-to-makkah` | Tuwaiq hero, milestone bar, car vs flight table |
| `/routes/riyadh-airport-to-makkah` | Airport split hero, "road suits you if / think again if" lists |
| `/routes/makkah-to-riyadh` | Skyline hero, one day vs night in Taif |
| `/routes/makkah-to-abha` | Mountain hero, rising step bar via Taif and Al-Baha |
| `/routes/makkah-to-alula` | Sandstone hero, one-day vs two-day (via Madinah) cards |
| `/routes/makkah-to-kaec` | Light sea hero, coast band |
| `/routes/makkah-to-yanbu` | Three-photo old-town mosaic, checklist |
| `/routes/makkah-to-dammam` | Coast-to-coast hero, two-leg split bar, one day / two days / fly |
| `/routes/jeddah-port-to-makkah` | Port hero, four arrival steps, ihram note |
| `/routes/makkah-to-jeddah-port` | Light hero, "working back" countdown |

### Distance pages
| URL | Design |
|---|---|
| `/distance/jeddah-to-makkah-distance` | Kilometre ruler with Jeddah start points |
| `/distance/makkah-to-jeddah-distance` | Destination cards (airport, Al-Balad, Tahlia, Corniche) |
| `/distance/makkah-to-madinah-distance` | Door-to-door ledger, car vs train |
| `/distance/madinah-to-makkah-distance` | Split bar: 14 km to the miqat, then 430 km |

These answer "how far" questions and link to the booking pages; they have no quote form, so they don't compete with the route pages.

### Service pages
| URL | Focus | Design |
|---|---|---|
| `/umrah-taxi-service` | Every leg of an Umrah trip, booked together | Itinerary ledger of linked legs, airport code cards |
| `/hajj-transport-service` | Before and after the Hajj days only | Three-phase timeline (yes / no / yes) |
| `/ziyarat-taxi-service` | Ziyarat sites in Makkah and Madinah | Two-city split with distances |

### Checked or corrected, not redesigned
| URL | What was done |
|---|---|
| `/makkah/makkah-ziyarat-tour` | Rebuilt in report 45. Checked; the Jannat al-Mu'alla stop now links to the historical sites tour |
| `/cities/makkah` | Rebuilt in report 80. Distances corrected (below) |
| `/intercity-transfers` | Makkah–Madinah figure corrected to 440 km, 4½–5 hours |

## Colours
At the owner's request, every Makkah page uses the brand palette only:
- midnight `#0b1726` for heroes, bands and buttons;
- brass `#c8a96b` and brass-soft for kickers, highlights and markers;
- sand `#f3ede3`, off-white, white and the hairline border for light sections.

All per-page accent colours (maroon, plum, olive, ochre, teal, sky, violet and the like) were removed from `components/makkah/*` and `components/city-hub/MakkahCityHubView.tsx`. The pages now differ through layout, photos and section types, not colour.

## Facts corrected
All figures come from two routing services (OSRM and Valhalla), measured from Al-Masjid al-Haram:

| Fact | Before | Now |
|---|---|---|
| Makkah ↔ Madinah | 450 km, "370 km alternate" | ≈440 km (436–443), 4½–5 h |
| Makkah station ↔ Haram | 3–4 km / 6–9 km | 8–13 km by road (the straight line is about 4 km) |
| Masjid Aisha | ≈6 km | 8–10 km |
| Jabal al-Nour | ≈9 km | ≈11 km (Hira Cultural District 14–18 km) |
| Mina | 13–17 km or ~6 km | 8–10 km to the Jamarat |
| Muzdalifah | 15–16 km or ~9 km | 12–14 km |
| Arafat | 30–33 km or ~20 km | ≈30 km to Jabal al-Rahmah, 22 km to Namirah |
| Taif ↔ Haram | ~90 km | 88 km via Al-Hada; 130 km via As-Sail |
| Taif Airport → Haram | ~100 km | 111 km |
| Riyadh ↔ Haram | 870 km, ~9 h | 872 km, 9–10 h with stops; Riyadh Airport 900 km |
| Jeddah Islamic Port ↔ Haram | 90 km | 80–82 km |
| Abha / AlUla / KAEC / Yanbu | 630 / 690 / 180 / 330 km | 640–700 / 730 / 160–175 / 385 km |

## Claims removed
These claims were removed:
- fixed prices or fares, and "all-in" pricing;
- meet-and-greet, name boards and flight tracking at JED;
- 24/7 service;
- luggage help and "professional driver";
- "no tolls";
- guaranteed waiting.

Madinah Airport keeps the confirmed owner rule: we follow the flight and waiting is included, with no name board. Waiting at the visit sites is stated as "included in your quotation". The Hajj page says plainly that transfers to Mina, Arafat and Muzdalifah are not offered during the Hajj days. No page calls itself a guide.

## Cannibalisation
- `/taxi-service/makkah` now targets local rides, with the H1 "Makkah Taxi Service"; the hub `/cities/makkah` keeps the city overview.
- The Jeddah city, Jeddah Airport and Jeddah port routes have separate intents.
- Each site page covers one place, while the Ziyarat tour covers the circuit.
- The historical tour covers exhibitions and landmarks rather than the Hajj sites.
- The Umrah page links to the leg pages instead of repeating them.

## Schema and entities
- Every page has BreadcrumbList, WebPage, Service and FAQPage markup; distance pages have no Service.
- WebPage mentions name the relevant entities, linked to Wikipedia where the article exists:
  - the two mosques;
  - the cities;
  - JED, MED, TIF and RUH;
  - the Haramain railway;
  - Jabal al-Nour, Thawr, Mina, the Jamarat, Muzdalifah, Arafat and Namirah;
  - Jannat al-Mu'alla, Quba, Uhud and Qiblatain.
- Dhul Hulaifah, Qarn al-Manazil, Wadi Muharram and Masjid al-Khayf have no Wikipedia article, so they are named without a link.

## Images
- 25 new licensed Commons photos, converted to WebP and listed on `/image-credits` in the "Makkah transfer pages" group.
- Photos already on the site (Taif, Riyadh, Abha, AlUla, Yanbu, the port and Madinah) keep their existing credit groups.

## Files
- **New content files** in `data/makkah-pages/`:
  - `taxi-makkah.ts`, `jed-to-makkah-umrah.ts`, `hotel-to-haram.ts`, `jeddah-makkah-routes.ts`;
  - `makkah-madinah-routes.ts`, `station-to-haram.ts`, `makkah-distances.ts`, `makkah-sites.ts`;
  - `taif-riyadh-routes.ts`, `makkah-long-routes.ts`, `service-pages.ts`.
- **Photo set:** `data/makkah-photos.ts`.
- **New views** in `components/makkah/`:
  - `kit.tsx`, `point-pages.tsx`;
  - `MakkahTaxiView`, `JedMakkahUmrahView`, `HotelToHaramView`, `JeddahMakkahRouteViews`;
  - `MakkahMadinahRouteViews`, `StationToHaramView`, `MakkahDistanceViews`, `MakkahSiteViews`;
  - `TaifRiyadhRouteViews`, `MakkahLongRouteViews`, `ServicePageViews`.
- **Wiring:**
  - `app/(main)/[city]/[route]/page.tsx`, `routes/[slug]/page.tsx`, `distance/[slug]/page.tsx`, `taxi-service/[city]/page.tsx`;
  - the three service `page.tsx` files;
  - `data/long-route-pages.ts`.
- **Records:**
  - `data/routes.ts`, `data/makkah-routes.ts`;
  - `data/point-transfer-v2/makkah.ts`, `data/distance-guide-v2.ts` (the four Makkah entries reduced to metadata stubs);
  - `data/cities.ts` (Makkah meta), `data/makkah-city-hub.ts` and `data/makkah-ziyarat-tour.ts` (figures and a link);
  - `data/service-pages-v2/intercity-transfers.ts` and `ziyarat-taxi-service.ts` (figures).
- **Unused now, kept:**
  - `components/services/UmrahTransfersHub`, `HajjTransfersHub`, `ZiyaratTransfersHub`;
  - their `data/service-pages-v2` content files;
  - the old `/images/ziyarat/` photos.

Record counts are unchanged: routes 151, Makkah routes 8, Makkah point pages 10, distance pages 35. No page, URL or sitemap entry was removed. The `from`, `to`, category and city order of every route record are unchanged, so the Arabic pages render as before. I checked one Arabic page against the live site and its text is identical.

## QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. An isolated production build generated all 906 pages.
- **What changed:** across the six batch builds, the changed pages were the target pages, `/image-credits`, `/sitemap`, and pages whose related-route cards now show the corrected figures. The Arabic Jeddah to Makkah page's text is identical to the live site.
- **Per page:** all 35 rebuilt pages pass the checks:
  - FAQ schema matches the visible FAQs exactly;
  - no missing internal links;
  - no geo tags;
  - `index, follow`;
  - correct canonical and en/ar hreflang;
  - listed in the sitemap;
  - the word "guide" not used.
- **Claim scan:**
  - Hira, Thawr and Arafat match "waiting time" only in the sentence "the waiting time is included in your quotation".
  - Hajj matches "licensed" only in "your licensed Hajj provider".
- **Screenshots:** every page was captured at 390 px and 1440 px with no horizontal overflow. Light heroes now have a dark band behind the white site header.
- **Quote form:** unchanged. An empty POST to `/api/leads` returns 400; no real forms were submitted.
