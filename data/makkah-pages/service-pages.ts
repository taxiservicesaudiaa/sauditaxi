import type { Faq } from "@/data/faqs";

/**
 * Umrah, Hajj and Ziyarat service pages (report 86). Each sits above the route and
 * city pages and sends people to them; none repeats their detail.
 *  - /umrah-taxi-service: every leg of an Umrah trip in one place, booked together.
 *  - /hajj-transport-service: what a private transfer can and cannot do around Hajj.
 *  - /ziyarat-taxi-service: the visit sites in Makkah and Madinah, with links to each page.
 * Figures are the routed figures used on the linked pages (reports 81–85); Madinah
 * Ziyarat (OSRM, 29 Nov 2026, from the Prophet's Mosque 24.4672, 39.6112): Quba 4.6 km,
 * Seven Mosques 4.9 km, Uhud (Sayyid al-Shuhada) 6.6 km, Qiblatain 7.4 km.
 * Owner rules: MED flights are followed and waiting is included (no allowance stated);
 * name boards are not offered at MED. JED: no meet-and-greet, name board or flight-tracking claims.
 * Not claimed: fixed prices, 24/7, Hajj permits or access, luggage help.
 */

export const SVC_REVIEWED = "2026-11-29";

export const UMRAH = {
  path: "/umrah-taxi-service",
  meta: {
    title: "Umrah Transport in Saudi Arabia | Every Leg, One Booking",
    description: "Private transport for your whole Umrah trip: Jeddah or Madinah Airport, Makkah hotel to the Haram, Ziyarat, Makkah to Madinah and your departure. Book the legs together for one quotation.",
  },
  h1: "Umrah Transport, from Landing to Leaving",
  kicker: "Umrah taxi service",
  intro:
    "An Umrah trip is five or six car journeys strung together: the airport, the hotel, the Haram, Madinah, the visits and the flight home. Send us your plan once and every leg is quoted together, so you are not looking for a taxi at each step.",
  summary:
    "Private transport for every leg of an Umrah trip in Saudi Arabia: airport arrivals, Makkah hotel to the Haram, Ziyarat, Makkah to Madinah and departures, arranged together by quotation.",
  legs: {
    heading: "A typical Umrah trip, leg by leg",
    rows: [
      { leg: "Jeddah Airport → your Makkah hotel", km: "90–100 km", time: "1¼–1½ h", href: "/makkah/jeddah-airport-to-makkah-umrah" },
      { leg: "Hotel ↔ the Haram (if you stay further out)", km: "7–9 km", time: "15–30 min", href: "/makkah/makkah-hotel-to-haram-transfer" },
      { leg: "Makkah Ziyarat", km: "Half or full day", time: "Your choice", href: "/makkah/makkah-ziyarat-tour" },
      { leg: "Makkah → Madinah", km: "≈440 km", time: "4½–5 h", href: "/routes/makkah-to-madinah" },
      { leg: "Madinah Ziyarat", km: "4–8 km per stop", time: "Half a day", href: "/ziyarat-taxi-service" },
      { leg: "Madinah hotel → Madinah Airport", km: "17–18 km", time: "20–25 min", href: "/airport-transfer/madinah-airport" },
    ],
    note: "Starting in Madinah instead? Reverse the order and add the Dhul Hulaifah miqat on the way to Makkah.",
  },
  arrivals: {
    heading: "Which airport are you landing at?",
    items: [
      { code: "JED", name: "Jeddah", text: "The usual gateway. About 90–100 km to the Haram. Send your flight and we agree a meeting point.", href: "/makkah/jeddah-airport-to-makkah-umrah" },
      { code: "MED", name: "Madinah", text: "Good if you visit Madinah first. We follow your flight, and waiting is included.", href: "/airport-transfer/madinah-airport" },
      { code: "TIF", name: "Taif", text: "About 111 km to the Haram, with the Qarn al-Manazil miqat on the road.", href: "/routes/taif-airport-to-makkah" },
    ],
  },
  send: {
    heading: "Send us this and we will quote the whole trip",
    items: [
      "Flight numbers and times, arriving and leaving",
      "Hotel names in Makkah and Madinah, with dates",
      "How many people, how many bags, and any wheelchair",
      "Which visits you want, and on which day",
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
    ],
  },
};

