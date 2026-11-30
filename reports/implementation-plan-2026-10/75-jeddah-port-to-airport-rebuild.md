# 75 — Jeddah Islamic Port to Jeddah Airport rebuild (local only)

**URL:** `/jeddah/jeddah-islamic-port-to-jeddah-airport` (English). Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited. No indexing requests.

## 1. Verified distance and driving time

**Published:** **about 30–45 km and roughly 35–50 minutes of driving to Terminal 1 in normal traffic.** It is stated as longer at busy times and to other terminals. Disembarkation, port clearance and check-in are explicitly excluded. The old "~40 km, 40–55 min" fell within the range but gave no basis.

| Route | OSRM | Valhalla |
|---|---|---|
| Port (harbour) → Terminal 1 | 28.8 km, 33 min — via King Fahd Road and Prince Majid Road | 42.8 km, 47 min — via the Route 5 corridor |
| Port (boundary point) → Terminal 1 | 28.6 km, 33 min | 42.6 km, 47 min |
| "Cruise Pirs Jeddah" (OSM node, northern quays) → Terminal 1 | 28.7 km, 33 min | 44.0 km, 48 min |
| Port → North Terminal | 34.2 km, 55 min | 50.0 km, 84 min |
| Cruise pier → North Terminal | 34.0 km, 55 min | 51.2 km, 84 min |
| Terminal 1 → port | 29.3 km, 34 min | 43.1 km, 49 min |

The pickup point inside the port barely changes the figures. The route choice (city roads or the eastern corridor) and the terminal matter more.

## 2. Routing services and endpoints

- **Services:** OSRM (router.project-osrm.org) and Valhalla (valhalla1.openstreetmap.de), with road names.
- **Port:** Nominatim "ميناء جدة الإسلامي" (landuse=harbour) 21.4692, 39.1680; the boundary centroid 21.4691, 39.1703; the OSM node "Cruise Pirs Jeddah" 21.4808, 39.1626 (found via Overpass).
- **Airport:** Terminal 1 (aeroway=terminal) 21.6673, 39.1712; North Terminal 21.6876, 39.1437.

## 3. Port and airport facts

| Fact | Source | Used as |
|---|---|---|
| Jeddah Islamic Port, Red Sea, run by Mawani (Saudi Ports Authority); a cruise terminal inaugurated by Mawani and Cruise Saudi in 2021 for more than 2,500 passengers | Saudi Gazette; Asharq Al-Awsat; Zawya | Background (no capacity figure shown on the page) |
| Port lies south-west of Al-Balad; the airport is north of the city | OSM coordinates | "crosses Jeddah from south to north" |
| Port access is controlled; the exact cruise terminal or berth position could not be verified | — | **No gate, terminal or meeting point is named.** The meeting point is "discussed and confirmed with you before you travel" |
| King Abdulaziz International Airport, IATA JED / ICAO OEJN | Wikipedia; KAIA | Schema Airport entity |
| JED terminals changing: T1, the new T4, Hajj and Umrah; North Terminal flights moving from October 2026 | Khaleej Times; Wego | "Confirm your departure terminal with your airline and include it in your request" |

Not stated: port gate names, pickup restrictions, waiting rules, airline check-in times (the page directs travellers to their airline).

## 4. Files changed

| File | Change |
|---|---|
| `data/jeddah-port-to-airport.ts` | **New.** Copy, facts, routing notes, photos, coordinates, 10 FAQs |
| `components/point-transfer-v2/JeddahPortAirportView.tsx` | **New.** Dedicated layout |
| `app/(main)/[city]/[route]/page.tsx` | Import and a path branch (same pattern as the Makkah Ziyarat page) with the page's JSON-LD. Other point-transfer pages are unchanged |
| `data/point-transfer-v2/jeddah.ts` | **This entry only**: meta title and description, distance and duration, and content stripped of the old claims (the content is no longer rendered; the entry still supplies metadata and the sitemap) |
| `data/photo-credits.ts` | "Jeddah Islamic Port to Jeddah Airport" group |
| `public/images/jeddah/` | 3 new WebP photos (existing Jeddah images untouched) |

