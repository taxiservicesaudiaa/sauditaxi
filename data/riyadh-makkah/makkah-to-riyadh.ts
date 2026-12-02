import type { Faq } from "@/data/faqs";
import { CHILD_SEATS } from "@/data/riyadh-makkah/shared";

/**
 * /routes/makkah-to-riyadh — rendered by components/routes/riyadh-makkah/MakkahRiyadhHomeView.tsx (report 104).
 * Intent: the return journey after Umrah, from a Makkah hotel to a Riyadh address. Primary keyword "Makkah to
 * Riyadh private transfer". Deliberately not the outbound article reversed: departure preparation, luggage and
 * Zamzam, families, vehicle choice and the homeward road in brief. Overnight stays are not provided (owner).
 * Facts: data/riyadh-makkah/shared.ts.
 */

export const MKR_PATH = "/routes/makkah-to-riyadh";

export const MKR = {
  h1: "Makkah to Riyadh Private Transfer: Home After Umrah",
  kicker: "Makkah → Riyadh · the journey home",
  intro:
    "Your Umrah is complete, the bags are packed, and somewhere among them are the Zamzam containers you promised to bring home. A private car collects your family from your hotel in Makkah and drives you to your own door in Riyadh: one long day on the road, with stops whenever you need them.",
  summary:
    "Makkah to Riyadh is about 870 km by road from Al-Masjid al-Haram to central Riyadh (860–885 km depending on your district), on Route 40 past Taif. The driving takes about 8–9½ hours; with prayer and meal stops, allow 9½–11 hours. A private transfer from your Makkah hotel to your Riyadh address is arranged by quotation.",
  tag: [
    { k: "From", v: "Your hotel in Makkah" },
    { k: "To", v: "Your door in Riyadh" },
    { k: "Distance", v: "≈870 km" },
    { k: "On the road", v: "9½–11 h with stops" },
  ],
  checklist: {
    heading: "Before you leave Makkah",
    intro: "A smooth journey home starts the evening before. These are the things families most often wish they had sorted earlier.",
    groups: [
      {
        when: "The evening before",
        items: [
          "Count every suitcase, bag and Zamzam container, and send us the total.",
          "Check your hotel's check-out time and agree the pickup time with us.",
          "Send your Riyadh address with the district name, or a map pin.",
          "Pack a day bag for the car: medicines, chargers, a change of clothes for the children.",
        ],
      },
      {
        when: "On the morning",
        items: [
          "If you want a last visit to the Haram, leave enough time before pickup.",
          "Hotels in the central area can be closed to cars at busy times; we confirm the nearest pickup point with you.",
          "Water and snacks within reach, because some stretches of road are long.",
          "Zamzam containers upright, caps tight.",
        ],
      },
    ],
  },
  luggage: {
    heading: "Bags, Zamzam and the right vehicle",
    intro:
      "Most families go home with more than they arrived with. Count three things: people, bags and Zamzam containers. Send all three and the vehicle in your quotation will have room for them.",
    tips: [
      { title: "Zamzam takes more room than you think", text: "The containers are heavy and need to stand upright, so they cannot be squeezed into gaps the way soft bags can." },
      { title: "Shopping changes the count", text: "Bought gifts, dates or an extra suitcase in Makkah? Send us the new total before the day." },
      { title: "Keep a cabin bag", text: "Anything you need during the day stays with you, not under the luggage in the back." },
    ],
  },
  road: {
    heading: "The road home",
    intro: "The same Route 40 you may have come on, now in the other direction. Distances are by road from the Haram.",
    stops: [
      { km: "0", place: "Your Makkah hotel", text: "Getting out of the city can take a while at busy times." },
      { km: "≈84", place: "As-Sayl al-Kabir", text: "You pass the miqat mosque at Qarn al-Manazil. There is no ihram on the way out, so stop only if you want a break." },
      { km: "≈280–330", place: "Al-Muwayh and Zalim", text: "The first good place for a meal and Dhuhr." },
      { km: "≈330–580", place: "The open Najd", text: "About 250 km without a town on the road. Fuel up and take a break before it." },
      { km: "≈700", place: "Al-Quway'iyah", text: "The last proper town before Riyadh, a natural place for Asr and a stretch." },
      { km: "≈870", place: "Your door in Riyadh", text: "Through the Tuwaiq Escarpment and into the city, to your home or hotel." },
    ],
  },
  family: {
    heading: "Travelling home as a family",
    items: [
      { title: "Children", text: CHILD_SEATS },
      { title: "Older relatives", text: "Plan more breaks and a comfortable seat. Tell us if anyone uses a wheelchair so there is room for it." },
      { title: "Tired travellers", text: "After the walking of Umrah, many people sleep for much of the drive. The car stops whenever you want." },
      { title: "Prayer times", text: "Tell the driver where you would like to pray, and the car stops at a mosque or prayer room on the way." },
    ],
  },
  oneDay: {
    heading: "One long day, with breaks when you want them",
    text: "The journey is done in one day. We don't provide overnight stays; the driver stops wherever you need on the way, for prayer, food or rest.",
  },
  onward: {
    heading: "Not going straight home?",
    text: "If you are visiting Madinah first, you can go on from Makkah to Madinah and travel to Riyadh from there.",
  },
  steps: {
    heading: "How you book the journey home",
    items: [
      { title: "Send your details", text: "Your Makkah hotel, your Riyadh address, the date and time, passengers, bags and Zamzam containers." },
      { title: "Get your quotation", text: "With the price and the vehicle that fits your luggage." },
      { title: "Confirm", text: "Nothing is booked until you say yes." },
      { title: "Go home", text: "One car, one driver, from your hotel to your door." },
    ],
  },
};

export const MKR_FAQS: Faq[] = [
  { question: "How far is Riyadh from Makkah by road?", answer: "About 870 km from the Haram to central Riyadh, or 860–885 km depending on your district." },
  { question: "How long does the drive from Makkah to Riyadh take?", answer: "About 8–9½ hours of driving. With prayer and meal stops, allow 9½–11 hours from your hotel to your door." },
  { question: "Can we stop for prayer, food and rest?", answer: "Yes. The driver stops wherever you ask. Al-Muwayh and Al-Quway'iyah are the usual places for a meal." },
  { question: "Can I travel with Zamzam containers?", answer: "Yes. Tell us how many containers you have along with your bags, so the vehicle in your quotation has room for them standing upright." },
  { question: "How much luggage can the vehicle carry?", answer: "It depends on the vehicle. Send us the number of passengers, bags and Zamzam containers, and we quote a vehicle with room for all of them." },
  { question: "Can I request child seats?", answer: CHILD_SEATS },
  { question: "Are overnight stops available?", answer: "No, we don't provide overnight stays. The journey is done in one day, and the driver stops wherever you need for prayer, food or rest." },
  { question: "Can you collect us from a hotel near the Haram?", answer: "Yes. If cars cannot reach your hotel door that day, we confirm the nearest pickup point with you." },
  { question: "What time should we leave Makkah?", answer: "Leaving in the morning gets most of the drive done in daylight and you home in the evening. Tell us the time that suits your family." },
  { question: "Do we need ihram on the way home?", answer: "No. Ihram is for travelling to Makkah for Umrah or Hajj. On the way home you pass the miqat at As-Sayl al-Kabir without needing to stop." },
  { question: "How do I arrange the return journey?", answer: "Send your Makkah hotel, your Riyadh address, the date, passengers, bags and Zamzam containers using the form or WhatsApp, and we will reply with a quotation." },
];
