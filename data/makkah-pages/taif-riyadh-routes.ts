import type { Faq } from "@/data/faqs";

/**
 * Makkah ⇄ Taif and Makkah ⇄ Riyadh route pages (report 84). Intents:
 *  - makkah-to-taif: leisure trip up to the cool plateau after Umrah.
 *  - taif-to-makkah: Umrah from Taif, planned around the miqat on the road you take.
 *  - taif-airport-to-makkah: flight arrivals at TIF, via As-Sail and Qarn al-Manazil.
 *  - riyadh-to-makkah: the long drive from a Riyadh address, miqat at Qarn al-Manazil.
 *  - riyadh-airport-to-makkah: landing at RUH and continuing by road instead of a connecting flight.
 *  - makkah-to-riyadh: the drive home after Umrah.
 * Routing (OSRM / Valhalla, 29 Nov 2026; Al-Masjid al-Haram 21.4225, 39.8262):
 *   Taif (Shubra, 21.2859, 40.4151) ↔ Haram 88.2–88.3 km, 66–72 min, via Al-Hada; Wadi Muharram
 *   miqat (21.3463, 40.3272) is 13.9 km from Shubra on that road. Via As-Sail and Qarn al-Manazil
 *   (21.6335, 40.4270): 130.8 km, ≈99 min (47 km + 84 km).
 *   Taif Airport (21.4855, 40.5394) → Haram 111.4–111.6 km, 89–93 min, via As-Sail; Qarn al-Manazil 28.8 km from TIF.
 *   Riyadh (Kingdom Centre, 24.7114, 46.6744) ↔ Haram 872.1–873.2 km, 8.0–9.6 h free-flow;
 *   Qarn al-Manazil is ≈790 km from Riyadh, ≈84 km before the Haram.
 *   King Khalid Airport (24.9576, 46.6988) → Haram 903.3–904.4 km, 8.4–9.9 h.
 * Not claimed: fixed prices, tolls, 24/7, flight tracking, name boards, luggage help, free waiting, road closures.
 */

export const TR_REVIEWED = "2026-11-29";

export const MAKKAH_TO_TAIF = {
  path: "/routes/makkah-to-taif",
  h1: "Private Transfer from Makkah to Taif",
  kicker: "Makkah → Al-Hada → Taif",
  intro:
    "After days in the heat of Makkah, Taif feels like another country: cooler air, gardens and fruit stalls on a plateau nearly 1,900 metres up. The car climbs the Al-Hada road from your hotel to Taif, about 88 km away.",
  summary:
    "Makkah to Taif is about 88 km by road from Al-Masjid al-Haram to central Taif via the Al-Hada mountain road, usually 1¼–1½ hours. A private transfer goes from your Makkah hotel to your Taif address or a day out, arranged by quotation.",
  climb: {
    heading: "The road up",
    steps: [
      { title: "Out of Makkah", text: "East past the edge of the city towards the mountains." },
      { title: "Al-Hada switchbacks", text: "The road winds up the escarpment in tight bends. Take it slowly if anyone gets car-sick." },
      { title: "Al-Hada", text: "Viewpoints and cafés at the top of the climb, about 20 minutes before Taif." },
      { title: "Taif", text: "Your hotel, a relative's home or the first stop of a day out." },
    ],
  },
  places: {
    heading: "Where people go in Taif",
    items: [
      { name: "Shubra Palace", text: "The old palace in the city centre.", photo: "shubra" as const },
      { name: "Al-Shafa", text: "The higher, cooler mountains south of the city.", photo: "shafa" as const },
      { name: "Rose farms", text: "Taif's famous roses, at their best in spring.", photo: "roses" as const },
    ],
  },
  checklist: {
    heading: "Before you set off",
    items: [
      "A light jacket; Taif is much cooler than Makkah, especially in winter evenings.",
      "Tell us if anyone gets travel sick so the driver takes the bends gently.",
      "Coming back the same day? Ask for both journeys in one quotation.",
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
    ],
  },
};

