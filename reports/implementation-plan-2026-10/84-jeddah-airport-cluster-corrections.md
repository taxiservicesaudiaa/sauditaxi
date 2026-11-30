# 84 — Jeddah Airport cluster corrections (local only)

Reviewed 30 Nov 2026. These are corrections only: the Jeddah Airport page was not rebuilt, and no page or URL was created or deleted. No Arabic files, blog posts, the CRM or the quote form were touched. Nothing has been committed, pushed or deployed, and no indexing requests were sent.

## 1. Jeddah Airport page — Hajj wording
Only the Hajj card in the "Hajj and Umrah arrivals" section changed (`data/jeddah-airport-page.ts`, `season.hajj`):

> "Yes, we take private transfer bookings during the Hajj weeks, subject to availability. Arrivals and roads are at their busiest then, and travel follows the Hajj access rules and official restrictions in place at the time. Please make sure you have the permits and documents you need; we don't issue Hajj permits, can't guarantee access to restricted areas and aren't an official Hajj transport provider."

The file header records the owner's confirmation. No other content on the page changed.

## 2. The four JED route pages
**How they render:** these pages use the shared airport-route template. Unless a page overrides them, its arrival and booking steps say:
- "Flight tracking begins";
- "Your driver meets you in arrivals";
- "Your driver waits in the arrivals area, tracking your flight";
- "luggage assistance".

**The fix:** a new `jedArrivalOverrides(city)` helper in `data/airport-route-content.ts`, modelled on the existing Riyadh Airport (RUH) override. It sets the arrival and booking steps to:
1. Check your terminal with the airline.
2. Share your details.
3. The pickup point is confirmed individually.
4. A direct transfer, as set out in the confirmed quotation.

Booking is made on confirmation. Only the four JED routes use it; Dammam, Riyadh, Madinah and the other airports are unchanged.

Each route's content entry (intro, road journey, destination, vehicle, checklist and FAQs) was rewritten without the flight-tracking, arrivals-meeting, name-board, luggage-help, fixed-price and "rest stops built in" promises. Each route record in `data/routes.ts` got new distance, duration, meta, intro and notes. The `from`, `to`, category and city order were kept, so the Arabic pages render as before.

| Route | Before | After | Source |
|---|---|---|---|
| Jeddah Airport → Jeddah | 25 km, 25–35 min | 20–30 km, 25–40 min | Task 83 routing from T1: Tahlia 19.9–23.7 km, Al-Balad 24.5–28.5 km, North Corniche 19.3–23.9 km; 26–42 min |
| Jeddah Airport → Madinah | ~420 km, 4 hours | 400 km, 4–4½ hours | Task 83: 397.4–398.8 km |
| Jeddah Airport → Yanbu | 330 km, 3 hours 15 min | 325 km, 3½–4 hours | Task 83: 323.6–324.8 km |
| Jeddah Airport → Riyadh | 950 km, 9 hours | 950 km, 9–10½ hours | Re-routed 30 Nov from T1: 948.7–955.0 km to central Riyadh, 9.1–10.6 h free-flow |

**Consistency checked:**
- **Meta:** titles and descriptions no longer say "fixed price", "24/7", "reliable and on time" or "professional driver".
- **Page text:** the facts boxes and the pure-driving value both use the record duration.
- **FAQs:** they use the same figures, and every FAQ in the schema appears word-for-word on the page.
- **Route cards:** other pages' related-route cards now show the new figures. Those are the other airport routes in the build diff below.

## 3. `/airport-transfers` overview
I corrected `data/service-pages-v2/airport-transfers.ts` (29 targeted edits) and its meta description in `app/(main)/airport-transfers/page.tsx`. Changes:
- **Claims removed:**
  - "A specific driver is already waiting when you land";
  - meet-and-greet;
  - "driver already assigned";
  - "local meeting points";
  - Riyadh "corporate travel accounts" and "all five terminals";
  - "Hajj Terminal and Terminal 1";
  - Riyadh "flight tracking on arrival";
  - Madinah "Meet-and-greet";
  - "fixed, all-in price";
  - "specific driver is scheduled … no prepayment required";
  - "waits in arrivals with a name board";
  - "We track your flight number";
  - "plan around a delay automatically";
  - "We treat your requested time as firm";
  - "Collected from the arrivals hall";
  - "a fixed price … no prepayment required";
  - "confirm a specific driver and a fixed price".
- **New general wording:**
  - pickup arrangements differ by airport and are confirmed individually;
  - "At Dammam and Madinah airports, for example, we follow your flight; elsewhere, tell us if your flight changes" (both owner-confirmed);
  - Madinah "where we follow your flight".
