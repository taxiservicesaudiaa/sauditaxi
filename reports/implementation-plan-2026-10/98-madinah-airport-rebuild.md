# 98 — Madinah Airport page rebuild (`/airport-transfer/madinah-airport`)

Date: 1 December 2026 · English only · **uncommitted, waiting for approval**

This is rebuild 1 of the recovery plan (report 95): the page with the biggest single loss, from 170 impressions to 5.

## 1. Service rules applied

**Stated** (owner-confirmed):

- We track your flight at MED.
- Free waiting is included if the flight lands late. No allowance is stated, because none was given.
- No name boards. The meeting point is confirmed individually before travel.
- 24/7.
- The driver stops wherever you need. No overnight stays.
- Child-seat sentence, word for word.
- The confirmed quotation sets the price.

**Removed** from the old page:

- "fixed price" (meta description and two sections);
- "meet-and-greet arrivals";
- the driver "waits in the arrivals hall with a name board" (three places plus an FAQ);
- "luggage assistance is included";
- "adjust pickup automatically";
- "no prepayment required";
- "a driver who waits between stops";
- "checked into their hotel within half an hour";
- inconsistent distances: 15 km vs 20 km to the Haram; 420 vs 440 km to Makkah.

**Not claimed:** arrivals-hall meeting, luggage help, punctuality guarantees.

## 2. Files

**Created**

- `data/madinah-airport-page.ts`: copy, photos, FAQs and the research notes.
- `components/airport-transfer/MadinahAirportView.tsx`
- `public/images/madinah/madinah-airport-terminal.webp` (1600×960, 81 KB)
- `public/images/madinah/madinah-airport-at-dusk.webp` (1024×533, 72 KB)
- This report

**Modified**

- `app/(main)/airport-transfer/[airport]/page.tsx`: the MED render branch (JSON-LD and view) and the metadata image. It is additive, and the other airports are unchanged.
- `data/airports.ts`: only the MED record changed:
  - `metaTitle`;
  - `metaDescription`;
  - `about` (meet-and-greet removed).

  `intro` and `terminals` were left alone because other pages and the Arabic page read them.
- `data/photo-credits.ts`: one new group, "Madinah Airport Transfers".

## 3. Design: the "distance ladder" layout

The design is distinct from the Taif (dark panorama), Jeddah, Dammam and Riyadh airport pages. It uses brand colours only.

| Section | Content |
|---|---|
| Hero | A light split hero on sand: H1, intro, three promise pills (flight tracked, free waiting, 24/7), Quote and WhatsApp buttons. A terminal photo on the right. A facts strip: IATA MED · ICAO OEMA, ≈18–19 km to the Prophet's Mosque, 20–30 min, 24/7. |
| What happens if your flight is early or late | A midnight band with three numbered points: we track your flight; free waiting if you land late; a meeting point agreed in advance (no name boards). |
| How far is it from Madinah Airport? | Two ladders with brass bars drawn to scale. **Inside Madinah:** Uhud, the Prophet's Mosque, the Haramain station, Quba, the Dhul Hulaifah miqat. **Beyond Madinah:** Yanbu, AlUla, Jeddah Airport, Makkah, Riyadh. Each row links to its page. |
| From the aircraft to your car | Airport facts, the arrival process, a four-step vertical timeline and the dusk forecourt photo |
| Feature panels | "To your hotel near the Prophet's Mosque" (drop-off at the nearest point open to cars) and "Going on to Makkah for Umrah" (the miqat stop; Makkah is for Muslims only), with link chips |
| Families, pilgrim groups and older travellers | Four cards and the child-seat sentence |
| Vehicles | Stacked cards on mobile, a table from tablet width |
| How booking works | Four midnight cards and the quotation note. Chips to all airports, Jeddah Airport and Madinah city. |
| FAQs | 11 |
| Quote form | Pickup prefilled "Madinah Airport (MED)", flight field shown |

## 4. Verified facts

**Airport** (Wikipedia, 1 Dec 2026):

- Prince Mohammad bin Abdulaziz International Airport, also known as Medina Airport.
- IATA MED, ICAO OEMA.
- The current terminal opened in 2015.
- 10.9 million passengers in 2024, the fourth-busiest airport in Saudi Arabia.
- Pilgrims may enter Saudi Arabia here or at Jeddah.
- Coordinates: 24.5533, 39.7050.

**Routing** (OSRM / Valhalla, 1 Dec 2026, from the terminal at 24.5555, 39.7061):

