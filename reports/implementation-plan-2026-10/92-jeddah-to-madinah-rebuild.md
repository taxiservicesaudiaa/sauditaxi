# 92 — Jeddah to Madinah page rebuild (`/routes/jeddah-to-madinah`)

Date: 1 December 2026 · English only · **uncommitted, for review**

## 1. What changed

**Old page.** The generic route template. It said:

- "420 km, about 4.5–5 hours";
- the driver waits at any terminal;
- flight tracking adjusts the pickup time;
- the driver meets you at arrivals;
- luggage help;
- rest stops planned as standard, and a halfway stop arranged by default;
- "no tolls on any Saudi highway";
- fixed price;
- guaranteed late-night and early-morning pickups;
- an ihram / miqat remark.

**New page.** A dedicated `longRoutePages` entry (view `jeddah-madinah`) with a "postcard and map" layout in the brand palette:

| Section | Content |
|---|---|
| Hero | Full-bleed photo of a Prophet's Mosque gate, with an overlapping white headline card. H1, kicker "Pilgrimage journey", quote and WhatsApp CTAs. Facts: ≈400–405 km, about 4–4½ hours, Jeddah city or airport, Madinah. |
| Starting points | Two cards that keep the figures apart: from central Jeddah (≈403–405 km) and from Jeddah Airport Terminal 1 (≈397–399 km, meeting point confirmed individually). |
| How the journey unfolds | Three stages, plus a "Why travel privately" list. |
| Who this route suits | Four cards: Madinah-first pilgrims, families after a long flight, visitors to the Prophet's Mosque, travellers continuing to Makkah. |
| Good to know before travelling | Six items, including the owner's exact child-seat wording and "mention any stops you'd like". |
| Route overview with map | **SVG route map** drawn from the OSRM route geometry (90 points each for the city route and the airport route). Labelled Central Jeddah, JED Airport Terminal 1 and Madinah / Prophet's Mosque, with Highway 15, a 50 km scale bar, north arrow and legend. Overview text covers both distances, driving vs total time, and advice after a long flight. Scoped toll note. Medina Road photo. |
| Arriving in Madinah | Central hotels, other hotels, Quba and Uhud as separate journeys. |
| Vehicle options and pilgrim travel advice | Spec list from the existing fleet data. |
| Private car or the Haramain train? | Balanced comparison with an "or" badge. Links to the official HHR site. Photo of the Haramain station at the airport. |
| Continuing to Makkah | Banner linking to `/routes/madinah-to-makkah` (verified). |
| How booking works | Five steps and related links. |
| Quote form | "Planning Your Journey from Jeddah to Madinah?" |
| FAQs | 12. |

## 2. Files

**Created**

- `data/jeddah-to-madinah-route.ts`
- `components/routes/JeddahMadinahRouteView.tsx`
- This report

**Modified**

- `data/long-route-pages.ts`: new entry and `"jeddah-madinah"` added to the view union.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch.
- `data/routes.ts`: only the jeddah-to-madinah record changed:
  - meta, distance and duration updated;
  - intro, about and notes cleaned;
  - `lastUpdated` set;
  - the old `whoSuits`, `richLayout`, `sections` and `faqs` removed or emptied (no longer rendered).

**No new images.** All photos already exist and are credited on `/image-credits`:

- a Prophet's Mosque gate (MP);
- the Madinah set;
- the JED aerial and the Haramain station at the airport (JED set);
- Medina Road (port set).

## 3. Facts verified and sources

**Routing.** OSRM / Valhalla, 1 December 2026, to Al-Masjid an-Nabawi (24.4672, 39.6112), in free-flowing traffic:

| From | OSRM | Valhalla | Shown |
|---|---|---|---|
| Central Jeddah, Tahlia St (21.5527, 39.1628) | 403.4 km, 272 min | 404.8 km, 234 min | ≈403–405 km, 4–4½ h |
| Al-Balad (21.4860, 39.1877) | 410.2 km, 279 min | 411.6 km, 243 min | (not shown separately) |
| JED Terminal 1 (21.6673, 39.1712; Nominatim) | 397.4 km, 275 min | 398.8 km, 238 min | ≈397–399 km, 4–4½ h |

