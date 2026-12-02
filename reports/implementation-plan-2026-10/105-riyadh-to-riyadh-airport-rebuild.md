# 105 · Riyadh to Riyadh Airport rebuild

Date: 2 December 2026 · Page: `/routes/riyadh-to-riyadh-airport` · Reference: report 103 (`/routes/riyadh-airport-to-riyadh`)
Status: **implemented locally, not committed, not deployed, not submitted for indexing.**

## 1. What was wrong with the old page

- **Template:** it used the shared generic "Airport Departure Planner" template, with thin copy.
- **Unsupported claims in the route record:**
  - "fixed price agreed before you travel", "fixed fares regardless of traffic";
  - "handles your luggage";
  - "Available 24/7";
  - drop-off "directly at Terminals 1, 2, 3, 4, or 5" (T3–T5 have not reopened);
  - "3 hours before international / 2–2.5 before domestic" stated as our recommendation.
- **Weak metadata:** title "Private Taxi: Riyadh to Riyadh Airport (RUH)", and a meta description that only repeated the quotation rule.

## 2. Intent and keywords

| | Arrivals page (103) | This page (105) |
|---|---|---|
| Intent | "I've landed at RUH; how do I get into Riyadh?" | "I have a flight from RUH; when do I leave and how do I get there?" |
| Primary keyword | Riyadh Airport to Riyadh private transfer | Riyadh to Riyadh Airport private transfer |
| Secondary keywords | RUH to Riyadh, airport to KAFD and Olaya, metro from the airport | taxi to King Khalid Airport, how early to leave for Riyadh Airport, drive time to RUH, Riyadh Airport terminals, transfer for an early flight |

Nothing on this page repeats the arrivals page:
- **Arrivals page:** ways into the city, the meeting point, and arrival steps.
- **This page:** leave time, airline cutoffs, the airport's current status, drive times from 19 districts by zone, and a departure checklist.

## 3. Title, description, H1

- **Title:** Riyadh to Riyadh Airport (RUH) Private Transfer | Get a Free Quote
- **Description:** Flying from King Khalid International Airport? A private car from your Riyadh hotel, home or office to RUH, with pickup planned around your flight. Get a quote.
- **H1:** Riyadh to Riyadh Airport Private Transfer

## 4. Outline and design ("Departures", the counterpart of the arrivals board)

1. **Dark hero:** a sans-serif H1 and three facts (16–51 km, 15–50 min, by quotation), beside a photo of a departures entrance.
2. **Leave-time planner**, a new client component in boarding-pass style that overlaps the hero.
   - **Inputs:** flight time, domestic or international, district (19), time at the airport (1½–3½ h), and traffic margin (0–60 min).
   - **Output:** pickup time = flight − time at the airport − the upper drive estimate − the margin. It shows "the evening before" when the time crosses midnight.
   - It's calculated in the browser and sends nothing.
3. **The airport right now:** renders the shared, dated `RUH_STATUS_NOTICE` (T1 domestic and T2 national-carrier international since 25 Oct 2026; no date for the other terminals), with its links for flights moved to other airports.
4. **Work back from your flight:** a six-link chain (departure → gate closes → check-in closes → arrive at the terminal → the drive → pickup). The airline-set links are tagged "Your airline". It includes a worked example (14:00 domestic flight from Olaya → pickup about 10:55), which matches the planner's default.
5. **Drive times by zone:** North, Central, East, and West and south, with distance bars.
6. **Four ways to the airport:** private transfer, taxi or app, metro (Yellow Line, Terminals 1–2 station), and driving and parking.
7. **How the day works:** five steps, a "Send us" list, and a "flight changes" note.
8. **Travellers and vehicle bands,** with the Saudia A320 gate photo.
9. **Dark checklist** (7 items).
10. **Quote form** (see §6).
11. **Links:** a prominent card for the arrivals page, plus the RUH hub, taxi-service Riyadh, Riyadh city, the King Khalid Airport–KAFD page, and Riyadh to Makkah.
12. **FAQ:** 14 questions, single column.

All colours are brand colours. The page has no horizontal overflow at 390 or 1440 px and no broken images.

## 5. Facts and sources

- **Routing,** OSRM and Valhalla, 2 Dec 2026, from district to Terminal 2 (T1–T4 complex). All 19 figures are in the data file header; examples:
  - Roshn Front ≈16 km, 15–20 min;
  - KAFD 32–37 km, 25–40 min;
  - Olaya 34–37 km, 25–35 min;
  - Diplomatic Quarter ≈45 km, 30–40 min;
  - Al Aziziyah 49–51 km, 40–50 min.
- **Airport status:** `data/airport-status.ts` (checked 30 Nov). I re-checked news on 2 Dec (Time Out Riyadh, Kuwait Times, Korea Times) and found no further reopening. **No T1–T5 airline allocation is published on this page.**
- **Airline cutoffs:**
  - flyadeal help centre: counters close 1 h before departure, gates 30 min;
  - Saudia customer service plan: gates close 20 min before departure;
  - flynas FAQ: gates close 15 min before departure.
