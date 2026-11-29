import type { Faq } from "@/data/faqs";

/**
 * /cities/makkah — Makkah city hub, copy for components/city-hub/MakkahCityHubView.tsx.
 * Replaces the generic hotel-transfer directory layout with a city hub that keeps the
 * 20-hotel directory and links out to the Ziyarat, taxi, airport, Umrah, Hajj and route pages.
 * Per owner feedback (27 Nov 2026) the page does not describe itself as a "guide".
 *
 * Facts (checked 27 Nov 2026):
 * - Al-Masjid al-Haram, with the Kaaba at its centre, is the focus of Hajj and Umrah.
 * - Hotel districts (data/hotels.ts): Abraj Al-Bait (Clock Tower) beside the Haram,
 *   Jabal Omar, Ajyad and the Central Area; 20 hotels, 94–95 km / 84–86 min from JED.
 * - Jabal al-Nour (Cave of Hira), Jabal Thawr, Masjid Aisha at Tan'im, Mina, Muzdalifah,
 *   Arafat: Wikipedia articles; existing site pages.
 * - Routing (OSRM / Valhalla; Al-Masjid al-Haram 21.4246, 39.8249):
 *   JED Terminal 1 → Haram 92.7 / 95.9 km, 71 / 75 min (free-flow); Taif Airport → Haram
 *   111–112 km, 86–88 min; Haram → Masjid Aisha 8.5–9.8 km; → Jabal al-Nour 10.7–10.8 km;
 *   → Jabal Thawr 11–15 km; → Mina (Jamarat) 8.3–9.6 km, camps 13–17 km; → Muzdalifah
 *   (Mash'ar al-Haram mosque) 12.4–13.8 km; → Arafat (Jabal al-Rahmah) 29–31 km (all by road;
 *   re-routed 29 Nov 2026). Prophet's Mosque → Dhul Hulaifah 12–16 km.
 * - Private vehicles cannot drive into the pedestrian area around the Haram; drop-off
 *   points are confirmed per booking (lib/city-hub-facts.ts).
 * - Hajj: access to the holy sites during Hajj is controlled by the authorities; the
 *   page does not claim authorised Hajj transport or access.
 * - Intercity cards show no figures (route pages hold them).
 * - Not claimed: fixed prices, 24/7, flight tracking, name boards, free waiting,
 *   luggage help, hotel partnerships, guides, tours, admission, access to restricted
 *   areas, gates or parking, religious rulings.
 */

export const MKK_HUB_PATH = "/cities/makkah";
export const MKK_HUB_REVIEWED = "2026-11-27";

type Credit = { title: string; author: string; licence: string; licenceUrl?: string; source: string };
export type MkkPhoto = { src: string; alt: string; caption: string; w: number; h: number; credit: Credit };
const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";