export const MAKKAH_TO_TAIF_FAQS: Faq[] = [
  { question: "How far is Taif from Makkah?", answer: "About 88 km by road from the Haram to central Taif, using the Al-Hada mountain road." },
  { question: "How long is the drive?", answer: "Usually 1¼–1½ hours. The climb up Al-Hada is slower than the open road, and traffic leaving Makkah adds time." },
  { question: "Can we do a day trip and come back the same evening?", answer: "Yes. Tell us the places you want to see and when you want to be back, and both journeys are quoted together." },
  { question: "Is the road safe for people who get car-sick?", answer: "It is a good road, but the bends on Al-Hada are tight. Tell us in advance and the driver will take them gently, with a stop at the top if needed." },
  { question: "Do we need ihram for this journey?", answer: "No. Leaving Makkah for Taif needs no ihram. If you return to Makkah for another Umrah, you enter ihram at the miqat on the way back." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your Taif destination, the date, passengers and whether you need a return, and we will reply with a quotation." },
];

export const TAIF_TO_MAKKAH = {
  path: "/routes/taif-to-makkah",
  h1: "Private Transfer from Taif to Makkah",
  kicker: "Taif → miqat → Makkah",
  intro:
    "Heading down from Taif for Umrah? The road you take decides your miqat. A private car collects you in Taif, stops at the miqat so you can enter ihram, and takes you to your hotel in Makkah.",
  summary:
    "Taif to Makkah is about 88 km by road from central Taif to Al-Masjid al-Haram via Al-Hada, usually 1¼–1½ hours plus time at the Wadi Muharram miqat. The As-Sail road, past Qarn al-Manazil, is about 130 km. Arranged by quotation.",
  roads: {
    heading: "Two roads, two miqats",
    intro: "Tell us which miqat you want to use, and the driver takes that road.",
    items: [
      { road: "Al-Hada road", km: "≈88 km", time: "1¼–1½ hours", miqat: "Wadi Muharram", miqatKm: "≈14 km from central Taif", text: "The shorter way, down the escarpment. The miqat mosque sits on the road near the top.", photo: "wadiMuharram" as const },
      { road: "As-Sail road", km: "≈130 km", time: "about 1¾ hours", miqat: "Qarn al-Manazil (As-Sail al-Kabir)", miqatKm: "≈47 km from central Taif", text: "Longer and flatter, through As-Sail al-Kabir. Often chosen by people who prefer to avoid the bends.", photo: "qarnManazil" as const },
    ],
  },
  checklist: {
    heading: "For the miqat stop",
    items: [
      "Ihram clothes in a bag inside the car, not in the boot.",
      "Slippers that come off easily at the mosque.",
      "Allow around half an hour at the miqat for a family.",
      "Your Umrah booking on your phone, if you have one.",
    ],
  },
};

export const TAIF_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Taif?", answer: "About 88 km by road via Al-Hada, or about 130 km via As-Sail al-Kabir." },
  { question: "Which miqat is on the way from Taif?", answer: "Wadi Muharram on the Al-Hada road, and Qarn al-Manazil at As-Sail al-Kabir on the other road. Tell us which you want and the driver takes that road." },
  { question: "How long does the journey take?", answer: "Usually 1¼–1½ hours on the Al-Hada road, plus your time at the miqat. The As-Sail road takes about half an hour longer." },
  { question: "Can you take us straight to our Makkah hotel?", answer: "Yes, or to the nearest point open to vehicles that day if your hotel is in the central area." },
  { question: "Can we come back to Taif the same day?", answer: "Yes. Tell us when you want to leave Makkah and both journeys are quoted together." },
  { question: "How do I get a price?", answer: "Send your Taif pickup, your Makkah hotel, the date, passengers and the miqat you want to use, and we will reply with a quotation." },
];

export const TIF_TO_MAKKAH = {
  path: "/routes/taif-airport-to-makkah",
  h1: "Private Transfer from Taif Airport to Makkah",
  kicker: "Arrivals · TIF → Makkah",
  intro:
    "Flying into Taif instead of Jeddah? From Taif International Airport the road runs down through As-Sail al-Kabir, past the Qarn al-Manazil miqat, to Makkah, about 111 km. A private car takes you from the airport to your hotel.",
  summary:
    "Taif Airport to Makkah is about 111 km by road from Taif International Airport to Al-Masjid al-Haram via As-Sail, usually around 1½ hours plus time at the Qarn al-Manazil miqat. A private transfer is arranged by quotation.",
  steps: {
    heading: "From landing to your hotel",
    items: [
      { km: "0 km", title: "Taif International Airport", text: "Send your flight number and arrival time when you book. We confirm where to meet on WhatsApp." },
      { km: "≈29 km", title: "Qarn al-Manazil, As-Sail al-Kabir", text: "The miqat on this road. Stop to enter ihram if you are coming for Umrah.", miqat: true },
      { km: "≈84 km", title: "Down to Makkah", text: "The rest of the drive, about an hour in normal traffic." },
      { km: "≈111 km", title: "Your Makkah hotel", text: "Or the nearest point open to vehicles that day." },
    ],
  },
  why: {
    heading: "Why some pilgrims land in Taif",
    text: "Taif's airport is much smaller and quieter than Jeddah's. The drive to Makkah is a little longer than from Jeddah Airport, but the miqat sits right on the road.",
  },
};

