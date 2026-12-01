# 96 — Bahrain Airport → Dammam page rebuild (`/routes/bahrain-airport-to-dammam`)

Date: 1 December 2026 · English only · **uncommitted, for review**

## 1. Confirmed service (owner, 1 December 2026)

The driver collects the customer at Bahrain International Airport and drives **the same vehicle** across the King Fahd Causeway to the customer's destination in Dammam. There is no planned vehicle or driver handover at the border. This is recorded in project memory.

**Not published** (not confirmed):

- flight tracking at BAH;
- name boards;
- a guaranteed meeting inside the arrivals hall;
- luggage help;
- free waiting;
- the causeway toll being included;
- fixed or all-inclusive pricing;
- border processing times.

## 2. What changed

**Old page.** The shared GCC → Saudi template (`data/gcc-to-saudi-route-content.ts`) plus the `routes.ts` record. It said:

- "~100 km, 1 hr 45 min + border";
- "Meet-and-greet inside … arrivals";
- "Flight tracked";
- "the fixed price".

**New page.** A dedicated long-route page (view `bah-dammam`) with a "one continuous journey" layout in the brand palette:

| Section | Content |
|---|---|
| Hero | Photo of the causeway. H1 "Private Transfer from Bahrain Airport to Dammam". Quote and WhatsApp CTAs. Two figure cards: central Dammam ≈77–81 km (about 1–1¼ h of driving) and DMM ≈109–112 km (about 1¼–1½ h), with the note "time at the border is not included and varies". |
| Journey at a glance | Pickup BAH (Muharraq), destination Dammam, border King Fahd Causeway, cross-border private transfer |
| How the journey unfolds | Four stages under one unbroken brass ribbon: "Same vehicle · same driver · from the airport to Dammam". Bahrain and Border → Saudi Arabia zones are shaded. |
| Route map | SVG from the OSRM geometry, labelled Bahrain Airport (Muharraq), Border · Passport Island (approximate), Al Khobar, Dammam, Bahrain / Saudi Arabia, 10 km scale and north arrow |
| Starting from Muharraq | BAH is on Muharraq Island, not central Manama; the road via Manama to Al Jasra; the meeting arrangement is confirmed individually. New-terminal photo. |
| Crossing the King Fahd Causeway | 25 km; Passport Island; the vehicle and driver continue; the authorities decide; no guaranteed border time. Links to the KFCA site and the causeway blog post. |
| One vehicle, one continuous journey | Dedicated benefit section with four points |
| Dammam or King Fahd International Airport? | Two cards with separate distances (the two places are about 30 km apart) |
| Who this transfer suits | Four groups |
| Documents and border preparation | Passport, Saudi entry permission where it applies, Bahrain residency documents, customs. Four official sources and a privacy note. |
| Vehicle options | Vehicle list from the existing fleet data |
| How booking works | Five steps |
| Quote form | Pickup prefilled "Bahrain International Airport", drop-off "Dammam". Flight field shown (optional). Message prompt for flight, bags and child-seat ages. |
| FAQs | The 10 requested questions |

## 3. Files

**Created**

- `data/bahrain-airport-to-dammam-route.ts`
- `components/routes/BahrainAirportDammamView.tsx`
- `public/images/bahrain/king-fahd-causeway-from-bahrain.webp`
- `public/images/bahrain/bahrain-airport-new-terminal.webp`
- `public/images/bahrain/causeway-border-area.webp`
- This report

**Modified**

- `data/long-route-pages.ts`: new entry and `"bah-dammam"` added to the view union.
- `app/(main)/routes/[slug]/page.tsx`: import and render branch. The long-route check already runs before the GCC template.
- `data/routes.ts`: only the bahrain-airport-to-dammam record changed:
  - distance and duration corrected;
  - intro, about and notes cleaned;
  - new meta;
  - `lastUpdated` set;
  - old `sections` and `faqs` emptied (no longer rendered).
- `data/photo-credits.ts`: one new group.

**Unchanged:** `data/gcc-to-saudi-route-content.ts`. Its entry for this slug is simply no longer used by this page; the other GCC routes still use the template.

## 4. Verified facts and sources

**Routing.** OSRM / Valhalla, 1 December 2026, from Bahrain International Airport (aerodrome 26.2697, 50.6329):

| To | OSRM | Valhalla | Shown |
|---|---|---|---|
| Central Dammam (26.4344, 50.1033) | 77.2 km, 62 min | 80.9 km (118 min including a border allowance) | ≈77–81 km, about 1–1¼ h of driving |
| King Fahd International Airport (26.4712, 49.7979) | 109.2 km, 80 min | 112.4 km | ≈109–112 km, about 1¼–1½ h of driving |
| Al Khobar Corniche | 55.0 km, 46 min | 58.0 km | not shown |