No other page changed. The build diff shows only this page, `/image-credits`, and the report-74 wording fix on `/routes/dammam-to-al-batha-border`.

## 5. New page structure

1. **Hero.** Port photo, breadcrumbs, H1 "Jeddah Islamic Port to Jeddah Airport Transfer", the brief's intro, Get a Quote and "Airport to port instead" (the reverse page), and a 4-fact strip (from, to, distance, driving time). Labelled "Port to airport private transfer".
2. **The journey at a glance.**
   - A direct answer.
   - Four steps: Leave the ship → Port clearance and pickup → Private road transfer → Jeddah Airport.
   - Steps 1–2 are labelled "ship and port schedule"; steps 3–4 are labelled "your private transfer".
   - Note: the drive starts when you are ready, and excludes disembarkation, clearance and check-in.
3. **Timing your airport transfer** (the main section).
   - Why readiness varies.
   - A checklist card: ship, expected disembarkation or sign-off time, terminal or pickup info, flight and departure time, passengers and bags.
   - "We review the pickup time … tell us early if your schedule changes".
   - Airline check-in advice (defer to the airline).
   - The JED terminal change note.
4. **Meeting at Jeddah Islamic Port.** Controlled access; share ship, terminal or berth and any cruise-line pickup info; the meeting point is confirmed. Link to the port passenger guide.
5. **The road to Jeddah Airport.** South-to-north across Jeddah, the two road options, the figures and a traffic note. Medina Road photo, an indicative Google map between exact coordinates (labelled "Not live navigation"), and a Terminal 1 photo.
6. **Who this transfer is for.** Cards for cruise passengers flying home and for crew signing off.
7. **Group and luggage planning.** The six classes from `data/vehicles.ts`, and the child-seat wording.
8. **Related port and airport transfers.** Airport → port, port → hotels, Jeddah Airport, Jeddah city.
9. **How to request your transfer.** The 6 steps from the brief, then the shared QuoteForm.
10. **FAQs** (10).
11. **Final CTA.**

## 6. Unsupported claims removed

**Removed:**
- "Reasonable waiting is included, so a slow disembarkation doesn't cost extra";
- "the price stays fixed regardless of when you actually clear the gate";
- "we stay flexible";
- "Your driver waits at an agreed point near your terminal" and "position the car precisely";
- "we handle the suitcases";
- "aim to reach the airport around three hours before an international departure, two for domestic" (now: check with your airline);
- "fixed-price … on-time pickup from your terminal and luggage help … 24/7" (meta description);
- "intercity trips at fixed prices";
- "vehicles large enough for several crew and their kit".

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: fixed, reasonable waiting, waiting included, doesn't cost extra, free wait, wait at/inside, name board, luggage help, "we handle the suitcases", within minutes, 24/7, guarantee, flight tracking, meet-and-greet, partner.

## 7. Internal links (6 unique, all exist in the build; 0 missing)

- **Breadcrumb:** `/`, `/taxi-service/jeddah` (Jeddah Taxi Service), plus this page.
- **Port and airport:** `/jeddah/jeddah-airport-to-jeddah-islamic-port`, `/jeddah/jeddah-islamic-port-to-hotels`, `/airport-transfer/jeddah-airport`.
- **Guide:** `/blog/jeddah-islamic-port-passenger-guide`.

`/jeddah/hotels-to-jeddah-islamic-port` exists but wasn't linked, because it isn't relevant to a port-to-airport traveller.

## 8. Images and licences

On `/image-credits` under "Jeddah Islamic Port to Jeddah Airport".

| File | Subject | Author | Licence |
|---|---|---|---|
| `jeddah-islamic-port-panorama.webp` | Jeddah Islamic Port from the water (hero) | Mateusz War. | CC BY-SA 3.0 |
| `medina-road-traffic.webp` | Traffic on Medina Road, Jeddah | Ammar shaker | Public domain |
| `kaia-terminal-1-entrance.webp` | Terminal 1, King Abdulaziz International Airport | Tweenet | CC BY-SA 4.0 |

- The port photo dates from 2002: real, but older. No licensed photo of the cruise terminal itself was found.
- No image implies a company vehicle or port access. No AI imagery is used.

## 9. Metadata and structured data

