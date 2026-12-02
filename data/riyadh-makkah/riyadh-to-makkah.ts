import type { Faq } from "@/data/faqs";
import { CHILD_SEATS } from "@/data/riyadh-makkah/shared";

/**
 * /routes/riyadh-to-makkah — rendered by components/routes/riyadh-makkah/RiyadhMakkahRoadView.tsx (report 104).
 * Intent: a city-to-city road journey that starts at a Riyadh address. Primary keyword "Riyadh to Makkah private
 * transfer". Airport arrivals belong to /routes/riyadh-airport-to-makkah; the return to /routes/makkah-to-riyadh.
 * Facts and sources: data/riyadh-makkah/shared.ts.
 */

export const RMK_PATH = "/routes/riyadh-to-makkah";

export const RMK = {
  h1: "Riyadh to Makkah Private Transfer by Road",
  kicker: "Riyadh · Najd · Qarn al-Manazil · Makkah",
  intro:
    "Most people who drive from Riyadh to Makkah leave before the city wakes up. By breakfast the towers are behind you and the road has dropped through the Tuwaiq Escarpment onto the open Najd. By mid-afternoon you are climbing towards Taif, and an hour before Makkah you stop at Qarn al-Manazil to enter ihram. A private car makes that long day your own: one driver, your family, your luggage, and stops when you need them.",
  summary:
    "Riyadh to Makkah is about 870 km by road (860–885 km depending on where you start in Riyadh), almost all of it on Route 40. The driving takes about 8–9½ hours; with prayer, meal and miqat stops, allow 10–11 hours door to door. The miqat at Qarn al-Manazil (As-Sayl al-Kabir) is about 84 km before the Haram. A private car is arranged by quotation.",
  facts: [
    { k: "Distance", v: "≈870 km", sub: "860–885 km, by Riyadh district" },
    { k: "Driving", v: "8–9½ h", sub: "without stops" },
    { k: "Door to door", v: "10–11 h", sub: "with prayer, meal and miqat stops" },
    { k: "Miqat", v: "Qarn al-Manazil", sub: "≈84 km before the Haram" },
  ],
  road: {
    heading: "The road, town by town",
    intro:
      "From Riyadh the car takes Route 40, the Makkah Road, and stays on it for about 800 km. Distances below are by road from central Riyadh (Kingdom Centre); from your own district they can be 10–15 km more or less.",
    stages: [
      { km: "0", place: "Your door in Riyadh", text: "Pickup at your home, hotel or office. Leaving soon after Fajr gets you out before the city traffic and onto the open road in the cool of the morning." },
      { km: "≈30–60", place: "Tuwaiq Escarpment and Al-Muzahimiyah", text: "The road cuts down through the pale Tuwaiq cliffs and out past the farms of Al-Muzahimiyah, the last sizeable town near the capital.", photo: "tuwaiq" as const },
      { km: "≈170", place: "Al-Quway'iyah", text: "The first proper town on the way and a natural first break: fuel, breakfast, a few minutes to stretch." },
      { km: "≈240–290", place: "Ar-Ruwaydah and Halaban", text: "Small roadside towns. Top up here, because what comes next is the emptiest part of the drive." },
      { km: "≈290–540", place: "The open Najd", text: "About 250 km of desert plateau and low hills with no town on the road, only the odd fuel station. Somewhere in the middle you leave Riyadh Province and enter Makkah Province." },
      { km: "≈540–590", place: "Zalim and Al-Muwayh", text: "Towns again. Al-Muwayh, where the old King Abdulaziz palace still stands, is a good place to stop for Dhuhr and lunch.", photo: "muwayh" as const },
      { km: "≈765", place: "Al-Hawiyah, north of Taif", text: "The land rises towards the mountains of the Hejaz and the air is a little cooler. The road passes north of Taif." },
      { km: "≈790", place: "Qarn al-Manazil, As-Sayl al-Kabir", text: "The miqat. The car stops at the mosque so that anyone performing Umrah can enter ihram.", miqat: true },
      { km: "≈872", place: "Makkah", text: "About an hour more, down through Ash-Shara'i into the city. Drop-off at your hotel, or the nearest point open to vehicles that day." },
    ],
  },
  day: {
    heading: "An example day",
    note: "An illustration, not a timetable: your times depend on when you leave, how long you stop and the traffic in Riyadh and Makkah.",
    items: [
      { time: "05:45", text: "Pickup in Riyadh after Fajr" },
      { time: "07:45", text: "Breakfast and fuel near Al-Quway'iyah" },
      { time: "12:15", text: "Dhuhr and lunch around Al-Muwayh" },
      { time: "15:00", text: "Qarn al-Manazil: wudu, ihram, two rak'ahs" },
      { time: "16:45", text: "Arrive at your hotel in Makkah" },
    ],
  },
  miqat: {
    heading: "Qarn al-Manazil: the miqat on your road",
    paras: [
      "Qarn al-Manazil is the miqat the Prophet ﷺ set for the people of Najd, and the road from Riyadh runs straight past it at As-Sayl al-Kabir, about 790 km from central Riyadh and about 84 km before the Haram. If you are travelling for Umrah, this is where you enter ihram before going on to Makkah.",
      "The mosque complex is built for pilgrims, with space to wash and change. Tell us when you book that you will stop there, and the time is planned into your day.",
    ],
    practical: [
      "Keep your ihram clothes in a bag inside the car, not in the boot.",
      "Allow about 30–45 minutes for a family to wash, change and pray.",
      "Slip-on sandals make the stop easier.",
      "The last hour to Makkah comes straight after, so many people eat at the stop before.",
    ],
    guidance:
      "This is practical travel information, not a religious ruling. If you are unsure what applies to you (for example, if you are not performing Umrah on this trip or your circumstances differ), ask a scholar you trust or check the Ministry of Hajj and Umrah's guidance.",
  },
  compare: {
    heading: "Drive, or fly?",
    intro: "There is no train between Riyadh and Makkah, so the real choice is a car the whole way or a flight followed by a transfer. Each suits different people.",
    cols: ["Private car", "Fly to Jeddah", "Fly to Taif"],
    rows: [
      { k: "Door to door", v: ["Yes, home to hotel", "A ride to Riyadh Airport, then a car or the Haramain train from Jeddah Airport", "A ride to Riyadh Airport, then a car from Taif Airport"] },
      { k: "Time", v: ["10–11 hours with stops", "About 1¾–2 hours in the air, plus check-in, bags and about 1–1½ hours from Jeddah Airport", "About 1½ hours in the air, plus check-in, bags and about 1½ hours from Taif Airport"] },
      { k: "Luggage", v: ["Whatever fits the vehicle you choose", "Your airline allowance", "Your airline allowance"] },
      { k: "Ihram", v: ["Stop at Qarn al-Manazil on the road", "The aircraft crosses the miqat before landing; the crew usually announce it", "Qarn al-Manazil is on the road from Taif Airport, about 29 km out"] },
      { k: "Best for", v: ["Families, groups, lots of luggage, people who would rather not fly", "Travellers short on time with light bags", "Those who want a short flight and the miqat on the ground"] },
    ],
    verdict:
      "If time matters most and you travel light, fly. If you are a family or group, have plenty of luggage, or simply prefer the road, the car takes you from your own door to your hotel in one go.",
  },
  before: {
    heading: "Before you reach Makkah",
    items: [
      { title: "Your Umrah permit", text: "Umrah is booked through the Nusuk app, residents of Saudi Arabia included. Have your permit on your phone before you set off." },
      { title: "Hajj season", text: "In the weeks before Hajj, entry to Makkah is limited to people with a Hajj permit, a Makkah residence or a permit to work at the holy sites. The dates change each year, so check before you book a journey in that period." },
      { title: "Entry to Makkah", text: "Makkah is open to Muslims only. Checkpoints on the approach roads may ask for ID." },
      { title: "Your hotel", text: "Hotels in the central area can be closed to cars at busy times. Send your hotel name and we will drop you at the door or the nearest point open to vehicles that day." },
    ],
  },
  travellers: {
    heading: "Families, groups and luggage",
    items: [
      { title: "One vehicle for everyone", text: "From a sedan for a couple to a minibus for an extended family. You travel together, not in separate cars." },
      { title: "Older relatives", text: "Ask for more frequent breaks and tell us if anyone uses a wheelchair, so there is room for it." },
      { title: "Children", text: CHILD_SEATS },
      { title: "Luggage", text: "Tell us how many bags you are bringing and the vehicle in your quotation will have room for them." },
    ],
  },
  steps: {
    heading: "How you book",
    items: [
      { title: "Send your details", text: "Your Riyadh address, your Makkah hotel, the date, the time you want to leave, passengers and bags. Mention the miqat stop." },
      { title: "Get your quotation", text: "With the price, the vehicle and the plan for the day." },
      { title: "Confirm", text: "Nothing is booked until you say yes." },
      { title: "Travel", text: "One car and one driver from your door in Riyadh to your hotel in Makkah." },
    ],
  },
};

