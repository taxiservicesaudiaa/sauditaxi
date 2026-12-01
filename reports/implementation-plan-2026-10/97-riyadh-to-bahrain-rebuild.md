# 97 — Riyadh → Bahrain page rebuild (`/routes/riyadh-to-bahrain`)

Date: 1 December 2026 · English only · **uncommitted, waiting for approval**

## 1. Confirmed service (owner, 1 December 2026)

One continuous transfer:

- Pickup in Riyadh.
- The same driver and vehicle cross the King Fahd Causeway and continue into Bahrain.
- Drop-off at the customer's confirmed destination in Bahrain.

It is not a Saudi-side drop-off. This is recorded in project memory.

**Not published** (per the brief):

- fixed or all-inclusive price;
- toll included;
- rest stops "at no extra cost";
- border processing times or entry approval;
- vehicle-documentation procedures;
- 24/7;
- flight tracking, name boards, luggage help.

24/7 is owner-confirmed elsewhere but left out here because the brief listed it.

Stops on request ("the driver can stop when you ask") are owner-confirmed and kept.

## 2. Files changed

**Created**

- `data/riyadh-to-bahrain-route.ts`
- `components/routes/RiyadhBahrainRouteView.tsx`
- `public/images/bahrain/manama-skyline-late-afternoon.webp` (1600×1000, 183 KB)
- `public/images/bahrain/bab-al-bahrain.webp` (1400×1035, 86 KB)
- `public/images/riyadh/highway-40-service-station-dusk.webp` (1400×1054, 52 KB)
- This report

**Modified**

- `data/long-route-pages.ts`: new `riyadh-to-bahrain` entry and `"riyadh-bahrain"` added to the view union. This shared registry is the normal place for every rebuilt route.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch. Shared route template; the change is additive.
- `data/routes.ts`: only the riyadh-to-bahrain record changed:
  - distance and duration corrected;
  - intro, about and notes cleaned;
  - new meta;
  - `lastUpdated` set;
  - old `sections` and `faqs` emptied (no longer rendered).
- `data/photo-credits.ts`: one new group.

**Not modified:** `data/gcc-route-content.ts`, which holds the old template copy. This page no longer reads it; the other Saudi → GCC routes still do.

## 3. Page content and design

The layout is called "To scale". It uses brand colours only and is distinct from the Bahrain Airport → Dammam page: no map; a proportional bar instead.

| Section | Content |
|---|---|
| Hero | Manama skyline photo. H1 "Private Transfer from Riyadh to Bahrain". Kicker "Cross-border private transfer". Intro states one driver and one car from Riyadh to the Bahrain destination. Quote and WhatsApp CTAs. Fact strip: ≈468–471 km, about 4½–5 hours of driving, King Fahd Causeway, "One car, Riyadh to Bahrain". Note that border time is extra. |
| The whole journey, in one car | A brass "Same driver · same vehicle · Riyadh to Bahrain" ribbon over a bar drawn to scale: Highway 40 (≈390 km), Dhahran and Al Khobar (≈36 km), King Fahd Causeway (≈25 km), Bahrain (≈17 km). Stacked timeline on mobile. |
| Part one: The long drive east | Highway 40 through Rumah into the Eastern Province, Highway 95 near Dhahran to Khobar. Stops on request. Highway 40 photo. |
| Part two: Across the King Fahd Causeway | 25 km; formalities on Passport Island; the driver and vehicle stay with you and continue into Bahrain; the authorities decide; no total door-to-door time promised. |
| What happens at the border | Four tiles. Links to the King Fahd Causeway Authority (live average crossing times) and the causeway blog post. |
| Arriving in Bahrain | Destination confirmed in the quotation (Manama, Seef, homes, BAH). Figures for central Manama and BAH. Bab Al Bahrain photo. |
| Passports, visas and documents | Passport, Bahrain entry, leaving Saudi Arabia (Iqama and exit/re-entry), customs. Four official sources. Privacy note. |
| Before you set off | Six-item checklist |
| Choosing your vehicle | Fleet table (scrolls sideways on small screens) |
| How booking works | Five steps |
| Related links | Bahrain Airport → Dammam (same-vehicle service), Riyadh → Bahrain distance page, Riyadh / Khobar / Dammam city pages, Border transfers, Riyadh Airport transfers |
| Quote form | "Book Your Riyadh to Bahrain Transfer" |
| FAQs | 12 |

**Page weight.** One hero image (priority-loaded) plus three in-content photos, all WebP with `next/image` sizing. No map and no client-side JavaScript of its own. The HTML is 188 KB, in line with the other rebuilt pages.

## 4. Verified facts

**Routing.** OSRM / Valhalla, 1 December 2026, from central Riyadh (24.7136, 46.6753):

| To | OSRM | Valhalla |
|---|---|---|
| Central Manama, Bab Al Bahrain (26.2340, 50.5755) | 467.9 km, 275 min driving | 470.9 km (333 min including a border allowance) |
| Bahrain International Airport | 475.2 km, 283 min | 483.4 km |
| Saudi end of the causeway | 426.0 km, 242 min | 426.3 km, 249 min |

