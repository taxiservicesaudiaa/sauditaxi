import type { Faq } from "@/data/faqs";

/**
 * Makkah site visit pages (report 83). Each is a private car out and back from your
 * hotel, with the car waiting while you visit; each has its own layout in
 * components/makkah/MakkahSiteViews.tsx. The multi-stop circuit stays on
 * /makkah/makkah-ziyarat-tour; these pages are for people who want one place.
 * Routing (OSRM / Valhalla, 29 Nov 2026, from Al-Masjid al-Haram 21.4225, 39.8262):
 *   Jabal al-Nour (foot of the path, west) 10.7–10.8 km; Hira Cultural District 14.3–18.1 km;
 *   Cave of Thawr 11.0–14.9 km; Jamarat Bridge 8.3–9.6 km; Masjid al-Khayf 7.5 km;
 *   Masjid al-Mash'ar al-Haram 12.4–13.8 km; Masjid Namirah 22.2 km; Jabal al-Rahmah 29.1–30.8 km;
 *   Jannat al-Mu'alla 5.7–6.9 km; Two Holy Mosques Architecture Exhibition 11.5–12.4 km;
 *   Al-Hudaybiyyah district ≈35 km. Mina → Muzdalifah 6.9 km; Muzdalifah → Arafat 9.8 km.
 * Not claimed: fixed prices, free waiting, guided commentary, entry to restricted areas,
 * opening hours, Hajj-season access.
 */

export const SITES_REVIEWED = "2026-11-29";

export type SiteKey = "hira" | "thawr" | "mina" | "muzdalifah" | "arafat" | "heritage";

export const SITE_PATHS: Record<SiteKey, string> = {
  hira: "/makkah/makkah-to-cave-of-hira",
  thawr: "/makkah/makkah-to-jabal-thawr",
  mina: "/makkah/makkah-to-mina",
  muzdalifah: "/makkah/makkah-to-muzdalifah",
  arafat: "/makkah/makkah-to-arafat",
  heritage: "/makkah/makkah-historical-sites-tour",
};

const HAJJ_NOTE =
  "During the Hajj days, Mina, Muzdalifah and Arafat are reserved for pilgrims and their official transport, and the roads are controlled. These visits are for the rest of the year.";

