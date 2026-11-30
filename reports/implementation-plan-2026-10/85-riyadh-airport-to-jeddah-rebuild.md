# 85 — Riyadh Airport to Jeddah route rebuild, `/routes/riyadh-airport-to-jeddah` (local only)

Reviewed 30 Nov 2026. This work is local and uncommitted. No Arabic files, blog posts, the quote form backend, the CRM or any unrelated page were edited, and no indexing requests were sent.

Before this task, the previous work (reports 82–84) was committed as `9b83f75` and pushed to `main` at the owner's request. Cloudflare deployed it, and the Jubail, Jeddah Airport, JED route, airport-transfers and Jeddah hub pages were checked live with their new titles.

## 1. What changed
**Before:** the page used the shared airport-route template (RUH variant). The route record carried:
- "meets you directly at Terminal 1, 2, 3, 4, or 5";
- "Meet-and-greet pickup across all … terminals";
- "Flight monitoring ensures punctual curbside or arrivals meet";
- "Fixed comprehensive rates with zero hidden costs";
- "Your chauffeur handles luggage loading";
- an FAQ claiming pickup "across Terminals 1, 2, 3, 4, and 5".

The template content said "We plan rest and fuel stops into every booking", described the travellers as "often diplomatic or business visitors", and showed the dated RUH status notice (last checked 2 Nov).

**Now:** a dedicated page in the brand palette, rendered by its own view through the long-route registry. The old content entry in `data/airport-route-content.ts` is now unused but kept.

## 2. Structure
1. **Hero:**
   - H1 "Private Transfer from Riyadh Airport to Jeddah".
   - Story intro over the Tuwaiq escarpment photo.
   - Get a Riyadh Airport to Jeddah Quote button and a WhatsApp enquiry button.
   - Facts rail: about 980–1,000 km; about 9½–11 hours before stops; Highway 40.
