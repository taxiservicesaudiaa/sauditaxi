import type { Faq } from "@/data/faqs";

/**
 * /routes/dammam-airport-to-bahrain — copy for components/routes/DmmBahrainRouteView.tsx (rebuilt 10 Dec 2026).
 *
 * OWNER-CONFIRMED: one car and one driver from the pickup to the Bahrain address (1 Dec 2026); toll wording
 * verbatim (see data/dammam-to-bahrain-route.ts); 24/7, stops on request, no overnight stays (owner operations).
 * DMM rules (21 Nov 2026, lib/airport-ops.ts): flight tracking YES; the meeting point is confirmed individually
 * with the booking (no arrivals-hall, name-board or pickup-zone promise); waiting is NOT advertised as free;
 * no luggage-help promise. Prices (owner price list, 10 Dec 2026; airport = city price): sedan from 500 SAR,
 * full-size SUV from 600 SAR, starting prices for the whole car.
 * NOT stated: fixed / all-in price, crossing times, peak-time claims, "meet and greet", free waiting.
 *
 * Routing (OSRM, 10 Dec 2026) from King Fahd International Airport (26.4712, 49.7979):
 *   Seef 98.8 km 72 min · Riffa 100.7 km 75 min · central Manama (Bab Al Bahrain) 103.2 km 74 min ·
 *   Juffair 103.5 km 75 min · Bahrain Bay 104.0 km 77 min · Bahrain International Airport 110.5 km 83 min ·
 *   Amwaj Islands 115.7 km 85 min. Along the line to Manama: Passport Island ≈73 km, Umm an Nasan ≈80 km,
 *   Al Jasra ≈86 km, so the causeway starts ≈61 km out. Roads: Airport Rd → King Fahd Rd → Abu Hadriyah Rd →
 *   GCC Rd (Majlis Al Taawun) → King Fahd Causeway, passing west of Dammam and Khobar rather than through them.
 *   DMM → central Dammam 37 km (data/dammam-airport-page.ts).
 * Facts: Wikipedia "King Fahd International Airport" (IATA DMM), "King Fahd Causeway". Official sources checked
 *   1 Dec 2026: evisa.gov.bh, kfca.sa/en, zatca.gov.sa.
 */