- **"About 2 h domestic, 3 h international":** presented as common advice that travellers can adjust, not as our rule or an airline rule.
- **Metro:** Line 4 from KAFD to the airport, with a Terminals 1–2 station (report 103 sources). Fares and hours aren't published.
- **Owner rules:**
  - the pickup time and the drop-off are confirmed individually in the quotation;
  - no flight tracking, luggage help, waiting time, guaranteed arrival or 24/7 claim;
  - price by quotation;
  - the child-seat sentence is verbatim;
  - drivers speak Arabic and Urdu.

## 6. Form

The page renders the shared `QuoteForm` with the same lead values as before:
- `serviceType` "Riyadh to Riyadh Airport transfer";
- `route` "Riyadh to Riyadh Airport";
- pickup "Riyadh";
- flight field always shown.

The default drop-off text is now "Riyadh Airport (RUH)", with placeholders for the terminal and pickup time. No enquiry was submitted.

## 7. Schema

- **BreadcrumbList.**
- **WebPage,** with:
  - 12 `mentions` (Riyadh, KKIA, KAFD, Kingdom Centre, Roshn Front, Boulevard City, At-Turaif, Diplomatic Quarter, Line 4, Saudia, flynas, flyadeal); all `sameAs` links returned 200, and the Diplomatic Quarter has none;
  - `primaryImageOfPage` with credit.
- **Service** (Airport Transfer, `areaServed` Riyadh and KKIA with coordinates).
- **FAQPage,** 14 questions, all of which match the visible text (checked).

There are no prices, ratings or availability claims in the schema.

## 8. Images (credited on `/image-credits`)

| Use | File | Author | Licence |
|---|---|---|---|
| Hero | Domestic Departures Riyadh Airport.jpg (2019; shows Terminal 3, captioned with the year only) | Kskhh | CC BY-SA 3.0 |
| Vehicles section | Saudi Arabia (152) (8886427334).jpg, a Saudia A320 at the gate (2013) | Stefan Krasowski | CC BY 2.0 |

## 9. Files

- **New:**
  - `data/riyadh-to-riyadh-airport-route.ts`
  - `components/routes/RiyadhCityAirportView.tsx`
  - `components/routes/LeaveTimePlanner.tsx`
  - `public/images/riyadh/king-khalid-airport-departures-entrance.webp`, `saudia-a320-at-riyadh-airport-gate.webp`
- **Modified:**
  - `data/long-route-pages.ts`: new entry and view `riyadh-ruh`;
  - `app/(main)/routes/[slug]/page.tsx`: import and branch;
  - `data/routes.ts`: record rewritten, old FAQs removed, slug unchanged;
  - `data/photo-credits.ts`.
- **Not changed:** `data/city-airport-route-content.ts`. Its `riyadh-to-riyadh-airport` entry is now unused, because the long-route branch renders first. The other 16 departure pages still use that file.

## 10. Checks

- TypeScript passes.
- ESLint: 10 problems, the same pre-existing baseline.
- Build: 906/906 pages.
- **Snapshot comparison:** only this page and `/image-credits` changed.
- **Page:** canonical is self, robots is `index, follow`, hreflang `en,ar`, no geo meta, in the sitemap, one H1, no "guide" wording, no claim hits.
- **Planner,** tested in headless Chrome:
  - default 10:55;
  - 06:00 international from Dhahrat Laban with a 30-minute margin → 01:45;
  - 02:00 → 21:45, "The evening before your flight".

## 11. Open items for the owner

- **Arrivals page (`/routes/riyadh-airport-to-riyadh`):** it is live and still shows the published T1–T5 airline allocation, including "T1 international flynas and flyadeal". That conflicts with the airport status notice, under which T1 is domestic since 25 Oct and T3–T5 haven't reopened. I recommend replacing that table with the status notice, as on this page. This needs your approval.
- **Still unanswered:** TGA licensing, and prices per vehicle with what they include.

## 12. Screenshots (scratchpad)

Folder: `C:\Users\MK\AppData\Local\Temp\claude\ff9e882e0e44a6e2\2866d763-abf8-4340-9db5-308a13d0a5a2\scratchpad\`

- **Full page:** `r2a_routes_riyadh-to-riyadh-airport-d.jpg`, `r2a_routes_riyadh-to-riyadh-airport-m.jpg`
- **Desktop sections:** `sR-1440-hero.jpg`, `sR-1440-back-h.jpg`, `sR-1440-dist-h.jpg`, `sR-1440-ways-h.jpg`
- **Mobile sections:** `mR-390-hero.jpg`, `mR-390-plan-h.jpg`, `mR-390-dist-h.jpg`
