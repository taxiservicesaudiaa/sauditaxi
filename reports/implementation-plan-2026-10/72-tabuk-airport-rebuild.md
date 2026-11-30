# 72 — Tabuk Airport (TUU) transfer page rebuild (local only)

**URL:** `/airport-transfer/tabuk-airport` (English). Reviewed 26 Nov 2026. Nothing committed, pushed or deployed. No Arabic files edited.

## 1. Facts verified

- **Name and codes:** Tabuk Regional Airport, also named Prince Sultan bin Abdulaziz Airport; IATA TUU, ICAO OETB. Sources: Wikipedia, Saudipedia, GACA news.
- **Location:** about 5–6 km north-east of central Tabuk, on King Abdulaziz Road (sources give 5 km and 6 km). The page says "a few kilometres north-east".
- **Not described:** terminal facilities, amenities and arrival procedures, because no reliable source was found.
- **NEOM:** a region of Tabuk Province, not one place. Areas include the NEOM Bay / Sharma coast, Trojena in the mountains around Jabal al-Lawz, Magna on the Gulf of Aqaba, Oxagon and The Line. Sources: neom.com, Saudipedia, Dezeen.
- **AlUla:** in Madinah Province; Hegra is its Nabataean site.
- **Winter:** snow has fallen on Jabal al-Lawz and the Trojena highlands in several recent winters (Saudi Gazette, The National, Gulf News). The page says only that "winter nights can be cold", and that the highest mountains "have seen snow in several recent winters".

## 2. Route figures and sources

Calculated with OSRM and Valhalla, from TUU (28.3711, 36.6249, OurAirports); endpoints from Nominatim.

| From TUU to | OSRM | Valhalla | Published as |
|---|---|---|---|
| Central Tabuk (city node 28.4013, 36.5670) | 12 km, 18 min | 14 km, 31 min | ≈12–14 km, 20–30 min |
| Sharma, NEOM Bay coast | 185 km, 177 min | 196 km, 194 min | ≈185–195 km, about 2½–3¼ h |
| NEOM Bay Airport | 185 km, 147 min | 185 km, 163 min | (within the line above) |
| Trojena (construction area) | 200 km, 184 min | 197 km, 227 min | ≈200 km, about 3–3¾ h |
| AlUla town | 462 km, 363 min | 309 km, 359 min | **About 6 h; 310–460 km depending on the road** |
| Central Riyadh | 1,355 km, 839 min | 1,363 km, 769 min | ≈1,355–1,365 km, 13–14 h |
| Al-Masjid an-Nabawi, Madinah | 692 km, 495 min | 699 km, 489 min | ≈690–700 km, about 8 h |

- **AlUla:** the engines choose different roads. The alternatives were 347–366 km; all routes take about 6 hours.
- **NEOM:** the hero shows a range (185–200 km) "by destination", and the NEOM section gives the figures per area.

## 3. Files changed

| File | Change |
|---|---|
| `data/tabuk-airport-page.ts` | **New.** Copy, facts and routing notes, photos with credits, 10 FAQs |
| `components/airport-transfer/TabukAirportView.tsx` | **New.** Dedicated layout |
| `app/(main)/airport-transfer/[airport]/page.tsx` | Tabuk branch (schema below) and hero image for metadata. Other airports untouched |
| `data/airports.ts` | Tabuk meta title and description only (CRLF kept). `intro` unchanged: it is shown on airport grids and contains no unsupported claims |
| `data/airport-guides.ts` | Tabuk entry only. No longer rendered; rewritten without the old claims (clusters and FAQs emptied) |
| `data/photo-credits.ts` | Tabuk group added to `/image-credits` |
| `public/images/tabuk/` | **New.** 3 WebP photos |

## 4. New page structure

Basalt, clay and plateau palette.

