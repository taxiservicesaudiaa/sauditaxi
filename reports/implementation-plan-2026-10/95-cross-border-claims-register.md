# 95c — Cross-border claims register (before any change)

Prepared 1 December 2026 from the current build of the site, which is the same as the live site at commit `f5b849f`. **No page has been changed.**

Under condition 12, every cross-border route stays as it is until you confirm how the service actually works. This register records what the pages say today.

## 1. Bahrain / King Fahd Causeway cluster (next rebuild): checked word for word

Every Bahrain page describes a **through-service**: the same car and driver cross the causeway. Quotes are taken from the pages as they are now.

| Claim on the pages | Example wording | Where |
|---|---|---|
| **Our car crosses the causeway into Bahrain** | "drives you across the King Fahd Causeway to Manama or wherever in Bahrain you're headed, door to door"; "no need to change vehicles at the border" | dammam-airport-to-bahrain, khobar-to-bahrain, dammam-to-bahrain, riyadh-to-bahrain, border-transfers/bahrain-causeway |
| **Pickups inside Bahrain** (hotels, offices, Seef, the Diplomatic Area) | "collects you from wherever you're staying in Bahrain — a Manama hotel, a Seef District office…"; "Pickup from your exact Manama address" | bahrain-to-khobar, bahrain-to-riyadh, manama-to-dammam |
| **Meeting at Bahrain International Airport (Muharraq arrivals)** | "meets you at Muharraq arrivals"; "Your driver waits inside Muharraq arrivals" | bahrain-airport-to-dammam, bahrain-airport-to-khobar |
| **Drop-off anywhere in Bahrain, including BAH departures** | "the drop-off can be central Manama or elsewhere in the country"; "goes all the way across the causeway to BAH departures in Muharraq, with no vehicle change" | khobar-to-bahrain, dammam-to-bahrain, khobar-to-bahrain-airport, dammam-to-bahrain-airport |
| **We pay or arrange the causeway toll, insurance and vehicle documents** | "There's a causeway toll and cross-border vehicles need valid insurance and documentation, both of which we handle as part of the transfer" | khobar-to-bahrain, dammam-to-bahrain, dammam-to-bahrain-airport, khobar-to-bahrain-airport, border-transfers/bahrain-causeway |
| **Fixed price that doesn't change with border queues** | "the fixed price you agree covers the crossing regardless of how long it takes" | All 11 pages and the border page |
| **The driver waits with you through the crossing** | "Your driver waits with you through the crossing" | khobar-to-bahrain |
| **Flight tracking and free waiting** | "We track your flight and adjust pickup automatically, with free waiting time included" | bahrain-airport-to-khobar, dammam-airport-to-bahrain, dammam-to-bahrain |
| **Rest stops built in, at no extra cost** | "we build in rest stops … at no extra cost since the fare is fixed" | bahrain-to-riyadh, riyadh-to-bahrain |
| **Pickup coverage (border page)** | "We collect from Khobar, Dammam, Jubail, Hofuf, and other Eastern Province locations" | border-transfers/bahrain-causeway |

Pages in the cluster: `/routes/khobar-to-bahrain`, `/routes/bahrain-to-khobar`, `/routes/dammam-to-bahrain`, `/routes/manama-to-dammam`, `/routes/dammam-airport-to-bahrain`, `/routes/bahrain-airport-to-dammam`, `/routes/bahrain-airport-to-khobar`, `/routes/khobar-to-bahrain-airport`, `/routes/dammam-to-bahrain-airport`, `/routes/riyadh-to-bahrain`, `/routes/bahrain-to-riyadh`, `/border-transfers/bahrain-causeway`. Plus their distance pages and the four causeway-related blog posts, which are kept as they are.

### Questions to confirm before the Bahrain rebuild

1. **Does our vehicle cross the King Fahd Causeway into Bahrain**, or does the service end on the Saudi side (as on the UAE, Qatar and Jordan pages)?
2. If it crosses:
   - **Pickups:** do we collect inside Bahrain (hotels and offices in Manama, Seef, Juffair)?
   - **Bahrain International Airport:** do we collect there, and drop off there?
   - **Drop-offs:** anywhere in Bahrain?
3. **Causeway toll, Bahrain vehicle insurance and permits:** included in the quotation, or charged separately?
4. **Do the same driver and vehicle stay with the passengers through Passport Island?**
5. **Bahrain Airport (BAH) arrivals:** flight tracking, free waiting and a meeting inside arrivals? (These are not confirmed for JED, RUH or TIF.)
6. **Pickup cities on the Saudi side:** Khobar, Dammam, Dhahran, Jubail, Hofuf, Riyadh, DMM airport. Is that the full list?

## 2. Other cross-border routes: automatic indicators only

These flags come from searching each page's text. They show what to check, not confirmed findings.

- They can give false positives. For example, the rebuilt `dammam-to-al-batha-border` page is flagged only because it uses words like "across".
- Each page will be quoted word for word, as in section 1, before it is changed.

