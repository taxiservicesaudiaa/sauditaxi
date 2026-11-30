# 82 — Jubail city page rebuild, `/taxi-service/jubail` (local only)

The brief was labelled "Task 81"; it is filed as report 82. Reviewed 29 Nov 2026. Nothing has been committed, pushed or deployed. No Arabic files, blog posts or unrelated pages were edited, and no forms were submitted. The page uses only the brand palette.

## 1. Positioning and structure
**Before:** the page used the generic city hub. Its title was "Jubail Taxi Service – Private Corporate & Airport Transfers", and its description promised "corporate accounts" and "On-time drivers for shift schedules".

**Now:** a work-travel page for Jubail, laid out as follows:
1. **Hero:**
   - H1 "Private Transfers in Jubail", with "Industrial City, Airport & Business Travel" as a second line inside the H1. A visually hidden "|" keeps the full text intact for search engines and screen readers.
   - Industrial City marina photo.
   - Get a Jubail Quote button and a City Transfers overview link.
   - A facts rail with three distances.
2. **Two Jubails:** old Jubail, the Industrial City and the ports, with a note that the exact site matters.
3. **Industrial City and project-site transfers:** a send-this checklist (company, site, gate or meeting point, host pass, times, colleagues, equipment), a site-access callout and a note on repeat journeys.
4. **Dammam Airport (DMM) to Jubail:** a distance table and the confirmed flight-tracking note.
5. **Getting around Jubail:** four local legs.
6. **Intercity:** cards for Dammam, Dammam Airport, Khobar, Dhahran and Riyadh.
7. **Hotels, the Corniche and Al-Fanateer.**
8. **Choosing the right vehicle:** taken from `data/vehicles.ts`.
9. **How booking works:** the four steps in the brief.
10. **Nine FAQs.**
11. **Final quote panel:** "Arrange Your Private Jubail Transfer".

## 2. Files
| File | Change |
|---|---|
| `data/jubail-city-page.ts` | **New.** Copy, figures, photos and FAQs |
| `components/city-transfer/JubailCityView.tsx` | **New.** Layout |
| `app/(main)/taxi-service/[city]/page.tsx` | Jubail render branch (schema plus view) and Jubail OG image. Other cities unchanged |
| `data/cities.ts` | Jubail `metaTitle` and `metaDescription` only (English; the Arabic pages do not read them) |
| `data/photo-credits.ts` | "Private Transfers in Jubail" group |
| `public/images/jubail/` | **New.** 6 WebP photos |

No shared component or template was changed. The view reuses the small primitives in `components/makkah/kit.tsx`.

## 3. Facts and sources
From Wikipedia (Jubail, Jubail Industrial City, Royal Commission for Jubail and Yanbu, King Fahd International Airport):
- Old Jubail was a fishing town until 1975, when it was chosen for a new industrial city.
- Jubail Industrial City was founded in 1975 and covers about 1,016 km², with industrial complexes and port facilities.
- It is run by the Royal Commission for Jubail and Yanbu (founded 21 Sep 1975).
- Dammam Airport is King Fahd International Airport (DMM / OEDF).

Place points come from OpenStreetMap/Nominatim:
- Jubail Commercial Port;
- King Fahd Industrial Port;
- the Corniche;
- the Al-Deffi neighbourhood;
- the DMM terminal.

## 4. Route figures
All routes were checked with OSRM and Valhalla on 29 Nov 2026.

| Leg | Distance | Time |
|---|---|---|
| DMM → old Jubail | 79.2–79.4 km | 59–64 min |
| DMM → Industrial City | 103.8–104.0 km | 66–72 min |
| Old Jubail ↔ Industrial City | 29.8 km | 24–26 min |
| Industrial City → Al-Fanateer | 16.9 km | 14–16 min |
| Old Jubail → Corniche | 6.5–6.7 km | 11–16 min |
| Industrial City → King Fahd Industrial Port | 26.5 km | 41–58 min |
| Old Jubail / Industrial City → Khobar | 101–130 km | 68–85 min |
| Old Jubail → Dhahran | 98 km | 76–84 min |
| Jubail → Dammam | 84–113 km | (from `data/jubail-to-dammam-route.ts`, checked 25 Nov) |
| Jubail → Riyadh | 455–468 km | (from `data/jubail-to-riyadh-route.ts`) |

