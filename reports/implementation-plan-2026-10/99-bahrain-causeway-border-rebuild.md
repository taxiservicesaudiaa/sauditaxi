# 99 — Bahrain causeway border page rebuild (`/border-transfers/bahrain-causeway`)

Date: 1 December 2026 · English only · **uncommitted, waiting for approval**

## 1. Basis (recovery condition 12)

The existing claims were documented word for word in `95-cross-border-claims-register.md` §1 before this change. The page states only what you confirmed on 1 December:

| Claim | Status | On the page |
|---|---|---|
| Our car crosses the causeway with the same driver (Riyadh → Bahrain; Bahrain Airport → Dammam) | Confirmed | Yes, limited to these two transfers |
| Pickup at Bahrain International Airport | Confirmed (BAH → Dammam) | Yes, "meeting arrangement confirmed individually" |
| Drop-off at a confirmed destination in Bahrain | Confirmed (Riyadh → Bahrain) | Yes |
| Other pickup or drop-off points (Khobar, Dammam, Jubail, Hofuf, Manama hotels) | Not confirmed | "Your quotation confirms the route and how the journey works" |
| Causeway toll, insurance and vehicle paperwork handled or included | Not confirmed | Removed |
| Fixed price regardless of queues | Not confirmed | Removed. Now: "The confirmed quotation sets the price…" |
| "The causeway is open 24/7", peak-time claims | Not verified | Removed. The page points to the KFCA's published crossing times. |
| Same-day booking, "realistic timing plan on WhatsApp", business-meeting planning | Not confirmed | Removed |
| Return transfers from Bahrain | Not confirmed | Not offered as standard |

The old page also contradicted itself: it said "drop-off at the crossing … onward transport arranged separately" and, elsewhere, "door-to-door to anywhere in Bahrain". Both are replaced.

## 2. Files

**Created**

- `data/bahrain-causeway-page.ts`: copy, photos, map labels, FAQs and the research notes.
- `components/border-hub/BahrainCausewayView.tsx`
- `public/images/bahrain/king-fahd-causeway-satellite.webp` (992×654, 69 KB)
- `public/images/bahrain/causeway-from-border-tower.webp` (1200×720, 83 KB)
- This report

**Modified**

- `app/(main)/border-transfers/[border]/page.tsx`: the Bahrain render branch (JSON-LD and view) and the metadata image. It is additive, and the Qatar, UAE and Jordan pages are unchanged.
- `data/borders.ts`: only the bahrain-causeway record changed:
  - `about`;
  - one `notes` line ("Door-to-door to Manama or anywhere in Bahrain" → "Same driver and car on our confirmed causeway transfers");
  - `metaTitle`;
  - `metaDescription`.

  `intro` and `pickupCities` were left as they were, because the border grids on other pages read them. The build diff confirms that no other page changed.
- `data/photo-credits.ts`: one new group, "King Fahd Causeway Transfers".

**Not modified:** `data/border-guides.ts`. Its Bahrain entry is no longer rendered on this page.

## 3. Design: the "from above" layout

It uses brand colours only. It is distinct from Qatar (route line), UAE (where the transfer ends) and Jordan (two crossings).

| Section | Content |
|---|---|
| Hero (midnight) | H1 "King Fahd Causeway Transfers Between Saudi Arabia and Bahrain", the intro, Quote and WhatsApp buttons. Facts: 25 km; opened 1986; border checks on Passport Island; Al Khobar → Manama ≈49 km. On the right, a satellite photo of the whole causeway with numbered markers: (1) Al Khobar, (2) Passport Island, (3) Umm an Nasan, (4) Al Jasra. |
| The causeway, from Al Khobar to Al Jasra | Five bridges and seven embankments; opened 26 November 1986; Passport Island (Middle Island); Umm an Nasan |
| One car across the border | Two cards (Riyadh → Bahrain; Bahrain Airport → Dammam), each with a midnight "route rail", figures and a link. A note that other start or end points are confirmed in the quotation. |
| How far is Manama? | A midnight table of road distances to central Manama: Khobar, Dhahran, Dammam, DMM, Jubail, Hofuf, Riyadh. Driving time is hidden on mobile and shown under the place name instead. Links to the two distance pages. |
| Crossing at Passport Island | How the checks work; the driver and car stay with you; no promised crossing time; KFCA averages. A "Decided by the border authorities" box. Photo from the border tower. Link to the causeway blog post. |
| Passports, visas and customs | Five cards (travel documents, entering Bahrain, entering Saudi Arabia, Saudi residents, customs) and four official sources |
| How booking works | Four steps, the quotation note and the child-seat sentence word for word. Chips: border hub, Khobar and Dammam taxi, Dammam Airport, Qatar border. |
| FAQs | 11 |
| Quote form | Pickup and drop-off left open; flight field shown for airport journeys |

## 4. Verified facts

**Wikipedia, "King Fahd Causeway" (1 Dec 2026):**

- 25 km between Khobar and Al Jasra;
- five bridges on 536 pylons and seven embankments;
- customs and immigration on Middle Island, known as Passport Island;
- Umm an Nasan belongs to Bahrain;
- inaugurated 26 November 1986.

