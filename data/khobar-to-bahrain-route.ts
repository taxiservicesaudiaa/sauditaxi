import type { Faq } from "@/data/faqs";

/**
 * /routes/khobar-to-bahrain — copy for components/routes/KhobarBahrainRouteView.tsx (report 100).
 *
 * OWNER-CONFIRMED (1 Dec 2026, "yes to all" after report 99): Eastern Province → Bahrain uses the same car and
 * driver all the way to the Bahrain destination; pickups inside Bahrain and Bahrain → Saudi are the same one-car
 * service; 24/7 may be stated. Toll wording chosen by the owner: "The causeway toll and the vehicle's Bahrain
 * insurance and permits are included in your quotation." Stops wherever the client asks; no overnight stays;
 * child-seat wording verbatim; the confirmed quotation sets the price.
 * NOT stated: fixed / all-in price, crossing times, "the driver manages the crossing", peak-time claims,
 * flight tracking / name boards / free waiting at BAH.
 *
 * Routing (OSRM / Valhalla, 1 Dec 2026) from the Khobar Corniche (26.2794, 50.2083):
 *   central Manama (Bab Al Bahrain) 49.3 / 49.4 km, 40 min · Seef (City Centre Bahrain) 45.9 / 46.0 km, 39 min
 *   Riffa 47.8 / 47.9 km, 41 min · Bahrain Bay 51.2 / 52.2 km, 42 min · Juffair 52.2 km, 43 min
 *   Bahrain International Airport 57.6 / 62.9 km, 50 min · Amwaj Islands 63.2 / 63.3 km, 52 min
 *   Along the OSRM line to Manama: Saudi shore (start of the causeway) ≈8 km; Passport Island ≈20 km;
 *   Umm an Nasan ≈26–28 km; Bahrain shore at Al Jasra ≈33 km (25 km of causeway, matching Wikipedia).
 * Facts: Wikipedia "King Fahd Causeway". Official sources checked 1 Dec 2026: evisa.gov.bh, kfca.sa/en,
 * ksavisa.sa, zatca.gov.sa.
 */

