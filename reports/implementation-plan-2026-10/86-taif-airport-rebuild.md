# 86 — Taif Airport page rebuild, `/airport-transfer/taif-airport` (local only)

The brief was labelled "Task 84"; it is filed as report 86. Reviewed 30 Nov 2026. Nothing has been committed, pushed or deployed, and no indexing requests were sent. No Arabic files, blog posts or unrelated pages were edited. The page uses the brand palette only.

The working tree also still holds the uncommitted report 85 work (Riyadh Airport → Jeddah, the owner-rule sweep and the Arabic Riyadh Airport → Jeddah page).

## Summary
**Before:** the page used the generic airport hub. Its meta description said "Fixed price, meet-and-greet pickup", and the `about` text said "meet-and-greet arrivals". It used the old name "Taif Regional Airport", and its quote panel linked out to `/get-quote`.

**Now:** a dedicated highland-gateway page with:
- verified airport facts;
- road distances from the airport itself;
- the Makkah miqat context;
- a family and group guide and the fleet table;
- 10 FAQs;
- the existing quote form embedded, with pickup pre-filled as "Taif Airport" and the flight field shown.

## Structure
1. **Hero:** breadcrumbs, H1 "Private Taif Airport Transfers (TIF)" and the 24/7 intro over a dusk panorama of Taif. Get a Taif Airport Quote button and a Taif taxi service link. Facts rail: Taif International · TIF; elevation ≈1,480 m; ≈34 km to Taif centre; ≈111 km to Makkah.
2. **Private transfers from Taif Airport:** a short service paragraph (notes the former name), with the Al-Shafa photo.
3. **Popular transfers:** five linked cards (Taif city, Makkah, Jeddah, Riyadh, Madinah), with a note that the Jeddah and Riyadh route pages measure from Taif city.
4. **Arriving at Taif International Airport:** four connected steps. The pickup point is confirmed individually, and we work 24/7. No meeting point, arrivals hall or name board is named.
5. **Travelling from Taif:** the mountain setting, the As-Sail road and Qarn al-Manazil, the Al-Hada road and Wadi Muharram, Jeddah, longer journeys and stops. Shown beside a NASA night photo.
6. **Makkah and Jeddah from Taif Airport:** two feature cards with photos and route links, plus Umrah, Makkah and Jeddah Airport links.
7. **Families and groups:** five traveller cards and your child-seat sentence, word for word.
8. **Choose the right vehicle:** `data/vehicles.ts`, as stacked cards on mobile and a table from tablet up.
9. **How booking works:** four steps from the brief, plus "The confirmed quotation sets the price and explains what the service covers."
10. **FAQs:** the 10 topics from the brief.
11. **Arrange Your Taif Airport Transfer:** the quote panel.

