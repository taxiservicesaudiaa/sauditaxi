# 103 — Riyadh Airport → Riyadh page rebuild (`/routes/riyadh-airport-to-riyadh`)

Date: 2 December 2026 · English only · **local only, waiting for approval** (no commit, push, deploy, real enquiry or indexing request)

The Riyadh B-page quick fixes (report 102 §7) are also still uncommitted in the same working tree.

## 1. Research summary (from `docs/researchfor_riyadhairport_to_riyadh.md`)

**Keyword groups and intent**

| Group | Examples | Intent / where it is used |
|---|---|---|
| Primary | Riyadh Airport to Riyadh (private) transfer | Transactional and commercial: H1, title, intro |
| Secondary | Riyadh Airport transfer, Riyadh airport taxi, RUH airport transfer, King Khalid International Airport transfer, Riyadh airport private transfer, airport pickup | Kicker, summary, comparison table, pickup section, FAQs |
| Commercial / transactional | Riyadh Airport taxi price, private driver from Riyadh Airport, book airport transfer Riyadh | FAQ "How much does a taxi…?" (answered without unverified prices); booking timeline; quote form |
| Informational | How far / how long to the city, is there a metro, which terminal, is the airport operating | Arrival section, distance ruler, metro note, FAQs |
| Location | KAFD, Olaya, King Fahd Road, Diplomatic Quarter, Al Malaz, city centre, Kingdom Centre, Riyadh (Roshn) Front, Diriyah, Boulevard City | District list with measured distances |
| People also ask | "How much is a taxi from Riyadh Airport to city?", "How far is King Khalid International Airport?", "Which terminal…?", "Is there a metro from Riyadh Airport?", "Is Uber cheaper than a taxi?", "Is it cheaper to book in advance or at the airport?" | Answered in the FAQs and in the four-way comparison (no unverified fare figures) |

**What competitors explain well:** the drive time ("30–45 minutes", "~35 km"), and that a metro and app rides exist.

**What they omit:**

- per-district distances;
- an honest comparison of the four ways into the city;
- what to send before you fly;
- what to do when a flight changes;
- a usable arrival checklist.

Most results are generic booking widgets.

**What is confusing or possibly misleading:**

- Nearly every competitor and both AI overviews promise meet-and-greet, a name board, flight tracking and "60 minutes free waiting". These are not confirmed for us at RUH, so they are not used.
- Fare figures conflict: SAR 70–85 taxi, SAR 80–150 apps, SAR 120–230 private, metro SAR 4 / 10. All are unverified and not published.
- "35 km from the city centre": the historic centre is ≈45–47 km by road. The page explains the difference.
- The research and Wikipedia mention recent disruption at RUH. The page only tells travellers to check their flight and terminal with the airline.

**Where we explain more than competitors:**

- terminal-by-airline list;
- four-way comparison;
- 8 measured districts;
- pickup "send us" list;
- late-flight procedure;
- traveller profiles;
- arrival checklist;
- honest pricing.

## 2. Verification

| Fact | Source | Status |
|---|---|---|
| IATA RUH / ICAO OERK, about 35 km north of Riyadh, opened 1983, five passenger terminals (T5 opened 2016) | Wikipedia "King Khalid International Airport", 2 Dec 2026 | Verified (secondary) |
| T1 international flynas and flyadeal; T2 international Saudia and Riyadh Air; T3 domestic flynas, flyadeal, Riyadh Air; T4 domestic Saudia; T5 international foreign carriers | Same article | Published as "published terminal use, December 2026; your booking confirmation is the authority" |
| T1–4 in one complex, T5 to the south | Wikipedia plus OpenStreetMap terminal coordinates | Verified |
| Yellow Line (Line 4) runs airport → KAFD, 29.6 km; network opened 1 December 2024; KAFD connects Lines 1, 4 and 6 | Wikipedia "Line 4 (Riyadh Metro)", "Riyadh Metro" | Verified (secondary) |
| Metro stations Airport T1-2, Airport T3-4, Airport T5 | OpenStreetMap (Overpass, 2 Dec 2026); also in the research | Verified (map data) |
| Roshn Front is the former Riyadh Front | Wikipedia | Verified; page says "Roshn Front (formerly Riyadh Front)" |
| Metro fares and hours; taxi fares; ride-hailing pickup zones | riyadhairports.com (Cloudflare 403), rcrc.gov.sa (request rejected), riyadhmetro.sa (does not resolve) | **Not verified.** No figures published; travellers are told to check the meter, the app or Riyadh Metro. |
| Taxi ranks and app pickup points at the terminals | Research (Uber, Bolt, AI overviews), third-party | Stated generally ("the taxi rank at your terminal", "the app's pickup point"), with no rules or prices |

