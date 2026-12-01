# 101 — Riyadh → Tabuk page rebuild (`/routes/riyadh-to-tabuk`)

Date: 1 December 2026 · English only · **uncommitted, waiting for approval**

The Khobar → Bahrain rebuild (report 100) is also still uncommitted in the same working tree.

## 1. Verified journey facts

**Routing** (1 December 2026), central Riyadh (24.7136, 46.6753) → central Tabuk (28.3835, 36.5662):

| Road | OSRM | Valhalla |
|---|---|---|
| Fastest: Highway 65 through Buraidah, past Hail, north near Dumat al-Jandal, Highway 80 west, Highway 15 into Tabuk | 1,349.4 km, 13.8 h | 1,356.5 km, 12.5 h (alternate 1,377.8 km, 14.0 h) |
| Western: Highway 65 to Hail, Highway 70, Highway 15 through Tayma | 1,282.5 km, 13.9 h | 1,288.9 km, 13.2 h |

**Published:**

- ≈1,285–1,355 km;
- about 12½–14 hours of **driving** before breaks;
- the whole journey is described as longer ("plan for a full day"), with no arrival time promised.

**Places along the fastest line** (reverse-geocoded every 100 km): Thadiq → Al Majma'ah → Qassim (Ash Shimasiyah, Uyun al-Jiwa) → Hail Province (Ash Shinan, Baqaa) → Al Jawf (Dumat al-Jandal) → Tabuk Province.

| Place | Distance from the route | Point on the route |
|---|---|---|
| Buraidah | 0.2 km | ≈347 km |
| Hail city centre | ≈18 km | ≈609 km |
| Dumat al-Jandal | ≈14 km | ≈937 km |

**The old Qassim / Hail description is accurate.** It said Highway 65 through Qassim past Buraidah to the Hail region, then either north and west on Highway 80 or west through Tayma. The old figures (1,290–1,350 km, "approx. 14 hours") were close. The new range reflects both roads and both engines.

**Cross-checks:**

- `/routes/riyadh-to-hail`: Buraidah ≈346 km and Hail ≈614 km. These match.
- `/routes/riyadh-to-neom`: Riyadh → Tabuk via Hail 1,287 km / 13.9 h. This matches.
- Tabuk Airport page: central Riyadh ≈1,355–1,365 km from the airport. Consistent.

**Facts** (Wikipedia, 1 December 2026):

- Tabuk is the capital of Tabuk Province, near the Jordan border.
- Tabuk Airport (Prince Sultan bin Abdulaziz, TUU) has direct flights from Riyadh; flyadeal is listed. No flight time is published on the page.
- Tayma is an oasis in Tabuk Province, about 264 km south-east of Tabuk.
- Dumat al-Jandal is the historic capital of Al Jawf.

## 2. Files

**Created**

- `data/riyadh-to-tabuk-route.ts`: copy, photos, map labels, FAQs and simplified OSRM geometry for both roads.
- `components/routes/RiyadhTabukRouteView.tsx`
- `public/images/tabuk/northern-desert-from-space.webp` (1400×728, 195 KB)
- `public/images/tabuk/dumat-al-jandal-old-quarter.webp` (1400×786, 101 KB)
- `public/images/tabuk/tayma-old-town-lane.webp` (1000×533, 105 KB)
- This report

**Modified**

- `data/long-route-pages.ts`: a new `riyadh-to-tabuk` entry, and `"riyadh-tabuk"` added to the view union. This is the shared registry for rebuilt routes; the change is additive.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch. This is the shared route template; the change is additive and other routes are unaffected (build diff below).
- `data/routes.ts`: only the riyadh-to-tabuk record changed:
  - distance and duration;
  - intro, about and notes;
  - meta;
  - `lastUpdated`;
  - the old `sections` and `faqs` emptied (no longer rendered).
- `data/photo-credits.ts`: one new group.

## 3. Content and design: the "across the north" layout

It uses brand colours only. It is distinct from the other long-route pages because of the SVG map of two roads and the drive-or-fly table.

