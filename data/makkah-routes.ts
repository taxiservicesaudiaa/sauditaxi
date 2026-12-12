import type { Route } from "./routes";
import { MAKKAH_DAMMAM_FAQS } from "./makkah-to-dammam-route";

/**
 * Makkah intercity + departure routes, merged into the main routes array in
 * data/routes.ts. Kept separate so routes.ts stays readable. Paragraph strings
 * in `sections` may contain inline single-quoted <a href='/...'> links.
 *
 * Long-haul routes (Riyadh, Dammam, AlUla, Abha) honestly note that flying is
 * often faster and position the private car for door-to-door comfort, heavy
 * luggage, and flexible stops. Makkah entry is for Muslims only — routes into
 * Makkah reflect this.
 */
export const makkahRoutes: Route[] = [
  {
    slug: "makkah-to-riyadh",
    from: "Makkah",
    to: "Riyadh",
    category: "intercity",
    // Rendered by components/routes/riyadh-makkah/MakkahRiyadhHomeView.tsx (data/riyadh-makkah/, report 104).
    distance: "≈870 km",
    duration: "9½–11 hours with stops",
    intro: "A private car from your Makkah hotel to your door in Riyadh after Umrah, with room for your bags and Zamzam, arranged by quotation.",
    about: "A private car from your Makkah hotel to your door in Riyadh after Umrah, with room for your bags and Zamzam, arranged by quotation.",
    notes: [
      "Pickup at your Makkah hotel or the nearest point open to vehicles",
      "Room for bags and Zamzam, agreed in your quotation",
      "Stops for prayer, food and rest wherever you ask",
      "Drop-off at your door in Riyadh",
    ],
    relatedCitySlugs: ["makkah", "riyadh"],
    lastUpdated: "2026-12-02",
    metaTitle: "Makkah to Riyadh Private Transfer After Umrah | Free Quote",
    metaDescription: "Going home after Umrah? A private car from your Makkah hotel to your door in Riyadh, with room for bags and Zamzam and stops when you need. Get a quote.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    slug: "riyadh-to-makkah",
    from: "Riyadh",
    to: "Makkah",
    category: "intercity",
    // Rendered by components/routes/riyadh-makkah/RiyadhMakkahRoadView.tsx (data/riyadh-makkah/, report 104).
    distance: "≈870 km",
    duration: "10–11 hours with stops",
    intro: "A private car from your Riyadh address to your Makkah hotel, about 870 km on Route 40 with prayer, meal and miqat stops, arranged by quotation.",
    about: "A private car from your Riyadh address to your Makkah hotel, about 870 km on Route 40 with prayer, meal and miqat stops, arranged by quotation.",
    notes: [
      "Pickup at your home, hotel or office in Riyadh",
      "Prayer, meal and rest stops wherever you ask",
      "Stop at the Qarn al-Manazil miqat to enter ihram",
      "Drop-off at your Makkah hotel or the nearest point open to vehicles",
    ],
    relatedCitySlugs: ["riyadh", "makkah"],
    lastUpdated: "2026-12-02",
    metaTitle: "Riyadh to Makkah Private Transfer by Road | Get a Free Quote",
    metaDescription: "Private car from your Riyadh door to your Makkah hotel: about 870 km on Route 40, with prayer and meal breaks and the Qarn al-Manazil miqat stop. Get a quote.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    slug: "makkah-to-kaec",
    from: "Makkah",
    to: "King Abdullah Economic City",
    category: "intercity",
    // Rendered by components/makkah/MakkahLongRouteViews.tsx (data/makkah-pages/makkah-long-routes.ts).
    distance: "160–175 km",
    duration: "About 2 hours",
    intro:
      "A private transfer from your Makkah hotel to your address in King Abdullah Economic City, arranged by quotation.",
    about:
      "A private transfer from your Makkah hotel to your address in King Abdullah Economic City, arranged by quotation.",
    notes: [
      "Pickup from your Makkah hotel",
      "Via Jeddah and the coast road",
      "Drop-off anywhere in KAEC",
      "Returns quoted together",
    ],
    relatedCitySlugs: ["makkah", "jeddah"],
    lastUpdated: "2026-11-29",
    metaTitle: "Makkah to KAEC Private Transfer | King Abdullah Economic City",
    metaDescription:
      "From your Makkah hotel to King Abdullah Economic City via Jeddah: about 160–175 km, around 2 hours. Request a quotation.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    slug: "makkah-to-yanbu",
    from: "Makkah",
    to: "Yanbu",
    category: "intercity",
    // Rendered by components/makkah/MakkahLongRouteViews.tsx (data/makkah-pages/makkah-long-routes.ts).
    distance: "385 km",
    duration: "4–4½ hours",
    intro:
      "A private transfer from your Makkah hotel to your address in Yanbu, arranged by quotation.",
    about:
      "A private transfer from your Makkah hotel to your address in Yanbu, arranged by quotation.",
    notes: [
      "Pickup from your Makkah hotel",
      "Yanbu Al-Bahr or the industrial city",
      "A stop on the way if you need one",
      "Drop-off at your Yanbu address",
    ],
    relatedCitySlugs: ["makkah", "yanbu"],
    lastUpdated: "2026-11-29",
    metaTitle: "Makkah to Yanbu Private Transfer | About 385 km Up the Coast",
    metaDescription:
      "From your Makkah hotel to Yanbu Al-Bahr or Yanbu Industrial City: about 385 km, 4–4½ hours. Request a quotation.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    slug: "makkah-to-alula",
    from: "Makkah",
    to: "AlUla",
    category: "intercity",
    // Rendered by components/makkah/MakkahLongRouteViews.tsx (data/makkah-pages/makkah-long-routes.ts).
    distance: "730 km",
    duration: "9–10 hours",
    intro:
      "A private transfer from your Makkah hotel to your stay in AlUla, arranged by quotation.",
    about:
      "A private transfer from your Makkah hotel to your stay in AlUla, arranged by quotation.",
    notes: [
      "Pickup from your Makkah hotel",
      "Stops wherever you need",
      "Rest stops on the way",
      "Drop-off at your AlUla hotel or resort",
    ],
    relatedCitySlugs: ["makkah", "alula"],
    lastUpdated: "2026-11-29",
    metaTitle: "Makkah to AlUla Private Transfer | In One Day or via Madinah",
    metaDescription:
      "From your Makkah hotel to AlUla: about 730 km, 9–10 hours with stops wherever you need. Request a quotation.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    // Rendered by its own layout (components/routes/MakkahDammamRouteView.tsx);
    // page copy lives in data/makkah-to-dammam-route.ts. Distance/duration
    // below also feed route cards elsewhere on the site.
    slug: "makkah-to-dammam",
    from: "Makkah",
    to: "Dammam",
    category: "intercity",
    distance: "1,250–1,300 km",
    duration: "approx. 12–13 hours",
    lastUpdated: "2026-11-29",
    h1: "Private Transfer from Makkah to Dammam",
    intro:
      "A long-distance private transfer from Makkah to Dammam, Khobar or Dhahran, about 1,250–1,300 km through Riyadh, for families, groups and travellers with heavy luggage who prefer the road to flying.",
    about:
      "Makkah to Dammam is about 1,250–1,300 km by road, normally through Riyadh, with roughly 12–13 hours of driving before stops. Flying from Jeddah is much faster; the private car suits families, groups and heavy luggage.",
    notes: [
      "About 1,250–1,300 km, roughly 12–13 hours of driving before stops",
      "Flying from Jeddah is much faster; the car suits families, groups and luggage",
      "Stops for prayer, meals and rest wherever you need",
      "Drop-off in Dammam, Khobar or Dhahran",
    ],
    relatedCitySlugs: ["makkah", "dammam", "riyadh"],
    metaTitle: "Makkah to Dammam Private Transfer | About 1,280 km via Riyadh",
    metaDescription:
      "From your Makkah hotel to Dammam, Khobar or Dhahran: about 1,280 km through Riyadh, 14–15 hours including stops wherever you need. Request a quotation.",
    keywords: [
      "makkah to dammam private transfer",
      "makkah to dammam taxi",
      "makkah to dammam by road",
      "makkah to dammam private car",
      "makkah to eastern province taxi",
    ],
    faqs: MAKKAH_DAMMAM_FAQS,
  },
  {
    slug: "makkah-to-abha",
    from: "Makkah",
    to: "Abha",
    category: "intercity",
    // Rendered by components/makkah/MakkahLongRouteViews.tsx (data/makkah-pages/makkah-long-routes.ts).
    distance: "640–700 km",
    duration: "8–9 hours",
    intro:
      "A private transfer from your Makkah hotel to your address in Abha, arranged by quotation.",
    about:
      "A private transfer from your Makkah hotel to your address in Abha, arranged by quotation.",
    notes: [
      "Pickup from your Makkah hotel",
      "Through Taif and Al-Baha",
      "Stops wherever you need",
      "Drop-off at your Abha address",
    ],
    relatedCitySlugs: ["makkah", "abha"],
    lastUpdated: "2026-11-29",
    metaTitle: "Makkah to Abha Private Transfer | Through Taif and Al-Baha",
    metaDescription:
      "From your Makkah hotel to Abha in the Asir mountains: about 640–700 km, 8–9 hours with stops, through Taif and Al-Baha, with stops wherever you need. Request a quotation.",
    sections: [],
    faqs: [],
    keywords: [],
  },
  {
    slug: "makkah-to-jeddah-airport",
    // Rendered by its rebuilt view (data/makkah-to-jeddah-airport-route.ts, rebuilt 12 Dec 2026 with prices and Arabic).
    metaTitle: "Makkah to Jeddah Airport Transfer | Book Your Ride to Your Flight",
    metaDescription: "Makkah to Jeddah Airport (JED) by private car: about 95 km, around 1¼ hours, pickup time set back from your flight. From SAR 300 sedan, SAR 350 Staria, SAR 500 HiAce, SAR 600 GMC Yukon XL. No parking charge on drop-offs. 24/7 on WhatsApp.",
    from: "Makkah",
    to: "Jeddah Airport",
    category: "airport",
    distance: "≈95 km",
    duration: "about 1¼ hours",
    intro:
      "A private car from your Makkah hotel to King Abdulaziz International Airport, with the pickup time set back from your flight, the whole car from SAR 300.",
    about:
      "A private car from your Makkah hotel to King Abdulaziz International Airport, with the pickup time set back from your flight, the whole car from SAR 300.",
    notes: [
      "Pickup at your Makkah hotel or a nearby point",
      "Pickup time set back from your flight",
      "Room for luggage and Zamzam",
      "Terminal confirmed with your airline",
    ],
    relatedCitySlugs: ["makkah", "jeddah"],
    lastUpdated: "2026-12-12",
    sections: [],
    faqs: [],
    keywords: [],
  },
];
