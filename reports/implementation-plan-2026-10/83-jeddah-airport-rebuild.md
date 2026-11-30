# 83 — Jeddah Airport page rebuild, `/airport-transfer/jeddah-airport` (local only)

The brief was labelled "Task 82"; it is filed as report 83. Reviewed 30 Nov 2026. Nothing has been committed, pushed or deployed. No Arabic files, blog posts or unrelated pages were edited, and no forms were submitted. The page uses only the brand palette. The Jubail work from report 82 is still uncommitted alongside this.

## 1. Structure and positioning
**Before:** the page used the generic airport template. Its title was "Private Jeddah Airport Transfer (JED) | Saudi Private Transfers", and its description read "Meet-and-greet pickup, flight tracking, fixed price".

The body claimed:
- the driver waits in the arrivals hall with a name board;
- "drivers assist with luggage";
- "we track your flight … driver waits regardless … free wait time included";
- "a delay never changes your fixed price";
- "fixed-price pickup to hotels";
- "flexible rest and prayer stops";
- "no prepayment required to hold the booking";
- "a driver is scheduled for your flight";
- Madinah "about 420 km".

None of these was carried over.

**Now:** a gateway page laid out as follows:
1. **Hero:**
   - H1 "Private Jeddah Airport Transfers", with "JED to Makkah, Madinah & Beyond" as a second line inside the H1. A hidden "|" keeps the full text intact.
   - Airport-from-the-air photo.
   - Get a Jeddah Airport Quote button and a Jeddah taxi service link.
   - A four-fact rail.
2. **Understanding your arrival:** six traveller types.
3. **Which terminal? Check with your airline:** the 2026 changes, what to send, and a note that the pickup point is confirmed individually.
4. **Popular transfers:** a ledger for Jeddah hotels, Makkah, Madinah, Taif and Yanbu, with distance, time, who takes each and a route link.
5. **Jeddah Airport to Makkah for Umrah.**
6. **Jeddah Airport to Madinah.**
7. **Jeddah Airport to your hotel in the city.**
8. **Hajj and Umrah arrivals:** Umrah all year versus the Hajj season, with four points.
9. **Families and pilgrim groups:** six factors, including the owner's child-seat wording.
10. **Choosing the right vehicle:** taken from `data/vehicles.ts`.
11. **How to book:** four steps, booked on confirmation.
12. **Ten FAQs.**
13. **Final quote panel:** "Book Your Private Jeddah Airport Transfer".

## 2. Files
| File | Change |
|---|---|
| `data/jeddah-airport-page.ts` | **New.** Copy, figures, three photos and 10 FAQs |
| `components/airport-transfer/JeddahAirportView.tsx` | **New.** Layout |
| `app/(main)/airport-transfer/[airport]/page.tsx` | Jeddah render branch (schema plus view) and OG image. Other airports unchanged |
| `data/airports.ts` | Jeddah `metaTitle` and `metaDescription` only (the Arabic pages read only slug and city from this file) |
| `data/photo-credits.ts` | "Jeddah Airport Transfers" group |
| `public/images/jeddah/` | **New.** `kaia-south-terminal-aerial.webp`, `kaia-terminal-1-aquarium.webp`, `kaia-haramain-station-interior.webp` |

No shared component, form or backend was changed.