export const HIRA = {
  h1: "Jabal al-Nour and the Cave of Hira by Private Car",
  kicker: "Jabal al-Nour · north-east Makkah",
  intro:
    "The Cave of Hira sits high on Jabal al-Nour, where the first verses of the Quran were revealed. A private car takes you from your hotel to the foot of the mountain, waits while you climb or look around, and brings you back.",
  summary:
    "Jabal al-Nour is about 11 km by road from Al-Masjid al-Haram to the foot of the path, or 14–18 km to the Hira Cultural District entrance. A private car takes you there, waits and brings you back, arranged by quotation.",
  plan: {
    heading: "Plan your morning",
    rows: [
      { when: "Before sunrise", what: "Leave your hotel. The path is cooler and quieter early." },
      { when: "15–25 min", what: "The drive to the foot of the mountain outside busy times." },
      { when: "An hour or more", what: "The climb to the cave for most people, on steep steps. The way down is quicker." },
      { when: "Mid-morning", what: "Back at your hotel before the heat of the day." },
    ],
  },
  climb: {
    heading: "Before you climb",
    items: [
      "Shoes with grip; the steps are uneven and steep in places.",
      "Water, more than you think you need.",
      "Small notes for a drink at the stalls on the way up.",
      "Not climbing? The view of the mountain from below is worth the trip, and the Hira Cultural District at its foot is easier going.",
    ],
  },
  faqs: [
    { question: "How far is the Cave of Hira from the Haram?", answer: "About 11 km by road to the foot of the path on Jabal al-Nour. The Hira Cultural District entrance on the other side is 14–18 km." },
    { question: "How long does the climb take?", answer: "Most people take an hour or more to reach the cave, depending on fitness and crowds. Allow less time for the way down." },
    { question: "Will the car wait for us?", answer: "Yes. Tell us how long you plan to stay, including the climb, and the waiting time is included in your quotation." },
    { question: "What is the best time to go?", answer: "Early morning, before sunrise if you plan to climb. The heat builds quickly from mid-morning." },
    { question: "Can older parents come?", answer: "Many people do not climb and simply see the mountain from below. Tell us about mobility needs and we will suggest the easiest stop." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, your start time, how many people and whether you plan to climb, and we will reply with a quotation." },
  ] as Faq[],
};

export const THAWR = {
  h1: "Jabal Thawr by Private Car",
  kicker: "Jabal Thawr · south of Makkah",
  intro:
    "On the night of the Hijrah, the Prophet and Abu Bakr hid for three nights in a cave near the top of Jabal Thawr before setting out for Madinah. The mountain stands on Makkah's southern edge. A private car takes you there from your hotel and back.",
  summary:
    "Jabal Thawr is about 11–15 km by road south of Al-Masjid al-Haram. A private car takes you to the foot of the mountain, waits while you visit and brings you back, arranged by quotation.",
  compare: {
    heading: "Jabal Thawr or Jabal al-Nour?",
    rows: [
      { item: "Story", thawr: "The cave of the Hijrah", nour: "The cave of the first revelation" },
      { item: "From the Haram", thawr: "11–15 km south", nour: "About 11 km north-east" },
      { item: "The climb", thawr: "Longer and steeper", nour: "Steep, with steps most of the way" },
      { item: "Good for", thawr: "Fit walkers, or a view from below", nour: "Most visitors with an early start" },
    ],
  },
  tips: {
    heading: "Visiting the mountain",
    items: [
      "Most visitors see Jabal Thawr from the road and the foot of the mountain.",
      "If you climb, start at first light and allow several hours there and back.",
      "There is little shade. Take water and a hat.",
      "Combine it with Jabal al-Nour, or with Mina and Arafat, in one booking.",
    ],
  },
  faqs: [
    { question: "How far is Jabal Thawr from the Haram?", answer: "About 11–15 km by road, south of the city." },
    { question: "Do I have to climb?", answer: "No. Many visitors see the mountain from below. The climb is long and steep, so only plan it if you are fit and start early." },
    { question: "Can we combine Jabal Thawr with other places?", answer: "Yes. Tell us which stops you want. For several sites in one trip, see the Makkah Ziyarat tour." },
    { question: "Will the car wait for us?", answer: "Yes. Tell us how long you plan to stay and the waiting time is included in your quotation." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, start time, number of people and whether you plan to climb, and we will reply with a quotation." },
  ] as Faq[],
};

export const MINA = {
  h1: "Visit Mina by Private Car",
  kicker: "Mina · the valley of tents",
  intro:
    "For five days a year Mina is home to more than a million pilgrims. The rest of the year the white tents stand empty, and you can drive through the valley, see the Jamarat Bridge and pray at Masjid al-Khayf.",
  summary:
    "Mina is about 8–10 km by road from Al-Masjid al-Haram to the Jamarat Bridge. Outside the Hajj days, a private car can take you through the valley and back, arranged by quotation.",
  stops: {
    heading: "What you see in Mina",
    items: [
      { name: "The Jamarat Bridge", text: "The multi-level structure around the three pillars stoned during Hajj. About 8–10 km from the Haram.", photo: "jamarat" as const },
      { name: "Masjid al-Khayf", text: "The large mosque of Mina, about 7.5 km from the Haram, where many pilgrims pray during Hajj.", photo: "minaStreet" as const },
      { name: "The tent city", text: "Rows of fireproof white tents filling the valley, best seen from the higher roads.", photo: "minaTents" as const },
    ],
  },
  hajjNote: HAJJ_NOTE,
  faqs: [
    { question: "How far is Mina from the Haram?", answer: "About 8–10 km by road to the Jamarat Bridge, and about 7.5 km to Masjid al-Khayf. The camps further east are further." },
    { question: "Can I visit Mina outside Hajj?", answer: "Yes. Outside the Hajj days you can drive through the valley and see the Jamarat Bridge and the tents. Some areas may be closed for maintenance." },
    { question: "Can you take us to Mina during Hajj?", answer: "No. During the Hajj days access is for pilgrims and their official transport." },
    { question: "Can we add Muzdalifah and Arafat?", answer: "Yes. The three are on one road east of Makkah and are often visited together." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, the time and how many people, and we will reply with a quotation." },
  ] as Faq[],
};

export const MUZDALIFAH = {
  h1: "Visit Muzdalifah by Private Car",
  kicker: "Muzdalifah · between Mina and Arafat",
  intro:
    "On the night after Arafat, pilgrims sleep in the open at Muzdalifah and collect pebbles for the next day in Mina. Out of season it is a wide, quiet plain with one landmark mosque, and most people see it on the way between Mina and Arafat.",
  summary:
    "Muzdalifah is about 12–14 km by road from Al-Masjid al-Haram to Masjid al-Mash'ar al-Haram, between Mina and Arafat. A private car can include it in a visit to the Hajj sites outside the Hajj days, arranged by quotation.",
  road: {
    heading: "Where Muzdalifah sits",
    legs: [
      { place: "Al-Masjid al-Haram", km: "start" },
      { place: "Mina", km: "8–10 km" },
      { place: "Muzdalifah", km: "+≈7 km", here: true },
      { place: "Arafat", km: "+≈10 km" },
    ],
    note: "Road distances between the sites, outside the Hajj days.",
  },
  night: {
    heading: "The night under the sky",
    text: "Pilgrims arrive after sunset on the Day of Arafah, pray Maghrib and Isha together and rest on the ground until dawn. In the morning they leave for Mina. Seeing the empty plain helps many people picture the night before their own Hajj.",
  },
  hajjNote: HAJJ_NOTE,
  faqs: [
    { question: "How far is Muzdalifah from the Haram?", answer: "About 12–14 km by road to Masjid al-Mash'ar al-Haram." },
    { question: "Is there much to see?", answer: "It is mostly an open plain with Masjid al-Mash'ar al-Haram. Most people stop briefly on the way between Mina and Arafat." },
    { question: "Can I visit during Hajj?", answer: "Not with us. During the Hajj days access is for pilgrims and their official transport." },
    { question: "Can we visit Mina, Muzdalifah and Arafat in one trip?", answer: "Yes. They lie along one road east of Makkah, and the loop is usually done in a morning." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, the time and the stops you want, and we will reply with a quotation." },
  ] as Faq[],
};

export const ARAFAT = {
  h1: "Visit Arafat and Jabal al-Rahmah by Private Car",
  kicker: "Arafat · the Mount of Mercy",
  intro:
    "The Day of Arafah is the heart of Hajj: pilgrims stand on this plain from noon to sunset. Outside Hajj you can walk up Jabal al-Rahmah, see Masjid Namirah and stand where the Farewell Sermon was given. A private car takes you there and back.",
  summary:
    "Arafat is about 30 km by road from Al-Masjid al-Haram to Jabal al-Rahmah, with Masjid Namirah at about 22 km. A private car takes you there outside the Hajj days, waits and brings you back, arranged by quotation.",
  stops: {
    heading: "Two places at Arafat",
    items: [
      { name: "Jabal al-Rahmah", km: "≈30 km", text: "The small granite hill at the centre of the plain, with steps to a white pillar on top. A short, gentle climb.", photo: "arafat" as const },
      { name: "Masjid Namirah", km: "≈22 km", text: "The large mosque at the western edge of Arafat, where the Hajj sermon is given. Usually seen from outside out of season.", photo: "namirah" as const },
    ],
  },
  heat: {
    heading: "For a comfortable visit",
    items: [
      "Go early or late; there is little shade on the plain.",
      "Water, a hat and sunscreen.",
      "Comfortable shoes for the steps on Jabal al-Rahmah.",
      "Tell us about wheelchairs; much of Arafat can be seen from the car.",
    ],
  },
  hajjNote: HAJJ_NOTE,
  faqs: [
    { question: "How far is Arafat from the Haram?", answer: "About 30 km by road to Jabal al-Rahmah, and about 22 km to Masjid Namirah." },
    { question: "How long should we allow?", answer: "About half an hour each way by car outside busy times, plus however long you want at the hill. Many visits take two to three hours in total." },
    { question: "Can I climb Jabal al-Rahmah?", answer: "Yes. It is a small hill with steps, a short climb for most people. The ground is uneven, so wear comfortable shoes." },
    { question: "Can I visit during Hajj?", answer: "Not with us. During the Hajj days access is for pilgrims and their official transport." },
    { question: "Will the car wait for us?", answer: "Yes. Tell us how long you plan to stay and the waiting time is included in your quotation." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, the time and how many people, and we will reply with a quotation." },
  ] as Faq[],
};

export const HERITAGE = {
  h1: "Makkah Historical Sites Tour by Private Car",
  kicker: "Old Makkah · exhibitions and landmarks",
  intro:
    "Beyond the mountains and the Hajj sites, Makkah keeps its history in a handful of places that most visitors never find. This tour links them in one morning or afternoon by private car, in the order that suits you.",
  summary:
    "A private car tour of Makkah's historical places: the Two Holy Mosques Architecture Exhibition, Jannat al-Mu'alla, the Hira Cultural District and Al-Hudaybiyyah. Stops and timing are agreed with you and arranged by quotation.",
  stops: {
    heading: "Places you can include",
    items: [
      { name: "Two Holy Mosques Architecture Exhibition", km: "≈12 km", text: "Models, old doors, columns and photographs from the history of the two mosques, west of the city in Umm al-Joud.", photo: null },
      { name: "Jannat al-Mu'alla", km: "≈6 km", text: "Makkah's historic cemetery, north of the Haram, where Khadijah, the Prophet's wife, is buried. Visiting rules apply.", photo: "mualla" as const },
      { name: "Hira Cultural District", km: "14–18 km", text: "The visitor area at the foot of Jabal al-Nour, with an exhibition about the revelation.", photo: "nour2024" as const },
      { name: "Al-Hudaybiyyah", km: "≈35 km", text: "On the old Jeddah road, where the Treaty of Hudaybiyyah was agreed. A longer drive west.", photo: null },
    ],
    note: "Road distances from Al-Masjid al-Haram. Opening hours and visiting rules change; check them for your day and we will plan the order around them.",
  },
  versus: {
    heading: "This tour or the Ziyarat tour?",
    text: "The Ziyarat tour covers the mountains and the Hajj sites: Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah and Arafat. This one is for exhibitions and city landmarks. Many visitors do one on each of two days.",
  },
  faqs: [
    { question: "Which places can the tour include?", answer: "Usually the Two Holy Mosques Architecture Exhibition, Jannat al-Mu'alla, the Hira Cultural District and, if you have time, Al-Hudaybiyyah. You choose the stops." },
    { question: "How long does it take?", answer: "A morning or an afternoon for the places in the city. Adding Al-Hudaybiyyah, about 35 km west, makes it longer." },
    { question: "Are the exhibitions open every day?", answer: "Opening hours change, so please check them for your date. We plan the order of stops around them." },
    { question: "Will the driver explain the sites?", answer: "Your driver takes you between the places. This is a transport booking, not a guided tour." },
    { question: "How is this different from the Ziyarat tour?", answer: "The Ziyarat tour visits the mountains and the Hajj sites. This tour visits exhibitions and historical places in and around the city." },
    { question: "How do I get a price?", answer: "Send your hotel, the date, start time, number of people and the places you want, and we will reply with a quotation." },
  ] as Faq[],
};
