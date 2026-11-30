# 79 — Madinah city hub rebuild, `/cities/madinah` (local only)

The brief was labelled "Task 77"; it is filed as report 79. Reviewed 27 Nov 2026. Nothing committed, pushed or deployed. No Arabic files, blog posts or CMS content edited. No forms submitted.

## Audit and positioning

**Before:**
- The page was an **airport-to-hotel layout** (`MadinahAirportHubView` + `data/madinah-airport-hub.ts`).
- H1 "Madinah Airport Transfers to Hotels & City"; title "Madinah Airport to Hotel Transfers | Private MED Taxi"; breadcrumb Home › Airport Transfers › Madinah Airport Transfers.
- It had a 10-hotel directory, a pickup checklist, a pilgrims section, related links and curated guides.

**Now:** a **Madinah city guide and navigation hub**. It introduces the city, the Prophet's Mosque and Central Area, the important places, Ziyarat, the airport (briefly), hotel areas (keeping the hotel directory), getting around, Umrah and Hajj visitors, and intercity routes. It links to the specialist pages rather than repeating them:
- `/airport-transfer/madinah-airport`: airport intent;
- `/taxi-service/madinah`: local transfers;
- `/ziyarat-taxi-service`: Ziyarat service (there is no Madinah-only Ziyarat service page; the four Madinah site pages are linked individually);
- `/umrah-taxi-service`, `/hajj-transport-service`;
- route pages.

The old data file and view are **kept in the repo, unchanged**; they are simply no longer rendered.

## Files

| File | Change |
|---|---|
| `data/madinah-city-hub.ts` | **New.** Copy, facts, photos, routes, guides, 12 FAQs |
| `components/city-hub/MadinahCityHubView.tsx` | **New.** Hub layout |
| `app/(main)/cities/[city]/page.tsx` | Madinah metadata and render branch now use the new hub; imports switched from the old airport hub. Riyadh, Jeddah, Makkah and Dammam unchanged |
| `data/photo-credits.ts` | "Private Transfers in Madinah" group |
| `public/images/madinah/` | **New.** 5 WebP photos |

Not changed: `data/madinah-airport-hub.ts`, `MadinahAirportHubView.tsx`, `data/hotels.ts`, blog posts, Arabic files, shared components.

## Final page architecture

1. **Hero.** The Prophet's Mosque courtyard, breadcrumbs (Home › City Transfers › Madinah), H1 "Private Transfers in Madinah | Explore the City and Beyond" (as suggested), intro, Get a Madinah Quote and Explore Madinah, and a facts strip (Al-Masjid an-Nabawi, MED, airport to Haram ≈17–18 km / 20–25 min, Dhul Hulaifah).
2. **On-this-page navigation** (8 anchors).
3. **The story of Madinah.** The Hijrah and the first community; the Prophet's Mosque; the Central Area; sites to the south, north-west and north; modern access (MED, the Haramain railway, roads).
4. **Al-Masjid an-Nabawi and the Central Area.** Aerial photo; why pilgrims stay there; pickup and drop-off near the Haram confirmed individually (restrictions at prayer times; mention your gate). No gate, parking or access promises.
5. **Important places to visit.**
   - 4 photo cards: the Prophet's Mosque; Quba (about 5 km south; links to its transfer page); Mount Uhud (north; link); Masjid al-Qiblatain (north-west; link).
   - 3 text cards: the Seven Mosques (link), Masjid al-Ghamamah, and Al-Baqi (text only, out of respect).
   - Note: visiting times and rules are set by each site.