export const TIF_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Taif Airport?", answer: "About 111 km by road to the Haram, via As-Sail al-Kabir." },
  { question: "How long is the drive?", answer: "Usually around 1½ hours, plus the time you spend at the miqat." },
  { question: "Is there a miqat on the way?", answer: "Yes. Qarn al-Manazil at As-Sail al-Kabir is about 29 km from the airport, on the road to Makkah." },
  { question: "Where will we meet the driver?", answer: "We agree the meeting point with you on WhatsApp before you fly." },
  { question: "Is Taif or Jeddah Airport closer to Makkah?", answer: "Jeddah Airport is a little closer, about 92–96 km from the Haram. Taif Airport is about 111 km." },
  { question: "How do I get a price?", answer: "Send your flight number, arrival time, your Makkah hotel, passengers and bags, and we will reply with a quotation." },
];

export const RIYADH_TO_MAKKAH = {
  path: "/routes/riyadh-to-makkah",
  h1: "Private Transfer from Riyadh to Makkah",
  kicker: "Riyadh → Qarn al-Manazil → Makkah",
  intro:
    "Driving from Riyadh to Makkah is a full day across the middle of the country. The car collects you at home, crosses the Najd, climbs towards Taif and stops at Qarn al-Manazil so you can enter ihram before the last hour to Makkah.",
  summary:
    "Riyadh to Makkah is about 870 km by road from central Riyadh to Al-Masjid al-Haram, usually 9–10 hours with rest stops. The miqat at Qarn al-Manazil is about 84 km before Makkah. A private transfer is arranged by quotation.",
  milestones: {
    heading: "The day in kilometres",
    items: [
      { km: 0, label: "Your Riyadh address", text: "An early start makes the day easier." },
      { km: 400, label: "Across the Najd", text: "Long straight desert road. Rest and prayer stops along the way." },
      { km: 790, label: "Qarn al-Manazil", text: "The miqat at As-Sail al-Kabir. Enter ihram here.", miqat: true },
      { km: 872, label: "Your Makkah hotel", text: "Or the nearest point open to vehicles that day." },
    ],
    note: "Road distances from central Riyadh. Allow 9–10 hours with stops; the driving alone is about 8–9½ hours.",
  },
  choose: {
    heading: "Car, or fly to Jeddah?",
    rows: [
      { item: "Door to door", car: "Yes, home to hotel", fly: "Two transfers plus the airport" },
      { item: "Total time", car: "9–10 hours", fly: "Shorter, once check-in and the Jeddah drive are added" },
      { item: "Luggage and Zamzam", car: "As much as the vehicle holds", fly: "Airline allowance" },
      { item: "Ihram", car: "Stop at Qarn al-Manazil", fly: "Usually entered before or during the flight" },
      { item: "Good for", car: "Families, groups, older travellers who prefer the road", fly: "Couples in a hurry" },
    ],
  },
};

export const RIYADH_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Riyadh by road?", answer: "About 870 km from central Riyadh to the Haram." },
  { question: "How long does the drive take?", answer: "Usually 9–10 hours including rest stops. The driving alone is about 8–9½ hours." },
  { question: "Where do we enter ihram?", answer: "At Qarn al-Manazil, the miqat at As-Sail al-Kabir, about 84 km before Makkah. The stop is planned into the journey." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver when you want to stop for prayer, food or rest." },
  { question: "Can we break the journey overnight?", answer: "No, we don't provide overnight stays. The driver can stop wherever you need on the way, for prayer, food or rest." },
  { question: "How do I get a price?", answer: "Send your Riyadh pickup, your Makkah hotel, the date, passengers and bags, and we will reply with a quotation." },
];

