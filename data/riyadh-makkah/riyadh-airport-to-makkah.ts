import type { Faq } from "@/data/faqs";
import { CHILD_SEATS } from "@/data/riyadh-makkah/shared";

/**
 * /routes/riyadh-airport-to-makkah — rendered by components/routes/riyadh-makkah/RuhMakkahArrivalView.tsx (report 104).
 * Intent: "I have landed at Riyadh Airport. How do I get to Makkah?" Primary keyword "Riyadh Airport to Makkah
 * private transfer". The road journey itself is told in full on /routes/riyadh-to-makkah; this page is about the
 * decision after landing, the airport pickup, timing, fatigue and ihram after a flight.
 * Terminal use from data/riyadh-airport-to-riyadh-route.ts (Wikipedia, Dec 2026). Facts: data/riyadh-makkah/shared.ts.
 * RUH owner rules: meeting point confirmed individually; no flight tracking, name board, arrivals-hall promise or free waiting.
 */

export const RAM_PATH = "/routes/riyadh-airport-to-makkah";

export const RAM = {
  h1: "Riyadh Airport to Makkah Private Transfer",
  kicker: "King Khalid International Airport (RUH) → Makkah",
  intro:
    "You have landed at King Khalid International Airport and Makkah is where you are going. You could take another flight, to Jeddah or Taif, or you could walk out of the terminal into a car and go the whole way by road. This page helps you decide, and explains how the road journey from the airport works.",
  summary:
    "Riyadh Airport (RUH) to Makkah is about 900 km by road from King Khalid International Airport to Al-Masjid al-Haram, mostly on Route 40. The driving takes about 8½–10 hours; with rest, prayer and miqat stops, allow 10½–12 hours. The miqat at Qarn al-Manazil is about 820 km from the airport. A private transfer is arranged by quotation, with the meeting point confirmed before you fly.",
  facts: [
    { k: "By road", v: "≈900 km", sub: "terminal to the Haram" },
    { k: "Driving", v: "8½–10 h", sub: "without stops" },
    { k: "With stops", v: "10½–12 h", sub: "rest, prayer and the miqat" },
    { k: "Miqat", v: "≈820 km", sub: "from the airport, at Qarn al-Manazil" },
  ],
  ways: {
    heading: "Three ways on from Riyadh Airport",
    intro: "There is no train from Riyadh to Makkah. After landing you either fly again or go by road. Here is how they compare for someone who has just landed.",
    items: [
      {
        id: "road",
        title: "By road, straight from the airport",
        line: "≈900 km · 10½–12 hours with stops",
        good: ["No second check-in and no connection to make", "Your bags stay with you all the way", "You stop at the miqat on the ground", "Rest, pray and eat when you choose"],
        hard: ["A long day after a flight", "You reach Makkah in the evening or at night"],
      },
      {
        id: "jed",
        title: "Fly on to Jeddah",
        line: "About 1¾–2 hours in the air",
        good: ["The quickest way if a connection fits your arrival", "From Jeddah Airport, a car or the Haramain train to Makkah"],
        hard: ["Collect bags, check in again, often in another terminal", "The miqat is crossed in the air", "Then about 1–1½ hours more from Jeddah Airport to Makkah"],
      },
      {
        id: "tif",
        title: "Fly on to Taif",
        line: "About 1½ hours in the air",
        good: ["A short flight to a quieter airport", "Qarn al-Manazil is on the road, about 29 km from Taif Airport"],
        hard: ["Fewer flights to choose from", "Then about 111 km, around 1½ hours, by car to Makkah"],
      },
    ],
    note: "Flight times are typical scheduled times; check your airline for the day you travel.",
  },
  timing: {
    heading: "Your landing time decides the plan",
    intro: "The drive is long, so when you land matters more than anything else. Add the time it takes to clear the airport, longer after an international flight.",
    bands: [
      { when: "Morning", detail: "Landing before about 10:00", plan: "The best fit. Most of the drive is in daylight and you reach Makkah in the evening." },
      { when: "Afternoon", detail: "Landing around midday or after", plan: "Fine if you can rest in the car. You arrive in Makkah late at night." },
      { when: "Evening or night", detail: "Landing after about 18:00", plan: "Think about sleeping in Riyadh first. A car to your Riyadh hotel tonight and a Riyadh to Makkah transfer after Fajr can be quoted together." },
    ],
  },
  meet: {
    heading: "Meeting at King Khalid International Airport",
    intro: "RUH has five passenger terminals. Your booking confirmation tells you which one you land at.",
    terminals: [
      { t: "T1", use: "International flights of flynas and flyadeal" },
      { t: "T2", use: "International flights of Saudia and Riyadh Air" },
      { t: "T3", use: "Domestic flights of flynas, flyadeal and Riyadh Air" },
      { t: "T4", use: "Domestic flights of Saudia" },
      { t: "T5", use: "International flights of foreign airlines" },
    ],
    send: ["Flight number and landing time", "Terminal, if you know it", "Name and WhatsApp number of the lead passenger", "Passengers, bags and any child seats", "Your hotel in Makkah"],
    howItWorks: [
      "We confirm the meeting point with you on WhatsApp before you fly.",
      "When you have your bags, message us and we direct you to the car.",
      "If your flight changes, tell us. We don't track flights automatically, so a quick message keeps everyone right.",
    ],
  },
  ihram: {
    heading: "Ihram when you land in Riyadh and go on by road",
    paras: [
      "Riyadh lies far outside the miqat. Travellers continuing to Makkah by road usually enter ihram at Qarn al-Manazil, the miqat for people coming from Najd, about 820 km from the airport and roughly an hour before Makkah.",
      "That means you can travel in your own clothes and change at the miqat, rested and washed, rather than on board a plane. Keep your ihram clothes in your cabin bag so they are easy to reach.",
    ],
    steps: [
      { title: "Pack it in your cabin bag", text: "Ihram clothes, slip-on sandals, unscented toiletries." },
      { title: "Rest on the road", text: "Sleep if you can. The car stops when you ask." },
      { title: "Change at Qarn al-Manazil", text: "The mosque complex has space to wash and change. Allow 30–45 minutes." },
      { title: "The last hour", text: "About 84 km from the miqat to the Haram." },
    ],
    guidance:
      "This is practical travel information, not a religious ruling. If your flight route, your intention or your circumstances raise a question about when to enter ihram, ask a scholar you trust or check the Ministry of Hajj and Umrah's guidance before you travel.",
  },
  tired: {
    heading: "After a long flight, is the road a good idea?",
    yes: [
      "You are a family or group with a lot of luggage.",
      "You would rather not check in for another flight.",
      "You want to enter ihram on the ground at the miqat.",
      "You can sleep in a car, and you land in the morning.",
    ],
    no: [
      "You have been travelling for a day already and need a bed: rest in Riyadh and leave after Fajr.",
      "You are short of time and a Jeddah connection fits your arrival.",
    ],
  },
  travellers: [
    { title: "Families", text: "One vehicle for everyone, from a sedan to a minibus." },
    { title: "Children", text: CHILD_SEATS },
    { title: "Older travellers", text: "Ask for more breaks, and tell us if anyone uses a wheelchair." },
    { title: "Luggage", text: "Tell us the number of bags, and the vehicle in your quotation will have room for them." },
  ],
  steps: {
    heading: "How you book",
    items: [
      { title: "Send your flight", text: "Flight number, landing time, your Makkah hotel, passengers and bags." },
      { title: "Get your quotation", text: "With the price, the vehicle and the meeting point plan." },
      { title: "Confirm before you fly", text: "Nothing is booked until you say yes." },
      { title: "Land and go", text: "Message us with your bags, meet the driver and set off for Makkah." },
    ],
  },
};

