import type { Faq } from "@/data/faqs";

/**
 * /border-transfers/jordan-border — copy for components/border-hub/JordanBorderView.tsx (report 89).
 *
 * Crossings (OpenStreetMap / Nominatim, 30 Nov 2026):
 * - Al Haditha (منفذ الحديثة البري), Saudi side, Al-Qurayyat Governorate, Al-Jawf Region: 31.5145, 37.1192.
 *   Jordan side: Al-Omari (منفذ العمري), Azraq district, Zarqa Governorate: 31.5342, 37.0741, on the
 *   Zarqa–Azraq–Omari highway towards Amman.
 * - Al Durra, on the Gulf of Aqaba coast. Saudi side in Haql Governorate, Tabuk Region; Jordan-side
 *   "Durra Border Crossing" in Aqaba district: 29.3578, 34.9627, south of Aqaba city. Saudi-side routing
 *   point: 29.3476, 34.9569 (on the Haql–Aqaba road about 1 km before the frontier, found by tracing the
 *   road and checking the country of each point).
 * - Not on the page: Halat Ammar (Tabuk Region, 29.1619, 36.0758) / Al-Mudawwara (Jordan) is ≈110 km
 *   from Tabuk (OSRM 109 km / 80 min; Valhalla 113 km / 93 min). OWNER TO CONFIRM whether it is offered.
 * - Status of either crossing: not stated. OWNER TO CONFIRM.
 * Routing (OSRM / Valhalla, 30 Nov 2026; every pairing checked to stay inside Saudi Arabia):
 *   Tabuk → Al Durra 238 / 243 km, 197 / 223 min · Tabuk → Al Haditha 661 / 662 km, 460 / 416 min
 *     (OSRM's direct route ran through Jordan, so it was re-run through Valhalla's Saudi-only waypoints)
 *   Hail → Al Haditha 688 / 689 km, 459 / 397 min · Hail → Al Durra 902 / 987 km (not shown: impractical)
 *   Riyadh → Al Haditha 1,281 / 1,288 km, 783 / 707 min · Riyadh → Al Durra 1,579 / 1,586 km (not shown)
 *   AlUla → Al Durra 595 / 532 km (different roads), 529 / 538 min · AlUla → Al Haditha 873 / 916 km, 633 / 587 min
 *   Tabuk airport (TUU) → Al Durra 241 / 243 km.
 * Owner rules (30 Nov 2026): 24/7; stops wherever the client asks; no overnight stays.
 * Not claimed: fixed prices, scheduled rest stops, arrival times, border wait times, entry to Jordan,
 * our vehicle entering Jordan, Jordan-side transport or handovers, return pickups (OWNER TO CONFIRM).
 */

export const JORDAN_REVIEWED = "2026-11-30";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const JORDAN_PHOTOS = {
  hero: {
    src: "/images/jordan-border/haql-gulf-of-aqaba.webp",
    alt: "The town of Haql on the Saudi shore of the Gulf of Aqaba, below a long range of bare mountains, with a ship on calm blue water",
    caption: "Haql on the Gulf of Aqaba, near the Al Durra crossing",
    w: 1600,
    h: 1000,
    credit: { title: "Al Haql R01", author: "Marc Ryckaert", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("Al Haql R01.jpg") },
  },
  hail: {
    src: "/images/jordan-border/hail-city-view.webp",
    alt: "A wide view over the city of Hail from a hillside, with a park and lake in the foreground and mountains on the horizon",
    caption: "Hail from the hills above the city",
    w: 1600,
    h: 1200,
    credit: { title: "حائل - panoramio", author: "Khalid Alhallabi", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("حائل - panoramio.jpg") },
  },
  highway: {
    src: "/images/jordan-border/riyadh-qassim-highway.webp",
    alt: "A wide, empty desert highway disappearing into a dusty haze, with a telecom mast and flat-topped hills beside the road",
    caption: "Highway 65 between Riyadh and Qassim, part of the long road north",
    w: 1600,
    h: 1000,
    credit: { title: "طريق القصيم الرياض السريع - panoramio", author: "you2011", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("طريق القصيم الرياض السريع - panoramio.jpg") },
  },
};