## 3. Airport facts and sources
- King Abdulaziz International Airport, IATA JED / ICAO OEJN, north of central Jeddah (Wikipedia).
- **Terminals, 2026:**
  - Terminal 4, the former South Terminal, opened on 27 Sep 2026, and foreign airlines are moving to it in phases ([Saudi Gazette](https://saudigazette.com.sa/article/664885/saudi-arabia/jeddah-airport-begins-operations-at-terminal-4-as-airlines-start-gradual-move); [Wego](https://blog.wego.com/jeddah-airport-terminal-4/); [Rus Tourism News](https://www.rustourismnews.com/2026/09/27/jeddah-airport-opens-new-terminal-for-15-million-passengers-as-airlines-begin-moving/)).
  - Seven airlines moved from the North Terminal to the Hajj and Umrah Terminal between 1 and 15 Oct 2026 ([Wego](https://blog.wego.com/jeddah-hajj-terminal-airlines/)).
  - Sources advise confirming the terminal with the airline.
- **On the page:** the changes are described, but no terminal-to-airline mapping and no meeting point is named.

## 4. Destination figures (OSRM / Valhalla, 29 Nov 2026, from Terminal 1)
| Destination | Routed | Published |
|---|---|---|
| Tahlia St / central Jeddah | 19.9–23.7 km, 26–38 min | ≈20–29 km, 25–40 min (with Al-Balad) |
| Al-Balad | 24.5–28.5 km, 30–42 min | as above |
| North Corniche | 19.3–23.9 km, 26–40 min | ≈20–24 km |
| Al-Masjid al-Haram | 92.7–101.3 km, 71–85 min | ≈90–100 km, 1¼–1½ h (same as the Makkah pages) |
| Prophet's Mosque | 397.4–398.8 km, 4.0–4.6 h | ≈400 km, 4–4½ h |
| Taif (Shubra) | 180.9–185.4 km, 2.2–2.3 h | ≈180–185 km, about 2¼ h |
| Yanbu | 323.6–324.8 km, 3.4–3.7 h | ≈325 km, 3½–4 h |

## 5. Images
New photos from Wikimedia Commons, all listed on `/image-credits`:
- Airport from the air (old South Terminal): Amineshaker, CC BY-SA 4.0.
- Terminal 1 aquarium: Tweenet, CC BY-SA 4.0.
- Airport Haramain station: Tweenet, CC BY-SA 4.0.

Reused photos keep their existing credits:
- Terminal 1 entrance;
- Hajj Terminal;
- Jeddah waterfront;
- Al-Balad gate;
- the Haram plaza;
- the Prophet's Mosque.

I downloaded a second public-domain Hajj Terminal photo but deleted it to avoid duplicating the existing one.

## 6. Internal links (17, all verified in the build)
- `/airport-transfers`, `/taxi-service/jeddah`;
- `/routes/jeddah-airport-to-jeddah`, `-madinah`, `-taif`, `-yanbu`, `-riyadh`, and `/routes/jeddah-to-madinah`;
- `/makkah/jeddah-airport-to-makkah-umrah`, `/cities/makkah`, `/cities/madinah`;
- `/umrah-taxi-service`, `/hajj-transport-service`;
- `/jeddah/jeddah-airport-to-jeddah-corniche`, `-al-balad`, `-red-sea-mall`.

There is no `/cities/taif` page, so Taif is reached through its route page.

## 7. Metadata and schema
- **Title:** "Jeddah Airport Transfers (JED) | Private Car to Makkah, Madinah & Hotels", with a new description.
- **Canonical:** `/airport-transfer/jeddah-airport`. Hreflang is en plus the existing Arabic page. `index, follow`; no geo tags.
- **Schema:**
  - BreadcrumbList.
  - WebPage, with mentions of Jeddah, Makkah, Madinah, Taif, Yanbu, Umrah and Hajj, and the aerial photo as primary image.
  - Service, with `availableAtOrFrom` set to an Airport (JED, OEJN, sameAs Wikipedia).
  - FAQPage: 10 questions, matching the visible FAQs exactly.
- No ratings, reviews, prices or offers.

## 8. Quote form
- The existing `QuoteForm` is unchanged.
- Pickup is prefilled with "King Abdulaziz International Airport (JED)", and the flight field is always shown. The drop-off placeholder names Jeddah, Makkah, Madinah or another city, and the message placeholder asks for airline and terminal, suitcases and hand luggage, child seats and wheelchair.
- An empty POST to `/api/leads` returns 400. No real lead was sent.

## 9. Tests
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. A production build in a freshly installed worktree generated all 906 pages.
- **What changed:** against a baseline build of the tree before this task, only `/airport-transfer/jeddah-airport` and `/image-credits` changed.
- **Per page:**
  - one H1;
  - no missing links;
  - 9 images, all loaded, none with empty alt text;
  - 390 px and 1440 px with no overflow;
  - in the sitemap.
- **Claim scan:** clean. Checked terms: flight tracking, name board, arrivals hall, meet-and-greet, 24/7, fixed price, guarantee, waiting, luggage help, prepayment, rest stops and fast-track.

## 10. Needs your confirmation
1. **Meeting at JED.** Is there a standard meeting arrangement (arrivals hall, a name board, a car park) that you want stated? At the moment the page says only that the pickup point is confirmed individually.
2. **Flight tracking at JED.** It's confirmed for DMM and MED, but not JED.
3. **Waiting time after landing, and luggage help.** Neither is stated.
4. **Stops on the Madinah drive.** The page says stops "can be discussed when you book".
5. **Deposit or prepayment.** The old page said "no prepayment required to hold the booking". Should that be stated?
6. **Hajj season.** The page says you can quote airport transfers to accommodation where private cars can go. Confirm you take bookings in the Hajj weeks at all.

## 11. Related pages still contradicting this page (not changed)
| Page | Claims found on the live page |
|---|---|
| `/routes/jeddah-airport-to-jeddah` | flight tracking, "meets you in arrivals", name board, luggage assistance |
| `/routes/jeddah-airport-to-madinah` | flight tracking, "meets you in arrivals", luggage assistance; distance "~420 km" (routing gives about 400) |
| `/routes/jeddah-airport-to-yanbu` | flight tracking, "meets you in arrivals", luggage assistance; distance "330 km" (about 325) |
| `/routes/jeddah-airport-to-riyadh` | flight tracking, "meets you in arrivals", luggage assistance, fixed price |
| `/airport-transfers` (overview) | arrivals hall, meet-and-greet, name board, flight tracking, fixed price |
| `/cities/jeddah` | lists terminals from `airports.ts` (`Terminal 1 (North)`, `Hajj Terminal`, `Domestic terminal`), which is out of date |
