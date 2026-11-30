import type { Faq } from "@/data/faqs";

/**
 * /routes/riyadh-to-madinah — copy for components/routes/RiyadhMadinahRouteView.tsx (report 91).
 *
 * Routing (OSRM / Valhalla, 30 Nov 2026) from central Riyadh (24.7136, 46.6753), free-flow:
 *   Al-Masjid an-Nabawi (24.4672, 39.6112) 825.5 / 830.7 km, 459 / 459 min
 *   Quba Mosque (24.4393, 39.6172) 827.7 / 828.3 km, 457 / 451 min
 *   Mount Uhud, Sayyid al-Shuhada (24.5030, 39.6150) 826.9 / 827.4 km, 458 / 454 min
 *   OSRM route steps: Highway 65 for ≈819 km. Reverse-geocoded samples along the line: Huraymila
 *   governorate, Al-Majma'ah, Buraydah (Al-Qassim), then Madinah Region.
 *   The old page's "~850 km, about 8 hours 30 min" is replaced.
 * Tolls: Valhalla reports no toll sections (has_toll: false, OSM data). No official Roads General
 *   Authority statement found; a 2026 commercial guide (Tollguru) says Saudi Arabia has no domestic
 *   toll roads. The page only says the routing data shows no toll sections. OWNER TO CONFIRM.
 * Owner-confirmed (30 Nov 2026): 24/7; stops wherever the client asks; no overnight stays;
 *   child seats on request (verbatim wording).
 * Removed: fixed / all-in price, "proper rest-stop planning", prayer stops as standard, trip tracking,
 *   door-to-door at every location, luggage help, "no toll roads anywhere in Saudi Arabia", deposits.
 */

export const RM_PATH = "/routes/riyadh-to-madinah";
export const RM_REVIEWED = "2026-11-30";

