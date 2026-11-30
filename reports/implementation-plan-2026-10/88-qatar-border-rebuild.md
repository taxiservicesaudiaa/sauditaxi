# 88 — Qatar border page rebuild (`/border-transfers/qatar-border`)

Date: 30 November 2026 · English only · **uncommitted, for review**

## 1. Old page and new page

**Old page.** This was the generic `BorderHubView` template, filled from `data/borders.ts`. Its problems:

- It promised "planned rest stops" and "Fixed price".
- It showed unverified figures: Dammam ≈300 km / 3 h, and Riyadh 460–500 km / 5–6 h.
- It said nothing about who handles the border.
- It had no FAQs specific to the Qatar journey.

**New page.** A dedicated view built around one message: the transfer ends on the Saudi side of Salwa.

- The boundary sentence sits in a dark band directly below the hero.
- A route diagram shows three solid legs, then a dashed fourth leg for the Qatar-side arrangements. A "Transfer ends here" tag sits on the Salwa node.
- The six steps are split into two groups: "Your booked transfer" (1–4) and "After the drop-off" (5–6).

The page uses brand colours only. It is visually distinct from the UAE page:

| | UAE page | Qatar page |
|---|---|---|
| Hero | Full-bleed dark | Split, light |
| Route cards | Vertical | Side by side |
| Vehicles | Table | Cards |

## 2. Page structure

| | Section |
|---|---|
| H1 | Saudi Arabia to Qatar Private Border Transfer |
| Hero | Split hero: intro, quote button, desert-highway photo, 4 facts |
| Band | Service boundary sentence |
| H2 | How the journey works: diagram, then the six steps |
| H2 | What we handle, and what the authorities control |
| H2 | Pickup cities and routes: 4 cards, timing note, DMM note |
| H2 | The road to Salwa |
| H2 | Understanding Salwa Border Crossing |
| H2 | Passports, visas and travel documents |
| H2 | What's included, and what's separate |
| H2 | Choosing your vehicle |
| H2 | How to book |
| H2 | Qatar border transfer questions (14 FAQs) |
| H2 | Final CTA and quote form |

About 1,580 words. The word "guide" is not used.

## 3. Verified distances and times

**Method.**

- Destination: one fixed point on the Saudi side of the crossing, on the Highway 615 approach (24.7197, 50.8039).
  - I found it by tracing the road from Salwa village to the Abu Samra post and checking the country at each point.
  - It sits about 2 km before the frontier.
- Origins: city centres, as used on the UAE page.
- Routing: OSRM and Valhalla, both run on 30 November 2026.

| From | OSRM | Valhalla | Shown on page |
|---|---|---|---|
| Dammam | 233.0 km, 167 min | 232.4 km, 151 min | ≈233 km, 2½–3 h driving |
| Khobar | 231.2 km, 167 min | 233.8 km, 151 min | ≈232 km, 2½–3 h driving |
| Hofuf | 161.7 km, 111 min | 161.9 km, 124 min | ≈162 km, about 2 h driving |
| Riyadh | 481.3 km, 323 min | 481.6 km, 320 min | ≈480 km, 5½–6 h driving |
| DMM airport | 249.7 km, 178 min | 250.5 km, 159 min | ≈250 km, about 3 h |

**Changes from the old page.**

- Dammam was 300 km / 3 h. It is about 67 km shorter.
- Riyadh at 460–500 km was roughly right. It is now stated as ≈480 km.

**Driving time and total journey time.** The page labels every figure as *driving* time. A note explains that the total journey also includes any stops the traveller asks for and time at the border, "which varies and isn't something we can predict".

**Main roads** (from the OSRM route steps):

- Dammam: Highway 95 south, then the Salwa road.
- Hofuf: the Hofuf–Salwa road.
- Riyadh: east across the desert towards Al-Ahsa, then the Hofuf–Salwa road.

## 4. Sources for border and visa information

**Naming and location**

- Wikipedia, "Abu Samra":
  - Qatar-side border post in Al Rayyan municipality.
  - About 90 km from Doha.
- Nominatim / OpenStreetMap:
  - Salwa village is in Al-Udeid Governorate, Eastern Province.
  - The Abu Samra border post is at 24.7416, 50.8461.

**Official sources linked on the page** (all checked on 30 November 2026)