6. **Madinah Ziyarat.** What Ziyarat means; request your places and timings; arrangements confirmed in the quotation; no guide or admission included. CTA to `/ziyarat-taxi-service`.
7. **Arriving in Madinah.** MED, 17–18 km / 20–25 min to the Haram; for MED arrivals "we track your flight" (owner-confirmed for MED); the meeting point is confirmed before travel. Links: the MED page, airport → city, train station → Prophet's Mosque.
8. **Hotels and accommodation.** Three area cards (Central Area, edge of the Central Area, Quba Road and outer districts), plus the **preserved 10-hotel directory** (area, stars, approximate distance and time from MED from `data/hotels.ts`, quote links).
9. **Getting around Madinah.** Five journey types, including older or less mobile travellers ("tell us … we will advise", with no accessibility guarantee); link to `/taxi-service/madinah`.
10. **Madinah for Umrah and Hajj visitors.** Arriving, Ziyarat, Madinah to Makkah, Dhul Hulaifah (about 14 km from the Haram, a stop on request), groups. Links: Umrah, Hajj, the miqat guide.
11. **Madinah to other Saudi cities.** 9 route cards (Makkah, Jeddah, Jeddah Airport, Riyadh, AlUla, Yanbu, Tabuk, Hail, Taif) with no figures, plus "Arriving via Jeddah Airport? Jeddah Airport to Madinah".
12. **Vehicle options.** The six classes from `data/vehicles.ts`, and the child-seat wording.
13. **How to arrange a Madinah transfer** (4 steps) and the shared QuoteForm (pickup "Madinah"; the message suggests Ziyarat places and a Dhul Hulaifah stop).
14. **Guides for visiting Madinah.** The same 6 owner-curated published guides as before (the driver-pickup guide stays excluded).
15. **FAQs** (12, covering every topic in the brief).
16. **Final CTA:** "Plan Your Visit to Madinah", with Get a Madinah Quote, Madinah Airport Transfers and Ziyarat Service.

## Research and sources

| Fact | Source | Confidence |
|---|---|---|
| Quba Mosque described as the first mosque in Islam; south of the Haram | VisitSaudi (Quba Mosque); Wikipedia; existing Quba page (~5 km) | High |
| Masjid al-Qiblatain associated with the change of qibla | Wikipedia; Saudipedia | High |
| Mount Uhud, north of the city, the Battle of Uhud; martyrs' graves at its foot | Wikipedia "Mount Uhud" | High |
| The Seven Mosques, associated with the Battle of the Trench | Wikipedia "The Seven Mosques"; Saudipedia | High (dates vary 626/627, so none stated) |
| Masjid al-Ghamamah near the Prophet's Mosque, associated with the prayer for rain | Saudipedia; Arab News | High |
| Al-Baqi beside the Prophet's Mosque | Wikipedia "Al-Baqi Cemetery" | High |
| Dhul Hulaifah (Abyar Ali): the miqat from Madinah, about 14 km from the Haram | Previous hub copy; miqat guide | Medium (figure carried over) |
| MED → Haram hotels 17–18 km, 20–25 min | Routing 20 Nov 2026 (previous hub) | High |
| MED flight tracking offered; name boards not offered | Owner-confirmed rules recorded in `madinah-airport-hub.ts` | Owner |

Not stated: opening hours, visiting rules, distances to Uhud, Qiblatain and Ghamamah (the existing pages hold them), hotel partnerships, prices.

## Images

| File | Subject | Author | Licence |
|---|---|---|---|
| `prophets-mosque-plaza.webp` | Courtyard of Al-Masjid an-Nabawi (hero) | Wurzelgnohm | CC0 |
| `prophets-mosque-aerial.webp` | The Prophet's Mosque and Central Area | Konevi | CC0 |
| `quba-mosque.webp` | Quba Mosque | Tevfik Teker | CC BY 3.0 |
| `mount-uhud.webp` | Mount Uhud | Bintladen | CC BY-SA 4.0 |
| `masjid-al-qiblatain.webp` | Masjid al-Qiblatain | CR Guru PK | CC BY-SA 4.0 |

- All are from Wikimedia Commons and listed on `/image-credits` under "Private Transfers in Madinah".
- No AI imagery. No interior photos of the Rawdah or of graves.
- The unlicensed `/images/ziyarat/*` files were not used.

## Metadata and schema

