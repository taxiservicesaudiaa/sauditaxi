import type { Faq } from "@/data/faqs";

/**
 * /routes/bahrain-airport-to-dammam — copy for components/routes/BahrainAirportDammamView.tsx (report 96).
 *
 * OWNER-CONFIRMED (1 Dec 2026): the driver collects the customer at Bahrain International Airport and drives
 * the same vehicle across the King Fahd Causeway to the destination in Dammam. No planned vehicle or driver
 * handover at the border.
 * NOT confirmed (not published): flight tracking at BAH, name boards, a guaranteed arrivals-hall meeting,
 * luggage help, free waiting, causeway toll included, fixed / all-inclusive price, border processing time.
 *
 * Routing (OSRM / Valhalla, 1 Dec 2026) from Bahrain International Airport (aerodrome 26.2697, 50.6329):
 *   central Dammam (26.4344, 50.1033): 77.2 / 80.9 km; OSRM 62 min driving (Valhalla 118 min includes a
 *     border-crossing allowance, so it is not used for driving time)
 *   King Fahd International Airport (26.4712, 49.7979): 109.2 / 112.4 km; OSRM 80 min
 *   Al Khobar Corniche (26.2794, 50.2083): 55.0 / 58.0 km; OSRM 46 min
 *   OSRM steps: Airport Avenue → Shaikh Isa bin Salman bridge to Manama → King Faisal Highway → Shaikh Khalifa
 *   bin Salman and Shaikh Isa bin Salman highways → King Fahd Causeway → Al Khobar → Dammam.
 * Facts: Wikipedia "King Fahd Causeway" (25 km, Khobar to Al Jasra; customs and immigration on the artificial
 *   Middle Island known as Passport Island); "Bahrain International Airport" (on Muharraq Island, next to Manama).
 * Official sources checked in Chrome 1 Dec 2026: kfca.sa/en (King Fahd Causeway Authority, publishes average
 *   crossing times), ksavisa.sa, zatca.gov.sa, evisa.gov.bh.
 * MAP_ROUTE: OSRM geometry (BAH → central Dammam) sampled to 110 points. BORDER_POINT: route point on the
 *   causeway near the border island (approximate, for the map label only).
 */

