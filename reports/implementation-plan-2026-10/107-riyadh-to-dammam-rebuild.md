# 107 · Riyadh to Dammam rebuild, plus the site-wide 24/7 contact statement

Date: 3 December 2026 · Status: **implemented locally, not committed, not deployed.**

## A. `/routes/riyadh-to-dammam`

### What was wrong with the old page
- It used the generic route template, with three short text sections.
- It showed no price.
- It claimed an "English-speaking driver", which the owner hasn't confirmed.
- It gave the distance as "400 km / 3 h 45": too short. The measured figure is 414 km, about 4 hours.

### Title, description, H1
- **Title:** Riyadh to Dammam Taxi & Private Transfer | Sedan 1,000 SAR (58 characters)
- **Description:** Private car from your Riyadh door to Dammam: sedan 1,000 SAR, SUV 1,500 SAR one way for the whole car. About 4 hours on Highway 40. Book 24/7 on WhatsApp. (154 characters)
- **H1:** Riyadh to Dammam Taxi and Private Transfer

### Design ("timetable")
This design is new to the site. All colours are brand colours.

1. **Sand hero** with a dark "departure board" card:
   - sedan 1,000 SAR and SUV 1,500 SAR;
   - ≈414 km, about 4 h, Highway 40, leaves any hour.
2. **Wide KAFD photo band.**
3. **"Riyadh to Dammam in four answers":** an answer-first summary, then four numbered answers (how far, how long, which road, how much).
4. **Door-to-door count:** car vs SAR East Train vs RUH→DMM flight, each with a rough total and a verdict.
5. **A day trip, hour by hour:** a 05:30–19:00 example schedule for a same-day meeting in Dhahran.
6. **The road east:** the Highway 40 and Ad-Dahna story, with the Highway 40 service-station photo.
7. **Dark "Arrivals" board:** 8 places in the Eastern Province with distance and driving time. It includes central Dammam photo and Khobar Water Tower photo.
8. **"Departures":** 6 Riyadh pickup areas with distances to Dammam.
9. **Price:** two fare cards and what both fares include.
10. **Travellers, vehicles and contact:**
    - who makes this trip;
    - the vehicle table with a "To Dammam, one way" column;
    - a brass 24/7 contact band (WhatsApp, call, email).
11. **Booking and links:** five booking steps and 8 link cards.
12. **Quote form, then FAQ** (16 questions).

### Facts and sources
- **Prices:** sedan 1,000 SAR and SUV 1,500 SAR, from the reference page, which the owner said to use. They are shown as one way, for the whole car.
- **Routing:** OSRM, 3 Dec 2026, driving time only.
  - **From central Riyadh:**
    - central Dammam 413.9 km / 236 min
    - DMM airport 399.0 / 229
    - Dhahran 419.4 / 241
    - Khobar Corniche 425.5 / 245
    - Qatif 424.8 / 246
    - Jubail 458.3 / 275
    - Ras Tanura 460.4 / 290
  - **To central Dammam:**
    - KAFD 413.7 / 238
    - Olaya 414.1 / 237
    - RUH 422.5 / 241
    - Diplomatic Quarter 423.7 / 242
    - Al Malqa 416.4 / 238
    - Al Naseem 397.8 / 230
- **Train:** the SAR East Train stops at Abqaiq and Hofuf. Booking-site timetables (seat61, 12go, almosafer) show about 4 h 10–25 min. The page names no departure times.
- **Flight:** RUH→DMM is about 1 h 10 min in the air (flightsfrom, airportoverview). The page also includes the RUH notice that only Terminals 1 and 2 are open.
- **Owner rules applied:**
  - 24/7;
  - stops on request;
  - no overnight stays;
  - drivers speak Arabic and Urdu;
  - RUH pickup, with the meeting point confirmed individually;
  - the child-seat sentence, word for word.
- **Not copied or claimed:**
  - the reference page's text;
  - its luxury models (Escalade, S-Class, Sprinter) and its capacities (Camry 4, Yukon 7);
  - "licensed drivers";
  - "SASCO/Starbucks";
  - free waiting or a waiting rate;
  - fuel included;
  - English-speaking drivers.

### Schema
- **BreadcrumbList.**
- **WebPage:** 12 `mentions`, all `sameAs` links returning 200. They include Riyadh, Dammam, Highway 40, Ad-Dahna, the Eastern Province, Khobar, Dhahran, DMM, RUH, KAFD, Saudi Arabia Railways and the Dammam–Riyadh line.
- **Service** with two `Offer` nodes: 1000 SAR and 1500 SAR.
- **FAQPage:** 16 questions, 16 visible and matching exactly.

### Images
Four photos already on the site and already credited on `/image-credits`:
- KAFD skyline;
- Highway 40 fuel stop;
- central Dammam street;
- Khobar Water Tower.

New Commons photos could not be fetched: Wikimedia's DNS was failing on this machine during the session.

### Checks
- **Build:** 906/906 pages.
- **Page:**
  - one H1, about 2,300 words, no "guide" wording;
  - 12 internal links, none broken;
  - 4 images, none broken;
  - canonical is self, `index, follow`, hreflang en and ar, no geo meta;
  - in the sitemap.
- **Layout:** no horizontal overflow at 390 or 1440 px.
- **Overlap** (5-gram Jaccard, whole page, including the shared header, form and footer):
  - Riyadh to Khobar 0.082;
  - Riyadh to Bahrain 0.110;
  - Dammam to Riyadh 0.088;
  - Riyadh to Jubail 0.083.
- **Side effect:** 21 other pages show the Riyadh to Dammam route card, which now reads "≈414 km · About 4 hours" instead of "400 km · 3 hours 45 min". These include `/cities/dammam`, Riyadh-to-X pages and X-to-Dammam pages.

## B. Site-wide 24/7 contact statement (shared component)
`components/layout/Footer.tsx` now shows a boxed line under the phone and email list:
- **English:** "Chat with us on WhatsApp 24/7, call us any time, and email us about anything."
- **Arabic** (on /ar pages): "تواصل معنا عبر واتساب على مدار الساعة، واتصل بنا في أي وقت، وراسلنا بالبريد الإلكتروني لأي استفسار."

**Impact:** the footer is shared, so the line appears on every English and Arabic page.

## Open items for the owner
- **Fares to other places:** are the 1,000 and 1,500 SAR fares the same for Khobar and Dhahran? The page currently says those are quoted.
- **Other fares:** a return or waiting fare for same-day trips, and van and minibus fares.
- **Vehicle capacities:** the site's table says sedan 1–3 and SUV 1–5. The reference page says Camry 4 and Yukon 7. Confirm before changing the shared vehicle table, which appears on many pages.
- **Dammam to Riyadh:** not rebuilt yet.
