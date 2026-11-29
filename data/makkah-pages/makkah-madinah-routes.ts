import type { Faq } from "@/data/faqs";

/**
 * Makkah ⇄ Madinah route pages (report 82). Intents kept apart:
 *  - /routes/makkah-to-madinah: after Umrah, hotel to hotel, northbound (no miqat).
 *  - /routes/madinah-to-makkah: southbound, planned around the Dhul Hulaifah miqat.
 *  - /distance/* pages answer "how far" questions and link here to book.
 * Routing (OSRM / Valhalla, 29 Nov 2026):
 *   Al-Masjid al-Haram (21.4225, 39.8262) ↔ Al-Masjid an-Nabawi (24.4672, 39.6112):
 *   436.1–438.7 km northbound, 440.8–443.0 km southbound; 4.2–4.9 h free-flow.
 *   Prophet's Mosque → Dhul Hulaifah mosque (24.4136, 39.5430): 13.7 km, ≈15 min.
 *   Dhul Hulaifah → Haram: 429 km.
 *   Haramain stations: Makkah (Al-Rusaifah) ↔ Haram 8.7–12.5 km; Madinah station ↔ Prophet's Mosque ≈16 km.
 * Not claimed: fixed prices, tolls, 24/7, luggage help, waiting allowances, train times to the minute.
 */

export const MM_REVIEWED = "2026-11-29";

export const MAKKAH_TO_MADINAH = {
  path: "/routes/makkah-to-madinah",
  h1: "Private Transfer from Makkah to Madinah",
  kicker: "After Umrah · Makkah → Madinah",
  intro:
    "Your Umrah is done, the bags are fuller than when you arrived, and Madinah is next. A private car collects you from your Makkah hotel and drives you to your hotel near the Prophet's Mosque, about 440 km north, with stops when you want them.",
  summary:
    "Makkah to Madinah is about 440 km by road from Al-Masjid al-Haram to the Prophet's Mosque, usually 4½–5 hours with a rest stop. A private transfer goes from your Makkah hotel to your Madinah hotel and is arranged by quotation.",
  facts: [
    { label: "Road distance", value: "≈440 km" },
    { label: "Driving time", value: "4½–5 hours" },
    { label: "Miqat stop", value: "Not needed northbound" },
  ],
  day: {
    heading: "How checkout day usually goes",
    steps: [
      { time: "Morning", title: "Last prayer, then checkout", text: "Most families pray at the Haram, have breakfast and leave after checkout. We agree the pickup time with you the day before." },
      { time: "First hour", title: "Out of Makkah", text: "Leaving the central area is the slow part. Once on the highway north the drive settles down." },
      { time: "Halfway", title: "A break when you want one", text: "Fuel stations with prayer rooms and food line the road. Stop as often as your group needs." },
      { time: "Afternoon", title: "Madinah hotel", text: "Straight to your hotel. If it is in the central area, we use the nearest point open to cars that day." },
    ],
  },
  compare: {
    heading: "Car or Haramain train?",
    intro: "The train is quicker on the track. The car is simpler from door to door, especially with luggage and older parents.",
    rows: [
      { item: "Leaving your Makkah hotel", car: "Collected at the hotel", train: "Taxi to Al-Rusaifah station, 9–13 km" },
      { item: "The main journey", car: "4½–5 hours with a stop", train: "A little over 2 hours on direct services" },
      { item: "Arriving in Madinah", car: "Dropped at your hotel", train: "Taxi from the station, about 16 km" },
      { item: "Luggage and Zamzam", car: "Loaded once, unloaded once", train: "Carried through two stations" },
      { item: "Timing", car: "You choose when to leave", train: "Fixed timetable; peak trains sell out" },
    ],
    note: "Taking the train? We can still collect you at either station.",
  },
  checklist: {
    heading: "Before you check out",
    items: [
      "Tell us your Madinah hotel name and the number of bags, including Zamzam.",
      "Mention a wheelchair or walker so the right vehicle is sent.",
      "Child seats can be requested. Tell us how many you need and the children's ages so availability can be confirmed.",
      "Flying home from Madinah? Send the flight time so we can plan back from it.",
    ],
  },
};

