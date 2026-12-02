# 102 — Riyadh cluster audit: coverage, content quality and indexing

Date: 2 December 2026 · Read-only analysis; no website changes · Page-by-page data: `102-riyadh-cluster-pages.csv`

## How this was checked

**Pages.** I took every English page whose URL mentions Riyadh, RUH or Diriyah from the current production build (the same code as the live site after `a8f9a68`). To these I added the national service and border hubs that serve Riyadh travellers.

**For each page I measured:**

- the template it uses (dedicated rebuilt design, or the old shared template);
- word count of the main content;
- number of FAQs;
- internal links;
- service claims that contradict your rules: fixed price, toll handled, meet-and-greet, name board, flight tracking, free waiting, luggage help, no deposit, overnight, "professional driver" or "on time";
- whether it is on the 1 December "Crawled – currently not indexed" list;
- its Search Console figures from May to August.

**Claims were checked in context.** For example, "we can't guarantee" and "no overnight stays" were not counted as claims.

**Excluded, as you asked:** 16 Riyadh blog posts. The 17 Riyadh distance pages are listed but not graded, because they are a separate page type.

**Grades, from the traveller's point of view.** Does the page tell me what I need to plan and book this trip, accurately?

- **A, built well:** the page is accurate and specific, and makes no promises we haven't confirmed.
- **B, small fixes:** the page is good, but one rule breach or gap needs a quick edit.
- **C, needs a rebuild:** the page is on the old template, makes promises we haven't confirmed, or has wrong or conflicting figures.
- **D, thin or duplicate:** the page has too little useful content, or another page has the same intent.

## 1. What the Riyadh cluster covers