2. **Landing in Riyadh, heading for Jeddah:** who makes this trip (families, project teams, people moving, travellers who'd rather not fly again), beside the RUH terminal photo.
3. **The journey from Riyadh to Jeddah:**
   - a kilometre column: RUH, the Tuwaiq escarpment (≈100 km), Al-Quway'iyah (≈200 km), Afif governorate (≈500 km), Makkah Province near Taif (≈800 km), Jeddah (≈980–1,000 km);
   - labelled "Indicative route … not live navigation", with a note that entry to Makkah is for Muslims only;
   - the Jeddah address note;
   - Highway 40 rest-stop and Jeddah waterfront photos.
4. **How the airport pickup is arranged:** the five steps from the brief, plus a simple note to check your flight and terminal with the airline.
5. **Who this transfer suits:** four cards.
6. **Road transfer or domestic flight?:** a balanced five-row table (time, from/to, luggage, pace, price).
7. **Choosing the right vehicle:** `data/vehicles.ts`.
8. **What to send when you ask for a quotation:** a checklist with the owner's child-seat wording, beside the Al-Balad photo.
9. **Related routes:** four cards whose figures are read live from the route records.
10. **Seven FAQs.**
11. **Quote panel:** the existing `QuoteForm`.

## 3. Route figures and sources
| From King Khalid International Airport (24.9576, 46.6988) to | OSRM | Valhalla |
|---|---|---|
| Tahlia Street, central Jeddah | 985.7 km, 10.8 h | 999.1 km, 9.3 h |
| Al-Balad | 980.5 km, 10.7 h | 993.7 km, 9.2 h |
| North Corniche | 999.1 km, 11.0 h | 991.7 km, 9.5 h |

- **Published:** about **980–1,000 km**, roughly **9½–11 hours of driving before stops**. Total journey time is described as "a full day" with stops.
- **Confidence:**
  - Distance: high. Two engines on three endpoints agree within 2%.
  - Time: medium. The engines differ by about 1½ hours, so a range is given and no exact duration.
- **Change:** the old 950 km / 9 h is replaced.
- **Corridor:** taken from OSRM steps (Highway 40, ending on the Jeddah–Makkah expressway) and from Nominatim reverse geocoding of points on the route.
- **RUH status:** web sources (Arab News, Time Out Riyadh, Aviation Business ME, Oct 2026) report Terminals 1 and 2 reopened on 25 Oct and no date for the others. I found no newer report, so the dated status is **not** published on this page; travellers are told to check their flight and terminal with the airline.

## 4. Claims removed or corrected
**Removed:**
- meet-and-greet at all five terminals;
- the terminal list;
- flight monitoring and punctual meets;
- fixed or comprehensive rates and "zero hidden costs";
- the chauffeur handling luggage;
- "rest and fuel stops into every booking";
- "diplomatic" framing as the main audience.

**Now stated:**
- each RUH pickup is subject to availability and confirmed individually (owner policy);
- the confirmed quotation sets the price and explains what it covers;
- stops and timing are as agreed in the quotation.

**Claim scan:** the only match is "rest stop" in a photo caption ("A rest stop on Highway 40 at dusk"), which describes a place and is not a service promise.

## 5. Images
No new downloads. Photos reused from existing credited groups on `/image-credits`:

| Photo | Author | Licence | Credit group |
|---|---|---|---|
| Makkah road through the Tuwaiq escarpment | Tliuska | CC BY-SA 3.0 | Makkah transfer pages |
| Highway 40 fuel stop | Ahmed | CC BY 4.0 | Makkah transfer pages |
| King Khalid International Airport | — | — | Riyadh group |
| Jeddah waterfront | — | — | Jeddah group |
| Al-Balad gate | — | — | Jeddah group |

## 6. SEO and structured data
- **Title:** "Riyadh Airport to Jeddah by Private Car | RUH to Jeddah, About 1,000 km", with a new description.
- **Canonical:** `/routes/riyadh-airport-to-jeddah`. Hreflang is en plus the existing Arabic page. `index, follow`; no geo tags; one H1.
- **Schema:**
  - BreadcrumbList.
  - WebPage, with mentions of King Khalid International Airport, Jeddah, Riyadh, Highway 40 and the Tuwaiq Escarpment (all with Wikipedia sameAs), and the Tuwaiq photo as primary image.
  - Service, name "Riyadh Airport to Jeddah Private Transfer", serviceType Airport Transfer, areaServed Riyadh and Jeddah with coordinates.
  - FAQPage: 7 questions, matching the visible FAQs exactly.
- **Route record** (`data/routes.ts`): distance "980–1,000 km", duration "9½–11 hours", meta, intro and notes. `from`, `to`, category and city order are unchanged.

## 7. Form and links
- The quote form is unchanged.
- Pickup is prefilled with "Riyadh Airport" and drop-off with "Jeddah", and the flight field is always shown.
- `serviceType` "Riyadh Airport to Jeddah transfer" and `route` "Riyadh Airport to Jeddah" are the same values the old page sent, so CRM leads stay consistent.
- An empty POST to `/api/leads` returns 400; no real lead was sent.
- **Internal links (8, all verified):**
  - `/routes/riyadh-to-jeddah`, `/routes/jeddah-airport-to-riyadh`, `/routes/riyadh-airport-to-makkah`, `/routes/riyadh-airport-to-madinah`;
  - `/airport-transfer/riyadh-airport`, `/taxi-service/jeddah`;
  - the breadcrumbs.

## 8. Build and QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. The production build generated all 906 pages.
- **Changed pages:** against the previous snapshot, 7 changed, none Arabic:
  - this page (title, meta, schema, body);
  - six pages whose related-route cards now show the new RUH→Jeddah figures: `cities/jeddah`, `abha-airport-to-jeddah`, `alula-airport-to-jeddah`, `jeddah-airport-to-jeddah`, `riyadh-airport-to-madinah`, `riyadh-airport-to-riyadh`.
- **Screenshots:** 390 px and 1440 px, no horizontal overflow, 5 images, none broken.
- **Sitemap:** the page is still included.

## 9. Questions for the owner
1. RUH pickups follow the existing owner policy (subject to availability, confirmed individually). Is that still correct, or can a standard meeting arrangement now be stated?
2. Are stops on this drive included as standard? The page says only "as agreed in your quotation".
3. Is an overnight stop (for example in Taif or on the way) something you want to offer on this route?

## 10. Files and Git status
| File | Status |
|---|---|
| `data/riyadh-airport-to-jeddah-route.ts` | new: copy, figures, FAQs |
| `components/routes/RuhJeddahRouteView.tsx` | new: layout |
| `data/long-route-pages.ts` | modified: registry entry plus the `ruh-jeddah` view type |
| `app/(main)/routes/[slug]/page.tsx` | modified: import plus render branch |
| `data/routes.ts` | modified: the riyadh-airport-to-jeddah record only |

`git status` shows those 5 files, plus untracked reports. Nothing is committed.

## Arabic changes that may be needed (not made)
- `/ar/نقل-من-مطار-الرياض-الى-جدة` still shows "950 كم" and "حوالي 9 ساعات". It should say about 980–1,000 km and about 9½–11 hours of driving.
- Its copy should be checked for the same claims removed here: terminals, meet-and-greet, fixed prices and luggage help.
- The shared RUH status notice (`data/airport-status.ts`, "last checked 2 November 2026") still appears on other RUH pages in both languages. It should be re-verified or reworded.

Sources: [Arab News](https://www.arabnews.com/saudi-arabia/riyadhs-king-khalid-international-airport-to-reopen-terminals-on-sunday-3008107) · [Time Out Riyadh](https://www.timeoutriyadh.com/news/riyadh-airport-latest-news) · [Aviation Business ME](https://www.aviationbusinessme.com/news/riyadh-airport-reopens-houthi) · OpenStreetMap routing (OSRM, Valhalla) and Nominatim.

---

## Owner corrections applied (30 Nov 2026, after review)

**What you confirmed:**
- You operate **24/7** with many drivers, so no page should say **"subject to availability"**.
- The driver **can stop wherever the client needs**.
- **No overnight stays** are provided.
- **Arabic changes** for this page are approved.

These are saved as standing rules.

### A. "Subject to availability" removed from every English page
- **Scope:** 34 English source files and about 90 phrases. None remain in the built English site (blog posts excluded).
- **Replacements:**
  - Airport pickups and drop-offs: "…is subject to availability and confirmed individually" became "…is confirmed individually". This covers Riyadh Airport routes, hub and guides.
  - Vehicles and child seats: the trailing ", subject to availability" was removed.
  - Particular models: the wording became "models shown are examples".
- **Conditional wording reworded:** two Riyadh Airport lines that suggested a pickup might not be possible ("Whether a pickup … can be arranged") now say only that the meeting point is confirmed in the quotation.
- **Status notice:** the Riyadh Airport notice is re-checked (today's search found nothing newer than the 25 October reopening of Terminals 1 and 2), and its date now reads "last checked 30 November 2026".
- **Owner wording kept:** the child-seat sentence "so availability can be confirmed" stays where it appears.

### B. Overnight offers removed (Makkah long routes built this session)
Changed on Makkah → Abha, Makkah → AlUla, Makkah → Dammam, Riyadh → Makkah and Makkah → Riyadh (data, records, meta and quote-form hints):
- "a night in Taif / Riyadh / Madinah" options;
- "Overnight stops can be quoted";
- the overnight FAQs.

They now say:
- the driver stops wherever you need, for prayer, food or rest;
- the transfer is one journey and overnight stays aren't provided.

On AlUla, time in Madinah is described as two separate transfers booked on different days.

### C. This page (English)
- **Facts rail:** adds "Availability: 24/7, any arrival time".
- **Summary:** states 24/7, stops wherever you need, and the pickup point confirmed individually.
- **Pickup step 3:** now "Confirm the pickup and price … We work 24/7".
- **Road vs flight table:** "Leave when you land, day or night; stop wherever you need".
- **New FAQ:** "Can we stop on the way?" (no overnight stays). There are now 8 FAQs, still matching the schema.
- **Checklist:** asks about stops you'd like.

### D. Arabic page `/ar/نقل-من-مطار-الرياض-الى-جدة` (approved)
- **`data/translations/ar.ts` entry:**
  - The title no longer says "fixed price"; the description no longer promises in-hall reception.
  - 980–1000 km and 9.5–11 hours of driving, replacing 950 km / about 9 hours.
  - Three sections: the Highway 40 route; pickup arrangements (24/7, pickup point confirmed individually, check with the airline); stops wherever needed with no overnight stays.
  - Five FAQs.
  - The H1 is unchanged, so `ar-index.ts` stays in sync.
- **`app/ar/[...slug]/page.tsx`:** a page-scoped override (`isRuhJeddah`) in the Arabic airport-route branch.
  - It replaces the shared arrival and booking steps (flight tracking, arrivals-hall name sign, luggage help, "fixed price"), the call-to-action text and the form subheading, for this page only.
  - The build confirmed that no other Arabic page changed from it.
- **Arabic related-route cards:** six other Arabic airport pages show this route's new distance in their cards. That is the only change on those pages.

### E. QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing. Production build: 906/906 pages.
- **Changed pages:** 50 rendered pages changed, as expected:
  - the English pages carrying the removed wording;
  - this page;
  - 7 Arabic pages (this page plus six card updates).
- **This page:** FAQ schema matches the page exactly in both languages; no missing links; canonical and en/ar hreflang are correct.
- **Screenshots:** English and Arabic pages at 390 px and 1440 px with no overflow.
- **Form:** an empty POST to `/api/leads` returns 400.

### F. Still to decide (not changed)
1. **Arabic template claims on other Arabic pages:** the shared Arabic route template still promises flight tracking, an arrivals-hall name sign, luggage help and "fixed price" (`app/ar/[...slug]/page.tsx`, roughly 30 places). That affects every Arabic airport, intercity and border page except this one.
2. **Arabic quote form footnote:** it reads "سنرد عليك بسعر ثابت لرحلتك" ("we'll reply with a fixed price"). The quote form is off-limits, so it was not changed.
3. **Arabic "availability" phrases:** a few remain in `ar.ts` (for example around lines 5639, 9162, 18583 and 18597, and in blog content). They need an Arabic review against the 24/7 rule.
4. **Overnight wording on other English pages** (not touched): GCC and Jordan cross-border routes (`gcc-route-content.ts`, `gcc-to-saudi-route-content.ts`, `saudi-jordan-route-content.ts`, several `routes.ts` border records); Riyadh–NEOM; Riyadh–Hail; Tabuk–Riyadh; distance and journey pages. Several of these also say "fixed price" or "overnight stay".
5. **Unused old Makkah → Dammam content:** `data/makkah-to-dammam-route.ts` still mentions "a night in Riyadh". It is no longer rendered.

### G. Files changed in this round
43 working-tree changes:
- **Modified (41):** the English data and components from the sweep, `data/translations/ar.ts` and `app/ar/[...slug]/page.tsx`.
- **New (2):** `components/routes/RuhJeddahRouteView.tsx` and `data/riyadh-airport-to-jeddah-route.ts`.

Nothing is committed or pushed.