**Routing** (OSRM / Valhalla, 2 Dec 2026). From Terminal 2 (24.9610, 46.7024) and Terminal 5 (24.9426, 46.7122), light traffic:

| Destination | Routed | Shown |
|---|---|---|
| Roshn Front | 21.6–23.0 km, 19–24 min | 22–23 km, 20–25 min |
| KAFD | 31.8–33.2 km, 25–33 min | 32–33 km, 25–35 min |
| Boulevard City | 33.5–39.2 km, 30–46 min | 34–39 km, 30–45 min |
| Kingdom Centre (Olaya) | 36.8–38.2 km, 29–37 min | 37–38 km, 30–35 min |
| At-Turaif, Diriyah | 38.1–39.6 km, 29–39 min | 38–40 km, 30–40 min |
| Al Malaz | 40.0–41.5 km, 30–45 min | 40–42 km, 30–45 min |
| Masmak / Al-Dirah | 44.6–47.4 km, 34–44 min | 45–47 km, 35–45 min |
| Diplomatic Quarter | 45.2–46.6 km, 34–45 min | 45–47 km, 35–45 min |

The page states these are light-traffic figures, and that rush hours, prayer times, events and roadworks can make the drive much longer.

## 3. Owner rules applied (RUH)

**Stated:**

- pickups and the meeting point are confirmed individually in the quotation;
- the confirmed quotation sets the price and explains the arrangements;
- the pickup is booked only once the quotation is confirmed;
- child-seat sentence word for word;
- drivers speak Arabic and Urdu (owner, 1 December);
- late-night and early-morning arrivals "can be requested", with the time confirmed in the quotation.

**Not claimed:**

- flight tracking (the page says "We don't automatically track flights at RUH, so your message is what updates the pickup");
- name board or arrivals-hall meeting;
- free waiting;
- luggage help;
- 24/7 guarantee (the brief said not to claim guaranteed 24/7 availability; you confirmed 24/7 on 30 November, but it was left out on purpose);
- fixed or all-inclusive price;
- vehicle capacities other than those in `data/vehicles.ts`.

**Removed from the old page:**

- "meets you inside the arrival terminal … holding a customized name board, ready to assist with your luggage";
- "We track your flight number in real time … adjusts automatically";
- "Fixed transparent pricing with no surge rates";
- "GMC Yukon XL, Mercedes V-Class, 12-to-15 seater HiAce";
- the "35 km / 30–45 min" one-liner.

## 4. Files

**Created**

- `data/riyadh-airport-to-riyadh-route.ts`: copy, board, terminals, comparison, districts, pickup, checklist, links, 16 FAQs, sources.
- `components/routes/RiyadhAirportCityView.tsx`: the new layout.
- `public/images/riyadh/king-khalid-airport-arrivals-atrium.webp` (1200×900, 158 KB)
- `public/images/riyadh/kafd-metro-station.webp` (1080×810, 65 KB)
- This report

**Modified**

- `data/long-route-pages.ts`: a new `riyadh-airport-to-riyadh` entry (serviceType "Airport Transfer", places, mentions) and `"ruh-riyadh"` added to the view union. This is the shared registry for rebuilt routes; the change is additive.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch. This is the shared route template; the change is additive. The build diff confirms no other route changed.
- `data/routes.ts`: only this record changed:
  - distance "≈30–47 km", duration "25–45 min";
  - intro and about;
  - notes (the meet-and-greet, flight-tracking and fixed-price notes removed);
  - meta and `lastUpdated`;
  - old FAQs emptied (no longer rendered).