1. **Hero.** Tabuk Castle photo, breadcrumbs, H1 "Private Tabuk Airport Transfers (TUU)", the suggested intro, Get a Tabuk Airport Quote and Tabuk City Transfers, and a 4-fact strip (airport, codes, city centre, NEOM).
2. **Arriving at Tabuk Regional Airport.** Role of TUU, common journeys, the Tabuk city link, and a short climate note.
3. **Popular transfers.** Four photo route cards (Tabuk city, NEOM, AlUla, Riyadh) with figures, plus Madinah and Amman links.
4. **From Tabuk Airport to NEOM.** The region explained, why the exact drop-off matters, two area examples with figures, a controlled-access note, Tabuk–NEOM and NEOM Bay Airport links.
5. **From Tabuk Airport to AlUla.** The road journey; road transfer only, not a guided tour.
6. **Hotels and addresses in Tabuk**, alongside **Families and groups** (owner child-seat wording).
7. **Choosing a vehicle.** All 6 classes from `data/vehicles.ts`, with example models, passengers and bags; "confirmed in the quotation and depends on availability in Tabuk".
8. **How to request a transfer** (the 4 steps from the brief) and the shared QuoteForm, prefilled with "Tabuk Regional Airport (TUU)".
9. **FAQs** (10).
10. **Final CTA:** "Plan Your Journey from Tabuk Airport", with Get a Tabuk Airport Quote and Tabuk City Transfers.

## 5. Operational claims removed or corrected

**Removed from this page** (they came from the shared hub template and the Tabuk guide):
- flight tracking;
- "driver waits in the arrivals hall with a name board";
- "helps carry your luggage";
- "an early or delayed landing is already accounted for";
- "free wait time";
- "fixed price / fixed quote / fare is fixed";
- "no prepayment required to hold the booking";
- "a driver is scheduled for your flight";
- "corporate account";
- "rest stops", "driver experienced on the northwest's longer routes" and "priced before you land";
- "roughly 180 km" to NEOM;
- the meta description's "Fixed price, meet-and-greet pickup";
- the HowTo schema describing the name-board pickup.

**Now:**
- share flight, pickup and destination;
- pickup arrangements are confirmed with you;
- a quotation is reviewed and confirmed;
- the vehicle is suggested according to passengers and luggage;
- child seats use the owner wording;
- NEOM access is to be confirmed with your host;
- the transfer covers the road journey.

**Claims scan of the built page, head and JSON-LD:** 0 hits. Checked terms: flight tracking, name board, arrivals-hall meeting, meet and greet, wait/waiting, luggage help, delay, prepayment, fixed price/fare, guarantee, 24/7, partner, corporate account, vetted/professional drivers.

## 6. Internal links (10 unique, all exist in the build; 0 missing)

- **Hubs:** `/airport-transfers` (breadcrumb), `/taxi-service/tabuk`, `/taxi-service/alula`.
- **Routes:** `/routes/tabuk-to-neom`, `/routes/tabuk-to-alula`, `/routes/tabuk-to-riyadh`, `/routes/tabuk-to-madinah`, `/routes/tabuk-to-amman`.
- **Airport:** `/airport-transfer/neom-bay-airport`.
- Plus the `/` breadcrumb.

No TUU-specific route pages exist (for example "tabuk-airport-to-…"), so the city route pages are used. No vehicle or fleet page exists, so none is linked.

## 7. Images and licences

From Wikimedia Commons (metadata via the Wikipedia API). WebP at 1600 px wide; credits only on `/image-credits`.

| File | Subject | Author | Licence |
|---|---|---|---|
| `tabuk-castle.webp` | Tabuk Castle, central Tabuk | amanderson2 | CC BY 2.0 |
| `jabal-al-lawz-snow.webp` | Snow on Jabal al-Lawz, 2022 | Saudi Press Agency | CC BY-SA 4.0 |
| `hegra-qasr-al-farid.webp` | Qasr al-Farid, Hegra | Ahmad AlHasanat | CC BY-SA 4.0 |
| (reused) Riyadh skyline | Riyadh | B.alotaby | CC BY-SA 4.0 (already credited) |

**Not available:**
- No licensed photo of Tabuk Regional Airport itself, so no airport photo is used.
- No licensed vehicle photos on file, so the vehicle cards use icons.
- A Gulf of Aqaba view taken from Sinai (Egypt) was rejected as misleading for NEOM.

No AI imagery is used.