export const RM = {
  h1: "Private Transfer from Riyadh to Madinah",
  kicker: "Intercity · Pilgrimage journey",
  intro:
    "From the capital to the city of the Prophet ﷺ. A private car collects you in Riyadh and drives you north-west across Najd and Al-Qassim to your hotel near Al-Masjid an-Nabawi, or any address in Madinah you choose.",
  summary:
    "Riyadh to Madinah is about 825–830 km by road, mostly on Highway 65 through Al-Qassim, and usually 7½–8½ hours of driving. A private transfer takes you from your Riyadh address to your hotel or destination in Madinah and is arranged by quotation.",
  facts: [
    { k: "Distance", v: "≈825–830 km" },
    { k: "Driving time", v: "7½–8½ hours" },
    { k: "From", v: "Riyadh" },
    { k: "To", v: "Madinah" },
  ],
  stages: {
    heading: "How the journey unfolds",
    items: [
      { n: "01", title: "Departure from Riyadh", text: "Pickup at the hotel, residence or location agreed in your quotation." },
      { n: "02", title: "The road north-west", text: "A private car on the long intercity road through Al-Qassim towards Madinah." },
      { n: "03", title: "Arrival in Madinah", text: "Drop-off at your hotel or the exact destination confirmed in your quotation." },
    ],
  },
  benefits: {
    heading: "A private transfer, start to finish",
    items: [
      { title: "Just your party", text: "The car is for you and the people travelling with you, not shared with strangers." },
      { title: "Direct", text: "One journey from Riyadh to Madinah, without changing vehicles or waiting for a shuttle." },
      { title: "Sized to fit", text: "The vehicle is chosen for your passengers and luggage." },
      { title: "Agreed before you go", text: "You receive and confirm a quotation before you travel." },
    ],
  },
  audience: {
    heading: "Who travels this route",
    items: [
      { title: "Umrah and Hajj pilgrims", text: "Many visitors spend days in Madinah before or after Makkah. A private car brings you, your family and your bags straight to your hotel.", photo: "plaza" as const },
      { title: "Families and groups", text: "Parents, grandparents and children together in one vehicle, with room for the luggage of a longer stay.", photo: "quba" as const },
      { title: "Business and solo travellers", text: "A quiet, direct journey from the capital, at the time you choose.", photo: "riyadh" as const },
    ],
  },
  prepare: {
    heading: "What to know before travelling",
    items: [
      { title: "It's a long day", text: "Most of a day on the road. Plan your departure so you arrive at a time that suits you." },
      { title: "Passengers and luggage", text: "Tell us how many people and how many suitcases and cabin bags." },
      { title: "Departure time", text: "Choose when you'd like to leave. We work 24/7." },
      { title: "Child seats", text: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
      { title: "Your exact destination", text: "The hotel name or address in Madinah, not only the city." },
      { title: "Breaks on the way", text: "Mention any stops you'd like when you request your quotation. On the day, the driver can stop when you ask." },
    ],
  },
  road: {
    heading: "The journey from Riyadh to Madinah",
    paragraphs: [
      "The road leaves Riyadh heading north-west on Highway 65, past Huraymila and the Al-Majma'ah area, across the open plateau of Najd. After a few hours it reaches Al-Qassim, the farming region around Buraydah known for its date palms.",
      "Beyond Al-Qassim the road turns west into Madinah Region, through long, open country with few towns, before the volcanic hills and palm groves around Madinah appear and the city closes in around Al-Masjid an-Nabawi.",
      "The figures we give are approximate: about 825–830 km and 7½–8½ hours of pure driving, measured from central Riyadh. Your total journey time will be longer once you add the stops you take, and traffic leaving Riyadh or arriving in central Madinah can add more. For a trip of this length, decide when you'd like to arrive and plan your departure around it.",
    ],
    tolls: "The routing data we checked shows no toll sections on this road. Your confirmed quotation sets the price of the transfer.",
  },
  madinah: {
    heading: "Madinah: arrival and destinations",
    intro: "Most travellers go to a hotel in the central area around the Prophet's Mosque. Share your exact hotel or address when you request a quotation; visits to other places are separate requests, not part of a point-to-point transfer.",
    items: [
      { name: "Al-Masjid an-Nabawi and the central hotels", text: "The Prophet's Mosque and the hotel district around it, where most pilgrims stay.", photo: "aerial" as const },
      { name: "Quba Mosque", text: "The first mosque built in Islam, about 3 km south of the Prophet's Mosque.", photo: "quba" as const },
      { name: "Mount Uhud", text: "The mountain north of the city and the site of the Battle of Uhud.", photo: "uhud" as const },
      { name: "Masjid al-Qiblatain", text: "The mosque where the direction of prayer changed towards Makkah.", photo: "qiblatain" as const },
    ],
  },
  vehicles: {
    heading: "Vehicle options",
    intro: "Over 800 km, space matters. The vehicle depends on how many passengers there are, how many suitcases and cabin bags you carry, whether you need child seats and how large your group is. Your quotation confirms the vehicle category; models are examples, not guarantees.",
  },
  makkah: {
    heading: "Continuing to Makkah",
    text: "Many pilgrims travel on from Madinah to Makkah for Umrah. That onward journey is a separate transfer, quoted for the date and hotels you choose.",
    href: "/routes/madinah-to-makkah",
    label: "Madinah to Makkah transfer",
  },
  booking: {
    heading: "How booking works",
    items: [
      { title: "Riyadh pickup", text: "Your pickup location in Riyadh." },
      { title: "Madinah destination", text: "Your hotel or address in Madinah." },
      { title: "Your details", text: "Date, preferred time, passengers and luggage." },
      { title: "Quotation", text: "We reply with your quotation." },
      { title: "Confirm", text: "Review it and confirm your transfer." },
    ],
  },
  cta: {
    heading: "Planning Your Riyadh to Madinah Journey?",
    text: "Share your pickup location, your Madinah hotel or destination, the date and how many passengers and bags there are. We'll reply with a quotation.",
  },
};

export const RM_FAQS: Faq[] = [
  { question: "How far is Madinah from Riyadh?", answer: "About 825–830 km by road from central Riyadh to the Prophet's Mosque, mostly on Highway 65 through Al-Qassim." },
  { question: "How long does the Riyadh to Madinah drive take?", answer: "Usually 7½–8½ hours of driving. Your total journey time is longer once you add stops, and traffic in Riyadh or central Madinah can add more." },
  { question: "Can you take me directly to a hotel near the Prophet's Mosque?", answer: "Yes. Give us the hotel name and the transfer is quoted to it. If a car can't reach the entrance, the nearest drop-off point is agreed with you." },
  { question: "Can families and groups book a private transfer?", answer: "Yes. Tell us how many adults and children are travelling and how much luggage you have, and we suggest a vehicle with room for everyone, up to a minibus for larger groups." },
  { question: "Which vehicle is suitable for this long journey?", answer: "It depends on your group and luggage. For a drive of this length, many travellers choose an SUV or a van for the extra space. The vehicle category is confirmed in your quotation." },
  { question: "Can I request stops during the journey?", answer: "Yes. Mention the stops you'd like when you request your quotation, and on the day the driver can stop when you ask, for prayer, food or rest." },
  { question: "Can I request child seats?", answer: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "Can I continue from Madinah to Makkah?", answer: "Yes. The Madinah to Makkah journey is a separate transfer; request it with your dates and hotels." },
  { question: "Is a return Madinah to Riyadh transfer available?", answer: "You can request the return journey from Madinah to Riyadh as a separate transfer, quoted for your date and pickup." },
  { question: "How do I receive a quotation?", answer: "Send your Riyadh pickup, Madinah destination, date, preferred time, passengers and luggage through the form or WhatsApp, and we reply with a quotation." },
  { question: "Can I travel at night?", answer: "Yes. We work 24/7, so you can choose an evening or late-night departure. Tell us your preferred time when you request your quotation." },
  { question: "What luggage information should I provide?", answer: "The number of large suitcases, cabin bags and any extra items such as pushchairs or wheelchairs, so the vehicle in your quotation has room for everything." },
];