- The headline figure is "≈400–405 km". The old 420 km / 4.5–5 h was not kept.
- City and airport distances are always shown separately.
- The page states that total journey time is longer than driving time.

**Road.** OSRM route steps show Highway 5 north out of Jeddah (57–75 km), then Highway 15 for about 300 km into Madinah.

**Tolls.** Valhalla reports `has_toll: false`. The page says only that the routing data shows no toll sections (same wording as report 91).

**Haramain High Speed Railway**

- The official portal `sar.hhr.sa` (loaded in Chrome, 1 December 2026) lists the stations "Al-Sulimaniyah – JEDDAH", "AIRPORT – JEDDAH", "KAEC" and "Madinah".
- Wikipedia: a 3.75 km branch line serves King Abdulaziz International Airport; public opening was October 2018.
- Madinah station (OpenStreetMap, 24.4723, 39.6996) is about 9 km in a straight line east of the Prophet's Mosque.
- The page does not say either option is faster or better. It sends readers to the official site for timetables, fares and luggage rules.

**JED airport pickups.** Following the owner's rules, the page has no flight tracking, name board, arrivals-hall meeting, free waiting or luggage help. The meeting point is "confirmed with you individually". The shared form shows its optional flight field only when the pickup or drop-off mentions an airport (unchanged form behaviour).

**Religious claims.** None. No miqat or ihram statements are made.

## 4. SEO and structured data

**Title:** "Jeddah to Madinah Private Transfer | City & Airport to Your Hotel"

**Meta description:** "Private car from Jeddah or Jeddah Airport to your Madinah hotel near the Prophet's Mosque: about 400 km, 4–4½ hours of driving. Request a quotation."

**Indexing.** One H1 ("Private Transfer from Jeddah to Madinah"). The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap and the en/ar hreflang pair is kept.

**JSON-LD**

- BreadcrumbList.
- WebPage, with `mentions` for:
  - Jeddah, King Abdulaziz International Airport (IATA JED), Madinah;
  - Al-Masjid an-Nabawi, Quba Mosque, Mount Uhud, Makkah;
  - Haramain High Speed Railway (Wikipedia 200).
- `primaryImageOfPage` with credit and licence.
- Service, with coordinates.
- FAQPage. **Parity: 12 in the schema and 12 on the page, an exact match.**

## 5. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff | 10 of 900 pages changed. One is this page. The other nine changed only in their links to this route: `cities/jeddah` and the related-route cards on jeddah-to-abha, jeddah-to-alula, jeddah-to-dammam, jeddah-to-kaec, jeddah-to-riyadh, jeddah-to-yanbu, hail-to-madinah and madinah-to-jeddah. Those cards now show "≈400 km · 4–4½ hours" instead of "420 km · 4.5–5 hours". The `cities/jeddah` card also shows this route's new short intro. |
| Arabic pages | Unchanged. |
| Internal links | 8, none missing. |
| Images | 10, all with alt text, none broken. |
| Screenshots | 390 px and 1440 px: no overflow. The first desktop render had the breadcrumbs under the header and map labels clipped or overlapping. Fixed (standard hero padding; shorter map labels; north arrow and scale bar moved) and re-checked. |
| Quote form | Pickup prefilled "Jeddah", drop-off "Madinah". Date, time, passengers, luggage, vehicle and message are present, plus the optional flight field for airport trips. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No fixed price, guarantees, rest-stop or halfway-stop planning, flight tracking, name board, arrivals hall, free waiting, luggage help, nationwide no-toll claim, miqat/ihram, 420 km, or "faster/better". The remaining matches are the FAQ question "Can I request a rest stop?", "not guarantees" and the scoped toll sentence. |

## 6. Owner decisions

1. **The `/routes/madinah-to-jeddah` page** still says "420 km", "fixed price" and "rest stops on the 420 km journey" in its own text. It should be corrected separately.
2. **Return trip.** The FAQ says the return Madinah to Jeddah journey "can be requested as a separate transfer". Please confirm.
3. **Drop-offs near the Prophet's Mosque.** "If a car can't reach the entrance, the nearest drop-off point is agreed with you" is the same wording as report 91. Please confirm.
4. **Tolls.** Same scoped wording as report 91. Please confirm there are no road fees to mention.
