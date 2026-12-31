import type { PointTransferV2Page } from "./types";

/**
 * Makkah V2 point-transfer pages — Ziyarat/attraction, railway and service
 * pages redesigned onto PointTransferV2View. Replaces the corresponding
 * entries in data/makkah/attractions.ts, railway.ts and services.ts (see
 * lib/point-transfers-v2.ts). Written respectfully and factually about the
 * sacred sites — no invented hadith, dates, rulings, prices or facilities;
 * Makkah entry is for Muslims only, and the audience throughout is pilgrims.
 */
export const makkahPointTransfersV2: PointTransferV2Page[] = [
  {
    slug: "makkah-ziyarat-tour",
    citySlug: "makkah",
    from: "Makkah",
    to: "Ziyarat Tour",
    isPointToPoint: false,
    // Rendered by components/makkah/MakkahZiyaratTourView.tsx (copy and FAQs
    // in data/makkah-ziyarat-tour.ts). This entry still supplies the metadata,
    // static params and sitemap entry; its content blocks are not rendered.
    h1: "Makkah Ziyarat Tour: Private Car and Custom Itinerary",
    metaTitle: "Makkah Ziyarat Tour by Private Car | Full-Day & Half-Day",
    metaDescription:
      "Makkah's historic Ziyarat sites by private car: Jabal al-Noor, Jabal Thawr and the Hajj sites. From SAR 250 for up to 3 hours, SAR 600 for a full day.",
    duration: "Half-day or full-day, depending on your stops",
    heroAlt: "Historic Islamic Ziyarat sites around Makkah",
    content: {
      category: "attraction",
      eyebrow: "The full Ziyarat circuit, one booking",
      dek: "One private car and driver, from SAR 250 — Jabal al-Noor and the Cave of Hira, Jabal Thawr, and the Hajj sites of Mina, Muzdalifah and Arafat, in a single well-planned circuit.",
      stats: [
        { label: "Half day", value: "4-5 hrs" },
        { label: "Full day", value: "7-8 hrs", emphasis: true },
        { label: "Total loop distance", value: "~60-80 km" },
      ],
      blocks: [
        {
          type: "locationContext",
          heading: "What the circuit covers",
          image: { src: "/images/ziyarat/makkah-ziyarat-tour.webp", alt: "Historic Islamic Ziyarat sites around Makkah" },
          paragraphs: [
            "A Ziyarat tour visits the historic Islamic sites around Makkah tied to the Hajj and to the earliest events of the Prophet Muhammad's (peace be upon him) life. Rather than booking each site separately, this combined tour links them into one logical driving circuit: Jabal al-Noor and the Cave of Hira, Jabal Thawr, and the three Hajj sites — Mina, Muzdalifah, and Arafat with Jabal al-Rahmah — plus, time permitting, Masjid Aisha (the Tan'im miqat) and Jannat al-Mu'alla cemetery. Each site also has its own dedicated page if you'd rather book a single stop.",
          ],
        },
        {
          type: "journeyOverview",
          heading: "The logical order for a full-circuit day",
          paragraphs: [
            "The most efficient circuit starts at Jabal al-Noor in the early morning (5-7 a.m.) while temperatures are lowest and the climb least crowded. From there the route heads south to Jabal Thawr (~12-14 km), then turns east toward the Hajj sites — Mina, then Muzdalifah (~4-5 km further), then Arafat (~10-12 km further) — broadly the same sequence pilgrims travel during Hajj itself. A full-day circuit closes back toward central Makkah, often with a stop at Jannat al-Mu'alla.",
          ],
        },
        {
          type: "timingPanel",
          heading: "Realistic timing",
          stats: [
            { label: "Driving between stops", value: "~2-2.5 hrs total" },
            { label: "Jabal al-Noor climb alone", value: "2-2.5 hrs if to the cave" },
          ],
          paragraphs: [
            "During Ramadan and the weeks around Hajj, both driving and visiting times increase noticeably at every stop — a full-day booking sometimes needs to drop one or two sites to stay realistic, which your driver can advise on at the time.",
          ],
        },
        {
          type: "scenarios",
          heading: "Suggested itineraries",
          items: [
            { title: "Half day (4-5 hrs)", description: "Jabal al-Noor (base visit or partial climb) plus the three Hajj sites, skipping Jabal Thawr to keep the day manageable." },
            { title: "Full day (7-8 hrs)", description: "The complete circuit — both mountains, all three Hajj sites, plus Jannat al-Mu'alla." },
            { title: "Family itinerary", description: "Base-level visits at both mountains, more time at the Hajj plains where children can move safely, a mid-morning break built in." },
            { title: "Elderly-friendly itinerary", description: "The three Hajj sites plus a drive-past view of both mountains from their base car parks — no climbing required." },
            { title: "2-hour taster", description: "Jabal al-Noor base visit and Jannat al-Mu'alla only — the two most accessible, high-significance stops closest to central Makkah." },
          ],
        },
        {
          type: "vehiclePlanning",
          heading: "Choosing a vehicle for the full circuit",
          paragraphs: [
            "A sedan suits solo travellers and couples for the day; an SUV is worth it for extra legroom on a 7-8 hour booking, and gives families room to rest between stops. Groups of six or more are best served by a van or minibus for one shared price. Wheelchair users can reach the Hajj plain sites largely by vehicle with minimal walking, but the mountain summits (Hira, Thawr) are not accessible — mention this in advance so we can plan a circuit built entirely around the accessible stops.",
          ],
        },
        {
          type: "relatedLinks",
          heading: "Individual site pages",
          links: [
            { label: "Cave of Hira (Jabal al-Noor)", href: "/makkah/makkah-to-cave-of-hira" },
            { label: "Jabal Thawr", href: "/makkah/makkah-to-jabal-thawr" },
            { label: "Mina", href: "/makkah/makkah-to-mina" },
            { label: "Muzdalifah", href: "/makkah/makkah-to-muzdalifah" },
            { label: "Arafat & Jabal al-Rahmah", href: "/makkah/makkah-to-arafat" },
            { label: "Makkah Historical Sites Tour", href: "/makkah/makkah-historical-sites-tour" },
          ],
        },
      ],
      faqs: [
        { question: "What sites does the tour cover?", answer: "Typically Jabal al-Noor (Cave of Hira), Jabal Thawr, and the three Hajj sites — Mina, Muzdalifah, and Arafat with Jabal al-Rahmah — plus, time permitting, Masjid Aisha and Jannat al-Mu'alla." },
        { question: "What order are the sites visited in?", answer: "Typically Jabal al-Noor at dawn, south to Jabal Thawr, then east to the Hajj sites in sequence — Mina, Muzdalifah, Arafat — closing back toward central Makkah." },
        { question: "Do we have to climb both mountains?", answer: "No — climbing is optional at both. Many visitors view Jabal Thawr from the base given its steeper ascent, while still climbing Jabal al-Noor if time and fitness allow." },
        { question: "Can I visit the Hajj sites outside the Hajj season?", answer: "Yes — outside the official Hajj days, all three sites are open, quiet and straightforward to visit by private car. During Hajj itself, access is restricted to pilgrims performing the official rites." },
        { question: "Is the price fixed for the whole day?", answer: "Yes — one fixed, all-inclusive price agreed before the tour, covering the vehicle, driver, and waiting time at every stop." },
        { question: "How early should the tour start?", answer: "5 to 7 a.m. is strongly recommended if Jabal al-Noor is included — the climb is far more comfortable and less crowded before mid-morning." },
      ],
    },
  },
  {
    // Rendered by components/makkah/MakkahSiteViews.tsx (data/makkah-pages/makkah-sites.ts, report 83).
    slug: "makkah-to-cave-of-hira",
    citySlug: "makkah",
    from: "Makkah",
    to: "Cave of Hira (Jabal al-Nour)",
    h1: "Jabal al-Nour and the Cave of Hira by Private Car",
    metaTitle: "Cave of Hira & Jabal al-Nour by Private Car | From Your Makkah Hotel",
    metaDescription:
      "A private car from your Makkah hotel to Jabal al-Nour and the Cave of Hira, about 11 km, waiting while you climb and bringing you back. Request a quotation.",
    distance: "≈11 km",
    duration: "2–4 hours with the climb",
    content: {
      category: "attraction",
      eyebrow: "Cave of Hira (Jabal al-Nour)",
      dek: "Jabal al-Nour and the Cave of Hira by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/MakkahSiteViews.tsx (data/makkah-pages/makkah-sites.ts, report 83).
    slug: "makkah-to-jabal-thawr",
    citySlug: "makkah",
    from: "Makkah",
    to: "Jabal Thawr",
    h1: "Jabal Thawr by Private Car",
    metaTitle: "Jabal Thawr by Private Car | Cave of Thawr Visit from Makkah",
    metaDescription:
      "Visit Jabal Thawr, the mountain of the Hijrah cave, about 11–15 km south of the Haram. A private car takes you from your hotel and waits while you visit. Request a quotation.",
    distance: "11–15 km",
    duration: "1–4 hours, depending on the climb",
    content: {
      category: "attraction",
      eyebrow: "Jabal Thawr",
      dek: "Jabal Thawr by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/MakkahSiteViews.tsx (data/makkah-pages/makkah-sites.ts, report 83).
    slug: "makkah-historical-sites-tour",
    citySlug: "makkah",
    from: "Makkah",
    to: "Historical Sites Tour",
    isPointToPoint: false,
    h1: "Makkah Historical Sites Tour by Private Car",
    metaTitle: "Makkah Historical Sites Tour by Private Car | Exhibitions & Landmarks",
    metaDescription:
      "A private car tour of Makkah's historical places: the Two Holy Mosques Architecture Exhibition, Jannat al-Mu'alla, the Hira Cultural District and Al-Hudaybiyyah. Request a quotation.",
    duration: "Half day",
    content: {
      category: "attraction",
      eyebrow: "Historical Sites Tour",
      dek: "Makkah Historical Sites Tour by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/MakkahSiteViews.tsx (data/makkah-pages/makkah-sites.ts, report 83).
    slug: "makkah-to-mina",
    citySlug: "makkah",
    from: "Makkah",
    to: "Mina",
    h1: "Visit Mina by Private Car",
    metaTitle: "Visit Mina by Private Car | Jamarat Bridge & Masjid al-Khayf",
    metaDescription:
      "Outside the Hajj days, a private car from your Makkah hotel through Mina: about 8–10 km to the Jamarat Bridge, with Masjid al-Khayf and the tent valley. Request a quotation.",
    distance: "8–10 km",
    duration: "1–2 hours",
    content: {
      category: "attraction",
      eyebrow: "Mina",
      dek: "Visit Mina by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/MakkahSiteViews.tsx (data/makkah-pages/makkah-sites.ts, report 83).
    slug: "makkah-to-muzdalifah",
    citySlug: "makkah",
    from: "Makkah",
    to: "Muzdalifah",
    h1: "Visit Muzdalifah by Private Car",
    metaTitle: "Visit Muzdalifah by Private Car | Mash'ar al-Haram Mosque",
    metaDescription:
      "Muzdalifah lies about 12–14 km from the Haram, between Mina and Arafat. Visit it outside the Hajj days by private car, alone or with Mina and Arafat. Request a quotation.",
    distance: "12–14 km",
    duration: "1–2 hours",
    content: {
      category: "attraction",
      eyebrow: "Muzdalifah",
      dek: "Visit Muzdalifah by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rebuilt 31 Dec 2026: rendered by components/makkah/ArafatVisitView.tsx (data/makkah-to-arafat-page.ts).
    slug: "makkah-to-arafat",
    citySlug: "makkah",
    from: "Makkah",
    to: "Arafat",
    h1: "Makkah to Arafat by Private Car",
    metaTitle: "Makkah to Arafat Taxi & Private Car | Book Your Jabal al-Rahmah Visit",
    metaDescription:
      "Makkah to Arafat by private car: about 24 km from the Haram, 25–30 min each way. Jabal al-Rahmah and Masjid Namirah outside the Hajj days. Car and driver from SAR 250 for up to 3 hours.",
    distance: "≈24 km",
    duration: "2½–3 hours",
    content: {
      category: "attraction",
      eyebrow: "Arafat",
      dek: "Visit Arafat and Jabal al-Rahmah by Private Car",
      stats: [],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/StationToHaramView.tsx (data/makkah-pages/station-to-haram.ts).
    slug: "makkah-train-station-to-haram-hotels",
    citySlug: "makkah",
    from: "Makkah Haramain Station",
    to: "Haram Hotels",
    h1: "Makkah Train Station to Haram Hotels",
    metaTitle: "Makkah Train Station to Haram Hotels | Private Car from Al-Rusaifah",
    metaDescription:
      "Arriving on the Haramain train? A private car from Makkah station in Al-Rusaifah to your hotel near the Haram, about 8–13 km, and back for your onward train. Request a quotation.",
    distance: "8–13 km",
    duration: "15–25 min",
    content: {
      category: "railway",
      eyebrow: "Haramain station",
      dek: "From Makkah's Haramain station to your hotel, and back.",
      stats: [
        { label: "Distance", value: "8–13 km" },
        { label: "Drive time", value: "15–25 min", emphasis: true },
      ],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/routes/JedMakkahUmrahRouteView.tsx (data/jeddah-airport-to-makkah-umrah-route.ts, rebuilt 13 Dec 2026).
    slug: "jeddah-airport-to-makkah-umrah",
    citySlug: "makkah",
    from: "Jeddah Airport",
    to: "Makkah",
    h1: "Jeddah Airport to Makkah Umrah Transfer",
    metaTitle: "Jeddah Airport to Makkah Umrah Taxi | Book Your Car to Your Hotel",
    metaDescription:
      "Arriving at Jeddah Airport for Umrah? A private car from King Abdulaziz International Airport to your Makkah hotel, about 95–100 km, around 1¼ hours. From SAR 300 sedan + SAR 90 airport parking for Umrah travellers. 24/7 on WhatsApp.",
    distance: "≈95–100 km",
    duration: "about 1¼ hours",
    content: {
      category: "service",
      eyebrow: "Arriving for Umrah",
      dek: "From Jeddah Airport to your hotel in Makkah, arranged before you fly.",
      stats: [
        { label: "Distance", value: "≈95–100 km" },
        { label: "Drive time", value: "about 1¼ hours", emphasis: true },
      ],
      blocks: [],
      faqs: [],
    },
  },
  {
    // Rendered by components/makkah/HotelToHaramView.tsx (data/makkah-pages/hotel-to-haram.ts).
    slug: "makkah-hotel-to-haram-transfer",
    citySlug: "makkah",
    from: "Makkah",
    to: "Hotel to Haram Transfer",
    isPointToPoint: false,
    h1: "Makkah Hotel to Haram Transfer",
    metaTitle: "Makkah Hotel to Haram Transfer | Private Rides from Aziziyah & Shisha",
    metaDescription:
      "Staying beyond walking distance of the Haram? Private rides from hotels in Aziziyah, Shisha and other districts to the nearest point open to cars, and back after prayers. Request a quotation.",
    duration: "Short city rides",
    content: {
      category: "service",
      eyebrow: "For hotels beyond walking distance",
      dek: "Private rides between your Makkah hotel and the Haram area.",
      stats: [{ label: "From Aziziyah", value: "≈9 km", emphasis: true }],
      blocks: [],
      faqs: [],
    },
  },
];