export const UMRAH_FAQS: Faq[] = [
  { question: "Can I book all my Umrah transport at once?", answer: "Yes. Send your flights, hotels and dates, and we quote every leg together. You can still book a single journey if that is all you need." },
  { question: "How far is Makkah from Jeddah Airport?", answer: "About 90–100 km by road to the Haram, usually 1¼–1½ hours." },
  { question: "How far is Madinah from Makkah?", answer: "About 440 km by road, usually 4½–5 hours with a rest stop." },
  { question: "Do you stop at the miqat?", answer: "Yes, when your route passes one: Dhul Hulaifah from Madinah, Qarn al-Manazil or Wadi Muharram from Taif. Tell us when you book." },
  { question: "Can you take us right up to the Haram?", answer: "Cars cannot enter the area around the mosque. We drive you to your hotel or the nearest point open to vehicles that day." },
  { question: "What vehicles do you have?", answer: "Sedans, larger cars, vans and minibuses. Tell us your group size and bags and we suggest one." },
  { question: "How do I get a price?", answer: "Send your plan through the form or WhatsApp and we will reply with a quotation for each leg." },
];

export const HAJJ = {
  path: "/hajj-transport-service",
  meta: {
    title: "Private Transport Around Hajj | Before and After the Hajj Days",
    description: "Private transfers for Hajj pilgrims before and after the Hajj days: airport arrivals, Makkah to Madinah, and departures. Movement between Mina, Arafat and Muzdalifah is by official Hajj transport.",
  },
  h1: "Private Transport Around Your Hajj",
  kicker: "Hajj transport service",
  intro:
    "During the five days of Hajj, pilgrims move between Mina, Arafat and Muzdalifah with the transport arranged through their Hajj package, on roads closed to ordinary traffic. Private cars come in before and after those days, and that is where we help.",
  summary:
    "Private transfers for Hajj pilgrims before and after the Hajj days: airport arrivals, Makkah to Madinah and departures. Transport between the holy sites during Hajj is official and not offered privately.",
  phases: {
    heading: "When a private car helps, and when it can't",
    items: [
      { when: "Before Hajj", status: "yes", title: "Arriving and settling in", text: "Airport to your Makkah or Madinah accommodation, Madinah to Makkah, and short trips in the city, subject to the season's road rules." },
      { when: "8–13 Dhul Hijjah", status: "no", title: "The Hajj days", text: "Mina, Arafat and Muzdalifah are for registered pilgrims and their official transport. We do not offer transfers to the holy sites on these days." },
      { when: "After Hajj", status: "yes", title: "Madinah and home", text: "Makkah to Madinah, Makkah to Jeddah Airport and other onward journeys once the roads reopen." },
    ],
  },
  notes: {
    heading: "Good to know for the Hajj season",
    items: [
      "Your Hajj permit and package come from your licensed Hajj provider, not from a transfer company.",
      "Road closures and checkpoints around Makkah change through the season. Confirm the current rules before you travel.",
      "Book early: the weeks around Hajj are the busiest of the year.",
      "Send your accommodation details exactly as your Hajj provider gives them.",
    ],
  },
};

export const HAJJ_FAQS: Faq[] = [
  { question: "Can you take us between Mina, Arafat and Muzdalifah during Hajj?", answer: "No. During the Hajj days these sites are for registered pilgrims and their official transport." },
  { question: "What can I book with you around Hajj?", answer: "Airport arrivals and departures, Makkah to Madinah and back, and journeys in the cities before and after the Hajj days, subject to the season's road rules." },
  { question: "Does a private transfer give me access to restricted areas?", answer: "No. Access during Hajj depends on your permit and the authorities' arrangements, not on a transfer booking." },
  { question: "When should I book?", answer: "As early as you can. Demand around Hajj is the highest of the year." },
  { question: "How far is Madinah from Makkah?", answer: "About 440 km by road, usually 4½–5 hours with a rest stop." },
  { question: "How do I get a price?", answer: "Send your flights, accommodation, dates, passengers and bags, and we will reply with a quotation for the journeys we can make." },
];