export const JORDAN = {
  h1: "Saudi Arabia to Jordan Private Border Transfers",
  kicker: "Saudi-side border transfer · Al Haditha or Al Durra",
  intro:
    "A private car from Tabuk, Hail, Riyadh or AlUla to the Saudi side of the Jordan border: Al Haditha in the north for Amman, or Al Durra on the Gulf of Aqaba for Aqaba. You cross the border yourself and continue in Jordan with your own onward arrangements.",
  boundary: "Our transfer ends on the Saudi side of the crossing. Border procedures and onward transport in Jordan are separate arrangements.",
  facts: [
    { k: "Northern crossing", v: "Al Haditha" },
    { k: "Coastal crossing", v: "Al Durra, near Haql" },
    { k: "From Tabuk to Al Durra", v: "≈240 km driving" },
    { k: "We work", v: "24/7" },
  ],
  crossings: {
    heading: "Which crossing suits your journey?",
    intro: "Saudi Arabia and Jordan meet at more than one road crossing. These are the two we cover. If you're not sure which one you need, tell us your destination in Jordan and we'll clarify it with your quotation.",
    items: [
      {
        id: "haditha",
        name: "Al Haditha",
        tag: "Northern crossing",
        bestFor: "Amman and northern Jordan",
        saudi: "Al Haditha, in Al-Qurayyat Governorate, Al-Jawf Region",
        jordan: "Al-Omari, on the highway towards Azraq, Zarqa and Amman",
        from: "Hail, Riyadh, Tabuk",
      },
      {
        id: "durra",
        name: "Al Durra",
        tag: "Coastal crossing",
        bestFor: "Aqaba and southern Jordan",
        saudi: "Near Haql, Tabuk Region, on the Gulf of Aqaba coast",
        jordan: "Al Durra, just south of Aqaba",
        from: "Tabuk, AlUla",
      },
    ],
    note: "Which crossing is better can depend on your exact destination, your documents and the current border arrangements, so treat this as a starting point.",
  },
  journey: {
    heading: "How the journey works",
    steps: [
      { title: "Pickup in Saudi Arabia", text: "At the agreed address in your city.", ours: true },
      { title: "Private road journey", text: "North to the crossing you've chosen.", ours: true },
      { title: "Drop-off on the Saudi side", text: "At the confirmed point at Al Haditha or Al Durra.", ours: true },
      { title: "Border procedures", text: "Saudi exit and Jordanian entry, handled by the authorities.", ours: false },
      { title: "Onward in Jordan", text: "Your own transport from the Jordanian side.", ours: false },
    ],
  },
  control: {
    heading: "What the transfer includes, and what the authorities control",
    ours: ["Pickup at the agreed Saudi location", "A private road journey to the confirmed Saudi-side crossing", "Drop-off at the agreed point"],
    authorities: ["Passport and visa checks", "Exit and entry approvals", "Customs and vehicle inspections", "Border processing and waiting times"],
  },
  routes: {
    heading: "Pickup cities and driving distances",
    intro: "Approximate road distances and driving times to the Saudi side of each crossing, in normal conditions. They don't include stops or time at the border. Give us your exact pickup address when you ask for a quotation.",
    rows: [
      { city: "Tabuk", haditha: { km: "≈660 km", time: "7–8 h" }, durra: { km: "≈240 km", time: "about 3½ h" } },
      { city: "Hail", haditha: { km: "≈690 km", time: "6½–7½ h" }, durra: null },
      { city: "Riyadh", haditha: { km: "≈1,285 km", time: "12–13 h" }, durra: null },
      { city: "AlUla", haditha: { km: "≈875–915 km", time: "10–10½ h" }, durra: { km: "≈530–595 km", time: "about 9 h" } },
    ],
    dash: "A dash means the other crossing is much further away from that city, so we haven't listed it.",
    cards: [
      { city: "Tabuk", photo: "tabuk" as const, text: "The closest city to the Jordan border. Al Durra is about 3½ hours away via Haql; Al Haditha is a much longer drive to the north.", links: [{ href: "/taxi-service/tabuk", label: "Transfers in Tabuk" }, { href: "/airport-transfer/tabuk-airport", label: "Tabuk Airport transfers" }] },
      { city: "Hail", photo: "hail" as const, text: "A straight run north on Highway 65 through Al-Jawf to Al Haditha, a long day of driving.", links: [{ href: "/taxi-service/hail", label: "Transfers in Hail" }, { href: "/airport-transfer/hail-airport", label: "Hail Airport transfers" }] },
      { city: "Riyadh", photo: "riyadh" as const, text: "The longest journey on this page: about 1,285 km north to Al Haditha. Please plan for a very long day on the road.", links: [{ href: "/taxi-service/riyadh", label: "Transfers in Riyadh" }, { href: "/airport-transfer/riyadh-airport", label: "Riyadh Airport transfers" }] },
      { city: "AlUla", photo: "alula" as const, text: "North-west through Tabuk Region to Al Durra for Aqaba, or a longer drive north to Al Haditha.", links: [{ href: "/taxi-service/alula", label: "Transfers in AlUla" }, { href: "/airport-transfer/alula-airport", label: "AlUla Airport transfers" }] },
    ],
  },
  documents: {
    heading: "Documents and preparation",
    intro: "Rules depend on your nationality and residence, and they can change. Check them before you travel; this is general information, not immigration advice.",
    tiles: [
      { title: "Passport", text: "Valid for your whole trip and for the period Jordan requires. Check the expiry date before you book." },
      { title: "Jordan entry", text: "Some nationalities need a visa arranged in advance, others can get one on arrival or don't need one. Check what applies to you." },
      { title: "Saudi exit", text: "Make sure you're allowed to leave Saudi Arabia on your current visa or status." },
      { title: "Iqama holders", text: "If you live in Saudi Arabia, carry your Iqama and the exit and re-entry visa that applies to you." },
      { title: "Customs", text: "Customs rules apply on both sides of the border. Declare anything you are required to declare." },
    ],
    sources: [
      { href: "https://www.moi.gov.jo", label: "Jordan Ministry of Interior" },
      { href: "https://eservices.moi.gov.jo/MOI_EVISA/", label: "Jordan e-visa service (Ministry of Interior)" },
      { href: "https://www.visitjordan.com", label: "Jordan Tourism Board (official website)" },
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi Zakat, Tax and Customs Authority)" },
    ],
    privacy: "Please don't send passport numbers, visa numbers or copies of identity documents through our enquiry form. We only need your journey details.",
  },
  longDistance: {
    heading: "A long journey, planned around you",
    paragraphs: [
      "Most of these are long drives across open desert, and some take most of a day. We don't work to a fixed timetable, and arrival times depend on traffic, weather and the stops you take.",
      "Tell us about any stops you'd like when you request your quotation. On the day, the driver can stop when you ask, for prayer, food or a rest.",
    ],
  },
  vehicles: {
    heading: "Vehicles and luggage",
    intro: "The right vehicle depends on how many people are travelling and how much luggage you're carrying. Your quotation confirms the vehicle category; the models listed are examples, not guarantees.",
  },
  booking: {
    heading: "How to book",
    items: [
      { title: "Pickup", text: "Your pickup city and exact location." },
      { title: "Destination", text: "Where you're going in Jordan, and your preferred crossing if you know it." },
      { title: "Details", text: "Date, time, passengers and luggage." },
      { title: "Quotation", text: "Receive and review it. It sets the price and what's covered." },
      { title: "Confirm", text: "Your transfer is booked once you confirm." },
    ],
    unsure: "Not sure which crossing to use? Write “not sure” in the drop-off field and we'll clarify it when we prepare your quotation.",
  },
  cta: {
    heading: "Planning a journey from Saudi Arabia to Jordan?",
    text: "Share your pickup city, your destination in Jordan and your travel date. We'll reply with a quotation for the Saudi-side journey to the border.",
  },
};

