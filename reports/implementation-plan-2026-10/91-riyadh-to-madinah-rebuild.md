# 91 — Riyadh to Madinah page rebuild (`/routes/riyadh-to-madinah`)

Date: 30 November 2026 · English only · **uncommitted, for review**

## 1. What changed

**Old page.** The generic route template, fed by the `routes.ts` record. It said:

- "~850 km, about 8 hours 30 min";
- "fixed price" and "fixed, all-in price";
- "proper rest-stop planning";
- prayer stops "as standard";
- "keep every trip tracked";
- door-to-door pickup "anywhere in Riyadh";
- help with luggage, including Zamzam;
- "There are no toll roads on this route or anywhere in Saudi Arabia".

**New page.** A dedicated `longRoutePages` entry (view `riyadh-madinah`) with a "two cities" layout in the brand palette:

| Section | Content |
|---|---|
| Hero | Dark. H1, kicker "Intercity · Pilgrimage journey", quote and WhatsApp CTAs. The Riyadh skyline and the Prophet's Mosque joined by a brass "≈825–830 km" line. |
| Journey at a glance | Large-number row: distance, driving time, from, to. |
| How the journey unfolds | Three stages, in the brief's wording. |
| A private transfer, start to finish | Four benefit tiles. No shared shuttle; quotation confirmed before travel. |
| Who travels this route | Three photo cards: pilgrims, families and groups, business and solo travellers. No claim of authorised Hajj transport. |
| What to know before travelling | Six items, including the owner's exact child-seat wording and "mention any stops you'd like". |
| The journey from Riyadh to Madinah | The road story (Highway 65, Huraymila, Al-Majma'ah, Al-Qassim / Buraydah, Madinah Region). Explains pure driving time vs total time. A scoped toll note. |
| Madinah: arrival and destinations | Four cards: the Prophet's Mosque and central hotels, Quba, Mount Uhud, Qiblatain. States that visits are separate requests. |
| Vehicle options | Six rows from the existing fleet data. Confirmed in the quotation; models are examples. |
| Continuing to Makkah | Card linking to `/routes/madinah-to-makkah` (verified). Describes it as a separate transfer. |
| How booking works | Five steps and related links. |
| Quote form | "Planning Your Riyadh to Madinah Journey?" |
| FAQs | 12. |

## 2. Files

**Created**

- `data/riyadh-to-madinah-route.ts`
- `components/routes/RiyadhMadinahRouteView.tsx`
- This report

**Modified**

- `data/long-route-pages.ts`: new `riyadh-to-madinah` entry and `"riyadh-madinah"` added to the view union.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch.
- `data/routes.ts`: only the riyadh-to-madinah record changed:
  - distance and duration corrected;
  - intro, about and notes cleaned;
  - new metaTitle and metaDescription;
  - `lastUpdated` added;
  - the old unsupported `sections` and `faqs` emptied (no longer rendered).

**No new images.** All photos already exist and are credited on `/image-credits`:

- the Madinah set (plaza, aerial, Quba, Uhud, Qiblatain);
- the Riyadh skyline;
- the Riyadh–Qassim highway photo from report 89.

## 3. Route facts and sources

**Routing.** OSRM / Valhalla, 30 November 2026, from central Riyadh (24.7136, 46.6753), in free-flowing traffic:

| To | OSRM | Valhalla |
|---|---|---|
| Al-Masjid an-Nabawi (24.4672, 39.6112) | 825.5 km, 459 min | 830.7 km, 459 min |
| Quba Mosque | 827.7 km, 457 min | 828.3 km, 451 min |
| Mount Uhud (Sayyid al-Shuhada) | 826.9 km, 458 min | 827.4 km, 454 min |

**Shown on the page.** "≈825–830 km" and "7½–8½ hours of driving". The upper end of the range allows for traffic leaving Riyadh and arriving in central Madinah. The page says total journey time is longer once stops are added. The old figure of 850 km / 8 h 30 was not kept.

**Route.** OSRM's route steps show Highway 65 for about 819 km. Reverse-geocoded points along the line pass Huraymila governorate, Al-Majma'ah, Buraydah (Al-Qassim) and then Madinah Region.

**Madinah facts**

- Quba is about 3 km south of the Prophet's Mosque (straight line between the two coordinates).
- Mount Uhud is north of the city.
- Al-Masjid an-Nabawi, Quba Mosque, Mount Uhud and Al-Qassim Province all have Wikipedia `sameAs` links that return 200.

**Tolls**

- Valhalla reports `has_toll: false` (OpenStreetMap data).
- A web search found no Roads General Authority or ministry statement either way.
- A 2026 commercial guide (Tollguru) says Saudi Arabia has no domestic toll roads.
- The page says only: "The routing data we checked shows no toll sections on this road. Your confirmed quotation sets the price of the transfer."

## 4. SEO and structured data

**Title:** "Riyadh to Madinah Private Transfer | Distance, Time & Quote"

**Meta description (149 characters):** "Private car from Riyadh to your Madinah hotel near the Prophet's Mosque: about 825–830 km, 7½–8½ hours of driving via Al-Qassim. Request a quotation."

**Indexing.** One H1 ("Private Transfer from Riyadh to Madinah"). The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap and the en/ar hreflang pair is kept.

**JSON-LD** (built by the existing long-route template)

- BreadcrumbList.
- WebPage, with:
  - `mentions` for Riyadh, Madinah, Al-Masjid an-Nabawi, Quba Mosque, Mount Uhud, Makkah and Al-Qassim Province;
  - `primaryImageOfPage` (the Prophet's Mosque plaza, with credit and licence).
- Service, with `areaServed` cities and coordinates.
- FAQPage. **Parity: 12 in the schema and 12 on the page, an exact match.**

## 5. Build and test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the previous build | 2 of 900 pages changed. `routes/riyadh-to-madinah` is this page. `routes/madinah-to-riyadh` changed only in its "related routes" card, which now shows this route's corrected figures (825–830 km · 7½–8½ hours instead of ~850 km · 8 h 30). Nothing on that page was edited. |
| Arabic page | Unchanged. |
| Internal links | 8, none missing. |
| Images | 11, all with alt text, none broken. |
| Screenshots | Phone (390 px) and desktop (1440 px). The first phone run overflowed to 404 px because of the vehicle rows. Fixed so the capacity column wraps under the name on small screens. Re-checked: 390 px, no overflow. |
| Quote form | Pickup prefilled "Riyadh", drop-off "Madinah". Name, phone/WhatsApp, email, date, time, passengers, luggage, vehicle and message are present. The message placeholder asks for bags, child-seat ages and stops. The shared form shows the flight field only for airport trips, unchanged. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No "subject to availability", fixed or all-in price, rest-stop planning, prayer stops as standard, tracking, door-to-door, luggage help, deposit, "authorised" or 850 km. The only toll wording is the scoped sentence above. 24/7 is owner-confirmed. |

## 6. Owner questions

1. **Tolls.** Can you confirm there are no road fees on this route that should be mentioned? The page doesn't state a national rule.
2. **Return trip.** The FAQ says the return Madinah to Riyadh journey "can be requested as a separate transfer". Please confirm this wording.
3. **The `/routes/madinah-to-riyadh` page** still says ~850 km / 8.5 hours, "fixed price", "planned rest stops" and "24/7" in its own text and meta. It is the reverse of this route and should be corrected separately.
4. **Drop-offs near the Prophet's Mosque.** The FAQ says that if a car can't reach the hotel entrance, the nearest drop-off point is agreed with the traveller. Is that how you handle hotels in the central area?