| # | Section | Content |
|---|---|---|
| 1 | Hero | NASA photo of dunes and farms in northern Saudi Arabia. H1 "Private Transfer from Riyadh to Tabuk", intro, Quote and WhatsApp buttons. Facts: ≈1,285–1,355 km; about 12½–14 hours; Highway 65 via Qassim and Hail; price by quotation. |
| 2 | Journey at a glance | Pickup; drop-off; "whole journey longer than the driving time"; breaks requested with the quotation |
| 3 | How the journey unfolds | Five milestones: 0 km Riyadh → ≈345 km Qassim → ≈610 km Hail region → the road divides → Tabuk |
| 4 | Two roads north of Hail | SVG map drawn from OSRM geometry (northern road solid brass, western road dashed), with labels, a 100 km scale and a north arrow. Two cards with photos (Dumat al-Jandal; Tayma) and km and time for each road. |
| 5 | What a day on this road is like | Desert highways, where breaks usually fall, driving time versus the whole journey, no promised arrival time, "tell us the breaks you'd like" |
| 6 | Who this transfer suits, before you travel | Four groups and a five-point checklist, including "Accommodation isn't part of the transfer" |
| 7 | Arriving in Tabuk | Tabuk Castle photo (existing); provincial capital, castle and Hejaz Railway station; base for AlUla, NEOM, the Red Sea and Jabal al-Lawz. Links: Tabuk taxi, Tabuk → AlUla, Tabuk → NEOM. |
| 8 | Driving or flying? | Four-row comparison: best for, door to door, time, luggage. Links to Tabuk and Riyadh Airport transfers. |
| 9 | Vehicles for a long journey | Fleet table and the child-seat sentence |
| 10 | Return, booking, related links | Return bar to Tabuk → Riyadh; four booking steps; quotation note. Related: Riyadh → Hail, Riyadh → NEOM, Riyadh → AlUla, Riyadh taxi, Tabuk taxi. |
| 11 | FAQs and quote form | 10 FAQs. The form is prefilled with pickup "Riyadh" and drop-off "Tabuk". |

**Wording rules followed:**

- quotation-based pricing;
- no fixed or all-inclusive price;
- no promised total time;
- no scheduled or included rest stops ("tell us the breaks you'd like … the driver can also stop when you ask");
- no overnight arrangements: the old "Breaks, and any overnight stop, are discussed" and the FAQ "Can I break the journey overnight? … commonly around Hail" were removed;
- no driver-experience, tracking, guarantee or 24/7 claims.

## 4. SEO and structured data

**Title (57 characters):** "Riyadh to Tabuk Private Transfer | 1,285–1,355 km by Road"

**Meta description (157 characters):** "Private car from Riyadh to Tabuk: about 1,285–1,355 km via Qassim and Hail, roughly 12½–14 hours of driving before breaks. Door to door, priced by quotation."

