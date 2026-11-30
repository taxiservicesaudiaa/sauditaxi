# 89 — Jordan border page rebuild (`/border-transfers/jordan-border`)

Date: 30 November 2026 · English only · **uncommitted, for review**

Before this task, the Taif, UAE and Qatar work (reports 86–88) was committed and pushed to main as `72cf653`, as the owner requested. This Jordan work is local only.

## 1. Old page and new page

**Old page.** This was the generic `BorderHubView` template. Its problems:

- It said "Fixed price" and "Long northern desert journey with rest stops".
- It named only Al Haditha in the intro, but also said Aqaba was reachable, without explaining that Aqaba uses a different crossing.
- It gave no distances.

**New page.** A dedicated "two crossings" layout:

- Dark split hero with two CTAs (quote and WhatsApp).
- Boundary card.
- North-vs-coast crossing comparison: Al Haditha for Amman, Al Durra for Aqaba.
- Vertical journey timeline with an "Our transfer ends here" marker between steps 3 and 4.
- What the transfer includes vs what the authorities control.
- City × crossing distance table, plus four city cards.
- Document tiles with official sources.
- Dark long-distance section.
- Vehicle table.
- Five booking steps, including the "not sure which crossing" route.
- 10 FAQs.
- Quote panel.

The page uses brand colours only, in a layout distinct from the Qatar and UAE pages.

## 2. Border facts

All locations come from OpenStreetMap / Nominatim, checked on 30 November 2026.

| Crossing | Saudi side | Jordan side |
|---|---|---|
| Al Haditha | منفذ الحديثة البري, Al-Qurayyat Governorate, Al-Jawf Region (31.5145, 37.1192) | Al-Omari (منفذ العمري), Azraq district, Zarqa Governorate (31.5342, 37.0741), on the Zarqa–Azraq–Omari highway towards Amman |
| Al Durra | Haql Governorate, Tabuk Region, on the Gulf of Aqaba, north of Haql. Routing point 29.3476, 34.9569, about 1 km before the frontier (found by tracing the road) | "Durra Border Crossing", Aqaba district (29.3578, 34.9627), south of Aqaba |

**How the page describes them.** Al Haditha is "on the road towards Amman and northern Jordan". Al Durra is "the crossing closest to Aqaba". Every recommendation is softened to "can depend on your destination, documents and current arrangements".

## 3. Distances and times

**Method**

- Routed with OSRM and Valhalla on 30 November 2026.
- Each route was sampled at 8–10 points to confirm it stays inside Saudi Arabia.
- OSRM's direct Tabuk → Al Haditha route went through Jordan, so it was rejected and re-run through Saudi-only waypoints.

| From | To Al Haditha (OSRM / Valhalla) | Shown | To Al Durra (OSRM / Valhalla) | Shown |
|---|---|---|---|---|
| Tabuk | 661 / 662 km, 460 / 416 min | ≈660 km, 7–8 h | 238 / 243 km, 197 / 223 min | ≈240 km, about 3½ h |
| Hail | 688 / 689 km, 459 / 397 min | ≈690 km, 6½–7½ h | 902 / 987 km | not listed (impractical) |
| Riyadh | 1,281 / 1,288 km, 783 / 707 min | ≈1,285 km, 12–13 h | 1,579 / 1,586 km | not listed (impractical) |
| AlUla | 873 / 916 km, 633 / 587 min | ≈875–915 km, 10–10½ h | 595 / 532 km (different roads), 529 / 538 min | ≈530–595 km, about 9 h |

Every figure is labelled as an approximate road distance and driving time, excluding stops and border processing.

## 4. Official sources

All of these were loaded in headless Chrome on 30 November 2026:

- Jordan Ministry of Interior (moi.gov.jo, 200)
- Jordan MOI e-visa service (eservices.moi.gov.jo/MOI_EVISA/, 200)
- Jordan Tourism Board (visitjordan.com, 200, "The Official Website of the Jordan Tourism Board")
- KSA Visa (ksavisa.sa, 200, official government banner)
- ZATCA English site (zatca.gov.sa/en, 200)

**Not linked, because they were unreachable from the test machine:**

- Jordan Customs (customs.gov.jo): timed out
- Jordan government portal (portal.jordan.gov.jo): timed out
- Absher: see report 88

## 5. Claims

**Removed**

- "Fixed price"
- "Long northern desert journey with rest stops"
- The implication that Al Haditha serves Aqaba

**Retained or added**

- 24/7.
- Stops when the traveller asks (owner-confirmed).
- Quotation-based pricing.
- The vehicle category is confirmed in the quotation; models are examples.

**Return pickup.** This is not promised. The FAQ says "ask when you request your quotation and we'll confirm what can be arranged", and states that any return starts on the Saudi side.

**Never claimed**

- That our vehicle enters Jordan.
- Jordan-side transport or handovers.
- Entry approval or blanket visa-on-arrival eligibility.
- Waiting times, scheduled rest stops or fixed arrival times.
- Flight tracking or name boards.

## 6. Images

New, all CC BY 3.0, credited on `/image-credits` only:

| File | Source | Author |
|---|---|---|
| `public/images/jordan-border/haql-gulf-of-aqaba.webp` (hero, cropped 16:10) | Commons, "Al Haql R01.jpg" | Marc Ryckaert |
| `public/images/jordan-border/hail-city-view.webp` | Commons, "حائل - panoramio.jpg" | Khalid Alhallabi |
| `public/images/jordan-border/riyadh-qassim-highway.webp` (cropped to remove the car bonnet) | Commons, "طريق القصيم الرياض السريع - panoramio.jpg" | you2011 |