**Routing to central Manama** (Bab Al Bahrain), OSRM / Valhalla, 1 Dec 2026:

| From | Routed | Shown |
|---|---|---|
| Al Khobar Corniche | 49.3–49.4 km, 40 min | ≈49 km, about 40 min |
| Dhahran | 62.7–69.9 km, 53 min | ≈63–70 km, about 55 min |
| Dammam centre | 71.8–73.5 km, 56 min | ≈72–74 km, about 1 h |
| DMM airport | 102.3–102.4 km, 73 min | ≈102 km, about 1¼ h |
| Jubail | 154.2–161.7 km, 106 min | ≈154–162 km, about 1¾ h |
| Hofuf | 192.3–192.9 km, 137 min | ≈192–193 km, about 2¼ h |
| Riyadh (report 97) | 467.9–470.9 km | ≈468–471 km, 4½–5 h |

Riyadh → Bahrain and Bahrain Airport → Dammam figures match reports 97 and 96.

**Map markers:** checked visually on the image. Marker 3 sits on the large sandy island the causeway crosses near the Bahrain end, identified as Umm an Nasan. The satellite image is from 2006 or earlier.

**Official sources** (used on the earlier Bahrain pages and loaded on 1 Dec): evisa.gov.bh, ksavisa.sa, zatca.gov.sa, kfca.sa/en.

**Images** (credited on `/image-credits`):

| Image | Commons file | Author | Licence |
|---|---|---|---|
| Satellite | "King Fahd causeway satellite.png" | Roke (original uploader) | Public domain |
| Border tower view | "King Fahd Causeway (3206595761).jpg" (cropped) | Peter Dowley | CC BY 2.0 |

## 5. SEO and structured data

**Title (63 characters):** "King Fahd Causeway Transfer | Saudi Arabia to Bahrain, One Car"

**Meta description:** "Private transfers across the King Fahd Causeway with the same driver and car: Riyadh to Bahrain and Bahrain Airport to Dammam. Passport Island explained."

**Indexing.** One H1 and eight H2s. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap, and there are no geo tags. hreflang: none, as before (no Arabic border pages exist).

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions`: King Fahd Causeway, Passport Island, Bahrain, Manama, Al Khobar, Dammam, Riyadh, Bahrain International Airport. All Wikipedia links return 200.
  - `primaryImageOfPage` (public-domain mark).
- Service ("Cross-border Transfer").
- FAQPage. **Parity: 11 in the schema and 11 on the page, an exact match.**

**Internal links:** 11, none missing.

**Not linked:** the unconfirmed Bahrain route pages (Khobar ↔ Bahrain, Dammam ↔ Bahrain, Manama → Dammam, the BAH ↔ Khobar pair, Dammam Airport ↔ Bahrain, Bahrain → Riyadh). This is the same rule as report 96.

**Page weight:** the HTML is 176 KB, and there are 2 images. The view has no client-side JavaScript of its own.

## 6. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the baseline. |
| Build | Passed, 906/906 pages. |
| Build diff vs the last build | 3 pages changed: this page, `/image-credits`, and `/airport-transfer/madinah-airport`. The MED change is the one-sentence edit made after its build (already pushed in `ff87c90`). No Arabic or other pages changed. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. Map markers checked on the image. |
| Quote form | Required: name, phone, pickup, drop-off, date, time. Optional: email (flight shown for airport pickups). |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No toll, insurance, paperwork, fixed price, 24/7, "open around the clock", flight tracking, name board, free waiting, same-day or "guide". The only hits are "Waiting times at the checks" (in the authorities list) and "Carry your Iqama". |

## 7. Questions for the owner

1. **Eastern Province ↔ Bahrain.** Do Khobar, Dammam, Dhahran, Jubail and Hofuf → Bahrain work the same way (same car to the Bahrain destination)? If yes, the page can list them as services, and their route pages can be rebuilt.
2. **Pickups inside Bahrain** (Manama hotels, Seef, Juffair) and **Bahrain → Saudi** directions: the same service?
3. **Causeway toll, Bahrain insurance and permits:** how should the page describe them? It is silent for now.
4. **24/7:** add it to cross-border pages?

## 8. Related pages that still contradict this page (not changed)

| Page | What it still says |
|---|---|
| `/routes/khobar-to-bahrain`, `dammam-to-bahrain`, `dammam-airport-to-bahrain`, `khobar-to-bahrain-airport`, `dammam-to-bahrain-airport` | Toll, insurance and documents handled; fixed price; door-to-door anywhere in Bahrain (register §1) |
| `/routes/bahrain-to-khobar`, `manama-to-dammam`, `bahrain-airport-to-khobar`, `bahrain-to-riyadh` | Pickups inside Bahrain and at BAH arrivals; fixed price; flight tracking and free waiting; rest stops at no extra cost |
| `data/border-guides.ts` (Qatar and UAE entries) | Link to this page as "our Bahrain Causeway transfer". This is harmless, but those pages are already rebuilt and don't render that text. |
| The border-grid card (homepage and hubs) | Still uses the old `intro`: "Private taxi transfers across the King Fahd Causeway between Saudi Arabia's Eastern Province and Bahrain." This is accurate enough and was left alone to avoid changing other pages. |
