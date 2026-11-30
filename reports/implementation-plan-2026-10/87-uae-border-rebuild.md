# 87 — UAE border page rebuild (`/border-transfers/uae-border`)

Date: 30 November 2026 · English only · **uncommitted, for review**

## 1. Files

| File | Change |
|---|---|
| `data/uae-border-page.ts` | New. All page copy, 12 FAQs, hero photo and credit, and the review date (`2026-11-30`). Its header comment lists the sources and routing figures. |
| `components/border-hub/UaeBorderView.tsx` | New. The dedicated layout. |
| `app/(main)/border-transfers/[border]/page.tsx` | +59 lines. A `uae-border` branch renders the new view and its schema. The other border pages still use the generic `BorderHubView`. |
| `data/borders.ts` | Only the uae-border `metaTitle` and `metaDescription` changed. |
| `data/photo-credits.ts` | New group "Saudi Arabia to UAE Border Transfer" for the hero photo. |
| `public/images/dammam/rub-al-khali-sunset.webp` | New, 1600×1200. |

The build diff against the Taif baseline: of 900 snapshotted pages, 2 changed (`border-transfers/uae-border` and `image-credits`). No Arabic page, blog article or other page changed.

## 2. URL, indexability and sitemap

- The URL is unchanged.
- The canonical is self-referencing.
- Robots is `index, follow`.
- The page is still in the sitemap.
- No redirects, 410 responses or noindex were added.
- The page has no hreflang, as before (border pages have no Arabic version).
- There are no geo meta tags.

## 3. Title and meta

- **Title:** "Saudi Arabia to UAE Border Transfer | Private Car to Al Batha"
- **Description:** "Private road transfer from Dammam, Khobar, Hofuf or Riyadh to the Saudi side of Al Batha Border Crossing (UAE side: Al Ghuwaifat). Onward UAE travel is arranged separately. Request a quotation."
- The old description ended "Fixed price." That claim has been removed.

## 4. Structure

- One H1: "Saudi Arabia to UAE Private Border Transfer".
- The H2s in order:
  1. Understanding your journey
  2. Pickup cities
  3. The road to Al Batha
  4. What happens at the border?
  5. Documents and preparation
  6. What's included, and what's separate
  7. Choosing your vehicle
  8. How to book
  9. FAQs
  10. CTA with the quote form
- About 1,400 words.
- The word "guide" is not used.

## 5. Service boundary

- The required sentence appears word for word, in a banner directly below the hero: "Our transfer takes you to the Saudi side of Al Batha Border Crossing. Border formalities and onward transportation in the UAE are separate arrangements."
- The six-step journey labels who is responsible for each step (You / Us / Authorities / Separate). On desktop a "Transfer ends here" divider sits between step 4 and step 5.
- The page never says the vehicle crosses the border. It also makes no claims about UAE-side transport, UAE admission, visa or clearance help, handovers at the border, or border waiting times.
- Every mention of "into the UAE" refers to the traveller's own onward arrangements.

## 6. Pickup cities and figures

The figures were routed on 30 November 2026 with OSRM and Valhalla to the Saudi facility (24.1269, 51.5784):

| From | Page figure | OSRM / Valhalla |
|---|---|---|
| Dammam | ≈350 km, about 4 h | 349.7 / 353.0 km |
| Khobar | ≈347 km, about 4 h | 346.5 / 348.4 km |
| Hofuf | ≈282 km, 3–3½ h | 282.0 / 281.4 km |
| Riyadh | ≈545 km, 6½–7 h | 541.6 / 549.4 km |
| DMM airport (note) | ≈365 km, about 4¼ h | 364.9 / 366.9 km |

The page labels these as estimates, not guaranteed journey times.

## 7. Border status: **OWNER TO CONFIRM**

- The page does not say whether the crossing is open, closed or operating normally.
- Third-party reports from October 2026 describe it as open. An undated report mentions a closure in March. I found no current official statement.
- The page instead asks travellers to check the current status before they leave, using the official sources.

## 8. Documents and official sources

- The documents list is general: a valid passport and entry permission; Saudi residency, exit and re-entry documents for residents; the current status and rules; an onward plan.
- The page makes no statement about who is eligible to cross.
- Official source links:
  - icp.gov.ae (HTTP 200)
  - u.ae (HTTP 200)
  - absher.sa (no response from this machine, probably geo or bot blocking; please check it in a browser)

## 9. Privacy

- The form does not ask for passport, visa or identity numbers or documents.
- The privacy note and the form's message placeholder both ask customers not to send them.
- The form is the existing `QuoteForm`, prefilled with:
  - service type "UAE border transfer (to Al Batha, Saudi side)"
  - drop-off "Al Batha Border Crossing (Saudi side)"
- The backend, CRM and anti-spam are unchanged.

## 10. Structured data

- Types: BreadcrumbList, WebPage, Service and FAQPage.
  - WebPage has `mentions` (Al Batha, Al Ghuwaifat, UAE, Dammam, Khobar, Hofuf, Riyadh), `primaryImageOfPage` with licence and credit, and `dateModified`.
  - Service has `@id` `#service` and serviceType "Border Transfer".
- **FAQ parity:** the schema has 12 FAQs and the page shows 12. They match exactly.

## 11. Internal links

There are 13 internal links and none are missing:

- Home and `/border-transfers`
- Route pages:
  - `/routes/dammam-to-al-batha-border`
  - `/routes/riyadh-to-al-batha-border`
  - `/routes/al-batha-border-to-dammam`
- Distance pages:
  - `/distance/dammam-to-al-batha-border-distance`
  - `/distance/riyadh-to-al-batha-border-distance`
- City pages:
  - `/taxi-service/dammam`
  - `/taxi-service/khobar`
  - `/taxi-service/hofuf`
  - `/taxi-service/riyadh`
- `/airport-transfer/dammam-airport`
- `/border-transfers/qatar-border`

The page does not link to the Dubai or Abu Dhabi route pages (see point 14).

## 12. Images and credits

- The page has 6 images, all with alt text and none broken.
- The new hero is "Rub al khali sunset Nov 2007" by Javierblas, CC BY-SA 3.0, from Wikimedia Commons.
- The other images are existing site photos (the Al Batha corridor, Khobar water tower, Hofuf palms, Riyadh skyline, vehicles).
- The credit is listed on `/image-credits` only; there are no credits under the photos.

## 13. QA results

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean. |
| Lint | 10 problems (6 errors, 4 warnings), the same as the pre-existing baseline. |
| Build | Passed, 906/906 pages. |
| Screenshots (390 px and 1440 px) | No horizontal overflow and no broken images. Brand colours only (midnight, brass, sand, white). No white text on brass. |
| Lead endpoint | An empty POST to `/api/leads` returns 400. No real lead was submitted. |
| Wording scan | No "subject to availability", "fixed price", open/closed status, flight tracking, name boards, overnight stays or "immediate" pickup. The only "24/7" is the confirmed service statement. |

## 14. Owner items and contradictions elsewhere (not changed)

1. **Border status:** confirm before any status wording goes on the page (point 7).
2. **Return pickups:** the FAQ says pickups from the Saudi side of Al Batha back to the city can be requested by quotation. Please confirm this.
3. **UAE-city route pages:** `dammam-to-dubai`, `jeddah-to-dubai`, `riyadh-to-dubai` and `riyadh-to-abu-dhabi` imply a service into the UAE. This contradicts the Saudi-side boundary on this page. They are left as they are because the brief said not to change other pages.
4. **Other GCC and Jordan pages** still mention overnight stops and fixed prices. These are still open from earlier reports.
5. **Absher link:** check that it opens in a browser.