- **Shown:** ≈468–471 km and about 4½–5 hours of driving, with border time stated as extra and variable. No total door-to-door time is promised.
- **Road.** OSRM steps: Highway 40 ≈390 km → Highway 95 ≈26 km → causeway → Bahrain highways.
- **Towns along the way** (reverse-geocoded): Rumah governorate, Eastern Province, Dhahran, Khobar, then Bahrain's Northern Governorate.
- **The causeway** (Wikipedia, "King Fahd Causeway"): 25 km, Khobar to Al Jasra, with customs and immigration on Passport Island.

**Official sources** (loaded in Chrome, 1 December 2026): evisa.gov.bh, kfca.sa/en, ksavisa.sa, zatca.gov.sa.

**Images** (all credited on `/image-credits`):

| Image | Commons source | Author | Licence |
|---|---|---|---|
| Hero | "Manama (40513813472).jpg" (cropped) | Francisco Anzola | CC BY 2.0 |
| Arrival | "Bab Al Bahrain, Manama, Baréin, 2024-08-18, DD 72.jpg" | Diego Delso | CC BY-SA 4.0 |
| The long drive east | "GO Gas Station at Highway 40 during sunset.jpg" | Ahmed | CC BY 4.0 |
| Causeway | Existing credited photo (Khobar set) | | |

## 5. SEO and structured data

**Title:** "Riyadh to Bahrain Private Transfer | One Car via King Fahd Causeway"

**Meta description:** "Private car from Riyadh to your destination in Bahrain with the same driver across the King Fahd Causeway: about 468–471 km plus border time. Request a quotation."

**Indexing.** One H1 and a logical H2 order. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap and the en/ar hreflang pair is kept.

**JSON-LD**

- BreadcrumbList.
- WebPage, with `mentions` for:
  - Riyadh, Highway 40, Eastern Province;
  - Al Khobar, King Fahd Causeway, Manama;
  - Bahrain International Airport (BAH), Bahrain, Saudi Arabia;
  - all Wikipedia links return 200.
- `primaryImageOfPage` with credit and licence.
- Service (serviceType "Cross-border Transfer", areaServed Riyadh and Manama with coordinates).
- FAQPage. **Parity: 12 in the schema and 12 on the page, an exact match.**

**Internal links:** 10, none missing.

## 6. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the previous build | 12 of 900 pages changed: this page and `/image-credits`, plus ten pages whose related-route card for this route now shows "≈468–471 km · 4½–5 hours + border" (or its new one-line description) instead of "~450 km · 4.5–5 hours". Those ten are `cities/dammam`, `dammam-airport-to-bahrain`, `dammam-to-bahrain-airport`, `dammam-to-bahrain`, `khobar-to-bahrain-airport`, `khobar-to-bahrain`, `riyadh-to-abu-dhabi`, `riyadh-to-doha`, `riyadh-to-dubai`, `riyadh-to-kuwait-city`. No other text changed on them. |
| Arabic pages | Unchanged. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. The first desktop render had two overlapping labels on the scale bar; the middle label was removed (the segment cards name the causeway) and re-checked. |
| Quote form | Pickup prefilled "Riyadh", drop-off "Bahrain". Fields: name, phone, email, pickup, drop-off, date, time, passengers, luggage, vehicle, message. Required: name, phone, pickup, drop-off, date, time. |
| Lead endpoint | An empty POST to `/api/leads` returns 400 (server-side validation). No real lead was sent. |
| Claims scan | No fixed price, all-inclusive, toll, insurance or vehicle paperwork, "at no extra cost", 24/7, flight tracking, name board, luggage help or "Saudi-side drop-off". The only matches are "carry your Iqama" and "models are examples, not guarantees". |

## 7. Claims still needing owner confirmation

1. **Causeway toll and Bahrain vehicle insurance and permits.** Not mentioned on the page. Say whether you want them described, for example "included in your quotation".
2. **Return journey (Bahrain → Riyadh).** The FAQ only says "ask … we'll confirm". Is it the same continuous same-vehicle service?
3. **Pickup at Riyadh Airport.** The page says "your Riyadh address" and links to Riyadh Airport transfers. Can this transfer start at King Khalid International Airport?
4. **24/7.** It is owner-confirmed but omitted per this brief. Add it back?

## 8. Related pages that still contradict this page (not changed)

| Page | What it still says |
|---|---|
| `/routes/bahrain-to-riyadh` | "~450 km", "4.5–5 hours", "rest stops built in … at no extra cost", "the fixed price you've agreed covers however long it takes", "the causeway toll and cross-border vehicle documentation" handled by us |
| `/distance/riyadh-to-bahrain-distance` | "≈450 km", "~400 km highway leg", "4.5–5 hours". Verified: ≈468–471 km to central Manama. |
| `/border-transfers/bahrain-causeway` | "We handle the toll and vehicle paperwork as part of the transfer", "fixed price", "The causeway is open 24/7" (unverified); no Riyadh pickup mentioned |
| The other Bahrain routes (`khobar-to-bahrain`, `dammam-to-bahrain`, `manama-to-dammam`, `dammam-airport-to-bahrain`, `bahrain-airport-to-khobar`, `khobar-to-bahrain-airport`, `dammam-to-bahrain-airport`, `bahrain-to-khobar`) | Fixed price, toll and insurance handled, flight tracking and free waiting (see `95-cross-border-claims-register.md`) |
| `/routes/riyadh-to-doha`, `/routes/riyadh-to-dubai`, `/routes/riyadh-to-abu-dhabi`, `/routes/riyadh-to-kuwait-city` | Unconfirmed cross-border claims (register §2). They only show this route in a related card. |
