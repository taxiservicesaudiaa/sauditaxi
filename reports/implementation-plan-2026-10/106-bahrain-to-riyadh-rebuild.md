# 106 · Bahrain to Riyadh rebuild, plus Riyadh to Bahrain prices and RUH terminal notices

Date: 3 December 2026 · Status: **implemented locally, not committed, not deployed, not submitted for indexing.**

This report covers three changes made in the same session:
- **A.** A rebuild of `/routes/bahrain-to-riyadh`.
- **B.** Prices added to `/routes/riyadh-to-bahrain`.
- **C.** On the two RUH arrival pages, the T1–T5 terminal list replaced with the dated status notice.

---

## A. `/routes/bahrain-to-riyadh` rebuild

### 1. What was wrong with the old page
- **Template:** it used the generic route template, with three thin sections.
- **Price wording:** it promised a "fixed price agreed in advance", which the owner hasn't confirmed.
- **Distance:** "~450 km", which is too short. The measured figure is 458–482 km.
- **Content gaps:** no price, no drive-or-fly comparison, no Saudi-entry information, and no pickup or drop-off detail.

### 2. Search intent and what search results show
The search results and the AI overview the owner shared answer these questions for "Bahrain to Riyadh":
- fly or drive;
- flight time (about 1 h 15–25 min);
- driving time (4½–6 h plus the border);
- the route over the King Fahd Causeway;
- the price of a private car;
- entry documents.

The page answers each of these near the top, in plain sentences that AI answers can quote:
- the at-a-glance strip;
- the drive-or-fly section;
- FAQs.

**Keywords:**
- Primary: "Bahrain to Riyadh private transfer" and "Bahrain to Riyadh taxi" (the latter is the FAQ wording).
- Secondary: Bahrain to Riyadh by car or by road, Manama to Riyadh, Bahrain Airport to Riyadh, how far Riyadh is from Bahrain, Bahrain to Riyadh drive time, and King Fahd Causeway to Riyadh.

**How it differs from the reverse page (Riyadh to Bahrain, report 97):**
- **Riyadh to Bahrain** tells the long drive east first and ends with entry into Bahrain.
- **This page** starts with the border and covers entry into Saudi Arabia, the drive-or-fly choice, pickups across Bahrain and drop-offs in Riyadh.
- **Measured overlap** (5-gram Jaccard, excluding the shared quote form and vehicle table):
  - with Riyadh to Bahrain: **0.041**;
  - with Bahrain to Khobar: **0.004**.

### 3. Title, description, H1
- **Title:** Bahrain to Riyadh Private Transfer by Road | SUV 2,000 SAR (58 characters)
- **Description:** Private SUV from anywhere in Bahrain to your Riyadh address: 2,000 SAR one way for the car, causeway toll included. Same driver all the way. Book now.
- **H1:** Bahrain to Riyadh Private Transfer

### 4. Design ("border first")
The design is different from the dark "to scale" design of the reverse page. All colours are brand colours.

1. **Light split hero:**
   - H1, intro and CTAs on the left;
   - the Riyadh skyline photo on the right;
   - a fare ticket overlapping the photo: SUV 2,000 SAR, distance, driving time, border, same car.
2. **At a glance:** a summary paragraph, then four short answers (how far, how long, which way, how much).
3. **Drive or fly:**
   - a dark "by road" card next to a white "by air" card, each with the steps of the trip and who it suits;
   - a note on Riyadh airport's status.
4. **The journey:**
   - a five-stop line marked in kilometres, starting with the border: pickup → King Fahd Causeway → Al Khobar and Highway 95 → Highway 40 → into Riyadh;
   - horizontal on desktop, vertical on mobile.
5. **Entering Saudi Arabia** (dark section):
   - the causeway photo;
   - four cards: passport, Saudi visa or entry, leaving Bahrain, customs;
   - official sources: ksavisa.sa, kfca.sa and ZATCA;
   - a privacy note.
6. **Pickups and drop-offs:**
   - Bahrain Bay photo with a table of 7 pickup areas in Bahrain (distance and drive time to central Riyadh);
   - Riyadh roads photo with a table of 5 destinations in Riyadh (from central Manama);
   - a note for travellers going straight to Riyadh airport.
7. **Price band:** a brass panel showing 2,000 SAR, what's covered, what isn't, and that other vehicles are priced on request.
8. **Travellers:** families (with the child-seat sentence), business travellers, weekend visitors, onward travellers.
9. **Vehicles:** the site's vehicle table plus a "Fare to Riyadh" column (SUV 2,000 SAR; others on request).
10. **Booking:** five booking steps and eight link cards under "Plan the rest of your trip".
11. **Quote form,** then **FAQ** (16 questions).

### 5. Facts and sources
- **Price:** private SUV 2,000 SAR one way, for the vehicle (owner, 3 Dec 2026). Other vehicles are priced on request.
- **Routing** (OSRM, 3 Dec 2026), driving time only:
  - Budaiya 457.7 km / 271 min;
  - Seef 464.0 / 274;
  - Manama 467.9 / 276;
  - Riffa 467.8 / 277;
  - Juffair 470.9 / 280;
  - BAH 474.7 / 284;
  - Amwaj 482.2 / 289;
  - from Manama: KAFD 464.0 / 274, RUH T2 462.0 / 276, Olaya 468.3 / 276, Diriyah 470.2 / 279, Diplomatic Quarter 478.0 / 283;
  - road sequence: causeway (80M) → Highway 95 ≈27 km → Highway 40 ≈383 km.