On the page, times are rounded and described as normal driving, not guarantees.

## 5. Images
All six new photos are from Wikimedia Commons and are listed on `/image-credits`.

| Photo | Author | Licence |
|---|---|---|
| Industrial City marina | Aaiq2005 | CC BY-SA 4.0 |
| Petrochemical plants | J RAWLS | CC BY 2.0 |
| Jubail Commercial Port | saudipics | CC BY-SA 4.0 |
| Coast from the air | Geographer | CC BY-SA 3.0 |
| Evening palms | RajeshUnuppally | Public domain |
| Old-town minaret | anemic silence | Public domain |

The Al-Fanateer Corniche photo (CC0) and the DMM terminal photo were reused, with their existing credits.

## 6. Internal links (12, all verified in the build)
- `/city-transfers`, `/airport-transfers`, `/intercity-transfers`;
- `/airport-transfer/dammam-airport`;
- `/routes/dammam-airport-to-jubail`, `/routes/jubail-to-dammam`, `/routes/jubail-to-dammam-airport`, `/routes/jubail-to-riyadh`;
- `/taxi-service/dammam`, `/taxi-service/khobar`, `/taxi-service/riyadh`.

There is no Jubail ↔ Khobar route page, so the Khobar card links to the Khobar city page. Dhahran has no link.

## 7. Metadata and schema
- **Title:** "Jubail Taxi & Private Transfers | Industrial City, DMM Airport & Business Travel", with a new description.
- **Canonical:** `/taxi-service/jubail`. Hreflang is en plus the existing Arabic page. `index, follow`; no geo tags.
- **Schema:**
  - BreadcrumbList.
  - WebPage, with mentions of Jubail, Jubail Industrial City, the Royal Commission, DMM, Dammam and Khobar, and the marina as primary image.
  - Service, with areaServed Jubail and Jubail Industrial City.
  - FAQPage: 9 questions, matching the visible FAQs exactly.
- No ratings, reviews, prices or offers.

## 8. Quote form
- The existing `QuoteForm` is unchanged, with no backend, CRM or email changes.
- It is prefilled with city "Jubail" and pickup "Jubail". The drop-off placeholder is "Site, hotel, compound or city", and the message placeholder asks for company and site, gate or meeting point, flight, colleagues and equipment.
- An empty POST to `/api/leads` returns 400 (validation). No real lead was sent.

## 9. Tests
- **Build:** `tsc` passes. Lint shows 10 problems (6 errors, 4 warnings), all pre-existing and unchanged. The isolated production build generated all 906 pages.
- **What changed:** the snapshot shows only `/taxi-service/jubail` and `/image-credits`.
- **Links:** none missing.
- **Sitemap:** the page is included.
- **Screenshots:** 390 px and 1440 px, no horizontal overflow, all 9 images load.
- **Claim scan:** clean. The only match was "contract", inside the word "contractors".

## 10. Needs owner confirmation (not published)
- Corporate accounts, contracts, recurring staff or shift transport, or dedicated programmes. The page says only that you can list several dates in one request "and we will tell you what we can quote".
- Whether drivers can enter specific plants or port areas. The page says vehicles enter only where the host has arranged access.
- Calling the site contact ahead ("if your host prefers we call ahead") is offered as an option; confirm you are happy to do it.
- A Jubail ↔ Khobar route page does not exist; one may be worth adding later.

## 11. Inconsistencies found, not changed
- `data/cities.ts` Jubail `highlights` still lists "Corporate and project-site accounts" and "On-time pickups for shift schedules". These are no longer shown on the English page, but they may feed the Arabic city adapter, so I left them alone.
- `/image-credits` labels the Riyadh group "Riyadh City Guide", which uses the word "guide".
- `data/dammam-routes.ts` lists `jubail-to-dammam-airport` as "70 km / 50 min". Routing gives 79 km from old Jubail and about 104 km from the Industrial City.