- `data/photo-credits.ts`: one new group.

**Not modified:**

- `data/airport-route-content.ts` (the old entry is no longer rendered for this page);
- the shared `QuoteForm`, the API, CRM and email;
- Arabic files;
- the RUH hub.

No shared component changed.

## 5. Page structure and design: the "arrivals board" layout

The design is distinct from every other rebuilt page:

- a serif editorial headline (`font-serif`) beside a dark, flight-information-style board in a monospace font;
- numbered section labels in monospace capitals;
- square-cornered photos with brass caption rules;
- a comparison table with the private-transfer column picked out in dark blue;
- a horizontal distance ruler;
- a "boarding pass" card;
- a tick-box checklist;
- a six-step booking timeline;
- a custom two-column FAQ.

It uses the brand palette (midnight, brass, sand, offwhite, white).

| # | Section | Content |
|---|---|---|
| Hero | H1 "Riyadh Airport to Riyadh Private Transfer" | Kicker "King Khalid International Airport (RUH) → Riyadh". Intro. Request a quotation and WhatsApp buttons. Facts: airport, location, price by quotation. **"From RUH, by road" board:** Roshn Front, KAFD, Olaya · Kingdom Centre, Diriyah · At-Turaif, Diplomatic Quarter, each with km and light-traffic minutes. |
| 01 | Your arrival at King Khalid International Airport | Location, opening, five terminals, "check flight and terminal with your airline". T1–T5 tags with published airline use. Terminal atrium photo. |
| 02 | Four ways from the airport into the city | Comparison table (airport taxi, ride-hailing app, Riyadh Metro, private transfer) × 6 rows, shown as cards on mobile. "When each one makes sense". Metro note with the KAFD station photo. |
| 03 | How far is it to your part of Riyadh? | Distance ruler (0–50 km). 8 districts with measured km and minutes and a one-line description. Traffic and "exact address decides the distance" note. |
| 04 | Your pickup, step by step | "Send us" boarding-pass card (8 items). 6 steps, from sending details to meeting the driver at the confirmed point. "If your flight is late or changes" notice. |
| 05 | Who's travelling? | Families, business travellers, lots of luggage, small groups, first time in Riyadh, older passengers. Child-seat sentence. |
| 06 | Choose the right vehicle | Six vehicle cards from `data/vehicles.ts` |
| 07 | Your Riyadh Airport arrival checklist | 7 tick items. Riyadh skyline photo (existing). |
| 08 | Booking your airport transfer | 6-step timeline, quotation note. Quote form beside the CTA "Arriving at Riyadh Airport? Arrange your private transfer to your destination in Riyadh. Request a quotation and confirm your journey details before booking." |
| — | Flying out again? / Going further than Riyadh? | Return card to `/routes/riyadh-to-riyadh-airport`. Onward links; city links. |
| — | FAQs | 16 questions in `<details>`; answers are in the rendered HTML |

## 6. SEO and structured data

**Title (61 characters):** "Riyadh Airport to Riyadh Private Transfer | RUH to Your Hotel"

**Meta description (155 characters):** "Arriving at King Khalid International Airport (RUH)? Private car to your hotel or address in Riyadh: KAFD, Olaya, Diplomatic Quarter and more. Get a quote."

**H1:** "Riyadh Airport to Riyadh Private Transfer". One H1, 11 H2s, H3s for the subsections.