- **Driving time** uses OSRM, because Valhalla's times include a border allowance. Border time is always stated separately.
- **The old 100 km / 1 h 45 figure** has been replaced.
- **Road.** OSRM steps: Airport Avenue → Shaikh Isa bin Salman bridge to Manama → King Faisal Highway → Shaikh Khalifa bin Salman and Shaikh Isa bin Salman highways → King Fahd Causeway → Al Khobar → Dammam.
- **Wikipedia, "King Fahd Causeway":** 25 km of bridges and embankments between Khobar and Al Jasra; customs and immigration facilities on the artificial Middle Island, known as Passport Island.
- **Wikipedia, "Bahrain International Airport":** on Muharraq Island, next to Manama.
- **Dammam centre to DMM:** 30.7 km in a straight line, so "about 30 km apart".

**Official sources** (loaded in Chrome, 1 December 2026):

| Source | Notes |
|---|---|
| kfca.sa/en | King Fahd Causeway Authority. The site shows average crossing times. |
| ksavisa.sa | Official government banner |
| zatca.gov.sa | Saudi customs |
| evisa.gov.bh | Says "the only official website" |

Not used: npra.gov.bh (timed out) and bahrain.bh (403).

**Toll.** Valhalla marks a toll section on the causeway, but I found no official toll wording to cite. The page does not mention a toll amount or say it's included; prices come only from the quotation.

**Images:**

| File | Commons source | Author | Licence |
|---|---|---|---|
| Hero | "Saudi Bahrain Bridge.jpg" (cropped) | Mohamed Ghuloom | CC BY 3.0 |
| Terminal | "Bahrain International Airport (New Terminal).jpg" | Shibu Parambil Varghese | CC BY-SA 4.0 |
| Border area | "KingFahdCauseway01.jpg" | Navin Shetty Brahmavar | CC BY 3.0 |

All three are credited on `/image-credits`. The Dammam and DMM card photos are existing credited site photos.

## 5. SEO and structured data

**Title:** "Bahrain Airport to Dammam Private Transfer | One Car via the Causeway"

**Meta description (161 characters):** "Private car from Bahrain International Airport to Dammam in the same vehicle across the King Fahd Causeway: about 77–81 km plus border time. Request a quotation."

**Indexing.** One H1. The canonical is self-referencing, robots is `index, follow`, the page is still in the sitemap and the en/ar hreflang pair is kept.

**JSON-LD**

- BreadcrumbList.
- WebPage, with `mentions` for:
  - Bahrain International Airport (BAH), Muharraq, Manama;
  - King Fahd Causeway, Al Khobar, Dammam;
  - King Fahd International Airport (DMM), Bahrain, Saudi Arabia;
  - all Wikipedia links return 200.
- `primaryImageOfPage` with credit and licence.
- Service (serviceType "Cross-border Airport Transfer", coordinates).
- FAQPage. **Parity: 10 in the schema and 10 on the page, an exact match.**

**Internal links (8, none missing):**

- `/blog/king-fahd-causeway-guide`
- `/taxi-service/dammam`
- `/airport-transfer/dammam-airport`
- `/taxi-service/khobar`
- `/distance/bahrain-airport-to-dammam-distance`
- `/border-transfers`
- the breadcrumbs (`/`, `/intercity-transfers`)

Not linked:

- the other Bahrain route pages and `/border-transfers/bahrain-causeway`, because their cross-border claims are still unconfirmed;
- the return page `/routes/dammam-to-bahrain-airport`, for the same reason.

## 6. Test results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. No new problems. |
| Build | Passed, 906/906 pages. |
| Build diff vs the previous build | 10 of 900 pages changed: this page and `/image-credits`, plus eight pages whose related-route card for this route now shows "≈77–81 km · 1–1¼ hours + border" instead of the old figures: `cities/dammam`, `bahrain-airport-to-khobar`, `bahrain-to-khobar`, `bahrain-to-riyadh`, `dubai-to-dammam`, `kuwait-airport-to-dammam`, `kuwait-city-to-dammam`, `manama-to-dammam`. No other text changed on those pages. |
| Arabic pages | Unchanged. |
| Screenshots | 390 px and 1440 px: no overflow, no broken images. |
| Quote form | Name, phone/WhatsApp, email, pickup ("Bahrain International Airport"), drop-off ("Dammam"), date, time, passengers, luggage, vehicle, flight (optional) and message. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was sent. |
| Claims scan | No fixed price, flight tracking, name board, arrivals-hall meeting, free waiting, luggage help, toll-included, "subject to availability" or fixed border times. The remaining matches are negations ("can't guarantee", "no planned change of car"). The word "guide" no longer appears. |

## 7. Remaining uncertainties and owner questions

1. **Meeting at BAH.** The page says the meeting arrangement is confirmed individually. Is there a standard meeting point (for example outside arrivals) you'd like stated?
2. **Causeway toll and Bahrain vehicle paperwork.** Not mentioned. Do you want the page to say how these are handled in the quotation?
3. **Return journey (Dammam → Bahrain Airport).** The FAQ only says "ask … and we'll confirm". Is the reverse direction also the same-vehicle service?
4. **Other Bahrain routes.** Khobar ↔ Bahrain, Manama → Dammam, Riyadh ↔ Bahrain, the BAH ↔ Khobar pair and the causeway border page are still unchanged and unconfirmed (see `95-cross-border-claims-register.md`). Does the same arrangement apply to them?
5. **Indexing.** Add this page to the end of the indexing schedule once approved and live.
