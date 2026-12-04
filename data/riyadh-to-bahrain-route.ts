import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-to-bahrain — copy for components/routes/RiyadhBahrainRouteView.tsx (report 97).
 *
 * OWNER-CONFIRMED (1 Dec 2026): one continuous transfer. Pickup in Riyadh; the same driver and vehicle cross the
 * King Fahd Causeway and continue into Bahrain to the customer's confirmed destination. Not a Saudi-side drop-off.
 * PRICE (owner, 3 Dec 2026): private SUV 2,000 SAR one way, for the vehicle (not per person); other vehicles quoted on
 * request. Toll, Bahrain insurance and permits included (owner sentence below).
 * NOT published (unconfirmed): fuel or other inclusions beyond the toll sentence, rest stops "at no extra cost",
 * border processing times or entry approval, vehicle-documentation procedures, flight tracking, name boards,
 * luggage help. 24/7 was omitted at first; added 2 Dec 2026 after the owner confirmed it for cross-border pages.
 * Owner, 1 Dec 2026 (after report 99): toll sentence "The causeway toll and the vehicle's Bahrain insurance and permits
 * are included in your quotation."; Bahrain → Saudi is the same one-car service.
 * Stops on request are owner-confirmed (30 Nov 2026).
 *
 * Routing (OSRM / Valhalla, 1 Dec 2026) from central Riyadh (24.7136, 46.6753):
 *   central Manama, Bab Al Bahrain (26.2340, 50.5755): 467.9 / 470.9 km; OSRM 275 min driving
 *     (Valhalla 333 min includes a border allowance, so it is not used for driving time)
 *   Bahrain International Airport (26.2697, 50.6329): 475.2 / 483.4 km; OSRM 283 min
 *   King Fahd Causeway, Saudi end (26.2187, 50.2050): 426.0 / 426.3 km; 242 / 249 min
 *   OSRM steps: Highway 40 ≈390 km → Highway 95 ≈26 km (Dhahran / Khobar) → King Fahd Causeway (80M) ≈30 km →
 *   Bahrain highways into Manama. Reverse-geocoded samples: Rumah governorate (Riyadh Region), Eastern Province,
 *   Dhahran, Khobar, then Bahrain's Northern Governorate.
 * Facts: Wikipedia "King Fahd Causeway" (25 km, Khobar to Al Jasra; customs and immigration on Passport Island).
 * Official sources checked in Chrome 1 Dec 2026: evisa.gov.bh, kfca.sa/en, ksavisa.sa, zatca.gov.sa.
 */