- **Title:** "Private Transfers in Madinah | Prophet's Mosque, Ziyarat & Hotels". This differs from the MED page ("Private Madinah Airport Transfer (MED) …") and the Ziyarat page.
- **Meta description:** "Private transfers in Madinah for pilgrims and visitors: the Prophet's Mosque and Central Area, Quba, Uhud and Qiblatain, hotels near the Haram, and journeys to Makkah, Jeddah and beyond. Get a quotation."
- **Owner request (27 Nov 2026):** the word "guide" was removed wherever the page describes itself (title, meta description, breadcrumb "Madinah", hero intro, image-credits label). It remains only for real blog guides ("Guides for visiting Madinah", "Miqat locations guide") and in "no guide or admission is included" (meaning a tour guide).
- **Indexing tags:** OG image is the hero; canonical `/cities/madinah`; hreflang en plus the existing Arabic URL; `index, follow`; in the sitemap; no geo meta.
- **JSON-LD:**
  - **BreadcrumbList**;
  - **WebPage** with `about` **City Madinah** (alternateName Medina, sameAs Wikipedia, in Saudi Arabia) and `mentions`:
    - Mosque × 3 (Al-Masjid an-Nabawi, Quba, Qiblatain);
    - Mountain Mount Uhud;
    - Place The Seven Mosques;
    - Place Dhul Hulaifah (Abyar Ali) — no `sameAs`, because the Wikipedia title tried returned 404;
    - **Airport** MED (OEMA);
  - **ItemList** of the 9 intercity route pages shown;
  - **FAQPage**, 12 questions matching the visible text exactly.
- All `sameAs` URLs return 200.
- Removed for this page: the old "Madinah Airport Transfers" Service node (airport intent belongs to the MED page).

## Internal links

40 unique, all checked against the build; 0 missing:
- 4 Madinah site pages (Quba, Uhud, Qiblatain, Seven Mosques);
- `/ziyarat-taxi-service`, `/umrah-taxi-service`, `/hajj-transport-service`;
- `/airport-transfer/madinah-airport`, `/routes/madinah-airport-to-madinah`, `/madinah/madinah-train-station-to-prophets-mosque`;
- `/taxi-service/madinah`;
- 9 intercity routes plus `/routes/jeddah-airport-to-madinah`;
- 10 hotel quote links;
- 6 guides plus the miqat guide;
- `/city-transfers`, `/`.

## Technical results

| Check | Result |
|---|---|
| TypeScript | 0 errors (two type errors during wiring, fixed) |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-78 build | **2 pages only**: `/cities/madinah` and `/image-credits` |
| Headings | One H1; 14 H2s; H3s on cards |
| Content | About 2,190 words, server-rendered |
| Images | 6, all with alt text |
| Claims scan | Only "track your flight" (owner-confirmed for MED, intentional). 0 hits for fixed, 24/7, name board, free or included waiting, luggage help, professional driver, on time, partner, guided, admission, meet and greet |
| Form | Shared QuoteForm and `/api/leads` unchanged; an empty POST returned 400 "Validation failed." |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the hotel table scrolls in its own container) |

Screenshots were reviewed locally; they are not stored in the repo.

## Unresolved questions

1. **Free waiting at MED** is recorded as owner-confirmed with no stated allowance. The hub doesn't mention it; it is left to the MED page.
2. **Dhul Hulaifah distance** ("about 14 km from the Haram") is carried over from the previous hub copy; worth a routing check.
3. **Arabic alternate** (`/ar/نقل-فنادق-المدينة`, "Madinah hotel transfers") still has the old hotel-transfer intent and no longer mirrors the English page.
4. **`/taxi-service/madinah`** still contains the "tracks your flight and meets you in the arrivals hall with a name board" wording (name boards are not offered at MED; see report 69).
5. **Madinah site pages** (Quba, Uhud, Qiblatain, Seven Mosques) show "1–2 hrs with waiting" durations and weren't reviewed in this task.
6. **`data/madinah-airport-hub.ts`** and `MadinahAirportHubView.tsx` are now unused. Delete them in a later clean-up if you agree.

## Git status

Uncommitted, together with the work from reports 72–78.
- **New:** `data/madinah-city-hub.ts`, `components/city-hub/MadinahCityHubView.tsx`, `public/images/madinah/`, this report.
- **Modified for this task:** `app/(main)/cities/[city]/page.tsx`, `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