Reused, already credited: Tabuk Castle, the Riyadh skyline and AlUla old town.

No AI-generated images were used, and none of the photos shows a border facility.

## 7. SEO and structured data

**Title:** "Saudi Arabia to Jordan Border Transfer | Al Haditha & Al Durra"

**Meta description:** "Private road transfer from Tabuk, Hail, Riyadh or AlUla to the Saudi side of the Jordan border: Al Haditha for Amman or Al Durra near Haql for Aqaba. Request a quotation."

**Indexing**

- The canonical is self-referencing.
- Robots is `index, follow`.
- The page is still in the sitemap.
- There are no geo meta tags.
- There is no hreflang. No Arabic equivalent exists, which is the same convention as the Qatar and UAE pages.

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions` for both crossings (with coordinates), Jordan, Haql, Aqaba, Amman, Tabuk, Hail, Riyadh and AlUla. All Wikipedia `sameAs` links return 200.
  - `primaryImageOfPage` with licence.
- Service.
- FAQPage. **Parity: 10 in the schema and 10 on the page, an exact match.**

## 8. Internal links

There are 13 internal links and none are missing:

- Home and `/border-transfers`
- City pages:
  - `/taxi-service/tabuk`
  - `/taxi-service/hail`
  - `/taxi-service/riyadh`
  - `/taxi-service/alula`
- Airport pages:
  - `/airport-transfer/tabuk-airport`
  - `/airport-transfer/hail-airport`
  - `/airport-transfer/riyadh-airport`
  - `/airport-transfer/alula-airport`
- Other border pages:
  - `/border-transfers/qatar-border`
  - `/border-transfers/uae-border`
  - `/border-transfers/kuwait-border`

The Amman route pages are deliberately not linked (see point 11).

## 9. Files

**Created**

- `data/jordan-border-page.ts`
- `components/border-hub/JordanBorderView.tsx`
- `public/images/jordan-border/haql-gulf-of-aqaba.webp`
- `public/images/jordan-border/hail-city-view.webp`
- `public/images/jordan-border/riyadh-qassim-highway.webp`
- This report

**Modified**

- `app/(main)/border-transfers/[border]/page.tsx`: added a `jordan-border` branch with its own schema.
- `data/borders.ts`: only the jordan-border `metaTitle` and `metaDescription` changed. The old `about` and `notes` text ("rest stops") is still in the record but no longer appears on this page.
- `data/photo-credits.ts`: one new group.

## 10. Technical results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the pushed state | 2 of 900 pages changed: `border-transfers/jordan-border` and `image-credits`. |
| Images | 6 images, all with alt text, none broken. |
| Screenshots | 390 px and 1440 px: no horizontal overflow. |
| Quote form | Fields: name, phone/WhatsApp, email, pickup, drop-off, date, time, passengers, luggage, vehicle, message. The drop-off field is required, so the page asks people to write "not sure" rather than leave it blank. No passport or visa fields. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| WhatsApp CTAs | Both link to wa.me with a prefilled message. |
| Claims scan | No fixed price, guarantees of entry, rest stops, flight tracking, name boards, handovers, overnight stays or open/closed status. Every remaining match is a negation (for example "does not enter Jordan" or "examples, not guarantees"). |

## 11. Contradictions on other pages (not changed)

These route pages present the trip as a cross-border service to Amman, which contradicts the Saudi-side boundary:

| Page | Shows |
|---|---|
| `/routes/tabuk-to-amman` | ~600 km, 6–7 h + border |
| `/routes/amman-to-tabuk` | ~600 km, 6–7 h + border |
| `/routes/alula-to-amman` | ~800 km |
| `/routes/amman-to-alula` | ~800 km |
| `/routes/madinah-to-amman` | ~1,300 km |
| `/routes/amman-to-madinah` | ~1,300 km |

The Amman → Saudi pages also imply pickups inside Jordan.

## 12. Facts not verified

- The current operating status of Al Haditha and Al Durra.
- Al Durra's suitability for all traveller types. The page does not assert this.
- "Al-Omari" as the Jordan-side name comes from OpenStreetMap only. No official Jordanian page could be fetched to confirm it.
- Jordan customs rules: the official site was unreachable.

## 13. Owner questions

1. **Halat Ammar / Al-Mudawwara crossing.** It is about 110 km from Tabuk (OSRM 109 km / 80 min, Valhalla 113 km / 93 min), much closer than Al Haditha (≈660 km). For Tabuk travellers heading to Amman it may be the practical crossing. Do you offer it? It is not mentioned on the page.
2. **Return pickups from the Saudi side** of Al Haditha or Al Durra: can they be offered? The FAQ makes no promise for now.
3. **Riyadh → Al Haditha** is about 1,285 km and 12–13 hours of driving. With no overnight stays, is this offered as a single-day transfer? **AlUla → Al Haditha** (about 10 h) raises the same question.
4. **Border status:** confirm before any open, closed or operating wording goes on the page.
5. **The Amman route pages** in point 11 need a decision.

## 14. Not committed

Nothing in this task was committed, pushed or deployed, and no indexing requests were made.
