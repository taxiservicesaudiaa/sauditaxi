# 80 — Makkah city hub rebuild, `/cities/makkah` (local only)

The brief was labelled "Task 78"; it is filed as report 80. Reviewed 29 Nov 2026. Nothing committed, pushed or deployed. No Arabic files, blog posts or CMS content edited. The Makkah Ziyarat page was not touched. No forms submitted.

**Owner feedback applied** (from report 79): the page does not describe itself as a "guide" — not in the title, meta description, H1, breadcrumb, intro or credits label. "Guide" appears only in real blog titles and in "No guide or admission is included" (meaning a tour guide).

## Audit and positioning

**Before:**
- `/cities/makkah` used the generic `HotelTransferHubView`: H1 "Makkah Airport Transfers", title "Makkah Hotel Transfers – Private Pickup from Jeddah Airport".
- Its meta description included "meet-and-greet", and the body said "with a professional driver".
- It had a 20-hotel table, shared VehicleOptions and HowItWorks sections ("Your professional driver arrives on time"), a RouteGrid, and generic or fallback FAQs (including "we track your flight … free waiting").

**Now:** the **Makkah city hub**, linking to the specialist pages rather than repeating them:
- Makkah Ziyarat: `/makkah/makkah-ziyarat-tour`;
- Makkah taxi: `/taxi-service/makkah`;
- Jeddah Airport: `/airport-transfer/jeddah-airport` and `/makkah/jeddah-airport-to-makkah-umrah` (Makkah has no airport of its own);
- Umrah and Hajj service pages;
- route pages.

## Files

| File | Change |
|---|---|
| `data/makkah-city-hub.ts` | **New.** Copy, facts, routing notes, photos, routes, reading list, 12 FAQs |
| `components/city-hub/MakkahCityHubView.tsx` | **New.** Hub layout |
| `app/(main)/cities/[city]/page.tsx` | Makkah metadata branch and render branch (breadcrumb, JSON-LD, hotel rows from `data/hotels.ts`, reading list from published blogs). Riyadh, Madinah, Jeddah and Dammam unchanged |
| `data/photo-credits.ts` | "Private Transfers in Makkah" group |
| `public/images/makkah/` | **New.** 5 WebP photos |

The old `HUB_META.makkah` entry (with "meet-and-greet") is no longer reached for Makkah; it was left in place. Not changed: `data/hotels.ts`, `lib/city-hub-facts.ts`, shared components, Arabic files, blogs.

## Final page architecture

1. **Hero.** Aerial photo of Al-Masjid al-Haram, breadcrumbs (Home › City Transfers › Makkah), H1 "Private Transfers in Makkah | Explore the Holy City" (as suggested), intro, Get a Makkah Quote and Explore Makkah, and a facts strip (Al-Masjid al-Haram, JED main airport, JED to the Haram ≈90–100 km by road, hotel districts).
2. **On-this-page navigation** (9 anchors).
3. **Understanding Makkah.** The Grand Mosque and the Kaaba; Umrah and Hajj; a city built around the Haram; Mina, Muzdalifah and Arafat; the mountains; how visitors arrive and organise their stay.
4. **Al-Masjid al-Haram and the central hotel district.**
   - Abraj Al-Bait and the Clock Tower beside the mosque, Jabal Omar to the west, Ajyad to the south, and the Central Area including the Ibrahim Al-Khalil Street area.
   - No private vehicles in the pedestrian area; roads busy or closed at prayer times; drop-off and pickup confirmed individually.
   - Abraj Al-Bait photo.
5. **Important places and landmarks**, each labelled as **heart of the city, landmark, visitor site, Umrah site or Hajj site**:
   - 4 photo cards: Haram and Kaaba (link: hotel to the Haram); Abraj Al-Bait; Jabal al-Nour and the Cave of Hira (≈9 km by road; link); Mina (≈13–17 km by road; link).
   - 4 text cards: Jabal Thawr (≈11–14 km; link); Masjid Aisha at Tan'im (≈6 km); Muzdalifah (link); Arafat (≈30–33 km; link).
   - Note: access rules are set by the authorities; Hajj sites are best visited outside the season.
6. **Makkah Ziyarat.** A short introduction; places and timings quoted; no guide or admission included. **Prominent CTA to the existing Ziyarat page**; Jabal al-Nour photo.
7. **Arriving in Makkah.** Three cards:
   - JED: ≈90–100 km, 1¼–1½ h; links to JED → Makkah and the JED page;
   - Taif Airport: ≈110 km; link;
   - rail and road: links to the Makkah station page and Madinah → Makkah.
   - Pickup arrangements confirmed individually.