export const ZIYARAT = {
  path: "/ziyarat-taxi-service",
  meta: {
    title: "Ziyarat Taxi in Makkah and Madinah | Private Car Between the Sites",
    description: "Private car and driver for Ziyarat in Makkah and Madinah: Jabal al-Nour, Mina and Arafat, or Quba and Uhud. From SAR 250 for up to 3 hours, SAR 600 for a full day.",
  },
  h1: "Ziyarat by Private Car in Makkah and Madinah",
  kicker: "Ziyarat taxi service",
  intro:
    "Ziyarat is the part of the trip many families remember most: standing at Uhud, praying in Quba, looking up at Jabal al-Nour. A private car takes you between the places you choose, at your pace, from your hotel and back: from SAR 250 for up to 3 hours, or SAR 600 for a full day, in Makkah or Madinah.",
  summary:
    "A private car for Ziyarat in Makkah and Madinah, between the sites you choose and back to your hotel. Starting prices for the whole car: a sedan from SAR 250 for up to 3 hours or SAR 600 for a full day (6–8 hours); a full-size SUV from SAR 400 or SAR 1,000. Makkah and Madinah cost the same.",
  makkah: {
    heading: "Makkah",
    items: [
      { name: "Jabal al-Nour (Cave of Hira)", km: "≈11 km", href: "/makkah/makkah-to-cave-of-hira" },
      { name: "Jabal Thawr", km: "11–15 km", href: "/makkah/makkah-to-jabal-thawr" },
      { name: "Mina", km: "8–10 km", href: "/makkah/makkah-to-mina" },
      { name: "Muzdalifah", km: "12–14 km", href: "/makkah/makkah-to-muzdalifah" },
      { name: "Arafat", km: "≈30 km", href: "/makkah/makkah-to-arafat" },
    ],
    tour: { href: "/makkah/makkah-ziyarat-tour", label: "All of them in one trip: the Makkah Ziyarat tour" },
    note: "Road distances from Al-Masjid al-Haram. Mina, Muzdalifah and Arafat are not visited during the Hajj days.",
  },
  madinah: {
    heading: "Madinah",
    items: [
      { name: "Quba Mosque", km: "≈5 km" },
      { name: "The Seven Mosques", km: "≈5 km" },
      { name: "Mount Uhud", km: "≈7 km" },
      { name: "Masjid al-Qiblatain", km: "≈7 km" },
    ],
    note: "Road distances from the Prophet's Mosque. A Madinah Ziyarat usually fits in a morning.",
    link: { href: "/cities/madinah", label: "Transfers in Madinah" },
  },
  how: {
    heading: "How a Ziyarat booking works",
    items: [
      { title: "Choose your places", text: "Pick from the lists above, or tell us what you have in mind." },
      { title: "Pick a time", text: "Early mornings are cooler and quieter, especially for the mountains." },
      { title: "We quote", text: "One price for the car, the stops and the time you want, sent before you travel." },
    ],
  },
};

export const ZIYARAT_FAQS: Faq[] = [
  { question: "Which places can we visit in Makkah?", answer: "Usually Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah and Arafat, and you can add Masjid Aisha or Jannat al-Mu'alla. You choose." },
  { question: "Which places can we visit in Madinah?", answer: "Usually Quba Mosque, the Seven Mosques, Mount Uhud and Masjid al-Qiblatain, all within about 5–7 km of the Prophet's Mosque." },
  { question: "How long does a Ziyarat take?", answer: "A Madinah Ziyarat usually fits in a morning. In Makkah, a few stops take half a day and the full circuit most of a day." },
  { question: "Does the driver explain the sites?", answer: "Your driver takes you between the places. This is a transport booking, not a guided tour." },
  { question: "Can older parents come?", answer: "Yes. Many places can be seen from close to the car. Tell us about wheelchairs or walking limits and we will plan the stops around them." },
  { question: "How much does a Ziyarat cost?", answer: "The same in Makkah and Madinah. A sedan (up to 3 passengers) costs from SAR 250 for up to 3 hours and from SAR 600 for a full day of 6–8 hours; a full-size SUV such as a GMC Yukon (up to 7 passengers) from SAR 400 and SAR 1,000. Prices are for the whole car with its driver, not per person." },
  { question: "How do I get a price?", answer: "Send your hotel, the city, the date, start time, number of people and the places you want, and we will reply with a quotation." },
];