## Verified facts and figures
**Airport:**
- **Taif International Airport**, IATA **TIF**, ICAO **OETF**, formerly Taif Regional Airport, about 30 km east of Taif (Wikipedia).
- Elevation **1,478 m / 4,848 ft** (Wikipedia infobox; medium confidence, not yet checked against official AIP data).
- Taif city stands at about 1,879 m (Wikipedia).
- A new Taif International Airport is being procured about 21 km south-east of the current one ([Zawya](https://www.zawya.com/en/business/aviation/saudi-arabia-launches-ppp-tender-for-new-taif-airport-project-vo7pqdg9); [MEED](https://guest.meed.com/saudi-arabia-tenders-taif-international-airport/)). It is not open, so the page describes only the current airport.
- No terminal or pickup-point detail is published.

**Routes** (OSRM / Valhalla, 30 Nov 2026, from TIF 21.4855, 40.5394):

| To | Routed | Published |
|---|---|---|
| Taif centre (Shubra Palace) | 33.5–33.6 km, 34–49 min | ≈34 km, 35–50 min |
| Al-Masjid al-Haram (via As-Sail; Qarn al-Manazil ≈29 km from TIF) | 111.4–111.6 km, 89–93 min | ≈111 km, about 1½ h |
| Makkah via Al-Hada and Wadi Muharram | ≈118 km, 105 min | road mentioned only |
| Jeddah (Al-Balad / Tahlia) | 188.6–206.2 km, 139–149 min | ≈190–205 km, 2¼–2½ h |
| Jeddah Airport T1 | 192.2–201.4 km | (covered by the Jeddah range) |
| Riyadh (Kingdom Centre) | 769.3–770.2 km, 7.3–8.6 h | ≈770 km, 7¼–8½ h of driving |
| Madinah (Prophet's Mosque) | 533.5–535.0 km, 5.3–6.0 h | ≈535 km, 5¼–6 h of driving |
| Al-Hada | 49.2–49.3 km | (described in text only) |

Distances are road kilometres. Times are pure driving in normal traffic. The page says that traffic, prayer times and the season change them, and that the long journeys are "most of a day" with stops.

## Claims removed
- **Removed:** "Fixed price, meet-and-greet pickup" (meta description) and "meet-and-greet arrivals" (`about`).
- **Not carried over:** flight tracking, arrivals-hall waiting, name boards, luggage help, fixed prices regardless of delays, no-prepayment, punctuality and waiting promises.
- **Now stated:** 24/7, the pickup point confirmed individually, stops wherever you need with no overnight stays, the confirmed quotation setting the price, and your child-seat sentence. These follow your confirmed rules.
- **Wording choice:** the brief suggested "Pickup arrangements and availability are confirmed individually". Because of your newer rule (no availability wording), the page says "The pickup point is confirmed with you individually".

## Images
New photos, credited on `/image-credits` under "Taif Airport Transfers":

| Photo | Author | Licence |
|---|---|---|
| Taif at dusk from Jabal al-Hada | عباد ديرانية | CC BY-SA 3.0 |
| Al-Shafa from Jabal Dakka | Saanina | CC BY-SA 4.0 |
| Taif, Makkah and Jeddah at night from the ISS | NASA | Public domain |

Reused photos keep their existing credits:
- Al-Hada road;
- Qarn al-Manazil miqat;
- Jeddah waterfront.

**No licensed photograph of Taif airport itself** was available: Wikipedia has none, and Commons search can't be reached from this machine. So the page uses Taif landscapes and does not present any other image as the airport.

## Internal links (10, all verified in the build)
- `/taxi-service/taif`, `/airport-transfers`, `/airport-transfer/jeddah-airport`;
- `/routes/taif-airport-to-makkah`, `/routes/taif-airport-to-madinah`, `/routes/taif-to-jeddah`, `/routes/taif-to-riyadh`;
- `/umrah-taxi-service`, `/cities/makkah`.

The old `popularRoutes` (taif-to-riyadh, taif-to-makkah, taif-to-jeddah) are covered by the new cards. Taif Airport → Makkah links to the airport route rather than the Taif city route.

## SEO and structured data
- **Title:** "Taif Airport Transfers (TIF) | Private Car to Taif, Makkah & Jeddah", with a new description.
- **One H1;** logical H2 and H3 hierarchy.
- **Canonical:** `/airport-transfer/taif-airport`. `index, follow`; in the sitemap; no geo tags.
- **Hreflang:** none. **No Arabic Taif Airport page exists** (it isn't in `ar-index.ts`, and the live page has no hreflang either), so there is no alternate to declare.
- **Schema:**
  - BreadcrumbList.
  - WebPage, with mentions of Taif, Makkah, Jeddah, Riyadh, Madinah and Qarn al-Manazil, and the dusk panorama as primary image.
  - Service, `availableAtOrFrom` an Airport ("Taif International Airport", alternateName "Taif Regional Airport", TIF/OETF, sameAs Wikipedia).
  - FAQPage: 10 questions, matching the visible FAQs exactly.
- **Shared data:** `data/airports.ts` `name` changed from "Taif Regional Airport" to "Taif International Airport". The build shows this changed only the hub-link label on `/routes/taif-airport-to-madinah`; no Arabic page changed.

## Files
| File | Change |
|---|---|
| `data/taif-airport-page.ts` | **New.** Copy, figures, photos, FAQs |
| `components/airport-transfer/TaifAirportView.tsx` | **New.** Layout |
| `app/(main)/airport-transfer/[airport]/page.tsx` | Taif branch (schema plus view) and OG image |
| `data/airports.ts` | Taif `name`, `metaTitle`, `metaDescription`, and `about` (not rendered anywhere) |
| `data/photo-credits.ts` | "Taif Airport Transfers" group |
| `public/images/taif/` | 3 new WebP photos |

## Build and QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. The production build generated all 906 pages.
- **Changed pages:** against the previous snapshot, only 3 changed: this page, `/image-credits`, and `/routes/taif-airport-to-madinah` (hub-link label). No Arabic page changed.
- **This page:**
  - one H1;
  - 10 internal links, none missing;
  - 6 images, none broken or missing alt text;
  - 390 px and 1440 px with no overflow.
- **Claim scan:** only "24/7", which is now confirmed by you.
- **Form:** the quote form is present. An empty POST to `/api/leads` returns 400; no real lead was sent.

## Questions for the owner
1. **The airport's name:** use "Taif International Airport" (current reports and Wikipedia) everywhere? Other pages still say "Taif Regional Airport", for example the `/airport-transfers` "We also cover" link.
2. **Taif Airport → Madinah record:** it says "~530 km, 5 hours". Routing gives about 535 km and 5¼–6 hours of driving. Should it be updated?
3. **Taif city route records:** `taif-to-jeddah` (165–175 km) and `taif-to-riyadh` (~740 km, 7½ h) measure from Taif city. Both look reasonable, but neither has been re-verified in this task.
4. **Airport photo:** do you have a photo of Taif airport you can license or supply?

## Git status
This task's files are listed above. The tree also holds the uncommitted report 85 work. Nothing is committed.

---

## Follow-up corrections (30 Nov 2026, owner request)

**Context.** The report 85 round was committed as `baff9b7` ("changes") and is on `origin/main`. That commit was not made by me. The Taif Airport rebuild and these corrections are not committed.

### 1. Name standardised: "Taif International Airport"
Every English reference to the current airport now uses this name.

| File | Where it appears |
|---|---|
| `data/home-page.ts` | Home page airport card |
| `data/service-pages-v2/airport-transfers.ts` | `/airport-transfers`, "We also cover" link |
| `data/city-guides.ts` | `/taxi-service/taif` copy, landmarks and FAQ; one Makkah guide line |
| `data/airport-guides.ts` | Taif guide text and keyword |
| `data/airports.ts` | Taif `intro` |
| `data/cities.ts` | Taif landmark list |
| `data/airport-route-content.ts` | Taif Airport → Madinah entry, and the unrendered Taif Airport → Makkah entry |

The former name is kept on purpose in two places only: the schema `alternateName` "Taif Regional Airport" and the page line "formerly known as Taif Regional Airport". The proposed new airport is not referenced as an operating airport anywhere.

### 2. Taif Airport → Madinah (`/routes/taif-airport-to-madinah`)
- **Record** (`data/routes.ts`): 535 km and 5¼–6 hours, replacing ~530 km and 5 hours. The meta title no longer says "Fixed-Price". The intro and notes now say the pickup is confirmed individually and the driver stops wherever you need. From, to, category and city order are unchanged.
- **Content:** new `tifArrivalOverrides` in `data/airport-route-content.ts` replaces the shared template steps on this page ("Flight tracking begins", "meets you in arrivals", luggage help). The steps now say: share your flight, the pickup point is confirmed individually (24/7), and a direct transfer with stops as needed.
- **Copy:** the intro, road journey, checklist and four FAQs use the same 535 km / 5¼–6 h starting from Taif International Airport, matching the Taif Airport page.
- **Related-route cards:** four other Madinah airport routes now show "535 km · 5¼–6 hours": `alula-airport-to-madinah`, `jeddah-airport-to-madinah`, `madinah-airport-to-madinah` and `riyadh-airport-to-madinah`.

### 3. Photos
The three licensed Taif photos are unchanged. No airport photo was added.

### 4. 24/7 wording
The Taif Airport page keeps "We work 24/7". The two phrases that could read as guaranteed timing ("so any arrival time is fine", "so late-night flights are fine") now read:
- "We work 24/7, including early-morning and late-night arrivals";
- "The pickup point and time are confirmed with you individually. We work 24/7, including late-night arrivals".

There is no promise of an immediate pickup or a particular driver.

The Riyadh Airport → Jeddah page (already pushed) still uses "24/7, any arrival time" and "any arrival time is fine". You may want it worded the same way.

### QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing. Production build: 906/906 pages.
- **Changed pages, follow-up round:** 8 rendered pages, plus one more after the wording change, none Arabic:
  - `/routes/taif-airport-to-madinah`;
  - `/airport-transfers`, the home page, `/taxi-service/taif`;
  - the four Madinah route cards;
  - `/airport-transfer/taif-airport`.
- **Taif Airport → Madinah:** one H1, en/ar hreflang, correct canonical, no missing links, all 4 FAQs from the schema on the page, and no "530" or "Regional" left.
- **Taif Airport page:** 10 FAQs still match exactly, and no links are missing.
- **Untouched:** no Arabic, blog or translation file differs from `HEAD`.

### Files in the working tree (all Taif work, uncommitted)
- **Modified:**
  - `app/(main)/airport-transfer/[airport]/page.tsx`
  - `data/airport-guides.ts`
  - `data/airport-route-content.ts`
  - `data/airports.ts`
  - `data/cities.ts`
  - `data/city-guides.ts`
  - `data/home-page.ts`
  - `data/photo-credits.ts`
  - `data/routes.ts`
  - `data/service-pages-v2/airport-transfers.ts`
- **New:**
  - `components/airport-transfer/TaifAirportView.tsx`
  - `data/taif-airport-page.ts`
  - three images in `public/images/taif/`
