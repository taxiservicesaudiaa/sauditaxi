import type { Faq } from "@/data/faqs";

/**
 * /makkah/makkah-hotel-to-haram-transfer — rides between outer hotels and the Haram (report 81).
 * Routing (OSRM / Valhalla, 27 Nov 2026) to Al-Masjid al-Haram: Shisha (21.4299, 39.8558)
 * 7.0–7.2 km, 7–10 min free-flow; Aziziyah (21.41, 39.87) 8.7 km, 8–13 min free-flow.
 * Private vehicles cannot enter the pedestrian area; drop-off and pickup points are
 * confirmed per booking (lib/city-hub-facts.ts). Not claimed: waiting, fixed prices,
 * 24/7, wheelchair-accessible vehicles, luggage help.
 */

export const H2H_PATH = "/makkah/makkah-hotel-to-haram-transfer";
export const H2H_REVIEWED = "2026-11-29";

export const H2H = {
  h1: "Makkah Hotel to Haram Transfer",
  kicker: "For hotels beyond walking distance",
  intro:
    "Staying in Aziziyah, Shisha or another district outside the centre? A private car takes you from your hotel to the closest point near the Haram that is open to vehicles, and collects you again after prayers or at a time you choose.",
  districts: {
    heading: "How far is your hotel?",
    intro: "Road distances to Al-Masjid al-Haram. On a quiet road these are short drives; around prayers they can take far longer.",
    rows: [
      { area: "Central Area, Abraj Al-Bait, Jabal Omar, Ajyad", km: "Walking distance", tip: "You will rarely need a car to reach the mosque." },
      { area: "Shisha", km: "≈7 km", tip: "Leave well before the prayer you are aiming for." },
      { area: "Aziziyah", km: "≈9 km", tip: "A popular area for longer stays and groups." },
      { area: "Other districts", km: "Ask us", tip: "Send your hotel name and we will check the route." },
    ],
  },
  day: {
    heading: "How it usually works",
    steps: [
      { title: "Tell us your plan", text: "Which prayers or times you want to go, and how many of you are travelling." },
      { title: "Drop-off", text: "At the nearest point open to cars that day; roads around the Haram change with the crowds." },
      { title: "Meeting point for the return", text: "Agreed with you in advance, somewhere easy to find after prayers." },
      { title: "Back to your hotel", text: "Or on to another place, such as a restaurant or Masjid Aisha." },
    ],
  },
  elderly: {
    heading: "Travelling with older parents?",
    items: [
      "Tell us about any walking difficulty, so we can suggest the closest practical drop-off.",
      "Bring the wheelchair or walker you use; tell us its size so the vehicle has room.",
      "Plan the return meeting point before you go in, and save our WhatsApp number.",
      "Avoid the busiest times if you can, such as Friday prayers and Ramadan nights.",
    ],
  },
  related: [
    { href: "/taxi-service/makkah", label: "Private transfers in Makkah" },
    { href: "/makkah/makkah-ziyarat-tour", label: "Makkah Ziyarat" },
    { href: "/makkah/makkah-train-station-to-haram-hotels", label: "Makkah station to Haram hotels" },
    { href: "/cities/makkah", label: "Makkah hotel areas" },
  ],
};

export const H2H_FAQS: Faq[] = [
  { question: "Can you drop us right at the mosque gate?", answer: "No vehicle can drive into the pedestrian area around the Haram. We drop you at the nearest point open to cars that day, and you walk from there." },
  { question: "How long does the drive take from Aziziyah?", answer: "It is about 9 km. At quiet times it is a short drive; around prayer times, on Fridays and in Ramadan it can take much longer." },
  { question: "Can you collect us after the prayer?", answer: "Yes. We agree a meeting point with you in advance. Leaving the area straight after a large prayer can take time, so allow for it." },
  { question: "Can we book the same trip every day?", answer: "Yes. Tell us the days and times you want, and the trips are quoted together." },
  { question: "My father uses a wheelchair. Can we bring it?", answer: "Yes. Tell us its size when you request a quotation, so a vehicle with enough space can be suggested." },
  { question: "How do I get a price?", answer: "Send your hotel, the times you want to go and return, and the number of passengers through the form or on WhatsApp, and we will reply with a quotation." },
];
