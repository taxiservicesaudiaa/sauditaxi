import type { Faq } from "@/data/faqs";

/**
 * Makkah to Abha, AlUla, KAEC and Yanbu, and Makkah ⇄ Jeddah Islamic Port (report 85).
 * Routing (OSRM / Valhalla, 29 Nov 2026; Al-Masjid al-Haram 21.4225, 39.8262):
 *   Abha (18.2164, 42.5053): 635.5 km / 7.6 h (via Taif and Al-Baha, 640.8 km checked) or 702.4 km / 7.9 h.
 *   AlUla old town (26.6086, 37.9232): 728.2–734.8 km, 8.7–9.4 h; via the Prophet's Mosque 774.8 km (436 + 339).
 *   KAEC (22.4417, 39.1286): 158.6–172.7 km, ≈1.9 h, via Jeddah.
 *   Yanbu (24.0895, 38.0618): 382.3–384.8 km, 3.9–4.2 h.
 *   Jeddah Islamic Port (21.4692, 39.1680) ↔ Haram: 79.6–82.0 km, 59–64 min.
 * Not claimed: fixed prices, tolls, 24/7, luggage help, waiting allowances, ship schedules.
 */

export const LR_REVIEWED = "2026-11-29";

export const MAKKAH_TO_ABHA = {
  path: "/routes/makkah-to-abha",
  h1: "Private Transfer from Makkah to Abha",
  kicker: "Makkah → Taif → Al-Baha → Abha",
  intro:
    "Abha sits more than 2,000 metres up in the Asir mountains, green and cool when the rest of the country is hot. The drive from Makkah climbs to Taif and follows the highlands south through Al-Baha, a full day on one of the country's most scenic roads.",
  summary:
    "Makkah to Abha is about 640–700 km by road, depending on the route, usually 8–9 hours with rest stops. A private transfer goes from your Makkah hotel to your address in Abha and is arranged by quotation.",
  route: [
    { place: "Makkah", km: "0" },
    { place: "Taif", km: "≈90 km" },
    { place: "Al-Baha", km: "≈310 km" },
    { place: "Abha", km: "≈640 km" },
  ],
  places: {
    heading: "Where people go around Abha",
    items: [
      { name: "Al-Soudah", text: "The highest, coolest corner of Asir, just outside the city.", photo: "soudah" as const },
      { name: "Rijal Almaa", text: "A village of stone tower houses on the western slopes.", photo: "rijal" as const },
      { name: "Habala", text: "The cliff-side village reached by cable car.", photo: "habala" as const },
    ],
  },
  choose: {
    heading: "Drive or fly?",
    text: "Flights from Jeddah to Abha are much quicker. The car makes sense for families and groups with luggage, and for people who want to see the mountains on the way, stopping wherever they like.",
  },
};

