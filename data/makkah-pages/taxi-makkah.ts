import type { Faq } from "@/data/faqs";

/**
 * /taxi-service/makkah — local private transfers in Makkah (report 81).
 * Distances by road (OSRM / Valhalla, 27 Nov 2026; Al-Masjid al-Haram 21.4246, 39.8249):
 * Shisha → Haram 7.0–7.2 km; Aziziyah → Haram 8.7 km; Haram → Masjid Aisha 8.5–9.8 km (re-routed 29 Nov 2026; the return is longer because of one-way roads);
 * → Jabal al-Nour 10.7–10.8 km; → Mina: Jamarat 8.3–9.6 km, camps further east 13–17 km; → Jabal al-Rahmah 29–31 km; → Jeddah (Al-Balad)
 * 80 km; → JED Terminal 1 92–93 km; Taif Airport → Haram 111–112 km.
 * Not claimed: fixed prices, 24/7, flight tracking, waiting, luggage help, access to
 * the pedestrian zone.
 */

export const TAXI_MKK_REVIEWED = "2026-11-29";

export const TAXI_MKK = {
  h1: "Makkah Taxi Service: Private Rides Around the City",
  kicker: "Makkah taxi service",
  intro:
    "A private car for your journeys in and around Makkah: from your hotel to the Haram area, out to Masjid Aisha or the mountains, and on to Jeddah, Madinah or Taif. Tell us where and when, and we will send you a quotation.",
  journeys: {
    heading: "Journeys people book in Makkah",
    intro: "Road distances from Al-Masjid al-Haram. Times depend heavily on prayer times and the season.",
    rows: [
      { journey: "Aziziyah or Shisha hotel → Haram area", km: "7–9 km", note: "Drop-off at the nearest point open to cars that day." },
      { journey: "Haram area → Masjid Aisha (Tan'im)", km: "8–10 km", note: "A short trip, often for Umrah." },
      { journey: "Haram area → Jabal al-Nour", km: "≈11 km", note: "To the foot of the mountain; the climb is on foot." },
      { journey: "Haram area → Mina", km: "8–17 km", note: "About 8–10 km to the Jamarat; the camps further east are further. Access changes completely in the Hajj season." },
      { journey: "Haram area → Arafat", km: "29–31 km", note: "To Jabal al-Rahmah. Usually combined with Mina and Muzdalifah." },
      { journey: "Makkah → Jeddah city", km: "80–90 km", note: "To a hotel, home or the Corniche." },
      { journey: "Makkah → Jeddah Airport", km: "90–100 km", note: "Plan around your airline's check-in time." },
    ],
  },
  haram: {
    heading: "Your hotel and the Haram",
    text:
      "Cars cannot drive into the pedestrian area around the mosque, and the nearest roads close or slow down around prayers. If your hotel is a walk away you will not need us for that; if you are staying further out, we can take you to the closest point open to vehicles that day and collect you again later.",
    link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to the Haram transfers" },
  },
  who: {
    heading: "Who usually books",
    items: [
      { title: "Families with older relatives", text: "One car door to door, instead of long walks and taxi queues after prayers." },
      { title: "Umrah groups", text: "Vans and minibuses for groups who want to travel together." },
      { title: "First-time visitors", text: "Someone who knows the city, so you are not working out roads and closures yourself." },
    ],
  },
  checklist: {
    heading: "Send us these and we can quote",
    items: [
      "Pickup address or hotel name",
      "Where you are going, and any stops",
      "Date and the time you would like to leave",
      "Number of passengers and bags",
      "A return trip, if you need one",
      "Child seats, with the children's ages",
    ],
  },
  more: [
    { href: "/makkah/jeddah-airport-to-makkah-umrah", label: "Jeddah Airport to Makkah" },
    { href: "/makkah/makkah-ziyarat-tour", label: "Makkah Ziyarat by car" },
    { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah" },
    { href: "/routes/makkah-to-taif", label: "Makkah to Taif" },
    { href: "/routes/makkah-to-jeddah", label: "Makkah to Jeddah" },
    { href: "/cities/makkah", label: "About Makkah" },
  ],
};

export const TAXI_MKK_FAQS: Faq[] = [
  { question: "Can you drive me right up to the Haram?", answer: "No car can enter the pedestrian area around the mosque. We drop you at the nearest point open to vehicles that day and agree a pickup point for the way back." },
  { question: "How far are hotels in Aziziyah from the Haram?", answer: "About 7–9 km by road. At quiet times it is a short drive; around prayers and in Ramadan it can take much longer." },
  { question: "Can I book a car for a few hours to visit several places?", answer: "Yes. List the places and your timings, and we will quote for the journeys and any waiting you need." },
  { question: "Do you go to Masjid Aisha?", answer: "Yes. It is about 8–10 km by road from the Haram at Tan'im, and many visitors go there for Umrah." },
  { question: "Can we travel as a group of ten?", answer: "Yes. A van seats up to nine and a minibus 10–18, subject to availability. Tell us your numbers and bags." },
  { question: "Can you take us from Makkah to Jeddah Airport?", answer: "Yes. It is about 90–100 km. Tell us your flight time and terminal and we will suggest a pickup time." },
  { question: "Can I request a child seat?", answer: "Yes. Tell us how many you need and the children's ages so availability can be confirmed." },
  { question: "How do I get a price?", answer: "Send your pickup, destination, date, time, passengers and bags through the form or on WhatsApp, and we will reply with a quotation." },
];