export const RUH_TO_MAKKAH = {
  path: "/routes/riyadh-airport-to-makkah",
  h1: "Private Transfer from Riyadh Airport to Makkah",
  kicker: "Arrivals · RUH → Makkah by road",
  intro:
    "Landed at King Khalid International Airport and Makkah is your goal? You can catch a connecting flight to Jeddah, or go by road the whole way. A private car takes you from the airport to your Makkah hotel, about 900 km, with the miqat stop on the way.",
  summary:
    "Riyadh Airport to Makkah is about 900 km by road from King Khalid International Airport to Al-Masjid al-Haram, usually 9½–10½ hours with rest stops and the Qarn al-Manazil miqat. A private transfer is arranged by quotation.",
  decide: {
    heading: "Is the road right for you?",
    yes: [
      "You are a family or group with a lot of luggage.",
      "You would rather not take another flight after a long one.",
      "You want to stop at the miqat on the ground.",
      "You are happy to spend most of a day on the road.",
    ],
    no: [
      "You are short of time: a connecting flight to Jeddah is quicker.",
      "You arrive late at night and would rather rest first. A Riyadh hotel and an early start may suit you better.",
    ],
  },
  plan: {
    heading: "Planning the day",
    rows: [
      { factor: "Your arrival time", detail: "Send the flight number and time. A morning arrival means a daylight drive." },
      { factor: "The distance", detail: "About 900 km, the longest single transfer most pilgrims take in Saudi Arabia." },
      { factor: "Stops", detail: "Rest and prayer stops, plus the miqat at Qarn al-Manazil about 84 km before Makkah." },
      { factor: "Arrival in Makkah", detail: "Your hotel, or the nearest point open to vehicles that day." },
    ],
  },
};

export const RUH_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Riyadh Airport?", answer: "About 900 km by road from King Khalid International Airport to the Haram." },
  { question: "How long does it take by car?", answer: "Usually 9½–10½ hours with rest stops and the miqat. The driving alone is about 8½–10 hours." },
  { question: "Is it better to fly to Jeddah instead?", answer: "If time matters most, yes. The road suits families and groups with luggage, and people who prefer not to take another flight." },
  { question: "Where do we enter ihram?", answer: "At Qarn al-Manazil, the miqat at As-Sail al-Kabir, about 84 km before Makkah." },
  { question: "Where will we meet the driver?", answer: "We agree a meeting point at the airport with you on WhatsApp before you fly." },
  { question: "How do I get a price?", answer: "Send your flight number, arrival time, your Makkah hotel, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_RIYADH = {
  path: "/routes/makkah-to-riyadh",
  h1: "Private Transfer from Makkah to Riyadh",
  kicker: "Home after Umrah · Makkah → Riyadh",
  intro:
    "Umrah done, and it is a long way home. A private car collects your family and the Zamzam from your Makkah hotel and drives you to your door in Riyadh, about 870 km, stopping whenever you need to.",
  summary:
    "Makkah to Riyadh is about 870 km by road from Al-Masjid al-Haram to central Riyadh, usually 9–10 hours with rest stops. A private transfer goes from your Makkah hotel to your Riyadh address and is arranged by quotation.",
  options: {
    heading: "One long day, with stops as you need",
    items: [
      { title: "In one day", text: "Leave after Fajr or breakfast and arrive in Riyadh in the evening. The most common choice.", tag: "9–10 hours" },
      { title: "Stops on the way", text: "The driver can stop wherever you need on the way, for prayer, food or rest. Overnight stays aren't provided.", tag: "As you need" },
    ],
  },
  checklist: {
    heading: "Before you leave Makkah",
    items: [
      "Count the bags and Zamzam containers and tell us the total.",
      "Give us your Riyadh address or district.",
      "Snacks and water for the road; the stops are spaced out.",
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
    ],
  },
};

export const MAKKAH_TO_RIYADH_FAQS: Faq[] = [
  { question: "How far is Riyadh from Makkah by road?", answer: "About 870 km from the Haram to central Riyadh." },
  { question: "How long does the drive take?", answer: "Usually 9–10 hours with rest stops." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver when you want to stop for prayer, food or rest." },
  { question: "Can we stay a night on the way?", answer: "No, we don't provide overnight stays. The driver can stop wherever you need on the way, for prayer, food or rest." },
  { question: "We have a lot of luggage. Is that a problem?", answer: "Tell us the number of bags and Zamzam containers, and a vehicle with enough space is agreed in your quotation." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your Riyadh address, the date, passengers and bags, and we will reply with a quotation." },
];