export const RB_PATH = "/routes/riyadh-to-bahrain";
export const RB_REVIEWED = "2026-12-03";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const RB_PHOTOS = {
  hero: {
    src: "/images/bahrain/manama-skyline-late-afternoon.webp",
    alt: "Central Manama seen from above in the late afternoon, with busy streets in the foreground and the towers of the Bahrain Bay skyline beyond",
    caption: "Manama, Bahrain, in the late afternoon",
    w: 1600,
    h: 1000,
    credit: { title: "Manama (40513813472)", author: "Francisco Anzola", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Manama (40513813472).jpg") },
  },
  highway: {
    src: "/images/riyadh/highway-40-service-station-dusk.webp",
    alt: "A brightly lit service station beside Highway 40 at dusk, with fuel pumps under a long canopy and a shop behind",
    caption: "A service station on Highway 40 at dusk",
    w: 1400,
    h: 1054,
    credit: { title: "GO Gas Station at Highway 40 during sunset", author: "Ahmed", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", source: commons("GO Gas Station at Highway 40 during sunset.jpg") },
  },
  bab: {
    src: "/images/bahrain/bab-al-bahrain.webp",
    alt: "The white arched gateway of Bab Al Bahrain in Manama under a clear blue sky, with the Bahraini flag flying above",
    caption: "Bab Al Bahrain, the historic gateway to Manama's souq",
    w: 1400,
    h: 1035,
    credit: { title: "Bab Al Bahrain, Manama, Baréin, 2024-08-18, DD 72", author: "Diego Delso", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Bab Al Bahrain, Manama, Baréin, 2024-08-18, DD 72.jpg") },
  },
};

export const RB = {
  h1: "Private Transfer from Riyadh to Bahrain",
  kicker: "Cross-border private transfer · Riyadh → Bahrain",
  intro:
    "From your door in Riyadh to your destination in Bahrain, with one driver and one car the whole way. The journey runs east across the Kingdom on Highway 40, through the Eastern Province and over the King Fahd Causeway, and finishes at the hotel, home or office in Bahrain that you confirm with us. We work 24/7.",
  summary:
    "Riyadh to Bahrain is about 468–471 km by road from central Riyadh to central Manama: Highway 40 east to the Eastern Province, then the King Fahd Causeway. It is roughly 4½–5 hours of driving, plus time at the border. The same driver and vehicle take you from your Riyadh pickup to your destination in Bahrain. A private SUV costs from 2,000 SAR one way for the whole vehicle, with the causeway toll included; other vehicles are priced on request.",
  facts: [
    { k: "To central Manama", v: "≈468–471 km" },
    { k: "Driving time", v: "About 4½–5 hours" },
    { k: "Border", v: "King Fahd Causeway" },
    { k: "Private SUV, one way", v: "From 2,000 SAR" },
  ],
  factsNote: "Approximate road distance and driving time from central Riyadh in normal traffic. Time at the border is extra and varies.",
  bar: {
    heading: "The whole journey, in one car",
    intro: "Drawn to scale. Most of the trip is the long road east; the causeway and Bahrain are the last 40 km or so.",
    segments: [
      { label: "Riyadh → Eastern Province", note: "Highway 40", km: 390, tone: "road" as const },
      { label: "Dhahran & Al Khobar", note: "Highway 95", km: 36, tone: "road" as const },
      { label: "King Fahd Causeway", note: "Border on Passport Island", km: 25, tone: "causeway" as const },
      { label: "Bahrain", note: "To your destination", km: 17, tone: "bahrain" as const },
    ],
    stops: [
      { at: 0, name: "Riyadh pickup" },
      { at: 468, name: "Bahrain destination" },
    ],
    ribbon: "Same driver · same vehicle · Riyadh to Bahrain",
  },
  partOne: {
    kicker: "Part one",
    heading: "The long drive east",
    paragraphs: [
      "Your driver collects you at the Riyadh address in your quotation and heads east on Highway 40, the main road between the capital and the Gulf coast. Around 390 km of it crosses open desert through Rumah and into the Eastern Province, the longest and quietest part of the day.",
      "Near Dhahran the road meets Highway 95 and runs into Al Khobar, where the King Fahd Causeway begins. The driver can stop whenever you ask, for prayer, food or a rest, so tell us about any stops you'd like when you request your quotation.",
    ],
  },
  partTwo: {
    kicker: "Part two",
    heading: "Across the King Fahd Causeway",
    paragraphs: [
      "The causeway is a 25 km chain of bridges and embankments between Al Khobar and Bahrain. Halfway across, on the artificial island known as Passport Island, you complete the border formalities for leaving Saudi Arabia and entering Bahrain.",
      "Your driver and vehicle stay with you through the crossing and carry on into Bahrain. Passport checks, entry permission, customs and inspections are decided by the Saudi and Bahraini authorities, and time at the border varies with the day and the traffic, so we don't promise a total door-to-door time.",
      "On the Bahrain side the road continues to Manama, Bahrain International Airport or wherever you're going.",
    ],
  },
  border: {
    heading: "What happens at the border",
    points: [
      { title: "You stay with your car", text: "The same driver and vehicle go through the crossing with you." },
      { title: "You complete the formalities", text: "Passport control and customs for both countries take place on Passport Island." },
      { title: "The authorities decide", text: "Entry, customs and any inspections are up to the Saudi and Bahraini authorities." },
      { title: "Timing varies", text: "Queues change with the day and the hour. The King Fahd Causeway Authority publishes average crossing times." },
    ],
    links: [
      { href: "https://kfca.sa/en", label: "King Fahd Causeway Authority", external: true },
      { href: "/blog/king-fahd-causeway-guide", label: "What to expect on the causeway", external: false },
    ],
  },
  arrival: {
    heading: "Arriving in Bahrain",
    text: "The transfer ends at the destination in Bahrain confirmed in your quotation: a hotel or office in Manama or Seef, a home elsewhere in the country, or Bahrain International Airport on Muharraq. Give us the exact address or hotel name when you ask for a quotation.",
    places: [
      { k: "Central Manama", v: "≈468–471 km from central Riyadh" },
      { k: "Bahrain International Airport", v: "≈475–483 km" },
    ],
  },
  documents: {
    heading: "Passports, visas and documents",
    items: [
      { title: "Passport", text: "Valid for your trip, for everyone travelling." },
      { title: "Entry to Bahrain", text: "Visa rules depend on your nationality. Check whether you need a visa before you travel." },
      { title: "Leaving Saudi Arabia", text: "If you live in Saudi Arabia, carry your Iqama and the exit and re-entry visa that applies to you." },
      { title: "Customs", text: "Check what you may carry across the border and declare anything required." },
    ],
    note: "Requirements change and differ by nationality and residence. This is general information, not immigration advice.",
    sources: [
      { href: "https://www.evisa.gov.bh", label: "Bahrain eVisa (official)" },
      { href: "https://kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi Arabia's official visa platform)" },
      { href: "https://zatca.gov.sa/en/Pages/default.aspx", label: "ZATCA (Saudi customs)" },
    ],
    privacy: "Please don't send passport or visa numbers, or copies of identity documents, through our enquiry form.",
  },
  checklist: {
    heading: "Before you set off",
    items: [
      "Passports and any visas ready for everyone travelling.",
      "Your exact Riyadh pickup address and Bahrain destination shared with us.",
      "Passenger and luggage numbers confirmed in your quotation.",
      "Child seats requested, with the children's ages.",
      "Any stops you'd like on the way mentioned when you book.",
      "Extra time allowed if you have a flight or appointment in Bahrain.",
    ],
  },
  price: {
    heading: "Riyadh to Bahrain price",
    intro: "The fare is for the car, not for each passenger, whether you are one traveller or a family. It starts from 2,000 SAR, and we confirm the exact fare before you travel.",
    vehicle: "Private SUV",
    amount: "From 2,000 SAR",
    per: "one way, for the whole vehicle",
    examples: "GMC Yukon, Toyota Land Cruiser or similar",
    covers: [
      "Pickup at your Riyadh address",
      "The same driver and SUV all the way to your Bahrain destination",
      "The causeway toll, and the vehicle's Bahrain insurance and permits",
    ],
    notCovered: "Visas and any entry fees for passengers.",
    others: "Need a different vehicle? A sedan, van or minibus is priced on request: send your passengers and bags and we'll reply with the price.",
  },
  vehicles: {
    heading: "Choosing your vehicle",
    intro: "Five hours or more on the road is easier with room to stretch. Choose by the number of passengers and the suitcases and cabin bags you carry; families with luggage often pick an SUV or van. The SUV starts from 2,000 SAR one way; other vehicles are priced on request. Models are examples, not guarantees.",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Pickup", text: "Your Riyadh address." },
      { title: "Destination", text: "Your hotel, address or the airport in Bahrain." },
      { title: "Date and details", text: "Travel date, preferred time, passengers and luggage." },
      { title: "Price", text: "We confirm the vehicle and your exact fare: from 2,000 SAR one way for a private SUV." },
      { title: "Confirm", text: "Review it and confirm your transfer." },
    ],
  },
  cta: {
    heading: "Book Your Riyadh to Bahrain Transfer",
    text: "Share your Riyadh pickup, your Bahrain destination, the date and how many passengers and bags there are. A private SUV starts from 2,000 SAR one way; we confirm the booking and the exact fare before you travel.",
  },
};

export const RB_FAQS: Faq[] = [
  { question: "How much is a private transfer from Riyadh to Bahrain?", answer: "A private SUV from Riyadh to Bahrain starts from 2,000 SAR one way, and we confirm the exact fare before you travel. A sedan, van or minibus is priced on request." },
  { question: "Is the price per person?", answer: "No. The fare, from 2,000 SAR, is for the whole SUV, so it doesn't go up with the number of passengers, as long as everyone and their bags fit in the vehicle." },
  { question: "Do you drive all the way from Riyadh into Bahrain?", answer: "Yes. Your driver collects you in Riyadh and drives the same vehicle across the King Fahd Causeway to your confirmed destination in Bahrain." },
  { question: "Do I change vehicles at the causeway?", answer: "No. The same driver and vehicle stay with you through the crossing and continue into Bahrain." },
  { question: "How far is Bahrain from Riyadh?", answer: "About 468–471 km by road from central Riyadh to central Manama, mostly on Highway 40 and then over the King Fahd Causeway." },
  { question: "How long does the drive take?", answer: "About 4½–5 hours of driving in normal traffic. Time at the border is extra and varies, so we don't promise a total door-to-door time." },
  { question: "What happens at the King Fahd Causeway?", answer: "Border formalities for both countries take place on Passport Island, midway across. You complete them while your driver and vehicle wait to continue with you. The authorities decide on entry, customs and inspections." },
  { question: "What documents do I need?", answer: "A valid passport, any Bahrain visa your nationality needs and, if you live in Saudi Arabia, your Iqama and exit and re-entry visa. Check the current rules with official sources before you travel." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes, if that's your destination. It is about 475–483 km from central Riyadh. Tell us your flight time and allow extra time for the border." },
  { question: "Can we stop on the way?", answer: "Yes. The driver can stop when you ask, for prayer, food or rest. Mention any stops you'd like when you request your quotation." },
  { question: "Which vehicle suits a family?", answer: "It depends on how many people and bags there are. Families with luggage often choose an SUV or a van; larger groups can request a minibus." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How do I book?", answer: "Send your Riyadh pickup, Bahrain destination, date, passengers and luggage through the form or WhatsApp. We confirm the vehicle and the exact fare (from 2,000 SAR one way for a private SUV) before you travel." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "Can I travel at night or early in the morning?", answer: "Yes. We work 24/7, so you can choose the departure time that suits you." },
  { question: "Can I book the return journey from Bahrain to Riyadh?", answer: "Yes. Bahrain to Riyadh is the same one-car service: we collect you in Bahrain and drive you across the causeway to your address in Riyadh." },
];