| Page | Says our car crosses | Pickup abroad | Drop-off abroad | Fees / permits handled | Fixed price | Flight tracking | Free waiting | Rest stops |
|---|---|---|---|---|---|---|---|---|
| `/routes/abu-dhabi-to-riyadh` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/al-batha-border-to-dammam` | – | – | – | – | yes | – | – | yes |
| `/routes/al-batha-border-to-riyadh` | – | – | – | – | yes | – | – | yes |
| `/routes/al-khobar-to-doha` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/alula-to-amman` | yes | yes | yes | yes | yes | – | – | yes |
| `/routes/amman-to-alula` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/amman-to-madinah` | – | yes | – | yes | yes | – | – | yes |
| `/routes/amman-to-tabuk` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/dammam-airport-to-doha` | – | – | yes | – | yes | yes | yes | yes |
| `/routes/dammam-airport-to-khafji-border` | yes | yes | – | – | yes | yes | yes | – |
| `/routes/dammam-to-dubai` | yes | yes | yes | yes | yes | – | – | yes |
| `/routes/dammam-to-khafji-border` | yes | yes | – | – | yes | yes | – | yes |
| `/routes/dammam-to-kuwait-airport` | – | – | – | – | yes | yes | – | yes |
| `/routes/dammam-to-kuwait-city` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/dammam-to-qatar-border` | – | yes | – | yes | yes | – | – | yes |
| `/routes/doha-to-al-khobar` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/doha-to-dammam-airport` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/doha-to-riyadh` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/dubai-to-dammam` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/dubai-to-jeddah` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/dubai-to-riyadh` | – | yes | yes | yes | yes | – | – | yes |
| `/routes/jeddah-to-dubai` | yes | yes | yes | yes | yes | – | – | yes |
| `/routes/khafji-border-to-dammam-airport` | – | yes | – | – | yes | – | – | – |
| `/routes/khafji-border-to-dammam` | – | yes | – | – | yes | – | – | yes |
| `/routes/kuwait-airport-to-dammam` | – | – | – | – | yes | yes | yes | yes |
| `/routes/kuwait-city-to-dammam` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/kuwait-city-to-riyadh` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/madinah-to-amman` | yes | yes | yes | yes | yes | – | – | yes |
| `/routes/riyadh-to-abu-dhabi` | yes | – | yes | yes | yes | – | – | yes |
| `/routes/riyadh-to-al-batha-border` | yes | – | – | – | yes | – | – | yes |
| `/routes/riyadh-to-doha` | – | yes | yes | – | yes | yes | – | yes |
| `/routes/riyadh-to-dubai` | yes | yes | yes | yes | yes | – | – | yes |
| `/routes/riyadh-to-kuwait-city` | yes | yes | yes | – | yes | yes | – | yes |
| `/routes/riyadh-to-qatar-border` | yes | yes | – | yes | yes | – | – | yes |
| `/routes/tabuk-to-amman` | yes | yes | yes | yes | yes | – | – | yes |
| `/border-transfers/kuwait-border` | yes | yes | – | – | yes | – | – | yes |

The rebuilt `/routes/dammam-to-al-batha-border` (Saudi side only) and the rebuilt UAE, Qatar and Jordan border pages are not listed.

### The contradiction to resolve

The rebuilt UAE, Qatar and Jordan border pages say the transfer **ends on the Saudi side**. The route pages above describe pickups and drop-offs in Doha, Kuwait City, Dubai, Abu Dhabi and Amman. Please confirm, for each country:

| Country | Crossing(s) | Our car crosses? | Pickups abroad? | Drop-offs abroad? | Toll / permits / insurance? |
|---|---|---|---|---|---|
| Bahrain | King Fahd Causeway | ? | ? | ? | ? |
| Qatar | Salwa / Abu Samra | ? | ? | ? | ? |
| UAE | Al Batha / Al Ghuwaifat | ? | ? | ? | ? |
| Kuwait | Al Khafji / Nuwaiseeb, Al Raqaei | ? | ? | ? | ? |
| Jordan | Al Haditha, Al Durra, Halat Ammar | ? | ? | ? | ? |

## 4. Owner answers: Bahrain (1 December 2026, after report 99)

"Yes to all" to these questions:

| Question | Answer |
|---|---|
| Do Eastern Province → Bahrain trips (Khobar, Dammam, Dhahran, Jubail, Hofuf) use the same car all the way to the Bahrain destination? | Yes |
| Can you pick up inside Bahrain, and is Bahrain → Saudi the same service? | Yes |
| How should the causeway toll, Bahrain insurance and permits be described? | "Yes": wording still to be fixed (see below) |
| Should 24/7 go on the cross-border pages? | Yes |

Earlier answers on record (report 09, rev. 2):

- "tolls and border fees vary by route or quote; the confirmed quotation controls";
- "passengers and drivers confirm applicable requirements".

Until the toll wording is settled, rebuilt Bahrain pages use the quotation-based wording.

Still not confirmed for Bahrain International Airport: flight tracking, name boards, free waiting, luggage help. No fixed price.

**Toll wording, chosen by the owner the same day:** "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." This replaces the quotation-based fallback above.