export const KB_PATH = "/routes/khobar-to-bahrain";
export const KB_REVIEWED = "2026-12-01";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const KB_PHOTOS = {
  hero: {
    src: "/images/bahrain/bahrain-world-trade-center-dusk.webp",
    alt: "The twin sail-shaped towers of the Bahrain World Trade Center and the Manama waterfront at dusk, lit up and reflected in calm water",
    caption: "Manama's waterfront and the Bahrain World Trade Center at dusk",
    w: 1600,
    h: 874,
    credit: { title: "Bahrain World trade Center", author: "B.alotaby", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Bahrain World trade Center .jpg") },
  },
};

export const KB = {
  h1: "Private Transfer from Khobar to Bahrain",
  kicker: "Cross-border private transfer · Khobar → Bahrain",
  summary:
    "A private car from anywhere in Al Khobar across the King Fahd Causeway to your address in Bahrain, with the same driver the whole way: about 49 km to central Manama, roughly 40 minutes of driving plus time at the border.",
  intro:
    "Al Khobar is the closest Saudi city to the King Fahd Causeway, so Bahrain is less than an hour's drive away. One driver and one car take you from your door in Khobar, across the causeway, to your hotel, home or office in Bahrain. We work 24/7.",
  facts: [
    { k: "To central Manama", v: "≈49 km" },
    { k: "Driving time", v: "about 40 min + border" },
    { k: "Crossing", v: "King Fahd Causeway" },
    { k: "Hours", v: "24/7" },
  ],
  line: {
    heading: "The 49 km, stop by stop",
    intro: "Distances from the Khobar Corniche along the usual route to central Manama.",
    stations: [
      { km: "0 km", name: "Your pickup in Al Khobar", text: "Home, hotel or office anywhere in Khobar.", zone: "sa" as const },
      { km: "≈8 km", name: "The causeway begins", text: "The road leaves the Saudi coast south of the city.", zone: "sa" as const },
      { km: "≈20 km", name: "Passport Island", text: "Saudi exit and Bahraini entry checks, both on the same island.", zone: "border" as const },
      { km: "≈27 km", name: "Umm an Nasan", text: "The causeway crosses this Bahraini island.", zone: "bh" as const },
      { km: "≈33 km", name: "Al Jasra", text: "Onto the main island of Bahrain.", zone: "bh" as const },
      { km: "≈46–52 km", name: "Seef, Manama, Juffair", text: "Your hotel, home or office in Bahrain.", zone: "bh" as const },
    ],
  },
  oneCar: {
    heading: "One car, door to door",
    points: [
      { title: "No change at the border", text: "The same driver and car take you from Khobar to your Bahrain address. Your bags stay in the boot." },
      { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { title: "Any time of day", text: "We work 24/7, so early starts and late-night crossings are fine." },
      { title: "Stops when you ask", text: "The driver stops wherever you need, for prayer, food or rest." },
    ],
  },
  destinations: {
    heading: "Where in Bahrain?",
    intro: "Road distance from the Khobar Corniche and normal driving time. Add time for the border.",
    items: [
      { name: "Seef", km: "≈46 km", time: "about 40 min" },
      { name: "Riffa", km: "≈48 km", time: "about 40 min" },
      { name: "Central Manama", km: "≈49 km", time: "about 40 min" },
      { name: "Bahrain Bay", km: "≈51–52 km", time: "about 45 min" },
      { name: "Juffair", km: "≈52 km", time: "about 45 min" },
      { name: "Bahrain International Airport", km: "≈58–63 km", time: "about 50 min" },
      { name: "Amwaj Islands", km: "≈63 km", time: "about 50 min" },
    ],
    airport: { href: "/routes/khobar-to-bahrain-airport", label: "Khobar to Bahrain Airport" },
  },
  border: {
    heading: "At Passport Island",
    paragraphs: [
      "Halfway across the causeway, both countries' checks happen on one island: Saudi passport control first, then Bahraini entry and customs. The driver and car stay with you and carry on once you're cleared.",
      "How long it takes depends on traffic and on the officers on duty, so we don't promise a crossing time. The King Fahd Causeway Authority publishes current average crossing times.",
    ],
  },
  documents: {
    heading: "Documents to carry",
    items: [
      "Valid travel documents for everyone, including children: a passport for most visitors",
      "Bahrain entry permission if your nationality needs it (many visitors can use the eVisa)",
      "Your Iqama and valid exit and re-entry permission, if you live in Saudi Arabia",
      "Anything you need to declare at customs",
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Bahraini authorities. Check the rules for your nationality before you travel.",
  },
  pickup: {
    heading: "Starting in Al Khobar",
    text: "We collect from anywhere in Khobar: the Corniche hotels, Al Rakah, Al Ulaya, Thuqbah, the business districts and residential compounds. Nearby Dhahran is just as easy. Give us the exact address or hotel name when you book.",
  },
  ret: {
    heading: "Coming back",
    text: "Bahrain to Khobar is the same one-car service in the other direction: we collect you in Bahrain and drive you back across the causeway to your door.",
    href: "/routes/bahrain-to-khobar",
    label: "Bahrain to Khobar transfer",
  },
  steps: {
    heading: "How booking works",
    items: [
      { title: "Send your details", text: "Khobar pickup, Bahrain address, date, time, passengers and bags." },
      { title: "Receive a quotation", text: "With the price, a recommended vehicle and what's included." },
      { title: "Confirm", text: "Check the quotation and pickup time, then confirm." },
      { title: "Cross together", text: "One driver and one car from your door to your Bahrain destination." },
    ],
    note: "The confirmed quotation sets the price and explains what the service covers.",
  },
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Khobar to Bahrain Transfer",
    text: "Send your Khobar pickup, Bahrain destination, date and number of passengers, and we'll reply with a quotation.",
  },
};

export const KB_FAQS: Faq[] = [
  { question: "How far is Khobar from Bahrain?", answer: "About 49 km by road from the Khobar Corniche to central Manama, around 40 minutes of driving plus time at the border. Seef is about 46 km and Juffair about 52 km." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from your pickup in Khobar across the King Fahd Causeway to your destination in Bahrain." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "How long does the border crossing take?", answer: "It depends on traffic and the officers on duty at Passport Island, so we can't promise a time. The King Fahd Causeway Authority website shows current average crossing times." },
  { question: "Can I travel late at night or early in the morning?", answer: "Yes. We work 24/7." },
  { question: "What documents do I need?", answer: "Valid travel documents (a passport for most visitors) and any Bahrain entry permission your nationality needs; many visitors can use Bahrain's eVisa. Saudi residents should carry their Iqama and valid exit and re-entry permission." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes. The airport is about 58–63 km from the Khobar Corniche, roughly 50 minutes of driving plus the border. Allow plenty of time for the crossing before your flight." },
  { question: "Can you collect me in Bahrain for the return trip?", answer: "Yes. Bahrain to Khobar is the same one-car service: we collect you in Bahrain and drive you back to your door in Khobar." },
  { question: "Can we stop on the way?", answer: "Yes. The driver stops wherever you need. We don't provide overnight stays." },
  { question: "Which vehicle should I book?", answer: "A sedan suits one to three people with normal bags; an SUV, van or minibus suits families and groups. Tell us your numbers and luggage." },
  { question: "Can I request a child seat?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How is the price set?", answer: "Send your journey details and we reply with a quotation. The confirmed quotation sets the price and explains what the service covers." },
];