- **Flights:**
  - About 1 h 15–25 min nonstop, from flight-schedule sites: flightconnections.com, flightsfrom.com, trip.com.
  - Airlines aren't named and fares aren't published. Since October 2026 Riyadh airport is operating only Terminals 1 and 2, and some airlines haven't restarted Riyadh flights (`RUH_STATUS_NOTICE`).
- **Entry:**
  - GCC citizens usually travel on their national ID card.
  - GCC residents may be able to apply for Saudi Arabia's eVisa online (Gulf press coverage, 2022–2026).
  - Everything else points to official sources.
- **Owner rules applied:**
  - pickups anywhere in Bahrain, with the same car all the way;
  - the toll sentence, word for word;
  - 24/7;
  - stops on request;
  - drivers speak Arabic and Urdu;
  - the child-seat sentence, word for word;
  - the BAH meeting point confirmed individually.
- **Not claimed:** flight tracking, name boards, free waiting, luggage help, border times, fuel included, English-speaking drivers, licensing.

### 6. Schema
- **BreadcrumbList.**
- **WebPage:** 14 `mentions`, all `sameAs` links returning 200:
  - Bahrain, Manama, BAH, Bahrain Bay, King Fahd Causeway, Al Khobar, Highway 40, Eastern Province, Saudi Arabia, Riyadh, KAFD, Kingdom Centre, Al Faisaliah Tower, RUH;
  - plus `primaryImageOfPage`.
- **Service:** Cross-border Transfer, with `areaServed` Manama and Riyadh.
- **FAQPage:** 16 questions, 16 visible and matching exactly.

### 7. Internal links
- **In the page:**
  - Riyadh to Bahrain;
  - King Fahd Causeway border page;
  - Bahrain to Khobar;
  - Bahrain Airport to Dammam;
  - Transfers in Riyadh;
  - Riyadh Airport transfers;
  - Riyadh to Makkah;
  - the blog posts on documents and the causeway;
  - the Bahrain to Riyadh distance page.
- **Back-link:** Riyadh to Bahrain now links to this page ("Bahrain to Riyadh (return trip)").

### 8. Images (credited on `/image-credits`)
| Use | File | Author | Licence |
|---|---|---|---|
| Hero | Riyadh Skyline.jpg (2018) | B.alotaby | CC BY-SA 4.0 |
| Pickups | Manama Bahrain Bay 01.jpg (2020; bottom 20% cropped to remove a construction fence) | Zairon | CC BY-SA 4.0 |
| Drop-offs | Riyadh aerial highway.jpg (2013) | Ville Hyvönen | CC BY-SA 2.0 |
| Border | King Fahd Causeway (3206595761).jpg (already on the site) | Peter Dowley | CC BY 2.0 |

None of the images were taken from Google Images: images there are usually copyrighted. All four are freely licensed files from Wikimedia Commons.

### 9. Form
The page uses the shared `QuotePanel` and `QuoteForm`:
- `serviceType` "Bahrain to Riyadh transfer (cross-border)";
- route "bahrain-to-riyadh";
- pickup "Bahrain", drop-off "Riyadh".

No enquiry was submitted.

---

## B. `/routes/riyadh-to-bahrain`: prices added
- **Hero:** the "Vehicle" fact is now "Private SUV, one way: 2,000 SAR".
- **New price section** after the journey bar:
  - 2,000 SAR, for the whole vehicle;
  - what's covered: pickup, the same driver and SUV, and the toll, insurance and permits sentence;
  - not included: visas and passengers' entry fees;
  - other vehicles priced on request.
- **Vehicle table:** a new "One way" column.
- **Other copy:** the summary, booking step, CTA and FAQs were updated, adding "How much…" and "Is the 2,000 SAR price per person?" (16 FAQs, matching exactly).
- **Meta description:** now mentions the price. The title is unchanged.
- **Side effect:** `/cities/dammam` and the route cards that link to this route now show "A private SUV is 2,000 SAR one way".
- **Not copied from the competitor page:** the "fuel included", "help with luggage" and "vehicle-side border assistance" claims, and their vehicle capacities (6–7 passengers). The owner hasn't confirmed these.

## C. RUH terminal list replaced with the status notice
- **`/routes/riyadh-airport-to-riyadh`:**
  - the T1–T5 airline table became the dated `RUH_STATUS_NOTICE` card, including the links for flights moved to other airports;
  - the paragraph and the FAQ "Which terminal will I arrive at?" were updated.
- **`/routes/riyadh-airport-to-makkah`:**
  - the T1–T5 list became the notice's status and pickup paragraphs;
  - the "flight moved" links were left out because they point to Riyadh, not Makkah.

---

## Checks
- TypeScript passes, and ESLint is clean on the changed files.
- Build: 906/906 pages.
- **Snapshot comparison** — only these pages changed:
  - the three route pages and `/image-credits`;
  - `/cities/dammam` and six related route pages: their route cards now show the new distance and the price.
- **New page:**
  - canonical is self, robots is `index, follow`, hreflang en and ar, no geo meta;
  - in the sitemap;
  - one H1, about 2,270 words, no "guide" wording;
  - 12 internal links, none broken;
  - 4 images, no broken images;
  - no horizontal overflow at 390 or 1440 px.

## Open items for the owner
- **Inclusions:** please confirm whether the 2,000 SAR includes fuel and any waiting at the border. The competitor lists both; we don't claim either.
- **Fares for other vehicles:** the sedan, Staria/van and minibus fares, if you want them shown instead of "on request".
- **Vehicle capacities:** whether the SUV takes 6–7 passengers. Our vehicle table says 1–5, and I didn't change it.
- **The Arabic Bahrain to Riyadh page:** it hasn't been touched.