**Indexing.** The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap, the en/ar hreflang pair is kept and there are no geo tags. Breadcrumbs: Home › Routes › Riyadh Airport to Riyadh (unchanged template).

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions`: KKIA (RUH), Riyadh, KAFD, Kingdom Centre, Roshn Front, Boulevard City, Al Malaz, At-Turaif, Masmak, Diplomatic Quarter, Riyadh Metro Line 4. Wikipedia links checked: all 200 and the right places. The Diplomatic Quarter has no link because the article doesn't exist.
  - `primaryImageOfPage` (credited).
- Service, "Airport Transfer", with areaServed KKIA and Riyadh, including coordinates.
- FAQPage. **Parity: 16 in the schema and 16 on the page, each question and answer checked.**

No ratings, reviews, prices or availability claims.

**Internal links:** 11, none missing:

- `/airport-transfer/riyadh-airport`
- `/routes/riyadh-to-riyadh-airport`
- `/routes/riyadh-airport-to-jeddah`
- `/routes/riyadh-airport-to-makkah`
- `/routes/riyadh-to-madinah`
- `/routes/riyadh-to-qassim`
- `/routes/riyadh-to-tabuk`
- `/taxi-service/riyadh`
- `/cities/riyadh`
- the breadcrumbs

**Deliberately not linked:**

- `/riyadh/king-khalid-airport-to-kafd` and the RICEC and Diriyah pages, which still promise meet-and-greet and flight tracking at RUH (report 102, grade C);
- Riyadh → Dammam and Riyadh → Jeddah (grade C, fixed-price claims).

Once those pages are rebuilt, the KAFD and Diriyah district rows should link to them.

## 7. Images

| Image | Commons file | Author | Licence | Use |
|---|---|---|---|---|
| Terminal atrium | "Flughafen Riyadh, Innenaufnahmen 03.jpg" | Kritzolina | CC BY-SA 4.0 | Arrival section; `primaryImageOfPage` |
| KAFD metro station | "KAFD Station 2025.jpg" | Ali Lajami | CC BY 2.0 | Metro note |
| Riyadh skyline (existing) | Riyadh Skyline showing KAFD and Kingdom Tower | B.alotaby | CC BY-SA 4.0 | Checklist section |

The new images are credited on `/image-credits`. The hero has no photo, so the largest element when the page loads is text, which keeps loading fast.

## 8. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the baseline. No new problems. |
| Production build | 906/906 pages. **Diff vs the previous build: 2 pages** (this page and `/image-credits`). No Arabic or other pages changed. |
| Claims scan | 0 hits (fixed price, meet-and-greet, name board, flight tracking, free waiting, luggage help, 24/7, "guide"). |
| Screenshots | 390 px, 768 px and 1440 px: no horizontal overflow, no broken images. The comparison table turns into cards below 768 px, and the distance ruler is desktop only, with the district list on every width. |
| Accessibility | Tables have captions and `scope`; decorative icons are `aria-hidden`; every image has alt text; the FAQ uses native `<details>`/`<summary>`. |
| Quote form | Same shared `QuoteForm` and `/api/leads`. Prefilled pickup "Riyadh Airport (RUH)" and drop-off "Riyadh"; flight field shown. Required: name, phone, pickup, drop-off, date, time. An empty POST returns 400. No real enquiry was sent. |
| Page weight | HTML 267 KB, higher than other rebuilt pages (≈180–220 KB) because of the long FAQ and comparison table. 3 images (≈380 KB in total, lazy-loaded below the hero). |

## 9. Still unverified, or for you to decide

1. **Metro fares and hours, taxi and app fares, pickup zones:** not published (the official sites are unreachable from here). If you can confirm current Riyadh Metro fares and hours from the official site, they can be added to the comparison.
2. **Terminal allocation** comes from Wikipedia (December 2026) and is labelled as such. Allocations can change.
3. **24/7:** you confirmed it on 30 November, but this brief said not to claim guaranteed 24/7, so the page only says late arrivals "can be requested". Tell me if you want "We work 24/7" added.
4. **Cannibalisation:** the RUH hub (`/airport-transfer/riyadh-airport`) remains the page for "all RUH transfers". This page is now clearly about arriving in RUH and getting into the city, with different title, H1 and content. The hub still shows its own short district list (KAFD 33 km, central Riyadh/Al Batha 36 km, Olaya 39 km, DQ 45 km); its "central Riyadh 36 km" reflects a different measuring point from this page's historic centre (45–47 km).
5. **The return page** `/routes/riyadh-to-riyadh-airport` is still on the old template (grade C) and should be rebuilt to match.