export const MKK_PHOTOS = {
  aerial: {
    src: "/images/makkah/grand-mosque-aerial.webp",
    alt: "A raised view over Al-Masjid al-Haram in Makkah, with pilgrims around the Kaaba and the city's hills beyond",
    caption: "Al-Masjid al-Haram, Makkah",
    w: 1280, h: 1047,
    credit: { title: "Edited Great Mosque of Mecca1 5-2019-ccsa4.0 (cropped)", author: "Saudipics.com", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Edited Great Mosque of Mecca1 5-2019-ccsa4.0 (cropped).jpg") },
  },
  abraj: {
    src: "/images/makkah/abraj-al-bait.webp",
    alt: "The Abraj Al-Bait towers and the Clock Tower rising beside the minarets of the Grand Mosque in Makkah",
    caption: "Abraj Al-Bait and the Clock Tower beside the Haram",
    w: 1400, h: 1050,
    credit: { title: "Overlooking Clock Tower", author: "King Eliot", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Overlooking Clock Tower.jpg") },
  },
  courtyard: {
    src: "/images/makkah/grand-mosque-courtyard.webp",
    alt: "Pilgrims around the Kaaba in the courtyard of Al-Masjid al-Haram at dusk",
    caption: "The Kaaba at the heart of Al-Masjid al-Haram",
    w: 1400, h: 934,
    credit: { title: "Masjid al-Haram 2022", author: "مريم محمد الغلبان", licence: "CC0", source: commons("Masjid al-Haram 2022.jpg") },
  },
  nour: {
    src: "/images/makkah/jabal-al-nour.webp",
    alt: "The rocky peak of Jabal al-Nour in Makkah under a blue sky, with a road at its foot",
    caption: "Jabal al-Nour, home of the Cave of Hira",
    w: 1400, h: 1050,
    credit: { title: "Jabbal An-Nour (2024)", author: "Kaliper1", licence: "CC BY-SA 4.0", licenceUrl: BYSA4, source: commons("Jabbal An-Nour (2024).jpg") },
  },
  mina: {
    src: "/images/makkah/mina-tents.webp",
    alt: "Rows of white tents filling the valley of Mina near Makkah, seen from a hillside",
    caption: "The tent city of Mina",
    w: 1600, h: 1200,
    credit: { title: "Mina Overview", author: "Mubeen Rahman", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("Mina Overview.JPG") },
  },
} satisfies Record<string, MkkPhoto>;

export const MKK_HUB = {
  meta: {
    title: "Private Transfers in Makkah | Haram Hotels, Ziyarat, Umrah & Routes",
    description:
      "Private transfers in Makkah for pilgrims and visitors: Jeddah Airport to your hotel near Al-Masjid al-Haram, journeys around the city and to Ziyarat sites, and onward to Madinah, Taif and beyond. Get a quotation.",
  },
  breadcrumbName: "Makkah",
  hero: {
    kicker: "Makkah al-Mukarramah · Saudi Arabia",
    h1: "Private Transfers in Makkah | Explore the Holy City",
    intro:
      "Makkah welcomes millions of pilgrims and visitors every year for Umrah and Hajj. Here you can understand how the city fits together, from the hotels around Al-Masjid al-Haram to the places beyond it, and arrange private transport for your arrival, your stay and your onward journey.",
  },
  facts: [
    { k: "Heart of the city", v: "Al-Masjid al-Haram" },
    { k: "Main arrival airport", v: "Jeddah (JED)" },
    { k: "JED to the Haram", v: "≈90–100 km by road" },
    { k: "Hotel districts", v: "Abraj Al-Bait, Jabal Omar, Ajyad" },
  ],

  story: {
    heading: "Understanding Makkah",
    paragraphs: [
      "Makkah is the holiest city in Islam. At its centre stands Al-Masjid al-Haram, the Grand Mosque, with the Kaaba in its courtyard, towards which Muslims everywhere turn in prayer. Pilgrims come here for Umrah throughout the year and for Hajj in its season.",
      "The city is built around the Haram. Hotels and towers crowd the streets closest to the mosque, and beyond them lie residential neighbourhoods and the valleys of Mina, Muzdalifah and Arafat, which come to life during Hajj. On its edges rise the mountains linked to the early history of Islam, such as Jabal al-Nour and Jabal Thawr.",
      "Most visitors arrive by air through Jeddah, about 90–100 km away, or by road or rail from Madinah. They spend most of their stay near the Haram and travel out to the other sites, so where you stay shapes how you get around.",
    ],
  },

  central: {
    heading: "Al-Masjid al-Haram and the central hotel district",
    paragraphs: [
      "The hotels closest to the Haram stand in a few areas that pilgrims quickly come to know: the Abraj Al-Bait complex with its Clock Tower directly beside the mosque, the Jabal Omar development to the west, Ajyad to the south, and the streets of the wider Central Area, including the Ibrahim Al-Khalil Street area.",
      "Private vehicles cannot drive into the pedestrian area around the Haram, and nearby roads can be closed or busy at prayer times and in peak seasons. The drop-off and pickup point for your hotel is therefore confirmed with you individually. Mention your hotel's name and, if you know it, its nearest access road when you request a quotation.",
    ],
  },

  places: {
    heading: "Important places and landmarks in Makkah",
    intro:
      "Some of these are places visitors go during their stay; others are sites of the Hajj rituals, best visited outside the Hajj season. Transfers take you there; access rules are set by the authorities.",
    items: [
      { name: "Al-Masjid al-Haram and the Kaaba", where: "Centre of Makkah", photo: "courtyard" as const, kind: "The heart of the city", text: "The Grand Mosque and the Kaaba, the focus of every visit to Makkah.", link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to the Haram transfer" } },
      { name: "Abraj Al-Bait and the Clock Tower", where: "Beside the Haram", photo: "abraj" as const, kind: "Landmark and hotels", text: "The towers beside the mosque, with hotels and shopping below the Clock Tower." },
      { name: "Jabal al-Nour and the Cave of Hira", where: "About 11 km from the Haram by road", photo: "nour" as const, kind: "Visitor site", text: "The mountain of the Cave of Hira, associated with the first revelation. The climb is steep.", link: { href: "/makkah/makkah-to-cave-of-hira", label: "Transfer to Jabal al-Nour" } },
      { name: "Mina", where: "About 8–10 km from the Haram to the Jamarat by road", photo: "mina" as const, kind: "Hajj site", text: "The valley of white tents where pilgrims stay during Hajj.", link: { href: "/makkah/makkah-to-mina", label: "Transfer to Mina" } },
    ],
    more: [
      { name: "Jabal Thawr", kind: "Visitor site", text: "The mountain of the cave where the Prophet sheltered during the Hijrah, south of the city, about 11–15 km by road.", link: { href: "/makkah/makkah-to-jabal-thawr", label: "Transfer to Jabal Thawr" } },
      { name: "Masjid Aisha (Tan'im)", kind: "Umrah", text: "A mosque on the Madinah road at Tan'im, about 8–10 km from the Haram by road, where many people in Makkah enter ihram for Umrah." },
      { name: "Muzdalifah", kind: "Hajj site", text: "The open plain between Mina and Arafat, where pilgrims stop during Hajj.", link: { href: "/makkah/makkah-to-muzdalifah", label: "Transfer to Muzdalifah" } },
      { name: "Arafat", kind: "Hajj site", text: "The plain and Jabal al-Rahmah, about 30 km from the Haram by road, at the centre of the Hajj.", link: { href: "/makkah/makkah-to-arafat", label: "Transfer to Arafat" } },
    ],
  },

  ziyarat: {
    heading: "Makkah Ziyarat: visiting the important places",
    text:
      "Many visitors set aside time to see the places around Makkah linked to the early history of Islam, such as Jabal al-Nour, Jabal Thawr and the sites of Mina, Muzdalifah and Arafat. Tell us which places you would like to visit and when, and the journeys are quoted for you. No guide or admission is included.",
    link: { href: "/makkah/makkah-ziyarat-tour", label: "Makkah Ziyarat by private car" },
  },

  arrival: {
    heading: "Arriving in Makkah",
    items: [
      { title: "Jeddah Airport (JED)", text: "King Abdulaziz International Airport is the main arrival airport for Makkah, about 90–100 km by road from the Haram, usually 1¼–1½ hours.", links: [
        { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Jeddah Airport to Makkah" },
        { href: "/airport-transfer/jeddah-airport", label: "Jeddah Airport transfers" },
      ] },
      { title: "Taif Airport (TIF)", text: "Taif's airport, in the mountains to the east, is about 110 km from the Haram by road.", links: [
        { href: "/routes/taif-airport-to-makkah", label: "Taif Airport to Makkah" },
      ] },
      { title: "By rail and road", text: "Visitors also arrive from Madinah by the Haramain railway or by road.", links: [
        { href: "/makkah/makkah-train-station-to-haram-hotels", label: "Makkah station to Haram hotels" },
        { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah" },
      ] },
    ],
    note: "Share your flight or train details and your hotel when you request a quotation; pickup arrangements are confirmed with you individually.",
  },

  hotels: {
    heading: "Hotels and accommodation areas in Makkah",
    intro: "Most pilgrims stay as close to the Haram as they can. Each area has its own character and its own access roads.",
    areas: [
      { name: "Abraj Al-Bait (Clock Tower)", text: "Towers directly beside the Haram, with hotels above shopping malls." },
      { name: "Jabal Omar", text: "Newer hotels on the hillside to the west of the mosque." },
      { name: "Ajyad", text: "Hotels on the southern side, along the approaches to the Haram." },
      { name: "Central Area and Ibrahim Al-Khalil", text: "Hotels in the streets around the mosque, at varying walking distances." },
    ],
    directoryHeading: "Hotels near Al-Masjid al-Haram",
    directoryIntro: "Hotels people often ask us about, with approximate distance and driving time from Jeddah Airport. Any hotel or address in Makkah can be requested.",
  },

  around: {
    heading: "Transportation around Makkah",
    intro: "Journeys visitors arrange during their stay. A private vehicle keeps a family or group together with their luggage and lets you plan several places in one request.",
    items: [
      { title: "Airport to hotel", text: "From JED or Taif to your hotel." },
      { title: "Hotel to hotel", text: "Moving between hotels during your stay." },
      { title: "Around the city", text: "Hotel to the Haram area, stations and other addresses." },
      { title: "Ziyarat", text: "The places around Makkah you would like to visit." },
      { title: "Families and groups", text: "One vehicle for everyone and the luggage." },
      { title: "Older family members", text: "Tell us about any needs and we will advise what can be arranged." },
    ],
    link: { href: "/taxi-service/makkah", label: "Makkah private transfer service" },
  },

  umrah: {
    heading: "Makkah for Umrah visitors",
    items: [
      { title: "Arriving", text: "Most Umrah visitors land at Jeddah and continue by road to Makkah." },
      { title: "To your hotel", text: "A private transfer from the airport to your hotel near the Haram." },
      { title: "Ihram and miqat", text: "Check where your miqat is for your route before you travel; for those travelling from Madinah it is Dhul Hulaifah (Abyar Ali), and those already in Makkah usually go to Tan'im." },
      { title: "Masjid Aisha", text: "A transfer to Masjid Aisha at Tan'im can be requested from your hotel." },
      { title: "Makkah and Madinah", text: "Road journeys between the two cities in either direction." },
      { title: "Families and groups", text: "Larger vehicles for families and Umrah groups." },
    ],
    note: "This is general travel information, not religious guidance. For questions about ihram and the rites, follow authoritative religious sources.",
    links: [
      { href: "/umrah-taxi-service", label: "Umrah transfer service" },
      { href: "/blog/miqat-locations-for-umrah", label: "Miqat locations" },
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" },
    ],
  },

  hajj: {
    heading: "Makkah during Hajj",
    paragraphs: [
      "During Hajj, pilgrims move between Makkah, Mina, Muzdalifah and Arafat over several days. Access to these sites and the roads to them is controlled by the authorities, and pilgrims' transport between them is organised through official arrangements.",
      "Traffic and road closures around Makkah are also much heavier in the Hajj season. If you plan to travel to or around Makkah then, confirm the current rules, permits and arrangements before you travel; an ordinary private transfer may not be possible on every road or day.",
    ],
    link: { href: "/hajj-transport-service", label: "Hajj transport service" },
  },

  intercity: {
    heading: "Makkah to other Saudi destinations",
    intro: "Each route has its own page with distance and timing, and each journey is arranged by quotation.",
    routes: [
      { href: "/routes/makkah-to-jeddah", name: "Jeddah", text: "To the city of Jeddah on the Red Sea coast." },
      { href: "/routes/makkah-to-jeddah-airport", name: "Jeddah Airport", text: "For your departure from King Abdulaziz International Airport." },
      { href: "/routes/makkah-to-madinah", name: "Madinah", text: "North to the city of the Prophet's Mosque." },
      { href: "/routes/makkah-to-taif", name: "Taif", text: "Up into the mountains to the cooler city of Taif." },
      { href: "/routes/makkah-to-riyadh", name: "Riyadh", text: "Across the country to the capital." },
      { href: "/routes/makkah-to-kaec", name: "King Abdullah Economic City", text: "North along the coast to KAEC." },
      { href: "/routes/makkah-to-yanbu", name: "Yanbu", text: "Further north to the port city of Yanbu." },
      { href: "/routes/makkah-to-alula", name: "AlUla", text: "A long journey north to AlUla and Hegra." },
      { href: "/routes/makkah-to-abha", name: "Abha", text: "South to the Asir highlands." },
      { href: "/routes/makkah-to-dammam", name: "Dammam", text: "East to the Gulf coast." },
      { href: "/routes/makkah-to-jeddah-port", name: "Jeddah Islamic Port", text: "For a ship or cruise departure from Jeddah." },
    ],
    reverse: [
      { href: "/routes/madinah-to-makkah", label: "Madinah to Makkah" },
      { href: "/routes/taif-to-makkah", label: "Taif to Makkah" },
      { href: "/routes/riyadh-to-makkah", label: "Riyadh to Makkah" },
      { href: "/routes/jeddah-to-makkah", label: "Jeddah to Makkah" },
    ],
  },

  vehicles: {
    heading: "Vehicle options for families and groups",
    intro: "Tell us your passengers and luggage, and a suitable vehicle is agreed in your quotation, subject to availability.",
    fit: {
      economy: "One or two travellers with light luggage.",
      comfort: "A comfortable choice for most city and airport journeys.",
      business: "Executive travel.",
      suv: "Families with more luggage.",
      van: "Larger families and Umrah groups.",
      minibus: "Groups travelling together.",
    } as Record<string, string>,
    childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
  },

  booking: {
    heading: "How to arrange a Makkah transfer",
    steps: [
      { title: "Share your journey", text: "Pickup, destination, date and passengers." },
      { title: "Receive a quotation", text: "With a vehicle recommendation." },
      { title: "Review and confirm", text: "Confirm the quotation if you are happy." },
      { title: "Arrangements confirmed", text: "Your transfer arrangements are confirmed with you." },
    ],
    form: {
      dropoffPlaceholder: "e.g. hotel near the Haram, Masjid Aisha, or Madinah",
      messagePlaceholder: "Anything else? e.g. flight number, hotel name, places to visit, luggage, child seats",
    },
  },

  reading: {
    heading: "Helpful reading for your visit",
    slugs: [
      "first-time-visiting-makkah-guide",
      "complete-guide-to-masjid-al-haram",
      "hotel-near-haram-what-to-know-before-booking",
      "umrah-transport-makkah-madinah-guide",
      "hajj-transport-guide-makkah-mina-arafat",
      "ramadan-2026-makkah-transport-guide",
    ],
  },

  final: {
    heading: "Plan Your Journey in Makkah",
    text: "Send your pickup location, destination, date, passengers and luggage, and we will reply with a quotation.",
  },
};

export const MKK_HUB_FAQS: Faq[] = [
  { question: "What is the best area to stay in Makkah?", answer: "Most pilgrims stay as close to Al-Masjid al-Haram as they can: in the Abraj Al-Bait towers beside the mosque, in Jabal Omar, in Ajyad or elsewhere in the Central Area." },
  { question: "How far is Makkah from Jeddah Airport?", answer: "About 90–100 km by road from King Abdulaziz International Airport to the Haram, usually 1¼–1½ hours depending on traffic." },
  { question: "Can I arrange a private transfer from Jeddah Airport to my Makkah hotel?", answer: "Yes. Share your flight, hotel, passengers and luggage, and we reply with a quotation. Pickup arrangements are confirmed with you individually." },
  { question: "Which hotels are near Al-Masjid al-Haram?", answer: "Hotels in the Abraj Al-Bait complex, Jabal Omar and Ajyad are among the closest. The table on this page lists hotels people often ask about." },
  { question: "Can I request transportation for Makkah Ziyarat?", answer: "Yes. Tell us the places you would like to visit and when, and the journeys are quoted. See the Makkah Ziyarat page for more." },
  { question: "Can I arrange a transfer to Masjid Aisha?", answer: "Yes. Masjid Aisha at Tan'im is about 8–10 km from the Haram by road, and a transfer can be requested from your hotel." },
  { question: "Can I travel from Makkah to Madinah?", answer: "Yes. The Makkah to Madinah route page has the distance and timing, and the journey is arranged by quotation." },
  { question: "What is the difference between Mina, Arafat and Muzdalifah?", answer: "They are three sites of the Hajj east of Makkah: Mina, the valley of tents closest to the city; Arafat, the plain further out; and Muzdalifah, the plain between them where pilgrims stop on their way back from Arafat." },
  { question: "Can families request a van or SUV?", answer: "Yes. Tell us your passengers and bags, and an SUV, van or minibus can be agreed in your quotation, subject to availability." },
  { question: "Can I request child seats?", answer: "Yes. Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I arrange transportation for several destinations?", answer: "Yes. List the places and timings in your request, and the journeys you need are quoted." },
  { question: "How can I receive a private-transfer quotation?", answer: "Send your pickup, destination, date, time, passengers and luggage through the form on this page or on WhatsApp, and we will reply with a quotation." },
];