export const DMB_PATH = "/routes/dammam-airport-to-bahrain";
export const DMB_REVIEWED = "2026-12-10";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const DMB_PHOTOS = {
  hero: {
    src: "/images/dammam/king-fahd-airport-terminal-apron.webp",
    alt: "The passenger terminal of King Fahd International Airport in Dammam seen from the apron at dawn, with its name on the facade, boarding stairs and service vehicles in front",
    caption: "King Fahd International Airport (DMM), Dammam",
    w: 960,
    h: 600,
    credit: { title: "King Fahd Airport mosque 2", author: "Ashashyou", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("King Fahd Airport mosque 2.jpg") },
  },
  border: {
    src: "/images/bahrain/causeway-border-area.webp",
    alt: "An aerial view of the border area on the King Fahd Causeway, with the long bridge running out to sea and buildings beside the road",
    caption: "The border area on the King Fahd Causeway, about 73 km from the airport",
    w: 1600,
    h: 1058,
    credit: { title: "KingFahdCauseway01", author: "Navin Shetty Brahmavar", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("KingFahdCauseway01.jpg") },
  },
  bay: {
    src: "/images/bahrain/bahrain-bay-manama-towers.webp",
    alt: "Towers around Bahrain Bay in Manama under a hazy sky, with the twisting glass tower in the centre and the twin sails of the Bahrain Financial Harbour on the left",
    caption: "Bahrain Bay, Manama",
    w: 1400,
    h: 704,
    credit: { title: "Manama Bahrain Bay 01", author: "Zairon", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Manama Bahrain Bay 01.jpg") },
  },
};

export const DMB = {
  h1: "Dammam Airport to Bahrain Private Transfer",
  kicker: "King Fahd International Airport (DMM) → Bahrain",
  summary:
    "A private car from King Fahd International Airport (DMM) straight to your address in Bahrain, with the same driver across the King Fahd Causeway: about 103 km to central Manama, roughly 1¼ hours of driving plus the border. Your flight is tracked. Sedan from 500 SAR, SUV from 600 SAR, for the whole car.",
  intro:
    "Land at King Fahd International Airport, get in one car and get out in Bahrain. The driver takes the highways west of Dammam and Khobar straight to the causeway, so you don't go through either city on the way.",
  board: {
    title: "From DMM",
    note: "Road distance from the airport and normal driving time. Add your time at the border.",
    rows: [
      { to: "Seef", km: "99 km", time: "1 h 10" },
      { to: "Riffa", km: "101 km", time: "1 h 15" },
      { to: "Manama", km: "103 km", time: "1 h 15" },
      { to: "Juffair", km: "104 km", time: "1 h 15" },
      { to: "Bahrain Bay", km: "104 km", time: "1 h 20" },
      { to: "BAH Airport", km: "111 km", time: "1 h 25" },
      { to: "Amwaj Islands", km: "116 km", time: "1 h 25" },
    ],
  },
  timeline: {
    heading: "From landing to Bahrain",
    intro: "What happens after you touch down, with distances from the airport on the way to central Manama.",
    items: [
      { km: "Before", title: "Send your flight number", text: "We track the flight, so the pickup follows your real landing time, early or late." },
      { km: "0 km", title: "Meet your driver", text: "At the meeting point confirmed with your booking. Follow those instructions rather than looking for a sign." },
      { km: "≈61 km", title: "Straight to the causeway", text: "Airport Road, King Fahd Road and the GCC Road take you past Dammam and Khobar without driving through them." },
      { km: "≈73 km", title: "Passport Island", text: "Saudi exit, then Bahraini entry and customs. The car and driver stay with you." },
      { km: "≈86 km", title: "Into Bahrain", text: "Off the causeway at Al Jasra and onto the highways towards Manama." },
      { km: "≈99–116 km", title: "Your door", text: "Hotel, home or office anywhere in Bahrain." },
    ],
  },
  send: {
    heading: "What to send when you book",
    items: [
      "Flight number and landing date",
      "Your Bahrain address, hotel name or a map pin",
      "Number of passengers and suitcases",
      "Child seats, if you need them, with the children's ages",
    ],
  },
  delays: {
    heading: "If your flight is late",
    text: "Because we track the flight, the pickup is planned around when you actually land. Waiting time isn't advertised as free: anything about waiting is set out in your confirmed booking. If your plans change, message us on WhatsApp.",
  },
  why: [
    { title: "One car, airport to Bahrain", text: "No airport taxi, no second booking at the border." },
    { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
    { title: "Day and night", text: "We work 24/7, so late arrivals are fine." },
    { title: "Stops on request", text: "Prayer, food or a rest after the flight: just ask." },
  ],
  border: {
    heading: "At Passport Island",
    paragraphs: [
      "About 73 km from the airport, the causeway reaches Passport Island, where both countries check you: Saudi passport control first, then Bahraini entry and customs.",
      "Time there depends on traffic and the officers on duty, so we don't promise a crossing time. The King Fahd Causeway Authority publishes average crossing times.",
    ],
  },
  documents: {
    heading: "Documents for Bahrain",
    items: [
      "A valid passport (or other valid travel document) for every passenger, children included",
      "Bahrain entry permission if your nationality needs it; many visitors can use the eVisa",
      "Saudi residents: your Iqama and valid exit and re-entry permission",
      "Anything you need to declare at customs",
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Bahraini authorities. Check the rules for your nationality before you fly.",
  },
  city: {
    heading: "Starting in Dammam city instead?",
    text: "From central Dammam it's a shorter drive, about 73 km to Manama, at the same starting price.",
    href: "/routes/dammam-to-bahrain",
    label: "Dammam to Bahrain",
  },
  ret: {
    heading: "Flying out of Dammam later?",
    text: "We also drive the other way, from Bahrain back to King Fahd International Airport for your departure. Allow plenty of time for the border before check-in.",
    href: "/routes/bahrain-airport-to-dammam",
    label: "Bahrain Airport to Dammam",
  },
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Dammam Airport to Bahrain Car",
    text: "Send your flight number, Bahrain address and number of passengers. We reply with your price and the car.",
  },
};

export const DMB_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam Airport to Bahrain?", answer: "A private sedan from King Fahd International Airport to Bahrain starts from 500 SAR and a full-size SUV from 600 SAR, one way for the whole car. It's the same starting price as from Dammam city. Send your flight and address and we confirm the exact price." },
  { question: "How far is Dammam Airport from Bahrain?", answer: "About 103 km by road from King Fahd International Airport to central Manama, roughly 1¼ hours of driving plus time at the border. Seef is about 99 km and Bahrain International Airport about 111 km." },
  { question: "Do we drive through Dammam city?", answer: "No. The usual route takes Airport Road, King Fahd Road and the GCC Road past Dammam and Khobar, reaching the causeway about 61 km from the airport." },
  { question: "Where do I meet my driver at Dammam Airport?", answer: "At the meeting point confirmed with your booking. Follow those instructions rather than expecting a particular spot or sign." },
  { question: "What if my flight is delayed?", answer: "We track your flight, so the pickup is planned around when you actually land. Waiting isn't advertised as free; anything about waiting is set out in your confirmed booking." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from the airport across the King Fahd Causeway to your address in Bahrain." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "What documents do I need?", answer: "A valid passport for every passenger and any Bahrain entry permission your nationality needs; many visitors can use Bahrain's eVisa. Saudi residents also need their Iqama and valid exit and re-entry permission." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes. It's about 111 km from King Fahd International Airport, roughly 1 hour 25 minutes of driving plus the border. Leave a generous margin for the crossing before your flight." },
  { question: "Do you pick up late at night?", answer: "Yes. We work 24/7." },
];