| Service | Riyadh pages | Grades |
|---|---|---|
| Within Riyadh (city hub and Riyadh taxi) | `/cities/riyadh`, `/taxi-service/riyadh` | A 1, B 1 |
| Riyadh airport (RUH) hub | `/airport-transfer/riyadh-airport` | A 1 |
| Airport → hotel / hotel → airport | `/routes/riyadh-airport-to-riyadh`, `/routes/riyadh-to-riyadh-airport`, plus the hotel table on `/cities/riyadh` (the 19 individual hotel pages already redirect there) | C 2 |
| Business transfers | `/riyadh/king-khalid-airport-to-kafd`, `/riyadh/king-khalid-airport-to-ricec-exhibition-center` | C 2 |
| Within the city and day trips | Riyadh ⇄ Diriyah (3 pages), Riyadh ⇄ Al-Kharj (2 pages) | D 5 |
| Intercity from Riyadh | 15 pages | A 6, B 2, C 7 |
| Intercity to Riyadh | 15 pages | A 3, B 4, C 8 |
| Airport ⇄ other cities | 7 pages (RUH → Jeddah, Makkah, Madinah; DMM, JED, MED, AlUla and Abha airports → Riyadh) | A 3, B 1, C 3 |
| Umrah (Riyadh ⇄ Makkah) | `/routes/riyadh-to-makkah`, `/routes/riyadh-airport-to-makkah`, `/routes/makkah-to-riyadh` (plus Riyadh → Madinah for the Prophet's Mosque, graded under intercity) | B 3 |
| Cross-border | Riyadh ⇄ Bahrain, Doha, Dubai, Abu Dhabi, Kuwait City (10 pages) | B 1, C 9 |
| To the border | Riyadh → Qatar border (Salwa), Riyadh ⇄ Al Batha border (3 pages) | C 3 |
| Border hubs | UAE, Qatar, Jordan, Bahrain causeway, Kuwait | A 3, B 1, C 1 |
| National service hubs | Umrah, Hajj, Ziyarat, hotel transfers, airport, intercity, city and border transfers | B 3, C 5 |
| Distance pages | 17 Riyadh distance pages | not graded |

**Totals for the 65 Riyadh service pages** (excluding border hubs, national hubs and distance pages):

| Grade | Pages |
|---|---|
| A, built well | **14** |
| B, small fixes | **12** |
| C, rebuild needed | **34** |
| D, thin or duplicate | **5** |

### Services you asked about that have no Riyadh page

These are gaps to consider. Each new page needs your approval.

| Service | Today | Note |
|---|---|---|
| Hajj from Riyadh | Only the national Hajj hub | Riyadh → Makkah covers the road; nothing is Hajj-season specific |
| Ziyarat | The hub covers Makkah and Madinah only | Ziyarat is a Makkah/Madinah service. Riyadh's equivalent is heritage visits (Diriyah, Masmak), and the Diriyah pages are thin. |
| General business / corporate / hourly driver in Riyadh | Only the two event pages (KAFD, RICEC) | Competitors rank with "hourly driver" and "car with driver Riyadh". This needs your confirmation that you offer hourly hire. |
| Riyadh ⇄ Jordan (Amman) | None; the Jordan border hub only | Riyadh → Al Haditha is not covered |
| Riyadh day trips (Edge of the World, Tuwaiq) | One blog post only | |

## 2. Graded page lists

### A: built well (14)

These have accurate measured figures, the road and its stops, a vehicle guide, a booking explanation, a return link, honest pricing wording and a dedicated design.

- **Within Riyadh:**
  - `/taxi-service/riyadh`
  - `/airport-transfer/riyadh-airport`
- **Intercity from Riyadh:**
  - `/routes/riyadh-to-madinah`
  - `/routes/riyadh-to-tabuk`
  - `/routes/riyadh-to-qassim`
  - `/routes/riyadh-to-abha`
  - `/routes/riyadh-to-neom`
  - `/routes/riyadh-to-yanbu`
- **Intercity to Riyadh:**
  - `/routes/jubail-to-riyadh`
  - `/routes/qassim-to-riyadh`
  - `/routes/abha-to-riyadh`
- **Airport ⇄ other cities:**
  - `/routes/riyadh-airport-to-jeddah`
  - `/routes/jeddah-airport-to-riyadh`
  - `/routes/abha-airport-to-riyadh`

Border hubs graded A: UAE, Qatar, Jordan.

### B: good, but needs a small fix (12)

| Page | Fix |
|---|---|
| `/routes/riyadh-to-hail` | Still says "ask about stopping overnight in Qassim; you arrange the hotel". This breaks your no-overnight rule. |
| `/routes/dammam-airport-to-riyadh` | Says "free waiting time is included" and "your driver helps with luggage" at DMM. Your 21 November rule: neither is advertised at DMM. |
| `/routes/dammam-to-riyadh` | Same free-waiting wording at DMM, and an FAQ about tolls |
| `/cities/riyadh` | H1 "Riyadh City Guide: …" breaks the house rule that pages don't call themselves a guide |
| `/routes/riyadh-to-bahrain` | Built before your 1 December answers. Add 24/7 and your toll sentence. |
| `/routes/riyadh-to-makkah`, `/routes/riyadh-airport-to-makkah`, `/routes/makkah-to-riyadh` | Accurate (distance, ihram at Qarn al-Manazil, car versus flying to Jeddah) but short: 420–490 words. Riyadh → Makkah is the cluster's most valuable Umrah search. It needs vehicles, family and group detail, arriving near the Haram, and the return. |
| `/routes/riyadh-to-jizan`, `/routes/jizan-to-riyadh` | Accurate but short (about 600 words) |
| `/routes/tabuk-to-riyadh`, `/routes/neom-to-riyadh` | The text was corrected, but they still use the old shared template |

Border hub graded B: Bahrain causeway (add Eastern Province and in-Bahrain service, 24/7 and the toll sentence).

### C: needs a rebuild (34)

The traveller gets template boilerplate, promises you haven't confirmed, and in several cases wrong or conflicting numbers.

| Group | Pages | Main problems |
|---|---|---|
| Riyadh airport ⇄ hotel | `riyadh-airport-to-riyadh`, `riyadh-to-riyadh-airport` | Old template; "luggage assistance" at RUH (not confirmed); same intent as the RUH hub |
| Business | `king-khalid-airport-to-kafd`, `king-khalid-airport-to-ricec-exhibition-center` | Meet-and-greet, name board and flight tracking at RUH (all unconfirmed); "professional driver", "on time" |
| Intercity from Riyadh | `riyadh-to-dammam`, `riyadh-to-khobar`*, `riyadh-to-jubail`, `riyadh-to-hofuf`*, `riyadh-to-taif`*, `riyadh-to-jeddah`, `riyadh-to-alula` | Fixed price, "toll", "no deposit". Riyadh → Jeddah says 1,035–1,045 km while Jeddah → Riyadh says 950 km and RUH → Jeddah 980–1,000 km. |
| Intercity to Riyadh | `hail-to-riyadh`, `hofuf-to-riyadh`*, `khobar-to-riyadh`, `madinah-to-riyadh`, `taif-to-riyadh`, `yanbu-to-riyadh`, `jeddah-to-riyadh`, `alula-to-riyadh` | Fixed price, toll, no deposit, flight tracking, overnight. Madinah → Riyadh says ~850 km against a verified 825–830 km. |
| Airport ⇄ other cities | `riyadh-airport-to-madinah`, `madinah-airport-to-riyadh`, `alula-airport-to-riyadh` | 850 km (vs 825–830); luggage help; flight tracking at AlUla (unconfirmed) |
| Cross-border | `bahrain-to-riyadh`; `riyadh-to-doha`, `doha-to-riyadh`*; `riyadh-to-dubai`*, `dubai-to-riyadh`*; `riyadh-to-abu-dhabi`*, `abu-dhabi-to-riyadh`; `riyadh-to-kuwait-city`, `kuwait-city-to-riyadh` | Fixed price; "we handle" toll and paperwork. Riyadh → Kuwait City says ~650 km while the reverse page says ~500 km. Abu Dhabi is shown as 880–900 km but 10–10.5 h, while the further Dubai is 950–1,000 km and 9–10 h. |
| To the border | `riyadh-to-qatar-border`*, `riyadh-to-al-batha-border`*, `al-batha-border-to-riyadh`* | Fixed price, "we handle"; ~530 km in 7–7.5 h needs verifying |

\* = on the "crawled – currently not indexed" list.

Also graded C (national hubs and border, not Riyadh-specific): hotel transfers, airport transfers, intercity transfers, city transfers and the border-transfers hub (fixed price, meet-and-greet, flight tracking, no prepayment, overnight), plus the Kuwait border hub.

**Bahrain → Riyadh** is the easiest cross-border rebuild, because you have now confirmed the service (one car, both directions, 24/7, toll sentence). **Qatar, UAE and Kuwait** pages need your confirmation of how each crossing works before they change (recovery condition 12).

### D: thin or duplicate (5)

| Page | Problem |
|---|---|
| `/routes/riyadh-to-diriyah` | About 470 words, old template |
| `/riyadh/riyadh-to-diriyah-transfers` | Same intent as the page above; meet-and-greet, "on time" |
| `/routes/diriyah-to-riyadh` | About 430 words |
| `/routes/riyadh-to-al-kharj` | About 430 words; "fixed rate", "professional driver" |
| `/routes/al-kharj-to-riyadh` | About 400 words |

Under your rules there are no redirects or merges, so the Diriyah pair needs **distinct purposes**:

- `/riyadh/riyadh-to-diriyah-transfers`: a visit to At-Turaif and Bujairi Terrace, with a return and waiting.
- `/routes/riyadh-to-diriyah`: a one-way transfer between the city and Diriyah addresses.

## 3. How useful the content is for a traveller

| What a traveller needs | Rebuilt pages (A/B) | Old-template pages (C/D) |
|---|---|---|
| Distance and driving time they can trust | Measured with two route planners; driving time kept separate from the whole journey | Often rounded or wrong; the two directions of a route disagree |
| The road, the towns and where to stop | Stage by stage, with highway numbers and maps on the long routes | One generic "Highway journey" line |
| Documents for border crossings | Official sources, residents' Iqama and exit/re-entry, customs | Generic, and "we handle" the toll and paperwork |
| Which vehicle fits my group | Fleet table, picker by group size, child-seat sentence | Fleet list only |
| How the price works | Quotation-based and honest | "Fixed price", "all-inclusive", "no deposit" (not confirmed) |
| Airport meeting, flight tracking, waiting | Only what you confirmed per airport | Meet-and-greet, name board, flight tracking, free waiting at RUH and others (not confirmed) |
| Answers ready to quote (FAQ, quick answers) | 10–15 FAQs written for the page | 1–12 FAQs, many repeated across pages |
| Links to the next step (return trip, related routes, city pages) | Chosen by hand, 8–13 per page | Automatic related-route cards |

Word counts are similar: rebuilt pages (A/B) average about 1,370 words, old-template pages (C/D) about 1,140. The difference is in the content. On rebuilt pages it is specific to the route and checked. On old-template pages much of it is repeated template text ("Pickup locations: Airport, Hotel, Home address…") and claims you haven't confirmed.

## 4. Riyadh pages on the "Crawled – currently not indexed" list (1 December export)

**44 Riyadh URLs** are on the list:

| Type | Count | Action |
|---|---|---|
| Blog posts | 5 | Skipped, as you asked |
| Old individual hotel ⇄ airport pages (`/riyadh/<hotel>-to-king-khalid-airport` and reverse) | 19 | **None needed.** They already 301-redirect to `/cities/riyadh#hotels` (set up before this plan); Google crawled them before the redirect and will drop them. |
| Arabic pages (Hofuf → Riyadh, Riyadh → Tabuk, Hail → Riyadh) | 3 | Not touched (Arabic is out of scope) |
| **English service pages** | **21** | See below |

### Already rebuilt: 10

- `/cities/riyadh`
- `/taxi-service/riyadh`
- `/routes/riyadh-to-madinah`
- `/routes/riyadh-to-makkah`
- `/routes/makkah-to-riyadh`
- `/routes/riyadh-to-tabuk`
- `/routes/riyadh-to-yanbu`
- `/routes/jubail-to-riyadh`
- `/routes/riyadh-airport-to-jeddah`
- `/routes/riyadh-to-bahrain`

Google last crawled them between 18 July and 3 November, before or around their rebuilds, so it judged the old versions. They should go into the indexing-request schedule now that they're live.

### Not rebuilt yet: 11

| Can be rebuilt now (domestic) | Need your country confirmation first |
|---|---|
| `/routes/riyadh-to-khobar` | `/routes/riyadh-to-qatar-border` |
| `/routes/riyadh-to-hofuf` | `/routes/doha-to-riyadh` |
| `/routes/hofuf-to-riyadh` | `/routes/riyadh-to-dubai` |
| `/routes/riyadh-to-taif` | `/routes/dubai-to-riyadh` |
| | `/routes/riyadh-to-abu-dhabi` |
| | `/routes/riyadh-to-al-batha-border` |
| | `/routes/al-batha-border-to-riyadh` |

## 5. Suggested order of work (each step needs your approval)

1. **Quick fixes to good pages (B).** About a day of work, with no redesign:
   - Riyadh → Hail: remove the overnight wording.
   - Dammam Airport → Riyadh and Dammam → Riyadh: remove free waiting and luggage help.
   - `/cities/riyadh`: change the H1 away from "City Guide".
   - Riyadh → Bahrain and the causeway hub: add 24/7, the toll sentence and the wider Bahrain service.
2. **The four domestic pages that aren't indexed:** Riyadh → Khobar, Riyadh → Hofuf, Hofuf → Riyadh, Riyadh → Taif.
3. **The Riyadh ⇄ Eastern Province pages with the most impressions:**

   | Page | Impressions | Position |
   |---|---|---|
   | Dammam → Riyadh | 71 | 44 |
   | Khobar → Riyadh | 47 | — |
   | Riyadh → Jubail | 32 | — |
   | Riyadh → Dammam | 29 | 54 |
   | Hail → Riyadh | 25 | 8.8 |

4. **Riyadh airport and hotel:** RUH → Riyadh hotels, Riyadh hotels → RUH, KAFD, RICEC. These follow the RUH rules: no flight tracking, name boards or arrivals-hall promises; the meeting point is confirmed individually.
5. **Umrah from Riyadh:** expand Riyadh → Makkah (and the airport and reverse pages) into a full Umrah-traveller page.
6. **Cross-border:** Bahrain → Riyadh now. Qatar, UAE and Kuwait after you confirm how each works (pickups, drop-offs abroad, documents, fees).
7. **Thin pages:** give the Diriyah and Al-Kharj pages a distinct purpose and real content.
8. **Distance pages:** a separate pass. Their figures conflict with the rebuilt route pages (for example Riyadh → Bahrain says ~450 km against a verified 468–471 km), and some say "fixed price" or "overnight".

## 6. Questions for you

1. Do you offer **hourly hire / a driver for the day** in Riyadh (for business or events)? This would justify a Riyadh business page.
2. **Qatar, UAE and Kuwait:**
   - Does your car cross the border?
   - Do you pick up and drop off abroad?
   - How are tolls and permits described?
3. Do you want a **Riyadh Hajj-season** page, or is Riyadh → Makkah enough?
4. Do you want **Riyadh ⇄ Amman (Jordan)** covered?

## 7. Step 1 done: quick fixes to B pages (2 December 2026, local, not pushed)

| Page | Fix |
|---|---|
| `/routes/riyadh-to-hail` | "Night travel and splitting the trip … ask about stopping overnight in Qassim; you arrange the hotel" became "Night travel: evening and night departures can be requested … one continuous journey; accommodation isn't part of it". The FAQ "Is overnight travel available?" became "Can I travel at night?". (`data/riyadh-to-hail-route.ts`) |
| `/routes/dammam-airport-to-riyadh` | Free waiting and luggage help removed (owner DMM rule, 21 November); flight tracking kept. The shared DMM arrival template in `data/airport-route-content.ts` (`dmmArrivalOverrides`) is used by this page only. Two record bullets in `data/routes.ts` reworded: "We track your flight from the moment you book" and "Sedans, SUVs, vans and minibuses, chosen by passengers and luggage". |
| `/routes/dammam-to-riyadh` | The FAQ answer about DMM pickup no longer says "free waiting time is included". The toll FAQ was kept: it says charges are shown in the quotation. |
| `/cities/riyadh` | "City Guide" removed. Title: "Getting Around Riyadh \| Districts, Landmarks, Hotels & Transfers". H1: "Getting Around Riyadh: Districts, Landmarks and Private Transfers". Breadcrumb: "Riyadh". Meta and intro reworded. This stays distinct from `/taxi-service/riyadh` ("Private Transfers in Riyadh"). (`data/riyadh-city-hub.ts`) |
| `/routes/riyadh-to-bahrain` | Intro adds "We work 24/7". New FAQs: "Are the causeway toll and insurance included?" (owner sentence) and "Can I travel at night or early in the morning?". The return FAQ now confirms Bahrain → Riyadh is the same one-car service. FAQs: 14. |
| `/border-transfers/bahrain-causeway` | Every causeway transfer is now described as one car, in either direction, 24/7. Khobar → Bahrain added as a third service card (layout three across on desktop). Eastern Province and in-Bahrain pickups stated. Owner toll sentence in the services note and booking note. New FAQs: toll, "Can you pick me up in Bahrain?", "Do you operate at night?". The BAH FAQ is no longer limited to Bahrain Airport → Dammam. In `data/borders.ts`: `about`, one `notes` line and the meta description ("Private car across the King Fahd Causeway, same driver the whole way, 24/7: Khobar, Dammam or Riyadh to Bahrain and back. Toll and permits in your quote.", 153 characters). |

**Checks**

| Check | Result |
|---|---|
| tsc | Clean. |
| Lint | Baseline (10). |
| Build | 906/906 pages. **Diff vs the previous build: exactly these 6 pages.** No Arabic or other pages changed. |
| FAQ parity | Exact on all 6 pages, checked question by question on the older layouts. |
| "guide" | 0 self-references; the remaining hits on Riyadh → Hail are links to blog posts. |
| Screenshots | Causeway page and `/cities/riyadh` at 390 px and 1440 px: no overflow, no broken images. |

**Not part of this step** (content expansion, not a quick fix): the three Riyadh ⇄ Makkah Umrah pages, Riyadh ⇄ Jizan, and the Tabuk → Riyadh and NEOM → Riyadh template pages.
