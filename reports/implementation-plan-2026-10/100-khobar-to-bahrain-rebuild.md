# 100 — Khobar → Bahrain page rebuild (`/routes/khobar-to-bahrain`)

Date: 1 December 2026 · English only · **uncommitted, waiting for approval**

## 1. Owner confirmations used (1 December 2026)

These answers were given after report 99 and are recorded in `95-cross-border-claims-register.md` §4 and in project memory.

- **Same car all the way.** Eastern Province → Bahrain trips use the same car and driver to the Bahrain destination.
- **Both directions.** Pickups inside Bahrain are offered, and Bahrain → Saudi is the same one-car service.
- **24/7** may be stated on cross-border pages.
- **Toll wording**, chosen by the owner: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation."

**Not stated:**

- a fixed or all-in price;
- crossing times;
- "the driver manages the crossing";
- peak-time claims ("weekday mornings are quickest");
- "same-day Manama meetings";
- flight tracking, name boards or free waiting at BAH.

**Removed from the old page:**

- 55 km / 1 hour, and "the drive to the causeway covers about 55 km"; the verified figure is ≈8 km to the causeway and ≈49 km to central Manama;
- "we handle" the toll and documentation (replaced by the owner's wording);
- "a fixed, all-in price";
- "the fixed price … doesn't change regardless of how long immigration takes";
- "the driver manages the causeway crossing";
- "one of our more frequently booked border routes";
- the unsourced queue-timing advice.

## 2. Files

**Created**

- `data/khobar-to-bahrain-route.ts`
- `components/routes/KhobarBahrainRouteView.tsx`
- `public/images/bahrain/bahrain-world-trade-center-dusk.webp` (1600×874, 52 KB)
- This report

**Modified**

- `data/long-route-pages.ts`: a new `khobar-to-bahrain` entry, and `"khobar-bahrain"` added to the view union.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch. The change is additive.
- `data/routes.ts`: only the khobar-to-bahrain record changed:
  - meta;
  - distance and duration;
  - intro, about and notes;
  - `lastUpdated`;
  - the old `sections` and `faqs` emptied (no longer rendered).
- `data/photo-credits.ts`: one new group.

## 3. Design: the "line diagram" layout

It uses brand colours only. It is distinct from Riyadh → Bahrain (proportional bar), Bahrain Airport → Dammam (SVG map) and the causeway page (satellite).

| Section | Content |
|---|---|
| Hero | Dusk photo of the Bahrain World Trade Center. H1 "Private Transfer from Khobar to Bahrain", intro, Quote and WhatsApp buttons. Facts: ≈49 km; about 40 min + border; King Fahd Causeway; 24/7. |
| The 49 km, stop by stop | A vertical line from white (Saudi Arabia) through brass (border) to midnight (Bahrain). Stops: pickup 0 km → causeway begins ≈8 km → Passport Island ≈20 km → Umm an Nasan ≈27 km → Al Jasra ≈33 km → Seef, Manama, Juffair ≈46–52 km. |
| One car, door to door | Four points: no change at the border; toll, insurance and permits included in the quotation; 24/7; stops when you ask. Causeway bridge photo. |
| Where in Bahrain? | Seven destination tiles: Seef, Riffa, central Manama, Bahrain Bay, Juffair, BAH, Amwaj. Links to Khobar → Bahrain Airport and the distance page. |
| At Passport Island, documents | Two panels: the checks, with no promised time and a pointer to KFCA averages; a document list with three official sources |
| Starting in Al Khobar | Pickup areas, with a return box linking to Bahrain → Khobar. Khobar skyline photo. |
| Vehicles, booking | Fleet table, four steps, quotation note, child-seat sentence word for word. Chips: Khobar taxi, Dammam → Bahrain, Riyadh → Bahrain, border hub. |
| FAQs, quote form | 12 FAQs. The form is prefilled with pickup "Khobar" and drop-off "Bahrain". |

## 4. Verified facts

**Routing** (OSRM / Valhalla, 1 Dec 2026, from the Khobar Corniche at 26.2794, 50.2083):

| To | Routed | Shown |
|---|---|---|
| Central Manama (Bab Al Bahrain) | 49.3 / 49.4 km, 40 min | ≈49 km, about 40 min |
| Seef (City Centre Bahrain) | 45.9 / 46.0 km, 39 min | ≈46 km |
| Riffa | 47.8 / 47.9 km, 41 min | ≈48 km |
| Bahrain Bay | 51.2 / 52.2 km, 42 min | ≈51–52 km |
| Juffair | 52.2 km, 43 min | ≈52 km |
| Bahrain International Airport | 57.6 / 62.9 km, 50 min | ≈58–63 km |
| Amwaj Islands | 63.2 / 63.3 km, 52 min | ≈63 km |

**Stops along the route line:**

- Saudi shore ≈8.4 km;
- Passport Island ≈20.3 km;
- Umm an Nasan ≈26–28 km;
- Bahrain shore at Al Jasra ≈32.7 km.

That is about 25 km of causeway, consistent with Wikipedia. Wikipedia also confirms that Umm an Nasan is a Bahraini island the causeway crosses, that Seef is a district of Manama and that Juffair is south of central Manama.

**Hero photo:** "Bahrain World trade Center .jpg" by B.alotaby, CC BY-SA 4.0, cropped top and bottom to remove a small watermark. It is credited on `/image-credits`. The causeway and Khobar skyline photos are existing credited site photos.

## 5. SEO and structured data

**Title:** "Khobar to Bahrain Private Transfer | One Car Across the Causeway"

**Meta description (146 characters):** "Private car from Al Khobar to your address in Bahrain, same driver across the King Fahd Causeway: about 49 km to Manama, 40 min plus border. 24/7."

**Indexing.** One H1 and ten H2s. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap, the en/ar hreflang pair is kept and there are no geo tags.

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions`: Al Khobar, King Fahd Causeway, Umm an Nasan, Manama, Seef, Juffair, BAH, Bahrain. All Wikipedia links return 200 and point to the right places.
  - `primaryImageOfPage`.
- Service (Cross-border Transfer, places with coordinates).
- FAQPage. **Parity: 12 in the schema and 12 on the page, an exact match.**

**Internal links:** 11, none missing. They now include the Bahrain return and airport routes, since those services are confirmed.

**Page weight:** the HTML is 182 KB, and there are 3 images.

## 6. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the baseline. |
| Build | Passed, 906/906 pages. |
| Build diff vs the last build | 7 pages changed: this page and `/image-credits`, plus five pages whose related-route card for this route now shows "≈49 km · about 40 min + border": `cities/dammam`, `dammam-airport-to-bahrain`, `dammam-to-bahrain-airport`, `dammam-to-bahrain`, `khobar-to-bahrain-airport`. No Arabic pages changed. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. The line diagram was checked on both. |
| Quote form | Pickup "Khobar" and drop-off "Bahrain" prefilled. Required: name, phone, pickup, drop-off, date, time. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | The only hit is "24/7" (owner-approved). No fixed, all-in, "we handle", flight tracking, name board, free waiting or "guide". The toll wording is the owner's sentence. |

## 7. Related pages that still contradict this page (not changed)

| Page | What it still says |
|---|---|
| `/routes/bahrain-to-khobar` | "~55 km · 1 hr", "a fixed price agreed before you travel", "what we handle: the causeway toll and vehicle documentation", peak-timing advice |
| `/distance/khobar-to-bahrain-distance` | "≈45–55 km to the causeway, plus the 25 km bridge". Verified: ≈8 km to the causeway, ≈49 km to central Manama. |
| `/routes/khobar-to-bahrain-airport`, `dammam-to-bahrain`, `dammam-airport-to-bahrain`, `dammam-to-bahrain-airport`, `manama-to-dammam`, `bahrain-airport-to-khobar`, `bahrain-to-riyadh` | Fixed price, "we handle" toll wording, flight tracking and free waiting at BAH (register §1) |
| `/routes/riyadh-to-bahrain`, `/routes/bahrain-airport-to-dammam`, `/border-transfers/bahrain-causeway` | Rebuilt before the 1 December answers, so they don't yet mention 24/7, the toll wording or the wider Bahrain service area |

## 8. Suggested next steps (each needs approval)

1. **Bahrain → Khobar:** the return of this page.
2. **A small update to the three earlier Bahrain pages:** add 24/7, the toll wording, and on the causeway page the confirmed Eastern Province and in-Bahrain service.
3. **Dammam → Bahrain**, then the airport pairs.