| Source | Result |
|---|---|
| Qatar Ministry of Interior (portal.moi.gov.qa) | HTTP 200, but blocks automated page reads |
| Hayya Portal (hayya.qa) | Site title is "Hayya Portal" |
| Visit Qatar visa check (Qatar Tourism) | Responds |
| ZATCA (Saudi customs) | Responds |
| Absher | No response from this machine, the same as in report 87 |

**Border status:** I found no current official statement, so the page doesn't state one. The page makes no visa-on-arrival or eligibility claim. It says rules differ by nationality and labels the section "general information, not legal or immigration advice".

## 5. Service claims

**Removed**

- "Fixed price"
- "Planned rest stops"
- "Long desert journey with rest stops"
- The unverified Dammam and Riyadh figures

**Retained or added**

- 24/7 (owner-confirmed).
- Stops whenever the traveller asks (owner-confirmed). The page does not describe them as planned stops.
- The confirmed quotation sets the price.
- Return pickup from the Saudi side of Salwa, by quotation. The page states that we don't collect passengers inside Qatar.

**Never claimed**

- That our vehicle enters Qatar.
- Any Qatar-side transport.
- Admission into Qatar.
- Border waiting times.
- Help with visas or clearance.

## 6. New images and licences

| File | Source | Author | Licence |
|---|---|---|---|
| `public/images/qatar-border/desert-highway-route-10.webp` (1600×1000, cropped to landscape) | Commons, "2 - Road 10 to Riyadh.jpg" | Slayym | CC BY-SA 4.0 |
| `public/images/qatar-border/gulf-of-salwa.webp` (1600×1067) | Commons, "Water separating Qatar and Saudi Arabia.jpg" | Christine und Hagen Graf | CC BY 2.0 |

- The second photo's caption says it was taken from the Qatar side. It shows only water and shoreline, with no vehicles and no border facilities.
- The city cards reuse existing site photos that are already credited.
- Both new photos are credited on `/image-credits` only, under the group "Saudi Arabia to Qatar Border Transfer".
- No AI-generated images were used.

## 7. SEO and structured data

**Title:** "Saudi Arabia to Qatar Border Transfer | Private Car to Salwa"

**Meta description:** "Private road transfer from Riyadh, Dammam, Khobar or Hofuf to the Saudi side of Salwa Border Crossing (Qatar side: Abu Samra). Onward Qatar travel is arranged separately. Request a quotation."

**Indexing**

- The canonical is self-referencing.
- Robots is `index, follow`.
- The page is still in the sitemap.
- There are no geo meta tags.

**Hreflang.** The page has no Arabic equivalent. Nothing under `/ar/` maps to this URL; the Arabic data only covers the Qatar route and distance pages. So there is correctly no hreflang, the same as before. Adding one would need a new Arabic page, which is outside this task.

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions` for Salwa Border Crossing (with coordinates), Abu Samra, Qatar, Riyadh, Dammam, Khobar and Hofuf;
  - `primaryImageOfPage` with licence and credit;
  - `dateModified`.
- Service, with `@id` `#service`.
- FAQPage. **Parity: 14 in the schema and 14 on the page, an exact match.**

## 8. Internal links

There are 12 internal links and none are missing:

- Home and `/border-transfers`
- Route pages:
  - `/routes/dammam-to-qatar-border`
  - `/routes/riyadh-to-qatar-border`
- Distance page:
  - `/distance/riyadh-to-qatar-border-distance`
- City pages:
  - `/taxi-service/dammam`
  - `/taxi-service/khobar`
  - `/taxi-service/hofuf`
  - `/taxi-service/riyadh`
- `/airport-transfer/dammam-airport`
- Other border pages:
  - `/border-transfers/uae-border`
  - `/border-transfers/bahrain-causeway`

## 9. Files

**Created**

- `data/qatar-border-page.ts`
- `components/border-hub/QatarBorderView.tsx`
- `public/images/qatar-border/desert-highway-route-10.webp`
- `public/images/qatar-border/gulf-of-salwa.webp`

**Modified**

- `app/(main)/border-transfers/[border]/page.tsx`: added a `qatar-border` branch with its own schema. The other border pages are unchanged.
- `data/borders.ts`: only the qatar-border `metaTitle` and `metaDescription` changed. The old `about` and `notes` text ("planned rest stops") is still in the record but no longer appears on this page. The `/border-transfers` index page doesn't read it.
- `data/photo-credits.ts`: one new group.