- **Title:** "Jeddah Islamic Port to Jeddah Airport Transfer | Cruise & Crew".
- **Meta description:** "Private transfer from Jeddah Islamic Port to King Abdulaziz International Airport (JED) for cruise passengers and crew: about 30–45 km, roughly 35–50 minutes. Share your ship, clearance time and flight for a quotation."
- **Indexing tags:** canonical is this URL; hreflang en plus the existing Arabic page; `index, follow`; no geo meta; in the sitemap.
- **JSON-LD:**
  - BreadcrumbList;
  - WebPage (`dateModified`, primaryImageOfPage with credit and licence), with **`mentions` entities**:
    - Place "Jeddah Islamic Port" (ميناء جدة الإسلامي, geo, sameAs Wikipedia);
    - **Airport** "King Abdulaziz International Airport" (iataCode JED, icaoCode OEJN, sameAs Wikipedia);
    - City "Jeddah";
  - Service "Jeddah Islamic Port to Jeddah Airport Private Transfer" ("Port to airport transfer", areaServed Jeddah, provider `#organization`);
  - FAQPage, 10 questions matching the visible text exactly.
- The previous template's generic schema is no longer emitted for this page.
- No ratings, prices, addresses or availability claims. The Wikipedia `sameAs` URLs return 200.

## 10. Form and security

- The shared QuoteForm is unchanged, prefilled **Pickup "Jeddah Islamic Port"** and **Drop-off "Jeddah Airport"**.
- The flight-number field is always shown.
- The message prompt asks for ship name, expected disembarkation or sign-off time, flight departure time, terminal or pickup details, and says not to include passport details.
- Fields render: passengers, luggage, vehicle, date, time and message.
- It posts to the unchanged `/api/leads` (validation plus per-IP rate limit). An empty test POST returned 400 "Validation failed."
- No real lead was submitted; the backend was not modified.

## 11. TypeScript, lint and production build

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (6 errors, 4 warnings), the same pre-existing set. The one error reported in `[city]/[route]/page.tsx` (line 537, unescaped `'` in "Notes from drivers who've…") is pre-existing code, not touched |
| Production build (isolated worktree with all current changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff (build scripts excluded) | 3 pages: this page (title, meta, JSON-LD, body), `image-credits`, `routes/dammam-to-al-batha-border` (the report-74 wording fix) |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow. The map iframe is blank only in headless capture |
| H1 | One |
| H2 | 10 |
| Server-rendered | About 1,440 words |
| Alt text | All content images; the CTA background is decorative |

## 12. Remaining operational questions (owner)

1. **Waiting and late disembarkation:** what is your actual policy? The page promises nothing; it asks customers to share changes early, and the arrangement is set in the quotation.
2. **Meeting point:** is there a usual pickup area at the cruise terminal that you can confirm (for example a car park or a gate outside the restricted zone)? The page currently names none.
3. **Luggage help:** do drivers help with luggage at the port? Not claimed.
4. **Crew groups:** are larger crew sign-off groups (minibus) something you regularly accept?

## 13. Related pages requiring attention (not edited)

1. **`/jeddah/jeddah-airport-to-jeddah-islamic-port`** (reverse): meta description says "Fixed-price … meet and greet, flight tracking and luggage help … 24/7"; figures ~40 km / 40–55 min. Routing for T1 → port is 29.3–43.1 km, 34–49 min. It needs the same treatment; JED flight tracking and meet-and-greet are not owner-confirmed.
2. **`/jeddah/jeddah-islamic-port-to-hotels`** and **`/jeddah/hotels-to-jeddah-islamic-port`**: their figures (10–25 km / 20–40 min) and wording were not reviewed.
3. **Arabic counterpart** of this page: not edited; probably carries the old claims.

## 14. Git status

Uncommitted, together with the report-72, 73 and 74 work.
- **New:** `data/jeddah-port-to-airport.ts`, `components/point-transfer-v2/JeddahPortAirportView.tsx`, 3 images in `public/images/jeddah/`, this report.
- **Modified for this task:** `app/(main)/[city]/[route]/page.tsx`, `data/point-transfer-v2/jeddah.ts` (this entry only), `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