export const BAH_PATH = "/routes/bahrain-airport-to-dammam";
export const BAH_REVIEWED = "2026-12-01";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const BAH_PHOTOS = {
  hero: {
    src: "/images/bahrain/king-fahd-causeway-from-bahrain.webp",
    alt: "The King Fahd Causeway stretching across deep blue water towards the Saudi coast, with a tall observation tower in the foreground",
    caption: "The King Fahd Causeway over the Gulf of Bahrain",
    w: 1600,
    h: 1000,
    credit: { title: "Saudi Bahrain Bridge", author: "Mohamed Ghuloom", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("Saudi Bahrain Bridge.jpg") },
  },
  terminal: {
    src: "/images/bahrain/bahrain-airport-new-terminal.webp",
    alt: "The glass front and sweeping roof of the new passenger terminal at Bahrain International Airport, with an elevated road on the right",
    caption: "The new passenger terminal at Bahrain International Airport, Muharraq",
    w: 1280,
    h: 960,
    credit: { title: "Bahrain International Airport (New Terminal)", author: "Shibu Parambil Varghese", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Bahrain International Airport (New Terminal).jpg") },
  },
  border: {
    src: "/images/bahrain/causeway-border-area.webp",
    alt: "An aerial view of the border area on the King Fahd Causeway, with the long bridge running out to sea and buildings beside the road",
    caption: "The border area on the King Fahd Causeway",
    w: 1600,
    h: 1058,
    credit: { title: "KingFahdCauseway01", author: "Navin Shetty Brahmavar", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("KingFahdCauseway01.jpg") },
  },
};

export const MAP_ROUTE: [number, number][] = [[50.6295,26.2673],[50.6284,26.2662],[50.6281,26.2664],[50.6279,26.2666],[50.6268,26.2672],[50.6256,26.2674],[50.6246,26.268],[50.6231,26.2687],[50.6224,26.2688],[50.6192,26.2677],[50.6162,26.2658],[50.6153,26.2644],[50.6139,26.2629],[50.6107,26.2617],[50.6095,26.2612],[50.6075,26.2609],[50.605,26.2607],[50.6018,26.2607],[50.6001,26.2605],[50.5985,26.26],[50.597,26.2593],[50.5958,26.2583],[50.5946,26.2568],[50.5938,26.2547],[50.5916,26.2491],[50.5898,26.2471],[50.5882,26.2454],[50.5867,26.2442],[50.5814,26.2411],[50.5757,26.2375],[50.5723,26.2356],[50.5687,26.234],[50.5633,26.2325],[50.5576,26.2318],[50.5426,26.2317],[50.5352,26.2308],[50.5333,26.2304],[50.5309,26.2294],[50.5277,26.2277],[50.5253,26.2258],[50.5235,26.2241],[50.5225,26.2224],[50.5218,26.2205],[50.5194,26.2129],[50.5153,26.2061],[50.5117,26.2017],[50.5073,26.196],[50.5034,26.1894],[50.4983,26.1832],[50.4898,26.1779],[50.4815,26.1743],[50.4748,26.1732],[50.4616,26.1725],[50.4569,26.1722],[50.4397,26.1709],[50.4164,26.1679],[50.4069,26.1687],[50.3954,26.1719],[50.382,26.1785],[50.3749,26.1804],[50.3689,26.181],[50.3343,26.1826],[50.3305,26.1831],[50.3288,26.1835],[50.3256,26.184],[50.3217,26.1855],[50.3198,26.1863],[50.3196,26.1867],[50.3182,26.1875],[50.3141,26.1889],[50.2803,26.2054],[50.2656,26.2125],[50.2591,26.2147],[50.237,26.2202],[50.2316,26.2206],[50.2137,26.2194],[50.201,26.2186],[50.1974,26.2204],[50.1957,26.2258],[50.1956,26.2396],[50.1974,26.2492],[50.1939,26.2554],[50.1873,26.268],[50.179,26.2873],[50.1744,26.2917],[50.1663,26.2972],[50.1616,26.3026],[50.1597,26.3064],[50.1544,26.3156],[50.153,26.3189],[50.1552,26.3244],[50.1555,26.3298],[50.1533,26.3364],[50.1465,26.3442],[50.1364,26.3541],[50.1271,26.3649],[50.1226,26.3795],[50.1185,26.3932],[50.1159,26.4005],[50.1131,26.4059],[50.1096,26.4128],[50.1094,26.4154],[50.111,26.4184],[50.113,26.4216],[50.1151,26.4252],[50.1111,26.4272],[50.108,26.4288],[50.1078,26.431],[50.1052,26.4329],[50.1033,26.4345]];
export const BORDER_POINT: [number, number] = [50.3332,26.1827];
export const MAP_PLACES = {
  bah: { name: "Bahrain Airport", sub: "Muharraq", lon: 50.6329, lat: 26.2697 },
  khobar: { name: "Al Khobar", sub: "", lon: 50.2083, lat: 26.2794 },
  dammam: { name: "Dammam", sub: "", lon: 50.1033, lat: 26.4344 },
};

export const BAH = {
  h1: "Private Transfer from Bahrain Airport to Dammam",
  kicker: "Cross-border private transfer · Bahrain → Saudi Arabia",
  intro:
    "Landing in Bahrain and travelling on to Dammam? Your driver collects you at Bahrain International Airport and drives you across the King Fahd Causeway into Saudi Arabia in the same private vehicle, all the way to your address in Dammam. One car, one driver, one continuous journey.",
  summary:
    "Bahrain International Airport to central Dammam is about 77–81 km by road across the King Fahd Causeway, roughly 1–1¼ hours of driving, plus time at the border. A private driver collects you at the airport and continues in the same vehicle to your Dammam destination; the price is set by quotation.",
  facts: [
    { k: "Pickup", v: "Bahrain International Airport, Muharraq" },
    { k: "Destination", v: "Dammam" },
    { k: "Border", v: "King Fahd Causeway" },
    { k: "Journey type", v: "Cross-border private transfer" },
  ],
  figures: [
    { k: "To central Dammam", v: "≈77–81 km", t: "about 1–1¼ hours of driving" },
    { k: "To King Fahd Intl Airport (DMM)", v: "≈109–112 km", t: "about 1¼–1½ hours of driving" },
  ],
  figuresNote: "Approximate road distances and driving times in normal traffic. Time at the border is not included and varies.",
  stages: {
    heading: "How the journey unfolds",
    items: [
      { title: "Airport pickup", text: "Your driver collects you at Bahrain International Airport. The meeting arrangement is confirmed with you individually." },
      { title: "Across Bahrain", text: "A short drive from Muharraq through Manama to the start of the King Fahd Causeway." },
      { title: "Border formalities", text: "The same vehicle goes through the crossing, subject to border and vehicle clearance. You complete the passport and customs procedures." },
      { title: "Arrival in Dammam", text: "You continue in the same vehicle to the destination confirmed in your quotation." },
    ],
    ribbon: "Same vehicle · same driver · from the airport to Dammam",
  },
  muharraq: {
    heading: "Starting from Muharraq",
    paragraphs: [
      "Bahrain International Airport is on Muharraq Island, across a short bridge from Manama, not in central Manama itself. From the terminal the road crosses to Manama and runs west on Bahrain's main highways to Al Jasra, where the King Fahd Causeway begins.",
      "Share your flight number and arrival time when you request your quotation. The exact meeting arrangement at the airport is confirmed with you individually.",
    ],
  },
  causeway: {
    heading: "Crossing the King Fahd Causeway",
    paragraphs: [
      "The King Fahd Causeway is a 25 km chain of bridges and embankments linking Bahrain with Al Khobar in Saudi Arabia. Border formalities take place at the customs and immigration facilities on the artificial island midway across, known as Passport Island.",
      "Your vehicle and driver continue across with you. You complete the required border procedures for leaving Bahrain and entering Saudi Arabia. Immigration, customs, entry permission and inspections are decided by the Bahraini and Saudi authorities.",
      "Time at the border varies with the day and the traffic, and we can't guarantee how long it will take. The King Fahd Causeway Authority publishes average crossing times on its website.",
    ],
    links: [
      { href: "https://kfca.sa/en", label: "King Fahd Causeway Authority", external: true },
      { href: "/blog/king-fahd-causeway-guide", label: "What to expect on the causeway", external: false },
    ],
  },
  continuous: {
    heading: "One vehicle, one continuous journey",
    text: "From the airport kerb to your Dammam address you stay in the same private vehicle with the same driver. There is no planned change of car at the border and no second transfer to arrange on the Saudi side. That makes a real difference after a flight, especially for families and anyone travelling with luggage.",
    points: ["No handover at the border", "No onward taxi to find in Khobar", "Your bags stay in one vehicle", "One quotation for the whole journey"],
  },
  destinations: {
    heading: "Dammam or King Fahd International Airport?",
    intro: "They are different places about 30 km apart, so tell us your exact destination when you request a quotation.",
    items: [
      { title: "Dammam city", km: "≈77–81 km", text: "Your hotel, home or office in Dammam. Give us the address or hotel name.", href: "/taxi-service/dammam", label: "Transfers in Dammam", photo: "dammam" as const },
      { title: "King Fahd International Airport (DMM)", km: "≈109–112 km", text: "If you're catching a flight from Dammam, the airport is well outside the city to the north-west. Tell us your flight time when you ask for a quotation.", href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers", photo: "dmm" as const },
    ],
  },
  audience: {
    heading: "Who this transfer suits",
    items: [
      { title: "International arrivals at BAH", text: "Fly into Bahrain and continue to the Eastern Province without changing vehicles." },
      { title: "Families travelling to Dammam", text: "Everyone and every bag in one private vehicle from the airport." },
      { title: "Business travellers", text: "Straight from the terminal to a Dammam office or hotel." },
      { title: "Travellers moving to Saudi Arabia with luggage", text: "One journey for you and your bags, door to door." },
    ],
  },
  documents: {
    heading: "Documents and border preparation",
    items: [
      "A valid passport.",
      "Saudi entry permission or a Saudi visa, where it applies to your nationality.",
      "Bahrain residency documents, if you live in Bahrain.",
      "The current customs and border requirements, checked before you travel.",
    ],
    note: "Entry rules depend on your nationality and residence and can change. This is general information, not immigration advice.",
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
      { href: "https://kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://www.evisa.gov.bh", label: "Bahrain eVisa (official)" },
    ],
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
  },
  vehicles: {
    heading: "Vehicle options",
    intro: "The vehicle depends on how many passengers there are and how much luggage you're carrying. Your quotation confirms the vehicle category; models are examples, not guarantees.",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Arrival details", text: "Your flight number and arrival time at Bahrain Airport." },
      { title: "Destination", text: "Your exact Dammam address, or King Fahd International Airport." },
      { title: "Passengers and bags", text: "How many people, suitcases and cabin bags." },
      { title: "Quotation", text: "We reply with a quotation that sets the price and explains what it covers." },
      { title: "Confirm", text: "Review it and confirm your transfer." },
    ],
  },
  cta: {
    heading: "Travel from Bahrain Airport to Dammam in One Private Vehicle",
    text: "Share your Dammam destination, travel date, flight arrival details and number of passengers. We'll reply with a quotation.",
  },
};