## 10. Technical results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the UAE baseline | 2 of 900 pages changed: `border-transfers/qatar-border` and `image-credits`. |
| Internal links, canonical, hreflang, structured data | Pass. |
| Images | 6 images, all with alt text, none broken. |
| Screenshots | 390 px and 1440 px: no horizontal overflow, no broken images. |
| Quote form | Fields present: name, phone/WhatsApp, email, pickup, drop-off (prefilled "Salwa Border Crossing (Saudi side)"), date, time, passengers, luggage, vehicle, message. No passport, visa or document-upload fields. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real enquiry was sent. |
| Wording scan | No "subject to availability", "fixed price", "rest stops", open/closed status, visa on arrival or door-to-door. |

## 11. Related pages that need separate correction (not changed)

1. **`/routes/dammam-to-qatar-border`**
   - Shows 300 km / 3 hours. Verified: ≈233 km, 2½–3 hours of driving.
   - The meta description says "Fixed price".
   - It offers King Fahd Airport pickups without the DMM wording used elsewhere.
2. **`/routes/riyadh-to-qatar-border`**
   - The meta description says "fixed price".
   - The intro says "planned stops".
   - A note mentions "vehicle documentation for the border", which suggests the vehicle goes through the border.
   - "If you need help arranging that connection… we'll advise" is not owner-confirmed.
3. **`/distance/riyadh-to-qatar-border-distance`**: 460–500 km is consistent with the verified figure. No change is needed beyond a check of its wording.
4. **The `about` and `notes` fields for qatar-border in `data/borders.ts`** still say "planned rest stops". They are unused on this page, but should be cleaned if another component starts reading them.
5. **Kuwait and Jordan border records**: their meta descriptions still say "Fixed price" and "rest stops".

## 12. Owner confirmations required

1. **Border status:** confirm before any open, closed or operating wording goes on the page.
2. **Return pickups from the Saudi side of Salwa:** confirm these are offered. The same question is open on the UAE page.
3. **Absher link:** check that it opens in a browser.

## 13. Untouched

No Arabic content, blog posts or unrelated pages were modified. The build diff confirms this: only this page and `/image-credits` changed.

## 14. Not committed

Nothing was committed, pushed or deployed, and no indexing requests were made. The Taif work (report 86), the UAE work (report 87) and this page are all still uncommitted.

## Addendum: final corrections (30 November 2026)

1. **Return pickup FAQ.** The answer now reads: "Yes. A return pickup can be arranged from the Saudi side of Salwa Border Crossing back to Dammam, Khobar, Hofuf or Riyadh, subject to quotation and confirmation. The pickup takes place on the Saudi side only: our vehicle does not enter Qatar or collect passengers from the Qatar side." This closes owner item 12.2.
2. **Absher link replaced.**
   - Public DNS (Google and Cloudflare) resolves absher.sa to 193.47.102.45.
   - From our test machine it still failed:
     - local DNS returned NXDOMAIN;
     - Chrome and curl forced to the correct IP both timed out.
   - It could not be verified, so it was replaced with **KSA Visa** (https://ksavisa.sa). That site loaded in Chrome (HTTP 200) showing the "official government website of the Government of the Kingdom of Saudi Arabia" banner.
   - Other Saudi sites tested:
     - moi.gov.sa and gdp.gov.sa timed out;
     - my.gov.sa was blocked by Cloudflare;
     - mofa.gov.sa and zatca.gov.sa loaded. ZATCA was already listed.
3. **File changed:** `data/qatar-border-page.ts` only (FAQ answer, one source link, header comment), plus this report.
4. **Checks**
   - `tsc` is clean.
   - Lint is at the baseline of 10 problems (6 errors, 4 warnings).
   - The build passed, 906/906 pages.
   - Build diff vs the previous Qatar build: 1 page changed (`border-transfers/qatar-border`, visible text and JSON-LD).
   - FAQ parity: 14 in the schema and 14 on the page, an exact match.
   - No `absher` references remain on the page.
   - 12 internal links, none missing.
   - Canonical, robots and sitemap are unchanged.
5. **Not done:** nothing was committed, pushed or deployed.