- **Route cards and links:**
  - JED→Makkah now 90–100 km / 1¼–1½ h, linking `/makkah/jeddah-airport-to-makkah-umrah` (it used to link the Jeddah *city* route).
  - JED→Madinah now 400 km / 4–4½ h, linking `/routes/jeddah-airport-to-madinah`.
  - JED→Taif now 180–190 km / 2¼–2½ h, linking `/routes/jeddah-airport-to-taif`.
  - The card intro no longer claims the figures are identical to each route page.

All other sections, links and the URL are kept.

## 4. `/cities/jeddah`
The "Terminals at King Abdulaziz International Airport" fact block now reads:
- Terminal 1;
- Terminal 4, the former South Terminal (opened September 2026);
- Hajj and Umrah Terminal;
- North Terminal, with airlines moving to other terminals during 2026;
- Check your terminal with your airline and include it when you book.

No airline-to-terminal mapping is published. The sources are the same as Task 83: Saudi Gazette and Wego, Sep–Oct 2026.

**How it's scoped:** the list lives in `JED_TERMINALS` (`data/jeddah-airport-page.ts`) and is used only by the English hub, through `app/(main)/cities/[city]/page.tsx`. I first changed `airports.ts`, but the build showed that the **Arabic** Jeddah and Makkah hotel hubs display the same English list. I reverted that line so those Arabic pages stay identical. No other part of the hub was changed.

## 5. Files changed (this task)
| File | Why |
|---|---|
| `data/jeddah-airport-page.ts` | Hajj card wording; `JED_TERMINALS`; header note |
| `data/airport-route-content.ts` | `jedArrivalOverrides`; four JED entries rewritten |
| `data/routes.ts` | Four JED route records (figures, meta, intro, notes) |
| `data/service-pages-v2/airport-transfers.ts` | Overview claims, figures and links |
| `app/(main)/airport-transfers/page.tsx` | Meta description |
| `app/(main)/cities/[city]/page.tsx` | Jeddah hub uses `JED_TERMINALS` (one line plus import) |
| `data/airports.ts` | Jeddah `about` text (not rendered anywhere; meet-and-greet and luggage removed); a comment above `terminals` (list unchanged) |

## 6. QA
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. The production build generated all 906 pages.
- **Changed pages:** the build diff against the Task 83 snapshot shows 18 changed pages, none Arabic:
  - the four JED routes (title, meta, schema, body);
  - `/airport-transfers` (meta, schema, body);
  - `/cities/jeddah` (terminals);
  - the Jeddah Airport page (Hajj card);
  - 11 airport-route pages whose related-route cards show the corrected JED figures: `abha-airport-to-jeddah`, `abha-airport-to-riyadh`, `alula-airport-to-madinah`, `alula-airport-to-riyadh`, `dammam-airport-to-riyadh`, `jeddah-airport-to-taif`, `madinah-airport-to-madinah`, `madinah-airport-to-riyadh`, `riyadh-airport-to-madinah`, `riyadh-airport-to-riyadh`, `taif-airport-to-madinah`.
- **Per page:** all seven affected pages have one H1, the correct canonical, en/ar hreflang, `index, follow`, no geo tags and a sitemap entry. None has missing internal links. Every FAQ in the schema appears verbatim on the page.
- **Claim scan:** clean apart from the template's own "not a door-to-door guarantee" and the Hajj line "can't guarantee access".
- **Arabic:** `git status` shows no Arabic file changed, and no Arabic page changed in the build diff.

## 7. Remaining contradictions (not changed)
- **Arabic versions of the four JED routes:** they still show their own figures and copy (for example "حوالي 420 كم", "330 كم"), because Arabic files are out of scope.
- **The Arabic Jeddah and Makkah hotel hubs:** they still list "Terminal 1 (North) / Hajj Terminal / Domestic terminal", taken from `airports.ts`.
- **`/routes/jeddah-airport-to-taif`:** the record says 185–190 km, about 2.5 hours. The Jeddah Airport page says 180–185 km, about 2¼ hours (routing: 180.9–185.4 km). Not in this task's list.
- **`/cities/jeddah`:** the shared copy still has "professional driver", "Your professional driver arrives on time", and "rest stops" on a cross-border route card.
- **Other airports' routes:** the shared airport-route default steps still promise flight tracking, an arrivals meeting and luggage help for every airport route without an override. That includes Taif, Abha and AlUla, and Madinah, where flight tracking is confirmed but name boards are not.
- **JED departure routes** (`data/city-airport-route-content.ts`): they still reference the "Hajj Terminal or Terminal 1".
- **Jeddah data:** `data/cities.ts` Jeddah `highlights` ("Hajj Terminal and Terminal 1 pickups") and `data/city-guides.ts` still mention the Hajj Terminal.