export const RMK_FAQS: Faq[] = [
  { question: "How far is Makkah from Riyadh by road?", answer: "About 870 km from central Riyadh to the Haram. Depending on your district it is 860–885 km." },
  { question: "How long does the drive from Riyadh to Makkah take?", answer: "The driving alone takes about 8–9½ hours. With stops for prayer, meals and the miqat, allow 10–11 hours door to door." },
  { question: "Which road does the car take?", answer: "Route 40, the Makkah Road, for almost the whole way: west through the Tuwaiq Escarpment, past Al-Quway'iyah and Al-Muwayh, north of Taif, then down through As-Sayl al-Kabir to Makkah." },
  { question: "Where is the miqat when travelling from Riyadh to Makkah?", answer: "Qarn al-Manazil, at As-Sayl al-Kabir, about 790 km from central Riyadh and about 84 km before the Haram. It is the miqat for people coming from Najd, and it is right on the road." },
  { question: "Can we stop at Qarn al-Manazil to enter ihram?", answer: "Yes. Tell us when you book and the stop is planned into your day. A family usually needs about 30–45 minutes." },
  { question: "Can we stop for prayer, food and rest on the way?", answer: "Yes. The driver stops wherever you ask. Most people stop around Al-Quway'iyah for breakfast and around Al-Muwayh for lunch." },
  { question: "What time should we leave Riyadh?", answer: "Soon after Fajr works well for most families: you miss the city traffic and reach Makkah in the late afternoon or early evening. Tell us the time you prefer." },
  { question: "Is it better to drive or fly to Jeddah?", answer: "Flying is quicker if you travel light. The car suits families, groups and anyone with a lot of luggage, and it goes from your own door to your hotel with the miqat stop on the way." },
  { question: "Can we break the journey overnight?", answer: "No, we don't provide overnight stays. The driver can stop wherever you need on the way, for prayer, food or rest." },
  { question: "Do we need an Umrah permit before we set off?", answer: "If you are performing Umrah, yes: permits are issued through the Nusuk app, including for residents of Saudi Arabia. Have yours ready before the journey." },
  { question: "How do I get a quotation?", answer: "Send your Riyadh pickup address, your Makkah hotel, the date, passengers and bags using the form or WhatsApp, and we will reply with a quotation." },
];