export const MAKKAH_TO_MADINAH_FAQS: Faq[] = [
  { question: "How far is Madinah from Makkah by road?", answer: "About 440 km from Al-Masjid al-Haram to the Prophet's Mosque. Hotels on either side of each city change it by a few kilometres." },
  { question: "How long does the drive take?", answer: "Usually 4½–5 hours including a short rest stop. Leaving central Makkah at prayer times, and the Ramadan and Hajj seasons, add time." },
  { question: "Do I need to stop at a miqat on the way to Madinah?", answer: "No. The miqat applies when you travel towards Makkah for Umrah or Hajj. Going north to Madinah there is no ihram stop." },
  { question: "Can we stop on the way?", answer: "Yes. Tell the driver when you would like a break for prayer, food or rest." },
  { question: "Is the train faster?", answer: "On the track, yes. But both stations are outside the central areas, so you need a taxi at each end and have to carry luggage through the stations. Many families find the car simpler." },
  { question: "We are flying home from Madinah the same day. Is that possible?", answer: "Yes. Send your flight time and we will suggest a pickup time in Makkah that leaves a sensible margin." },
  { question: "How do I get a price?", answer: "Send your Makkah hotel, your Madinah hotel or the airport, the date, passengers and bags, and we will reply with a quotation." },
];

export const MADINAH_TO_MAKKAH = {
  path: "/routes/madinah-to-makkah",
  h1: "Private Transfer from Madinah to Makkah",
  kicker: "Madinah → Dhul Hulaifah → Makkah",
  intro:
    "You have prayed in the Prophet's Mosque, and now Umrah begins. The car leaves your Madinah hotel, stops at Dhul Hulaifah so you can enter ihram, and takes you to your hotel in Makkah, about 440 km south.",
  summary:
    "Madinah to Makkah is about 440 km by road from the Prophet's Mosque to Al-Masjid al-Haram, usually 4½–5 hours plus time at the Dhul Hulaifah miqat. A private transfer goes from your Madinah hotel to your Makkah hotel and is arranged by quotation.",
  route: {
    heading: "Where the time goes",
    legs: [
      { km: "0 km", place: "Your Madinah hotel", text: "Pickup at the time you choose. Some pilgrims change into ihram at the hotel." },
      { km: "≈14 km", place: "Dhul Hulaifah (Abyar Ali)", text: "The miqat mosque on Madinah's southern edge, about 15 minutes away. Pray, make your intention and continue.", miqat: true },
      { km: "≈430 km", place: "The highway south", text: "A long, steady drive with a rest stop on the way." },
      { km: "≈440 km", place: "Your Makkah hotel", text: "Or the nearest point to the Haram open to cars that day." },
    ],
    note: "Road distances from the Prophet's Mosque. Allow 4½–5 hours of driving plus your time at the miqat.",
  },
  ihram: {
    heading: "Packing for the miqat",
    items: [
      "Ihram clothes in a small bag you keep with you, not in the boot.",
      "Slippers that are easy to take off at the mosque.",
      "Unscented soap and toiletries for after ihram begins.",
      "Water and a light snack for the long stretch south.",
      "Your Umrah permit or booking on your phone, if you have one.",
    ],
  },
  trainNote:
    "The Haramain train does not stop at a miqat. If you are going by train, ask your scholar or group leader how to handle ihram before you board. By car, Dhul Hulaifah is simply part of the drive.",
};

export const MADINAH_TO_MAKKAH_FAQS: Faq[] = [
  { question: "How far is Makkah from Madinah?", answer: "About 440 km by road from the Prophet's Mosque to Al-Masjid al-Haram." },
  { question: "How long does the journey take?", answer: "Usually 4½–5 hours of driving, plus the time you spend at the Dhul Hulaifah miqat and any rest stops." },
  { question: "Can we stop at Dhul Hulaifah (Abyar Ali) to enter ihram?", answer: "Yes. Tell us when you book, and the stop is planned into the journey. It is about 14 km from the Prophet's Mosque." },
  { question: "How long should we allow at the miqat?", answer: "It depends on your group. Many families take around half an hour to change, pray and make their intention." },
  { question: "Can you collect us from Madinah Airport and go straight to Makkah?", answer: "Yes. Send your flight details and tell us you will enter ihram on the way, and the Dhul Hulaifah stop is included." },
  { question: "Can you drop us at the Haram?", answer: "We take you to your hotel, or to the nearest point open to vehicles that day if your hotel is in the central area." },
  { question: "How do I get a price?", answer: "Send your Madinah pickup, your Makkah hotel, the date, passengers and bags, and whether you need the miqat stop, and we will reply with a quotation." },
];