export const MAKKAH_TO_ABHA_FAQS: Faq[] = [
  { question: "How far is Abha from Makkah?", answer: "About 640–700 km by road, depending on the route. The mountain road through Taif and Al-Baha is about 640 km." },
  { question: "How long does the drive take?", answer: "Usually 8–9 hours with rest stops. The mountain sections are slower than the open road." },
  { question: "Can we stop on the way?", answer: "Yes. The driver can stop wherever you need on the way, for prayer, food or rest. Taif and Al-Baha are both on the road. The transfer is one journey; we don't provide overnight stays." },
  { question: "Is it quicker to fly?", answer: "Yes, flights from Jeddah to Abha are much quicker. The car suits families and groups with luggage, and people who want to travel through the mountains." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your Abha address, the date, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_ALULA = {
  path: "/routes/makkah-to-alula",
  h1: "Private Transfer from Makkah to AlUla",
  kicker: "Makkah → Madinah → AlUla",
  intro:
    "From the Haram to the sandstone valleys of AlUla is a long way north, about 730 km. The road passes Madinah, so many travellers spend a night there and visit the Prophet's Mosque before the last stretch to AlUla.",
  summary:
    "Makkah to AlUla is about 730 km by road, usually 9–10 hours with rest stops. Many travellers break the journey in Madinah. A private transfer goes from your Makkah hotel to your AlUla stay and is arranged by quotation.",
  days: {
    heading: "One journey, or two separate transfers",
    items: [
      { tag: "One day", title: "Straight through", text: "About 730 km and 9–10 hours with stops. Leave early to arrive before dark. The driver can stop wherever you need on the way, for prayer, food or rest.", km: "≈730 km" },
      { tag: "Transfer 1", title: "Makkah to Madinah", text: "About 440 km. For time in Madinah first: book this on its own and stay at your own hotel.", km: "≈440 km", href: "/routes/makkah-to-madinah" },
      { tag: "Transfer 2", title: "Madinah to AlUla", text: "About 340 km north through the desert, on the day you choose.", km: "≈340 km", href: "/routes/madinah-to-alula" },
    ],
  },
  places: [
    { name: "AlUla Old Town", photo: "alulaOldTown" as const },
    { name: "Elephant Rock", photo: "elephant" as const },
    { name: "The valley from above", photo: "alulaValley" as const },
  ],
};

export const MAKKAH_TO_ALULA_FAQS: Faq[] = [
  { question: "How far is AlUla from Makkah?", answer: "About 730 km by road. Going via the Prophet's Mosque in Madinah makes it about 775 km." },
  { question: "How long is the drive?", answer: "Usually 9–10 hours with rest stops if you go straight through." },
  { question: "Can we spend time in Madinah on the way?", answer: "We don't provide overnight stays within a transfer. If you want time in Madinah, book Makkah to Madinah and, on a later day, Madinah to AlUla as two separate transfers." },
  { question: "Can you drive us around AlUla too?", answer: "Tell us what you need once you are there and we will let you know what we can arrange." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, where you are staying in AlUla, the date, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_KAEC = {
  path: "/routes/makkah-to-kaec",
  h1: "Private Transfer from Makkah to King Abdullah Economic City",
  kicker: "Makkah → Jeddah → KAEC",
  intro:
    "Going from Makkah to King Abdullah Economic City for the beach, work or family? The car drives through Jeddah and up the coast to KAEC, about 160–175 km, and drops you at your door.",
  summary:
    "Makkah to King Abdullah Economic City (KAEC) is about 160–175 km by road via Jeddah, usually around 2 hours. A private transfer goes from your Makkah hotel to your KAEC address and is arranged by quotation.",
  band: [
    { place: "Makkah", note: "Your hotel" },
    { place: "Jeddah", note: "≈80 km" },
    { place: "Coast road north", note: "Along the Red Sea" },
    { place: "KAEC", note: "≈160–175 km" },
  ],
  who: {
    heading: "Who books this",
    items: [
      { title: "Families after Umrah", text: "A few quiet days by the sea before flying home." },
      { title: "People who live or work in KAEC", text: "Home after a visit to Makkah, with the bags and Zamzam." },
      { title: "Haramain train travellers", text: "Prefer the train? KAEC has its own station; we can collect you there too." },
    ],
  },
};

export const MAKKAH_TO_KAEC_FAQS: Faq[] = [
  { question: "How far is KAEC from Makkah?", answer: "About 160–175 km by road via Jeddah, depending on where in KAEC you are going." },
  { question: "How long does the drive take?", answer: "Usually around 2 hours. Traffic through Jeddah can add time." },
  { question: "Can you collect us from the KAEC train station instead?", answer: "Yes. Send your train time and we will quote the station pickup." },
  { question: "Can we come back to Makkah later?", answer: "Yes. Tell us the return date and both journeys are quoted together." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your KAEC address, the date, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_YANBU = {
  path: "/routes/makkah-to-yanbu",
  h1: "Private Transfer from Makkah to Yanbu",
  kicker: "Makkah → Yanbu Al-Bahr",
  intro:
    "Yanbu is a Red Sea town of coral reefs and old wooden balconies, a calm place to rest after Umrah or to get back to work. A private car takes you from your Makkah hotel up the coast, about 385 km.",
  summary:
    "Makkah to Yanbu is about 385 km by road, usually 4–4½ hours with a short stop. A private transfer goes from your Makkah hotel to your Yanbu address and is arranged by quotation.",
  checklist: {
    heading: "Before you go",
    items: [
      "Your Yanbu address: Yanbu Al-Bahr town or Yanbu Industrial City, which are some way apart.",
      "Bags and Zamzam counted, so the right vehicle comes.",
      "A stop for prayer or food can be made on the way; tell the driver.",
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
    ],
  },
};

export const MAKKAH_TO_YANBU_FAQS: Faq[] = [
  { question: "How far is Yanbu from Makkah?", answer: "About 385 km by road to central Yanbu Al-Bahr." },
  { question: "How long is the drive?", answer: "Usually 4–4½ hours with a short stop." },
  { question: "Can you take us to Yanbu Industrial City?", answer: "Yes. Give us the address; the industrial city is a separate area from the old town." },
  { question: "Can we stop in Madinah or Jeddah on the way?", answer: "Jeddah is on the way. Tell us where you want to stop and we will include it in the quotation." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your Yanbu address, the date, passengers and bags, and we will reply with a quotation." },
];

export const PORT_TO_MAKKAH = {
  path: "/routes/jeddah-port-to-makkah",
  h1: "Private Transfer from Jeddah Islamic Port to Makkah",
  kicker: "Arriving by sea · Port → Makkah",
  intro:
    "Arriving in Jeddah by ship and heading for Makkah? A private car meets you outside Jeddah Islamic Port and takes you to your hotel near the Haram, about 80 km away.",
  summary:
    "Jeddah Islamic Port to Makkah is about 80–82 km by road to Al-Masjid al-Haram, usually about 1–1¼ hours. A private transfer from the port to your Makkah hotel is arranged by quotation.",
  steps: {
    heading: "From the ship to your hotel",
    items: [
      { title: "Before you sail", text: "Send the ship's name, the arrival date and your expected disembarkation time." },
      { title: "On arrival day", text: "Message us when you are through the terminal. We agree the meeting point outside the port." },
      { title: "The drive", text: "Out through Jeddah and east to Makkah, about an hour in normal traffic." },
      { title: "Your hotel", text: "Or the nearest point open to vehicles that day." },
    ],
  },
  ihram: "Jeddah is inside the miqat boundary, so there is no miqat stop between the port and Makkah. If you are coming for Umrah, enter ihram as your scholar or group advises before you reach Jeddah.",
};

export const PORT_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Jeddah Islamic Port?", answer: "About 80–82 km by road to the Haram." },
  { question: "How long does the drive take?", answer: "Usually about 1–1¼ hours. Leaving the port area and traffic around the Haram can add time." },
  { question: "What if the ship is late?", answer: "Keep us updated on WhatsApp and we plan the pickup around the new time." },
  { question: "Is there a miqat stop on the way?", answer: "No. Jeddah is inside the miqat boundary, so ihram is entered before you reach Jeddah." },
  { question: "How do I get a price?", answer: "Send the ship's name, arrival date and time, your Makkah hotel, passengers and bags, and we will reply with a quotation." },
];

export const MAKKAH_TO_PORT = {
  path: "/routes/makkah-to-jeddah-port",
  h1: "Private Transfer from Makkah to Jeddah Islamic Port",
  kicker: "Departing by sea · Makkah → Port",
  intro:
    "Sailing home or joining a cruise from Jeddah? A private car takes you from your Makkah hotel to Jeddah Islamic Port, about 80 km, with the pickup time worked back from when you need to be at the terminal.",
  summary:
    "Makkah to Jeddah Islamic Port is about 80 km by road from Al-Masjid al-Haram, usually about 1–1¼ hours. The pickup is planned back from your check-in time and arranged by quotation.",
  plan: {
    heading: "Working back from your boarding time",
    rows: [
      { step: "Terminal check-in time", detail: "Set by the shipping line or cruise company. Check it on your booking." },
      { step: "The drive", detail: "About 1–1¼ hours from the Haram area to the port." },
      { step: "Leaving central Makkah", detail: "Allow extra around prayer times and in Ramadan." },
      { step: "Bags and family", detail: "Loading a group with luggage takes time too." },
    ],
    note: "Send your sailing details and we will suggest a pickup time with a sensible margin.",
  },
};

export const MAKKAH_TO_PORT_FAQS: Faq[] = [
  { question: "How far is Jeddah Islamic Port from Makkah?", answer: "About 80 km by road from the Haram." },
  { question: "How early should we leave Makkah?", answer: "Work back from your terminal check-in time, add 1–1¼ hours for the drive and extra time for leaving the Haram area." },
  { question: "Can you drop us at the cruise terminal?", answer: "We take you to the passenger entrance you need. Send the terminal details from your booking." },
  { question: "We have a lot of luggage. Is that a problem?", answer: "Tell us the number of bags, and a vehicle with enough space is agreed in your quotation." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, the sailing date, check-in time, passengers and bags, and we will reply with a quotation." },
];

/* Makkah → Dammam. Routing (OSRM / Valhalla, 29 Nov 2026): Haram → central Dammam (26.4207, 50.0888)
 * 1,277.9–1,278.3 km, 11.9–13.4 h free-flow; via Riyadh 1,282.6 km (872 km + 410 km). */
export const MAKKAH_TO_DAMMAM = {
  path: "/routes/makkah-to-dammam",
  h1: "Private Transfer from Makkah to Dammam",
  kicker: "Coast to coast · Makkah → Riyadh → Dammam",
  intro:
    "From the Red Sea side of the country to the Gulf is about 1,280 km, the longest journey most families make by road in Saudi Arabia. A private car takes you from your Makkah hotel across the country to your door in Dammam, Khobar or Dhahran, in one long day or two easier ones.",
  summary:
    "Makkah to Dammam is about 1,280 km by road via Riyadh, usually 14–15 hours with stops wherever you need. A private transfer goes from your Makkah hotel to your address in the Eastern Province and is arranged by quotation.",
  split: [
    { label: "Makkah → Riyadh", km: "≈870 km", time: "9–10 hours with stops" },
    { label: "Riyadh → Dammam", km: "≈410 km", time: "about 4 hours" },
  ],
  options: [
    { title: "In one day", text: "About 14–15 hours with stops. Possible, but long for children and older travellers.", tag: "≈1,280 km" },
    { title: "Stops on the way", text: "The driver can stop wherever you need on the way, for prayer, food or rest. The transfer is one journey; overnight stays aren't provided.", tag: "As you need" },
    { title: "Fly instead", text: "Flights from Jeddah to Dammam are much quicker. The car is for those who want their luggage, their family and the road.", tag: "Faster" },
  ],
};

export const MAKKAH_TO_DAMMAM_FAQS: Faq[] = [
  { question: "How far is Dammam from Makkah by road?", answer: "About 1,280 km from the Haram to central Dammam, through Riyadh." },
  { question: "How long does the drive take?", answer: "Usually 14–15 hours including stops. It is a very long day, so an early start helps." },
  { question: "Can we stop on the way?", answer: "Yes. The driver can stop wherever you need on the way, for prayer, food or rest. We don't provide overnight stays; the transfer is one continuous journey." },
  { question: "Can you take us to Khobar or Dhahran instead?", answer: "Yes. Give us the address; Khobar and Dhahran are next to Dammam." },
  { question: "Is it better to fly?", answer: "If time matters most, yes. The car suits families and groups with a lot of luggage who would rather travel door to door." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your address in the Eastern Province, the date, passengers and bags, and we will reply with a quotation." },
];