8. **Hotels and accommodation areas.** Four district cards, plus the **preserved 20-hotel directory** in an expandable panel (open by default) so it doesn't dominate. Shows area, stars, approximate distance and time from JED (data unchanged), and quote links.
9. **Transportation around Makkah.** Six journey types (airport to hotel, hotel to hotel, city, Ziyarat, families and groups, older family members, with no accessibility guarantee); link to `/taxi-service/makkah`.
10. **Makkah for Umrah visitors.** Arriving; to your hotel; ihram and miqat (Dhul Hulaifah from Madinah, distinguished from Tan'im for those already in Makkah); Masjid Aisha; Makkah and Madinah; families and groups. Note: "general travel information, not religious guidance". Links: Umrah service, miqat article, Makkah → Madinah.
11. **Makkah during Hajj.** Mina, Muzdalifah and Arafat; access controlled by the authorities and pilgrims' transport organised through official arrangements; heavier traffic and closures; confirm rules and permits; "an ordinary private transfer may not be possible on every road or day". No claim of authorised Hajj transport. Mina photo; link to the Hajj transport service.
12. **Makkah to other Saudi destinations.** 11 route cards with unique descriptions and no figures (Jeddah, Jeddah Airport, Madinah, Taif, Riyadh, KAEC, Yanbu, AlUla, Abha, Dammam, Jeddah Islamic Port), plus a "Coming to Makkah" row (from Madinah, Taif, Riyadh, Jeddah).
13. **Vehicle options.** The six classes from `data/vehicles.ts`, and the child-seat wording.
14. **How to arrange a Makkah transfer** (4 steps) and the shared QuoteForm (pickup "Makkah").
15. **Helpful reading for your visit.** 6 existing published articles.
16. **FAQs** (12, covering the brief's topics).
17. **Final CTA:** "Plan Your Journey in Makkah", with Get a Makkah Quote, Makkah Ziyarat and Jeddah Airport to Makkah.

## Research and routing

OSRM and Valhalla; endpoints from Nominatim; Al-Masjid al-Haram at 21.4246, 39.8249.

| Route | OSRM | Valhalla | Published |
|---|---|---|---|
| JED Terminal 1 → Haram | 92.7 km, 71 min | 95.9 km, 75 min (free-flow) | ≈90–100 km, 1¼–1½ h |
| Taif Airport → Haram | 111 km, 86 min | 112 km, 88 min | ≈110 km |
| Haram → Masjid Aisha (Tan'im) | 6.0 km | 6.0 km | ≈6 km |
| Haram → Jabal al-Nour | 8.7 km | 8.7 km | ≈9 km by road |
| Haram → Jabal Thawr | 11.4 km | 14.3 km | ≈11–14 km |
| Haram → Mina | 13.3 km | 17.0 km | ≈13–17 km by road |
| Haram → Muzdalifah | 14.5 km | 16.0 km | — |
| Haram → Arafat (Jabal al-Rahmah) | 30.2 km | 32.5 km | ≈30–33 km |
| Prophet's Mosque → Dhul Hulaifah | 11.7 km | 16.2 km | (Madinah hub: about 14 km) |

**Hotel table:** 94–95 km and 84–86 min from JED (`data/hotels.ts`), consistent with the routing.

**Site facts** (significance and location) from the Wikipedia articles for the Great Mosque of Mecca, Kaaba, Abraj Al Bait, Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah and Mount Arafat, and from the existing site pages. Religious content is limited to widely documented significance; there are no rulings.

## Images

| File | Subject | Author | Licence |
|---|---|---|---|
| `grand-mosque-aerial.webp` | Al-Masjid al-Haram from above (hero) | Saudipics.com | CC BY-SA 4.0 |
| `abraj-al-bait.webp` | Abraj Al-Bait and the Clock Tower | King Eliot | CC BY-SA 4.0 |
| `grand-mosque-courtyard.webp` | The Kaaba and courtyard | مريم محمد الغلبان | CC0 |
| `jabal-al-nour.webp` | Jabal al-Nour | Kaliper1 | CC BY-SA 4.0 |
| `mina-tents.webp` | The tents of Mina | Mubeen Rahman | CC BY 3.0 |

- All are from Wikimedia Commons, listed on `/image-credits` under "Private Transfers in Makkah".
- No AI imagery.
- Arafat and Jabal Thawr use text cards: the only good Arafat photos show identifiable pilgrims' faces, and the only Thawr photo was poor quality.

## Metadata and schema

- **Title:** "Private Transfers in Makkah | Haram Hotels, Ziyarat, Umrah & Routes". This differs from the taxi page ("Makkah Taxi Service – Private Umrah & Ziyarat Transfers"), the Ziyarat page and the airport pages.
- **Meta description:** "Private transfers in Makkah for pilgrims and visitors: Jeddah Airport to your hotel near Al-Masjid al-Haram, journeys around the city and to Ziyarat sites, and onward to Madinah, Taif and beyond. Get a quotation."
- **Indexing tags:** OG image is the hero; canonical `/cities/makkah`; hreflang en plus the existing Arabic URL; `index, follow`; in the sitemap; no geo meta.
- **JSON-LD:**
  - **BreadcrumbList**;
  - **WebPage** with `about` **City Makkah** (alternateName Mecca, sameAs Wikipedia, in Saudi Arabia) and `mentions`:
    - Mosque Al-Masjid al-Haram; Kaaba (LandmarksOrHistoricalBuildings); Abraj Al-Bait (Place);
    - Mountains Jabal al-Nour and Jabal Thawr;
    - Places Mina, Muzdalifah and Arafat;
    - Mosque Masjid Aisha (no `sameAs`; the Wikipedia title tried returned 404);
    - **Airport** JED/OEJN;
  - **ItemList** of the 11 displayed route pages;
  - **FAQPage**, 12 questions matching the visible text exactly.
- All other `sameAs` URLs return 200. No ratings, reviews, prices or partnerships.

## Internal links

58 unique, all checked against the build; 0 missing:
- 6 Makkah site pages and the Ziyarat page;
- JED → Makkah, the JED page, Taif Airport → Makkah, the Makkah station page;
- the taxi, Umrah and Hajj services;
- 11 outbound plus 4 inbound route pages, and Madinah → Makkah;
- the miqat article and 6 reading links;
- 20 hotel quote links;
- `/city-transfers`, `/`.

## Technical results

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree with all changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the report-79 build | 3 pages: `/cities/makkah`, `/image-credits`, and `/cities/madinah` (the owner-requested "guide" wording removal from report 79) |
| Headings | One H1; 15 H2s; H3s on cards |
| Content | About 2,640 words, server-rendered |
| Images | 8, all with alt text |
| Claims scan | 0 hits for fixed, 24/7, name board, flight tracking, free or included waiting, luggage help, professional driver, on time, partner, authorised Hajj, meet and greet |
| Form | Shared QuoteForm and `/api/leads` unchanged; an empty POST returned 400 "Validation failed." |
| Rendering | Desktop 1440 and mobile 390: no horizontal overflow (the hotel table scrolls in its own container) |

Screenshots were reviewed locally and are not stored in the repo.

## Remaining factual questions and related pages

1. **Makkah site pages** use shorter, apparently straight-line distances: Mina "~6 km", Cave of Hira "~5 km", Jabal Thawr "~8 km", against 13–17 km, ≈9 km and 11–14 km by road. They also offer "waiting driver" and "fixed" wording. They need their own review.
2. **`/makkah/jeddah-airport-to-makkah-umrah`** still states 95 km (flagged in report 71). Routing from Terminal 1 gives 92.7–95.9 km, so this is now consistent. Its other claims weren't reviewed here.
3. **Hajj service:** please confirm what `/hajj-transport-service` actually offers. The hub makes no claim of authorised Hajj transport.
4. **Arabic alternate** (`/ar/نقل-فنادق-مكة`, "Makkah hotel transfers") keeps the old hotel-transfer intent.
5. **Dead data:** `HUB_META.makkah` in `cities/[city]/page.tsx` is now unused for Makkah (it contains "meet-and-greet"). It can be removed in a clean-up.

## Git status

Uncommitted, together with the work from reports 72–79.
- **New:** `data/makkah-city-hub.ts`, `components/city-hub/MakkahCityHubView.tsx`, `public/images/makkah/`, this report.
- **Modified for this task:** `app/(main)/cities/[city]/page.tsx`, `data/photo-credits.ts`.

Nothing committed, pushed or deployed.