| To | Routed | Shown |
|---|---|---|
| Mount Uhud | 13.6 km, 17–27 min | ≈14 km, 15–25 min |
| Prophet's Mosque | 18.8–22.7 km, 23–38 min (the city hub measured 17.7–18.7 km on 20 Nov) | ≈18–19 km, 20–30 min |
| Haramain station | 15.4–21.0 km, 24–35 min | ≈15–21 km, 25–35 min |
| Quba Mosque | 24.6 km, 24–34 min | ≈25 km, 25–35 min |
| Dhul Hulaifah miqat | 29.4–30.2 km, 30–42 min | ≈30 km, 30–40 min |
| Yanbu | 255.3–259.9 km, 175–183 min | ≈255–260 km, about 3 h |
| AlUla | 350.7–353.0 km, 302–314 min | ≈350 km, 5–5¼ h |
| Jeddah Airport | 415.9–418.3 km, 256–292 min | ≈416–418 km, 4¼–5 h |
| Makkah, Al-Masjid al-Haram (Route 15, past the miqat) | 456.5–461.3 km, 275–309 min | ≈457–461 km, 4½–5¼ h |
| Riyadh | 827.9–828.5 km, 466 min | ≈828 km, about 7¾ h |

The page explains that route pages measured from the Prophet's Mosque show slightly different figures. For example, Madinah → Makkah is ≈440 km.

**Images** (credited on `/image-credits`):

| Image | Commons file | Author | Licence |
|---|---|---|---|
| Hero | "Prince Mohammed bin Abdulaziz Airport at Noon.jpg" (cropped to remove a lorry and lens flare) | Chaosone21 | CC BY-SA 4.0 |
| Forecourt at dusk | "Pano1-1.jpg" | Ahmedelyas | CC BY-SA 4.0 |
| Prophet's Mosque aerial, Dhul Hulaifah mosque | Existing credited site photos | | |

A 2009 interior photo was rejected because it shows the old terminal.

## 5. SEO and structured data

**Title (65 characters):** "Madinah Airport Transfer (MED) | Private Car to Hotels & Makkah". This is distinct from the Madinah city hub title.

**Meta description (155 characters):** "Private car from Madinah Airport (MED) to hotels near the Prophet's Mosque (≈18 km), Makkah or AlUla. Flight tracking, free waiting if you land late, 24/7."

**Indexing.** One H1 and nine H2s. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap, and there are no geo tags.

**hreflang.** None, as before: the page's Arabic URL mapping returns nothing. This is pre-existing and not changed.

**JSON-LD**

- BreadcrumbList.
- WebPage, with:
  - `mentions`: Madinah, the Prophet's Mosque, Quba Mosque, the Dhul Hulaifah miqat, Makkah, AlUla, Yanbu. All Wikipedia links return 200. The miqat has no `sameAs` because no English Wikipedia article exists; the site's old link `Dhu_al-Hulayfah` returns 404.
  - `primaryImageOfPage` with credit and licence.
- Service, with an Airport node (IATA, ICAO, geo).
- FAQPage. **Parity: 11 in the schema and 11 on the page, an exact match.**

**Internal links:** 16, none missing.

**Page weight.** The HTML is 209 KB, and there are 4 images. The view has no client-side JavaScript of its own.

## 6. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the baseline. |
| Build | Passed, 906/906 pages. |
| Build diff vs the last build | 2 of 900 pages changed: this page and `/image-credits`. No Arabic pages changed. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. |
| Quote form | Required: name, phone, pickup ("Madinah Airport (MED)" prefilled), drop-off, date, time. Optional: email, flight. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | The only hits are owner-confirmed MED claims (flight tracking, free waiting, 24/7) and the negation "We don't use name boards". No mention of fixed price, meet-and-greet, arrivals hall, luggage help or "guide". |

## 7. Questions for the owner

1. **Free-waiting allowance.** The page says "free waiting time is included" without a number. Do you want an allowance stated (for example, 60 minutes after landing)?
2. **Meeting point.** Is there a standard MED meeting point you'd like described?
3. **Luggage help.** Not claimed. Confirm if drivers help with bags at MED.
4. **Indexing.** Add this page to the indexing schedule once it is live.

## 8. Related pages that still contradict this page (not changed)

| Page | What it still says |
|---|---|
| `/routes/madinah-airport-to-madinah`, `/routes/madinah-to-madinah-airport` | "20 km · 20–25 min" and the generic airport-route template claims |
| `/routes/madinah-airport-to-riyadh` | "850 km · 8 hours" (verified ≈828 km, about 7¾ h of driving), plus template claims |
| `/taxi-service/madinah` | "meets you in the arrivals hall with a name board" (already flagged in report 79) |
| `/blog/madinah-airport-driver-pickup-guide` | Not rebuilt; title "Where to Meet". Not linked from this page. |
| Arabic MED page | Unchanged, as required |