export const JORDAN_FAQS: Faq[] = [
  { question: "Which Saudi Arabia–Jordan border crossing should I use?", answer: "It depends on where you're going. Al Haditha in the north is on the road towards Amman and northern Jordan. Al Durra on the Gulf of Aqaba is the coastal crossing for Aqaba. If you're unsure, tell us your destination and we'll clarify it with your quotation." },
  { question: "Where is Al Haditha?", answer: "Al Haditha is in Al-Qurayyat Governorate in Saudi Arabia's Al-Jawf Region, in the far north. The Jordanian side is Al-Omari, on the highway towards Azraq and Amman." },
  { question: "Where is Al Durra?", answer: "Al Durra is on the coast of the Gulf of Aqaba, north of Haql in Saudi Arabia's Tabuk Region. The Jordanian side is just south of Aqaba." },
  { question: "Is Al Durra suitable for travel to Aqaba?", answer: "Yes, it is the crossing closest to Aqaba. Whether it suits you also depends on your documents and the current border arrangements, so check those before you travel." },
  { question: "Do you drive into Jordan or drop passengers at the border?", answer: "We drop you on the Saudi side of the crossing. Our vehicle does not enter Jordan, and onward transport in Jordan is arranged separately." },
  { question: "What documents should I prepare?", answer: "A valid passport, any Jordan entry visa your nationality needs, and permission to leave Saudi Arabia. If you live in Saudi Arabia, bring your Iqama and exit and re-entry visa. Check the current rules with official sources before you travel." },
  { question: "How long is the drive from Tabuk to the border?", answer: "About 240 km to Al Durra, roughly 3½ hours of driving. Al Haditha is about 660 km, 7–8 hours. Stops and time at the border are extra." },
  { question: "Can I travel from Riyadh to the Jordan border?", answer: "Yes. Al Haditha is about 1,285 km from Riyadh, roughly 12–13 hours of driving, so it is a very long day on the road. Mention any stops you'd like when you request a quotation." },
  { question: "Can I request stops during the journey?", answer: "Yes. Mention any stops you'd like when you request your quotation, and on the day the driver can stop when you ask, for prayer, food or rest." },
  { question: "Can I book a return pickup from the Saudi side?", answer: "Ask when you request your quotation and we'll confirm what can be arranged for your dates. Any return pickup would start on the Saudi side; we don't collect passengers inside Jordan." },
];
