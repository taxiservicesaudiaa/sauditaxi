import type { Faq } from "@/data/faqs";

/**
 * /makkah/makkah-train-station-to-haram-hotels (report 82).
 * Makkah Haramain station, Al-Rusaifah (21.4177, 39.7885).
 * Routing (OSRM / Valhalla, 29 Nov 2026): station → Haram / Clock Tower 12.3–12.5 km,
 * Haram → station 8.7 km (one-way streets), 12–23 min free-flow; station ↔ Ibrahim Al-Khalil Rd ≈8 km; station ↔ Aziziyah 11.9–13.8 km.
 * Straight line to the Haram is about 4 km, which is why short figures circulate.
 * Not claimed: name boards, platform meeting, luggage help, waiting allowances, 24/7.
 */

export const STN_PATH = "/makkah/makkah-train-station-to-haram-hotels";
export const STN_REVIEWED = "2026-11-29";

export const STN = {
  h1: "Makkah Train Station to Haram Hotels",
  kicker: "Haramain station · Al-Rusaifah",
  intro:
    "The Haramain train gets you to Makkah fast, then leaves you in Al-Rusaifah, several kilometres from the Haram, with your bags. A private car takes you from the station to your hotel, and back again for your onward train.",
  summary:
    "Makkah's Haramain station is in Al-Rusaifah, about 8–13 km by road from hotels around the Haram, usually 15–25 minutes outside prayer times. A private car takes you between the station and your hotel and is arranged by quotation.",
  board: {
    heading: "From the station to your hotel",
    rows: [
      { to: "Clock Tower and Ajyad hotels", km: "9–13 km", time: "15–25 min" },
      { to: "Ibrahim Al-Khalil Road hotels", km: "≈8 km", time: "10–20 min" },
      { to: "Aziziyah", km: "12–14 km", time: "15–25 min" },
      { to: "Other districts", km: "Ask us", time: "Depends on the address" },
    ],
    note: "Road distances from routing services. The way into the station and out of the central area is one-way in places, so the two directions differ. Around prayer times allow longer.",
  },
  steps: {
    heading: "How the pickup works",
    items: [
      { title: "Send your train", text: "Date, departure station, train time and your hotel. A screenshot of the ticket is fine." },
      { title: "Agree the meeting point", text: "We confirm where to meet outside the station on WhatsApp before you travel." },
      { title: "To your hotel", text: "Straight to the hotel, or the nearest point open to cars if it is in the central area." },
    ],
  },
  returnTrip: {
    heading: "Catching a train out of Makkah?",
    text: "Leaving the Haram area can be slow, especially after a prayer. Tell us your train time and we will suggest a pickup time that leaves room for traffic and the station.",
  },
  related: [
    { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah by car" },
    { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to Haram rides" },
    { href: "/taxi-service/makkah", label: "Rides around Makkah" },
    { href: "/distance/makkah-to-madinah-distance", label: "Makkah to Madinah distance" },
  ],
};

export const STN_FAQS: Faq[] = [
  { question: "How far is Makkah train station from the Haram?", answer: "About 8–13 km by road to hotels around the Haram, depending on which side your hotel is. It is only about 4 km in a straight line, but the roads go around." },
  { question: "How long is the drive from the station to my hotel?", answer: "Usually 15–25 minutes outside prayer times. Around prayers and in Ramadan it can take much longer." },
  { question: "Where do we meet?", answer: "We agree a meeting point outside the station with you on WhatsApp before your train arrives." },
  { question: "Can you take us to a Clock Tower hotel?", answer: "We drive you to your hotel, or to the nearest point open to vehicles that day if access to the hotel is closed." },
  { question: "Can you take us back to the station for our next train?", answer: "Yes. Send the train time and we will suggest a pickup time from your hotel." },
  { question: "How do I get a price?", answer: "Send your train date and time, your hotel, the number of passengers and bags, and we will reply with a quotation." },
];