## 8. Schema changes (Tabuk only)

**Before:** BreadcrumbList, a generic TaxiService, Service, a HowTo (name-board pickup steps) and FAQPage (old FAQs).

**Now:**
- BreadcrumbList;
- WebPage (`dateModified` 2026-11-26, primaryImageOfPage with credit and licence, `about` the service and the airport);
- Service ("Tabuk Airport Transfers (TUU)", `areaServed` Tabuk Province), with `availableAtOrFrom` an **Airport** node: name, `alternateName` Prince Sultan bin Abdulaziz Airport, `iataCode` TUU, `icaoCode` OETB, address locality Tabuk;
- FAQPage, 10 questions matching the visible FAQ exactly.

No business address, ratings, reviews or partnerships. The site-wide Organization, WebSite and LocalBusiness nodes are unchanged.

## 9. SEO checks

| Check | Result |
|---|---|
| Title | "Tabuk Airport Transfers (TUU) \| Private Transfers to Tabuk, NEOM & AlUla" |
| Meta description | "Private transfers from Tabuk Regional Airport (TUU) to hotels in Tabuk, NEOM destinations, AlUla and long-distance journeys across north-western Saudi Arabia. Get a quotation." |
| H1 | One |
| H2 | 10 |
| Canonical | `https://saudiprivatetransfers.com/airport-transfer/tabuk-airport` |
| Robots | `index, follow` |
| Geo meta | None |
| Hreflang | None. No Arabic Tabuk Airport page exists, same as before |
| Sitemap | Included |
| Server-rendered | Yes, about 1,460 words in `<main>` |
| Alt text | Descriptive on all content images; the final CTA background is decorative |

## 10. TypeScript, lint and build

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| Lint | Repo total 10 (the same pre-existing set). New and changed files: 0 |
| Production build (isolated worktree, all changes plus `.env`) | Exit 0, 906/906 |
| Visible-content diff vs the previous build (build scripts excluded) | Only `/airport-transfer/tabuk-airport`, `/image-credits` and `/taxi-service/khobar` changed. Khobar's change is the waterfront-card layout fix made after the last snapshot and already in the pushed commit |
| FAQ visible vs schema | 10 = 10, text identical |
| Mobile 390 px and desktop 1440 px | Rendered; no horizontal overflow |
| Quote form | Renders with the airport prefilled; still the shared QuoteForm posting to `/api/leads` (unchanged) |
| Lead API | Validation and per-IP rate limiting untouched. An empty submission is rejected with 400 "Validation failed." No real lead was submitted |

## 11. Owner decisions

1. **Existing route pages publish figures that disagree with routing.** Not edited (out of scope):

   | Page | Published | Routing |
   |---|---|---|
   | `/routes/tabuk-to-riyadh` | ~1,050 km, 10 h 30 | ≈1,355–1,365 km, 13–14 h |
   | `/routes/tabuk-to-neom` | 180 km, 2 h | 185–200 km, 2½–3¾ h by destination |
   | `/routes/tabuk-to-alula` | ~330 km, 3 h 30 | about 6 h |
   | `/routes/tabuk-to-madinah` | 680 km, 6 h 30 | ≈690–700 km, about 8 h |

2. **`airports.ts` `about` for Tabuk** still says "meet-and-greet arrivals". It isn't rendered anywhere; say if it should be cleaned anyway.
3. **NEOM access:** confirm the wording "Access to some NEOM sites is controlled … the transfer covers the road journey" suits how you handle NEOM site entry.
4. **Photos:** please supply a licensed photo of the TUU terminal and of your vehicles if you have them.
5. **Arabic:** there is no Arabic Tabuk Airport page; an Arabic version would need its own task.

## 12. Git status

Uncommitted. New: `data/tabuk-airport-page.ts`, `components/airport-transfer/TabukAirportView.tsx`, `public/images/tabuk/`, this report. Modified (Tabuk entries only): `app/(main)/airport-transfer/[airport]/page.tsx`, `data/airports.ts`, `data/airport-guides.ts`, `data/photo-credits.ts`. Nothing committed, pushed or deployed. No indexing requests.
