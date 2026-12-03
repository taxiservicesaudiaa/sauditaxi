# 108 · Dammam to Riyadh rebuild, plus the Riyadh to Dammam title change

Date: 3 December 2026 · Status: **implemented locally, not committed, not deployed.**

## A. Riyadh to Dammam title (owner: no prices in titles)
- **Old:** Riyadh to Dammam Taxi & Private Transfer | Sedan 1,000 SAR
- **New:** Riyadh to Dammam Taxi & Private Transfer | Book Now

The prices stay in the page body, the meta description and the schema Offers.

## B. `/routes/dammam-to-riyadh`

### What was wrong with the old page
- It used the generic route template.
- It gave the distance as "400 km / 3 h 45": too short. The measured figure is 413 km, about 4 hours.
- It offered a pickup on the Saudi side of the causeway, which the owner hasn't confirmed.

### Title, description, H1
- **Title:** Dammam to Riyadh Private Transfer & Taxi | Get a Quote (54 characters)
- **Description:** Private car from Dammam, Al Khobar, Dhahran or King Fahd Airport to your door in Riyadh. About 413 km and 4 hours on Highway 40. Ask for a quote 24/7. (150 characters)
- **H1:** Dammam to Riyadh Private Transfer

### Price
**Quote only (owner decision, 3 Dec 2026).** No fare is shown on the page and the schema has no Offer.

### Design ("start where you are")
This design is different from the reverse page's timetable layout.

1. **Offwhite hero:**
   - a tall Riyadh skyline photo with a midnight "Westbound" tag;
   - three chips that jump to the start-point cards.
2. **Sand "short answer" section:** an answer-first summary, then a four-row Q&A card.
3. **"Where are you starting from?":** three start-point cards.
   - **DMM airport,** with its terminal photo: flight tracking, and the meeting point confirmed when you book.
   - **Dammam, Khobar, Dhahran or Saihat,** with the Khobar skyline photo.
   - **Qatif, Ras Tanura or Jubail.**
   - A link for Bahrain travellers to the Bahrain to Riyadh page.
4. **Midnight "drive west" section:** four numbered stages — leaving the coast, the open desert, the Ad-Dahna, into Riyadh.
5. **Arriving in Riyadh:**
   - a table of 7 destinations, with the Kingdom Centre photo;
   - a "Catching a flight from Riyadh?" card with the airport status link.
6. **"How your fare is worked out":** four quote factors — the car, where you start, where you finish, anything extra.
7. **Travellers:** four cards — DMM arrivals, after work on the coast, families (with the child-seat sentence), students and movers.
8. **Vehicles:** the shared vehicle table, with no fare column.
9. **Midnight 24/7 contact band:** WhatsApp, call and email.
10. **Booking and links:** booking steps and 8 link cards.
11. **Quote form, then FAQ** (15 questions).

### Facts
- **Routing:** OSRM, 3 Dec 2026.
  - **To central Riyadh:**
    - Dammam 412.7 km / 238 min
    - DMM 398.5 / 230
    - Saihat 417.9 / 242
    - Dhahran 420.4 / 244
    - Khobar 426.1 / 246
    - Qatif 425.8 / 251
    - Ras Tanura 453.5 / 293
    - Jubail 457.9 / 276
  - **From central Dammam:**
    - RUH 406.8 / 238
    - KAFD 408.7 / 236
    - railway station 409.1 / 240
    - Olaya 413.1 / 239
    - Boulevard City 413.4 / 241
    - Diriyah 415.0 / 241
    - Diplomatic Quarter 422.8 / 245
- **Owner rules applied:**
  - DMM flight tracking;
  - 24/7 and the contact statement;
  - stops on request;
  - drivers speak Arabic and Urdu;
  - the child-seat sentence.
- **Not claimed:**
  - a price;
  - a Saudi-side causeway pickup (Bahrain travellers are pointed to Bahrain to Riyadh instead);
  - name boards;
  - free waiting;
  - inclusions;
  - English-speaking drivers.

### Schema
- **BreadcrumbList.**
- **WebPage:** 13 `mentions`, all Wikipedia links returning 200, plus `primaryImageOfPage`.
- **Service** with `areaServed` Dammam and Riyadh, and no offers.
- **FAQPage:** 15 questions, 15 visible and matching exactly.

### Images
Four photos already on the site and already credited:
- Riyadh skyline at sunset;
- King Fahd International Airport terminal;
- Khobar skyline;
- Kingdom Centre.

### Checks
- **Build:** 906/906 pages.
- **Page:**
  - one H1, about 1,900 words, no "guide" wording;
  - 11 internal links, none broken;
  - 4 images, none broken;
  - canonical is self, `index, follow`, hreflang en and ar, no geo meta;
  - in the sitemap.
- **Layout:** no overflow at 390 or 1440 px.
- **Overlap** (whole page, including the shared header, form and footer):
  - Riyadh to Dammam 0.144, mostly the shared form, vehicle table and footer;
  - Bahrain to Riyadh 0.112;
  - Khobar to Riyadh 0.092.
- **Side effect:** 22 other pages show the Dammam to Riyadh route card, which now reads "≈413 km · About 4 hours".

## Open items
- **Bahrain to Riyadh** title changed to "Bahrain to Riyadh Private Transfer by Road | Book Now" (owner, 3 Dec 2026).
