# 90 — Makkah to Jeddah page rebuild (`/routes/makkah-to-jeddah`)

Date: 30 November 2026 · English only · **uncommitted, for review**

## 1. What changed

**Starting point.** The page already had a short dedicated view from report 81 (live). It had:

- a centred hero;
- three destination cards;
- a four-item checklist;
- six FAQs.

It had no section on the journey, Zamzam and luggage, vehicles, the airport alternative or booking.

**This task** keeps the URL, the `longRoutePages` entry, the canonical, the en/ar hreflang pair and the search intent. It replaces only this page's view and data with an editorial domestic-route layout:

| Section | Content |
|---|---|
| Hero | Sand background, large headline, overlapping Jeddah Waterfront photo. Quote and WhatsApp CTAs, plus an inline link to Makkah to Jeddah Airport. Four-fact strip: distance, driving time, main road, 24/7. |
| Understanding the journey | A three-paragraph story: pickup point confirmed individually near the Haram, the Makkah Gate, the Expressway, arrival at the quoted address. The Makkah Gate photo. A panel separating three cases: city to city, hotel to airport, hotel to a specific address. |
| Where travellers go in Jeddah | Four photo cards, each with a distance and time badge, a description and a "why choose it" line: Al-Balad, the Corniche and Waterfront, King Fahd's Fountain area, hotels and residential districts. |
| Travelling with Zamzam and luggage | Dark section: suitcases, Zamzam containers, larger items, families and groups. Note to check the airline's Zamzam rules if flying later. |
| Before leaving your Makkah hotel | Numbered five-item checklist, as in the brief. |
| Choosing the right vehicle | Six vehicle cards using the existing fleet data. Confirmed in the quotation; models are examples. |
| Flying home from Jeddah? | Banner linking to `/routes/makkah-to-jeddah-airport` (verified as the departures page). |
| How booking works | Five connected steps and related links. |
| Quote form | Title "Ready to Travel from Makkah to Jeddah?". |
| FAQs | 10. |

Brand colours only.

## 2. Files

**Modified**

- `data/makkah-pages/jeddah-makkah-routes.ts`: only the `MAKKAH_TO_JEDDAH` block and its FAQs were replaced. New `MJ_REVIEWED` and `MJ_PHOTOS` were added. The Jeddah → Makkah and Makkah → Jeddah Airport blocks are unchanged.
- `components/makkah/JeddahMakkahRouteViews.tsx`: only `MakkahToJeddahView` was replaced, plus the imports. The other two views are unchanged.
- `data/long-route-pages.ts`: the makkah-to-jeddah entry now uses `reviewed: MJ_REVIEWED` and has more `mentions`.
- `data/routes.ts`: only the makkah-to-jeddah `metaDescription` changed. The distance, duration and other fields the Arabic page reads were left alone.
- `data/photo-credits.ts`: one new group.

**Created**

- `public/images/jeddah/tahlia-street-aerial.webp`
- This report

## 3. Facts verified

**Routing.** OSRM / Valhalla, 30 November 2026, from Al-Masjid al-Haram (21.4246, 39.8249), in free-flowing traffic:

| To | OSRM / Valhalla | Shown |
|---|---|---|
| Al-Balad (21.4860, 39.1877) | 80.3 / 80.2 km, 55 / 59 min | ≈80 km, about 1 h |
| Tahlia St, central Jeddah (21.5527, 39.1628) | 85.5 / 85.6 km, 59 / 67 min | ≈85 km, 1–1¼ h |
| King Fahd's Fountain, Corniche Rd (21.5157, 39.1450; Nominatim) | 89.1 / 89.2 km, 75 / 86 min | ≈89 km, 1¼–1½ h |
| Jeddah Waterfront (21.5989, 39.1064; Nominatim) | 100.8 / 106.0 km, 74 / 82 min | ≈100–105 km, 1¼–1½ h |
| JED Terminal 1 (report 81) | 92.1–93.1 km, 71–72 min | Shown only as "≈90–100 km, a separate transfer" |

**Main road.** Highway 40, the Makkah–Jeddah Expressway, about 61 km of the Al-Balad route (OSRM route steps).

**How the page separates the cases.** City to city (≈80–90 km), hotel to airport (a separate page) and hotel to a specific address (quoted individually). No single figure is presented as applying to every address.

**Other facts**

- Al-Balad: "Historic Jeddah, the Gate to Makkah", a UNESCO World Heritage Site (inscribed 2014).
- The Makkah Gate arch on the Expressway: existing credited photo `MP.gate`.

**Pickups near the Haram.** I found no official access rule to cite. The page says vehicle access "depends on the exact street and the time of day" and that a nearby point is confirmed individually, as the brief allows. It does not claim that every hotel has vehicle access.

**Zamzam.** The page states no volume limits. It only asks for the number of containers and points travellers to their airline's rules.

## 4. SEO and structured data

**Title (unchanged):** "Makkah to Jeddah Private Transfer | Hotels, Al-Balad & Corniche"

**Meta description:** "Private car from your Makkah hotel to your Jeddah hotel, home, Al-Balad or the Corniche, about 80–90 km. Room for luggage and Zamzam. Send your Jeddah address for a quotation."

**Indexing.** The H1 is unchanged ("Private Transfer from Makkah to Jeddah"). The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap and the en/ar hreflang pair is kept.

**JSON-LD** (built by the existing route template)

- BreadcrumbList.
- WebPage, with `mentions` now covering:
  - Makkah, Jeddah, Al-Masjid al-Haram;
  - Al-Balad, Jeddah Corniche, King Fahd's Fountain;
  - King Abdulaziz International Airport (IATA JED).
  - All Wikipedia `sameAs` links return 200.
- Service.
- FAQPage. **Parity: 10 in the schema and 10 on the page, an exact match.**

## 5. Build and test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the previous (Jordan) build | 2 of 900 pages changed: `routes/makkah-to-jeddah` and `image-credits`. The Arabic Makkah→Jeddah page is unchanged. |
| Internal links | 7, none missing. |
| Images | 6, all with alt text, none broken. |
| Image credits | The new Tahlia Street photo ("Tahlia Street Jeddah Saudi Arabia.JPG", Ammar shaker, public domain) is credited on `/image-credits`. The other photos were already credited. |
| Rejected image | A 2026 Jeddah Waterfront photo was dropped because its author is unknown. |
| Screenshots | 390 px and 1440 px: no horizontal overflow. |
| Quote form | Pickup is prefilled "Makkah" and drop-off "Jeddah". Date, time, passengers, luggage, vehicle and message are present. The message placeholder asks for suitcases, Zamzam containers and child-seat ages. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No fixed price, guarantees, free waiting, flight tracking, name boards, luggage help or "on time" promises. The only operational claim is "24/7" (owner-confirmed). |
| Child-seat FAQ | Uses the owner's exact wording. |

## 6. Owner questions

1. **Pickups near the Haram.** Is there a standard pickup point you use for hotels inside the restricted central area? The page currently says it is confirmed individually.
2. **The Makkah → Jeddah Airport page** (report 81) still says "Not claimed: 24/7" in its data notes and doesn't mention 24/7. Do you want it aligned with this page? It was not changed.