export const RAM_FAQS: Faq[] = [
  { question: "How far is Makkah from Riyadh Airport?", answer: "About 900 km by road from King Khalid International Airport to the Haram, about 30 km more than from central Riyadh." },
  { question: "How long does the road journey from RUH to Makkah take?", answer: "About 8½–10 hours of driving. With rest, prayer and miqat stops, allow 10½–12 hours from the terminal to your hotel." },
  { question: "Can I travel directly from the airport to Makkah?", answer: "Yes. The car collects you at the airport and drives you all the way to your hotel in Makkah, with the stops you want on the way." },
  { question: "Is it better to travel by road or connect through Jeddah?", answer: "A connecting flight is quicker if one fits your arrival time and you travel light. The road suits families and groups with luggage, and people who would rather not check in again after a long flight." },
  { question: "Where will the driver meet me at Riyadh Airport?", answer: "We agree the meeting point with you on WhatsApp before you fly. When you have collected your bags, message us and we direct you to the car." },
  { question: "What flight details should I provide?", answer: "Your flight number, landing time and terminal if you know it, plus the lead passenger's name and WhatsApp number, the number of passengers and bags, and your Makkah hotel." },
  { question: "What happens if my flight is delayed?", answer: "Message us with the new time. We don't track flights automatically, so keeping us updated is the surest way to keep the pickup on plan." },
  { question: "Where can I enter ihram on the road?", answer: "At Qarn al-Manazil, the miqat at As-Sayl al-Kabir, about 820 km from the airport and about 84 km before the Haram. If you are unsure what applies to you, ask a scholar before you travel." },
  { question: "Is a private transfer suitable after a long international flight?", answer: "It can be, if you land in the morning and can rest in the car. If you land late or are very tired, sleep in Riyadh and travel the next morning instead." },
  { question: "Can I fly from Riyadh to Taif instead?", answer: "Yes, there are direct flights of about 1½ hours. From Taif Airport, Makkah is about 111 km by road, with Qarn al-Manazil on the way." },
  { question: "Can I request a suitable vehicle for my family and luggage?", answer: "Yes. Tell us how many people and bags there are, and the vehicle in your quotation will fit them, from a sedan to a minibus." },
  { question: "How do I get a quotation?", answer: "Send your flight number, landing time, your Makkah hotel, passengers and bags using the form or WhatsApp, and we will reply with a quotation." },
];
