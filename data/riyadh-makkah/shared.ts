import { MP, type MPhoto } from "@/data/makkah-photos";

/**
 * Riyadh–Makkah cluster (report 104): facts, photos and vehicles shared by
 *   /routes/riyadh-to-makkah          (city-to-city outbound: data/riyadh-makkah/riyadh-to-makkah.ts)
 *   /routes/riyadh-airport-to-makkah  (landing at RUH, continuing by road: data/riyadh-makkah/riyadh-airport-to-makkah.ts)
 *   /routes/makkah-to-riyadh          (the journey home after Umrah: data/riyadh-makkah/makkah-to-riyadh.ts)
 *
 * VERIFIED (2 Dec 2026)
 *  - Routing, OSRM / Valhalla, to Al-Masjid al-Haram (21.4225, 39.8262):
 *      Kingdom Centre, Olaya (24.7114, 46.6744)  872.1 / 873.2 km · 9.60 / 8.06 h free-flow (reverse 872.2 / 872.6 km)
 *      west Riyadh (24.66, 46.58)               859.5 / 860.6 km · 9.46 / 7.94 h
 *      south Riyadh (24.59, 46.74)              871.3 / 877.1 km · 9.62 / 8.15 h
 *      north Riyadh (24.83, 46.63)              884.3 / 885.5 km · 9.70 / 8.29 h
 *      King Khalid Intl Airport (24.9576, 46.6988) 903.3 / 904.4 km · 9.88 / 8.37 h (reverse 903.0 / 904.3 km)
 *    The route is Route 40, "Makkah Road", for about 800 km. Qarn al-Manazil mosque (21.6335, 40.4270):
 *    789.5 km from Kingdom Centre, 820.6 km from RUH, 83.6 km (≈1 h) before the Haram; it sits on the route.
 *  - Towns along the route (Overpass, places within 4 km of the road; km from Kingdom Centre): Al-Muzahimiyah 57,
 *    Al-Jilh 109, Al-Quway'iyah 171, Ar-Ruwaydah 238, Halaban 291, Zalim 540, Al-Muwayh 593, Al-Hawiyah 765,
 *    As-Sayl al-Kabir 789, Ash-Shara'i 853, Makkah 872. Between Halaban and Zalim (≈250 km) there is no town on the road.
 *    Nominatim places Afif-governorate land at km 400–452 and Al-Muwayh (Makkah Province) at km 501+, so the road
 *    leaves Riyadh Province roughly halfway.
 *  - Qarn al-Manazil: the miqat the Prophet ﷺ set for the people of Najd (Ibn Abbas, Sahih al-Bukhari 1524), at
 *    As-Sayl al-Kabir; Wadi Muharram on the Al-Hada road is the upper end of the same miqat (Wikipedia "As Sayl al
 *    Kabir", Saudipedia "Qarn al-Manazil", "Miqat Wadi Muharram"). Arab News (2020): the site has facilities for pilgrims.
 *  - Air: flights into Jeddah announce the miqat crossing; scholars differ on details of ihram on a plane
 *    (Ministry of Hajj material; IslamQA 132269) — the pages state the practice and point to a scholar.
 *  - Permits: Umrah needs a Nusuk permit, residents included (Wego/Nusuk explainer, 2026). Before Hajj, Makkah entry is
 *    limited to people with a Hajj permit, a Makkah-issued residence or a holy-sites work permit (The National,
 *    13 Apr 2026; Khaleej Times). Dates change each year, so the pages say "check before you book".
 *  - Flights: Riyadh–Taif is flown non-stop by Saudia, flynas and flyadeal, about 1½–1¾ hours (flight-schedule sites).
 *
 * OWNER RULES (project memory): quotation-based price; stops wherever the client asks; no overnight stays;
 *  child-seat sentence verbatim; RUH: meeting point confirmed individually, no flight tracking, name boards,
 *  arrivals-hall promise or free waiting; drivers speak Arabic and Urdu.
 * NOT CLAIMED: fixed or all-inclusive prices, guaranteed pickup or arrival times, waiting-time policies,
 *  vehicle luggage capacities, overnight stays, tolls (there are none on this road that we could verify).
 */

export const RMC_REVIEWED = "2026-12-02";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";

/** Photos added for this cluster (listed on /image-credits). */
export const RMC_NEW_PHOTOS = {
  muwayh: {
    src: "/images/riyadh/al-muwayh-king-abdulaziz-palace.webp",
    alt: "The mud-brick walls and square gate tower of the King Abdulaziz palace in Al-Muwayh under a clear sky",
    caption: "The King Abdulaziz palace in Al-Muwayh, about 590 km along the road",
    w: 1600, h: 793,
    credit: { title: "قصر الملك عبدالعزيز في المويه (2)", author: "عبدالإله الفارس", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("قصر الملك عبدالعزيز في المويه (2).jpg") },
  },
  pilgrims: {
    src: "/images/taif/qarn-al-manazil-pilgrims-in-ihram.webp",
    alt: "Men in white ihram walking along a paved path beside the long buildings of the Qarn al-Manazil miqat",
    caption: "Pilgrims in ihram at the Qarn al-Manazil miqat, As-Sayl al-Kabir",
    w: 1400, h: 1052,
    credit: { title: "Pilgrims at Megat al Sail", author: "King Eliot", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Pilgrims at Megat al Sail.jpg") },
  },
  makkahAerial: {
    src: "/images/makkah/makkah-aerial-view.webp",
    alt: "Makkah seen from a hillside: rows of buildings filling the valleys between rocky mountains, with the Clock Tower rising in the distance",
    caption: "Makkah from the hills, the Clock Tower in the distance",
    w: 1600, h: 964,
    credit: { title: "Makkah Aerial View", author: "King Eliot", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Makkah Aerial View.jpg") },
  },
} satisfies Record<string, MPhoto>;

export const RMC_PHOTOS = {
  ...RMC_NEW_PHOTOS,
  tuwaiq: MP.tuwaiq,
  qarn: MP.qarnManazil,
  fuelStop: MP.fuelStop,
  // Cropped copy of the shared RUH terminal photo (removes the windscreen edges); same source and credit.
  ruh: { ...MP.ruh, src: "/images/riyadh/king-khalid-airport-terminal-frontage.webp", w: 1400, h: 950 },
  riyadh: MP.riyadhSkyline,
};

/** Vehicle choice by group size (same fleet bands used on the other long-distance Riyadh pages). */
export const RMC_VEHICLES = [
  { who: "1–3 people", pick: "Sedan", note: "Economy, Comfort or Business class" },
  { who: "Up to 5 people", pick: "SUV", note: "More room for bags on a long day" },
  { who: "Up to 9 people", pick: "Van", note: "Families travelling together" },
  { who: "10–18 people", pick: "Minibus", note: "Groups and extended families" },
];

export const CHILD_SEATS = "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.";