**Indexing.** One H1 and 12 H2s in logical order. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap, the en/ar hreflang pair is kept and there are no geo tags. Breadcrumbs: Home › Intercity Transfers › Riyadh to Tabuk.

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions`: Riyadh, Buraidah, Hail, Dumat al-Jandal, Tayma, Tabuk, TUU. All Wikipedia links return 200.
  - `primaryImageOfPage`.
- Service (Riyadh and Tabuk with coordinates).
- FAQPage. **Parity: 10 in the schema and 10 on the page, an exact match.**

**Internal links:** 12, none missing.

**Page weight:** the HTML is 200 KB, and there are 4 images. The map is inline SVG with no client-side JavaScript.

## 5. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the baseline. |
| Build | Passed, 906/906 pages. |
| Build diff vs the previous local build | 3 pages changed: this page, `/image-credits`, and `/routes/tabuk-to-riyadh`. On that page only the related-route card for this route changed ("≈1,285–1,355 km · about 12½–14 hours of driving"). No Arabic pages changed. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. The map labels, scale and legend were checked. The milestone timeline stacks on mobile. |
| "guide" wording | The first build had a heading "Vehicle and luggage guide". It was renamed "Vehicles for a long journey", rebuilt and re-checked (0 hits). |
| Quote form | Pickup "Riyadh" and drop-off "Tabuk" prefilled. Required: name, phone, pickup, drop-off, date, time. It is the same shared `QuoteForm` → `/api/leads` (CRM and email unchanged). |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No fixed, all-inclusive, guarantee, 24/7, tracking, overnight offer, professional or experienced driver, or "scheduled stops". |

## 6. Owner decisions

1. **24/7.** This was omitted because the brief asked for it, although you confirmed it on 30 November. Do you want it added back?
2. **Riyadh Airport pickup.** The page links to Riyadh Airport transfers but does not offer RUH → Tabuk as such. Should it say the transfer can start at King Khalid International Airport? (King Khalid Airport → Tabuk is ≈1,357 km, noted in the old record.)

## 7. Related-page inconsistencies (not changed)

| Page | What it says | Verified |
|---|---|---|
| `/routes/tabuk-to-riyadh` | "~1,050 km", "About 10 hours 30 min" | ≈1,285–1,355 km, 12½–14 h of driving |
| `/routes/tabuk-to-riyadh` | "one fixed price", "Your fixed price is fully inclusive", "No toll roads apply … anywhere in Saudi Arabia", "operate 24/7", "every trip is tracked", flight tracking, "structured rest-stop planning", "no deposit", overnight stop "worth considering" | Unconfirmed or contrary to the rules. "No toll roads anywhere in Saudi Arabia" is unverified. |
| `/routes/riyadh-to-neom` | Uses "overnight break" wording and describes the trip as two days | Contrary to the owner rule of no overnight stays. Its Tabuk figures (≈1,290 km; 1,300–1,350 km) are consistent. |

## 8. Follow-up: contradictions fixed (owner: "fix contradictions and then push")

| Page | Change |
|---|---|
| `/routes/tabuk-to-riyadh` | The `data/routes.ts` record was rewritten. Distance ≈1,285–1,355 km and 12½–14 h of driving (verified in reverse: OSRM 1,350.9 km / 13.8 h, Valhalla 1,357.8 km / 12.6 h; King Khalid Airport ≈1,360 km). **Removed:** "~1,050 km / 10½ h", fixed and "fully inclusive" price, "no toll roads anywhere in Saudi Arabia", 24/7, "every trip is tracked", flight tracking and automatic adjustment, "structured rest-stop planning", "rest stops included as standard", "no deposit", the overnight-stop advice. New meta, 6 sections and 8 FAQs. The page still uses the shared route template; no redesign was done. |
| `/routes/riyadh-to-neom` (`data/riyadh-to-neom-route.ts`) | Overnight and two-day wording removed. The "split the journey" panel now reads "Where breaks usually fall" (around Hail; in Tabuk). The FAQ "Can I arrange an overnight stop?" became "Can the journey be split over two days?" with the answer "one continuous journey … accommodation isn't part of the transfer". The record intro and notes in `data/routes.ts` were also updated. |
| `/routes/neom-to-riyadh` | Same owner rule. In the `data/routes.ts` record: intro, the "Planning a two-day return" section (now "Breaks on a very long day"), the request paragraph and one FAQ. |

**Build:** passed, 906/906 pages. **Diff** vs the Riyadh → Tabuk build:

- `tabuk-to-riyadh`;
- `riyadh-to-neom`;
- `neom-to-riyadh`;
- `tabuk-to-madinah` and `tabuk-to-neom` (related-route card figures for Tabuk → Riyadh only).

No Arabic pages changed.

**Checks on the corrected pages:**

- The tabuk-to-riyadh FAQs and quote form are present in the HTML.
- The leftover-claims scan of the three pages finds only the new "split over two days?" FAQ question.
- The template's duplicated "of driving" was fixed by setting `duration` to "12½–14 hours".

**Lint:** 10 problems, the same as the baseline. **tsc:** clean.