export const BAH_FAQS: Faq[] = [
  { question: "Can you take me from Bahrain Airport directly to Dammam?", answer: "Yes. Your driver collects you at Bahrain International Airport and drives you across the King Fahd Causeway to your destination in Dammam." },
  { question: "Does the same vehicle travel across the King Fahd Causeway?", answer: "Yes. The same vehicle and driver continue across the causeway with you, subject to border and vehicle clearance by the authorities." },
  { question: "Do I need to change vehicles at the border?", answer: "No. There is no planned change of vehicle or driver at the border; you stay in the same car all the way to Dammam." },
  { question: "How long does Bahrain Airport to Dammam take?", answer: "About 1–1¼ hours of driving to central Dammam (≈77–81 km), plus the time spent at the border, which varies and can't be guaranteed." },
  { question: "What documents do I need to enter Saudi Arabia?", answer: "A valid passport and any Saudi visa or entry permission your nationality requires, plus Bahrain residency documents if you live in Bahrain. Check the current rules with official sources before you travel." },
  { question: "How does the King Fahd Causeway crossing work?", answer: "The 25 km causeway links Bahrain with Al Khobar. Passport and customs formalities for both countries take place on Passport Island, midway across. The Bahraini and Saudi authorities decide on entry, customs and inspections." },
  { question: "Can I book a transfer to King Fahd International Airport?", answer: "Yes. King Fahd International Airport (DMM) is about 109–112 km from Bahrain Airport, further than central Dammam. Tell us it's your destination when you request a quotation." },
  { question: "Can families book this transfer?", answer: "Yes. Tell us how many adults and children are travelling and how much luggage you have. Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How do I receive a quotation?", answer: "Send your flight arrival details, Dammam destination, travel date, passengers and luggage through the form or WhatsApp, and we reply with a quotation." },
  { question: "Can I arrange the return journey?", answer: "Ask about the return journey when you request your quotation, and we'll confirm the arrangements for your dates." },
];
