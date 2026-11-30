# 76 — Jeddah Airport to Jeddah Islamic Port: review and correction (local only)

**URL (verified, unchanged):** `/jeddah/jeddah-airport-to-jeddah-islamic-port`. Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited. Report 75 (port → airport) was not changed.

## Approach

The page was rendered by the shared `PointTransferV2View`. Its shared "How Booking Works" section says "Your professional driver arrives on time…" on every V2 page, and correcting that would change many unrelated pages.

So this page now has its own compact **"flight to ship" view**, the companion of the report-75 page:
- same visual language and the same verified facts and photos;
- copy written separately for the airport-to-port intent;
- the shared component untouched.

## Verified route figures

OSRM and Valhalla; endpoints as in report 75.

| From → to | OSRM | Valhalla |
|---|---|---|
| Terminal 1 → port | 29.3 km, 34 min | 43.1 km, 49 min |
| Terminal 1 → cruise pier (OSM "Cruise Pirs Jeddah") | 28.6 km, 33 min | 42.7 km, 48 min |
| North Terminal → port | 28.6 km, 39 min | 50.3 km, 86 min |

**Published:** about **30–45 km, roughly 35–50 minutes from Terminal 1** in normal traffic, longer at busy times or from another terminal. This is consistent with the reverse page. Old: "~40 km, 40–55 min".

## Files changed

| File | Change |
|---|---|
| `data/jeddah-airport-to-port.ts` | **New.** Copy, 8 FAQs; facts, coordinates and photos imported from `data/jeddah-port-to-airport.ts` |
| `components/point-transfer-v2/JeddahAirportPortView.tsx` | **New.** Companion layout |
| `app/(main)/[city]/[route]/page.tsx` | Import and a path branch with this page's JSON-LD (next to the report-75 branch) |
| `data/point-transfer-v2/jeddah.ts` | **This entry only**: meta title and description, figures; old blocks and FAQs removed (the content is no longer rendered) |
| `data/photo-credits.ts` | "Jeddah Airport to Jeddah Islamic Port" group (reused photos, credited for this page too) |

No new images.

## Page structure

Written for travellers landing at JED to join a cruise or a ship.

1. **Hero.** Terminal 1 photo, H1 "Jeddah Airport to Jeddah Islamic Port Transfer", intro, Get a Quote and "Port to airport instead", and a facts strip (from, to, distance, driving time).
2. **From your flight to your ship.** A direct answer, then the brief's six steps: land at JED → share details → confirm the port terminal → receive a quotation → confirm → travel to the port with time for the cruise operator's check-in.
3. **Allowing enough time for embarkation.** Check-in and boarding times are set by the cruise line or ship's agent, so confirm them first, then work back. Plus a checklist card (flight and arrival time, ship, check-in or reporting time, terminal or berth, passengers and bags).
4. **Arriving at Jeddah Islamic Port.** Controlled access; the drop-off is confirmed using the ship and terminal information; airport pickup arrangements are confirmed individually. Port photo; link to the passenger guide.
5. **The drive from the airport to the port.** North to south across Jeddah, the figures, the Medina Road photo and an indicative map (labelled "Not live navigation").
6. **Cruise passengers / crew joining a ship** cards, and the vehicle classes from `data/vehicles.ts` with the child-seat wording.
7. **Related port and airport transfers.** Port → airport, hotels → port, Jeddah Airport, Jeddah city.
8. **Shared QuoteForm**, prefilled **Pickup "Jeddah Airport"** and **Drop-off "Jeddah Islamic Port"**; the flight field is always shown. The message asks for ship, port check-in or reporting time, terminal or berth and luggage, and says not to include passport details.
9. **FAQs** (8). **Final CTA.**

## Claims removed

- "Fixed-price … meet and greet, flight tracking and luggage help … 24/7" (meta description);
- "Your driver knows the terminal approaches and takes you as close to embarkation as port security permits";
- "Can you get me there in time for embarkation? Yes";
- "Do you help with luggage and kit bags? Yes";
- "Is the price fixed even if my flight is delayed? Yes — we track your flight and reasonable waiting is included at no extra cost";
- "Group vehicles available for whole crews";
- the shared template's "Your professional driver arrives on time" (no longer rendered on this page).

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: fixed, meet and greet, name board, flight tracking, luggage help, on time, 24/7, free or included waiting, professional driver, "knows the terminal", "as close to embarkation", guarantee, plus the old figures.

## Checks

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all current changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-75 build | **2 pages only**: this page (title, meta, JSON-LD, body) and `image-credits` |
| Internal links | 6 unique, 0 missing: `/`, `/taxi-service/jeddah`, `/jeddah/jeddah-islamic-port-to-jeddah-airport`, `/jeddah/hotels-to-jeddah-islamic-port`, `/airport-transfer/jeddah-airport`, `/blog/jeddah-islamic-port-passenger-guide` |
| Metadata | Title "Jeddah Airport to Jeddah Islamic Port Transfer \| Cruise & Crew"; new meta description with verified figures and quotation wording |
| Canonical | This URL |
| Hreflang | en plus the existing Arabic page |
| Robots | `index, follow` |
| Sitemap | Included |
| Geo meta | None |
| Headings | One H1; 9 H2s |
| Structured data | BreadcrumbList; WebPage (primaryImageOfPage with credit; `mentions`: Airport JED/OEJN, Place Jeddah Islamic Port with geo, City Jeddah); Service "Airport to port transfer"; FAQPage, 8 questions matching the visible text exactly |
| Form and security | Shared QuoteForm and `/api/leads` unchanged; an empty POST returned 400 "Validation failed."; no real lead submitted |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the map iframe is blank only in headless capture) |

## Remaining uncertainties (owner)

1. **Airport pickup at JED:** meet-and-greet or name boards aren't owner-confirmed for JED, so the page says pickup arrangements are "confirmed with you individually".
2. **Flight delays and waiting:** the page asks travellers to tell you early and makes no waiting promise. Please confirm your policy if you want it stated.
3. **Port drop-off point:** no confirmed drop-off area at the cruise terminal is named.
4. **Shared template claim:** `components/sections/HowItWorks.tsx` ("Your professional driver arrives on time … door-to-door, stress-free") is still used by other point-transfer pages and elsewhere. Correcting it is a site-wide change that needs your approval.
5. **`/jeddah/hotels-to-jeddah-islamic-port`** and **`/jeddah/jeddah-islamic-port-to-hotels`:** not reviewed (10–25 km / 20–40 min, unverified).
6. **Arabic counterpart:** not edited.

## Git status

Uncommitted, together with the work from reports 72–75.
- **New:** `data/jeddah-airport-to-port.ts`, `components/point-transfer-v2/JeddahAirportPortView.tsx`, this report.
- **Modified for this task:** `app/(main)/[city]/[route]/page.tsx`, `data/point-transfer-v2/jeddah.ts` (this entry only), `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
