import type { Faq } from "@/data/faqs";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { MP } from "@/data/makkah-photos";
import { JED_PHOTOS } from "@/data/jeddah-airport-page";
import { RIYADH_PHOTOS } from "@/data/riyadh-city-page";

/**
 * /routes/dubai-to-jeddah and its Arabic page — copy for components/routes/DubaiJeddahRouteView.tsx
 * (rebuilt 11 Dec 2026). Traveller questions this page answers: can a car take me from Dubai all the way to
 * Jeddah or straight to my Makkah hotel; what does it cost; which way does it go; what do I need to enter Saudi
 * Arabia; I'm going for Umrah — where is the miqat and can the driver stop; where can you drop me in Jeddah.
 * The outbound page (data/jeddah-to-dubai-route.ts) covers drive-or-fly, the hour-by-hour day via Haradh,
 * Jeddah/Makkah pickups and Dubai drop-offs; FAQs do not repeat.
 *
 * OWNER (11 Dec 2026): GMC Yukon from SAR 8,000, same car and driver all the way (as Riyadh–Dubai, which includes
 * pickups in Dubai); inclusions as Riyadh–Dubai; other vehicles on request; one long day, stops on request, NO
 * overnight stays, no mention of driver count. Jeddah = Makkah (same starting price to a Makkah hotel).
 * Routing (OSRM, 11 Dec 2026), Downtown Dubai (25.1972, 55.2744) → central Jeddah 2,007.1 km / 1,250 min; this
 *   direction routes via Al-Ahsa: Abu Dhabi (bypass) ≈140 · Al Ghuwaifat/Al Batha ≈464 · Al-Ahsa (Hofuf) ≈729 ·
 *   Riyadh ≈1,050 · Al Quwayiyah ≈1,224 · Al Muwayh ≈1,645 · As-Sayl al-Kabir (Qarn al-Manazil) ≈1,841 ·
 *   Makkah (Haram) ≈1,924 · Jeddah ≈2,007. To Jeddah centre: from Dubai Marina 1,987 · DXB 2,021 · Deira 2,016 ·
 *   Sharjah 2,029. Downtown Dubai → KAIA 2,017.
 * Also measured: Palm Jumeirah → Jeddah 1,992 · Jumeirah 1,996 · Downtown → Al-Balad 1,999 · → north Corniche 2,019.
 * Miqat (en.wikipedia "As Sayl al Kabir"): Qarn al-Manazil at As-Sayl al-Kabir, the miqat for people of Najd,
 *   also used by people coming from the UAE. Nusuk (en.wikipedia): Ministry of Hajj and Umrah platform, Umrah permits.
 */

export const XDJ_PATH = "/routes/dubai-to-jeddah";
export const XDJ_REVIEWED = "2026-12-11";

export const XDJ_PHOTOS = {
  hero: DUBAI_PHOTOS.downtownAerial,
  marina: DUBAI_PHOTOS.marina,
  dxb: DUBAI_PHOTOS.dxb,
  jumeirah: DUBAI_PHOTOS.jumeirah,
  road: DUBAI_PHOTOS.road,
  desert: DUBAI_PHOTOS.desert,
  riyadh: RIYADH_PHOTOS.skyline,
  miqat: MP.qarnManazil,
  courtyard: MP.courtyard,
  abraj: MP.abraj,
  balad: MP.alBalad,
  corniche: MP.jeddahCorniche,
  kaia: JED_PHOTOS.aerial,
};
type Pk = keyof typeof XDJ_PHOTOS;

export const XDJ = {
  h1: "Dubai to Jeddah by Private Car",
  kicker: "Dubai → Jeddah or Makkah · same car all the way",
  summary:
    "A private car from Dubai to Jeddah: about 2,007 km from Downtown Dubai, roughly 21 hours of driving plus stops and the Al Ghuwaifat–Al Batha border, done as one long day. A GMC Yukon for up to 7 passengers costs from SAR 8,000 one way for the whole car, the same car and driver all the way. We can drop you at your hotel in Makkah at the same starting price, and the driver stops at the miqat if you're going for Umrah.",
  intro:
    "From your door in Dubai to Jeddah, or straight to your hotel in Makkah, in one car. Going for Umrah? Tell us, and the driver stops at the miqat on the way.",
  price: { label: "From", value: "SAR 8,000", note: "GMC Yukon · whole car · one way" },
  facts: [
    { k: "Road", v: "≈2,007 km" },
    { k: "Driving", v: "≈21 h + stops" },
    { k: "Border", v: "Al Ghuwaifat → Al Batha" },
    { k: "Clock", v: "back 1 hour" },
  ],
  formTitle: "Get your Dubai to Jeddah price",
  pickups: {
    heading: "Pickup anywhere in Dubai",
    intro: "Road distance to central Jeddah. Sharjah and the other emirates on request.",
    items: [
      { name: "Dubai Marina and JBR", km: "≈1,987 km", photo: "marina" as Pk },
      { name: "Downtown and Business Bay", km: "≈2,007 km", photo: "hero" as Pk },
      { name: "Dubai International Airport (DXB)", km: "≈2,021 km", photo: "dxb" as Pk },
      { name: "Jumeirah and the Palm", km: "≈1,992–1,996 km", photo: "jumeirah" as Pk },
    ],
    more: "Deira about 2,016 km · Sharjah about 2,029 km",
  },
  countdown: {
    heading: "Counting down to Jeddah",
    intro: "This direction usually runs north via Al-Ahsa rather than Haradh. Kilometres left to central Jeddah:",
    items: [
      { left: "2,007", title: "Dubai", text: "Pickup at your door." },
      { left: "≈1,867", title: "Abu Dhabi", text: "West on the E11 round the capital." },
      { left: "≈1,543", title: "Al Ghuwaifat → Al Batha", text: "UAE exit, then Saudi entry. Clocks go back one hour." },
      { left: "≈1,278", title: "Al-Ahsa", text: "The oasis city of Hofuf: a good long stop." },
      { left: "≈957", title: "Riyadh", text: "West on Highway 40 past the capital." },
      { left: "≈362", title: "Al Muwayh", text: "Over the Hejaz plateau." },
      { left: "≈166", title: "Qarn al-Manazil (As-Sayl al-Kabir)", text: "The miqat. The driver stops if you ask." },
      { left: "≈83", title: "Makkah", text: "Your hotel, if Makkah is your stop." },
      { left: "0", title: "Jeddah", text: "Your address, hotel or the airport." },
    ],
  },
  umrah: {
    heading: "Going for Umrah?",
    intro: "Many people drive from Dubai to Makkah to perform Umrah. Here's how the car fits around it.",
    items: [
      { title: "The miqat on the way", text: "The road passes Qarn al-Manazil at As-Sayl al-Kabir, about 83 km before Makkah. Tell us and the driver stops so you can enter ihram there." },
      { title: "Straight to your hotel", text: "We drop you at your hotel in Makkah at the same starting price as Jeddah." },
      { title: "Your permit", text: "Umrah permits are issued through Nusuk, the Ministry of Hajj and Umrah's platform. Book yours before you travel." },
    ],
    source: { href: "https://www.nusuk.sa", label: "Nusuk (Umrah permits)" },
  },
  border: {
    heading: "Entering Saudi Arabia",
    intro: "About 464 km from Dubai you leave the UAE at Al Ghuwaifat and enter Saudi Arabia at Al Batha. You stay with the car; your driver handles its papers and inspection.",
    items: [
      "A valid passport for every traveller, children included",
      "A Saudi visa if your nationality needs one",
      "Saudi residents: a valid Iqama and re-entry visa",
      "Anything you need to declare at Saudi customs",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visa platform)" },
      { href: "https://zatca.gov.sa", label: "Saudi customs (ZATCA)" },
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE exit and entry)" },
    ],
    note: "Entry decisions belong to the UAE and Saudi authorities. We don't promise a crossing time.",
  },
  included: {
    heading: "What the SAR 8,000 covers",
    items: ["The GMC Yukon for up to 7, for your group alone", "The same car and driver from Dubai to Jeddah", "Fuel and road tolls", "The car's UAE insurance and permits", "Border help with the car's papers and inspection", "Help with your luggage"],
    others: "Want a sedan, a Hyundai Staria, a Toyota HiAce or a Mercedes S-Class instead? Ask on WhatsApp and we'll send the price.",
  },
  arrive: {
    heading: "Arriving in Jeddah or Makkah",
    intro: "Road distance from Downtown Dubai.",
    items: [
      { name: "Al-Balad, Jeddah", km: "≈1,999 km", text: "The old town and the hotels around it.", photo: "balad" as Pk },
      { name: "The Corniche, Jeddah", km: "≈2,019 km", text: "Seafront hotels and homes in the north.", photo: "corniche" as Pk },
      { name: "King Abdulaziz International Airport", km: "≈2,017 km", text: "For a flight onward from Jeddah.", photo: "kaia" as Pk },
      { name: "Your hotel in Makkah", km: "≈1,924 km", text: "Around the Haram; same starting price as Jeddah.", photo: "abraj" as Pk },
    ],
  },
  related:
    "Heading back later? [Jeddah to Dubai](/routes/jeddah-to-dubai) is the return trip and explains the day hour by hour. Only going to the capital? [Dubai to Riyadh](/routes/dubai-to-riyadh) is half the distance, and [Dubai to Dammam](/routes/dubai-to-dammam) reaches the Eastern Province. Once you're in the Hejaz, there's [Jeddah to Makkah](/routes/jeddah-to-makkah), [Makkah taxi](/taxi-service/makkah) and our [Umrah taxi service](/umrah-taxi-service). For the crossing itself, read our [UAE border guide](/border-transfers/uae-border).",
  steps: [
    { title: "Send the trip", text: "Your Dubai pickup, Jeddah or Makkah address, date, passengers and bags." },
    { title: "Tell us about Umrah", text: "If you want to stop at the miqat, say so when you book." },
    { title: "Get the price", text: "From SAR 8,000 for the GMC Yukon; other cars on request." },
    { title: "Travel", text: "Same car to your door. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Dubai to Jeddah Car", text: "Send your Dubai pickup, Jeddah or Makkah address, date, passengers, bags and whether you're going for Umrah. We reply with your car and price." },
};

export const XDJ_FAQS: Faq[] = [
  { question: "How much is a private car from Dubai to Jeddah?", answer: "From SAR 8,000 one way for a GMC Yukon (up to 7 passengers), for the whole car. Other vehicles are priced on request." },
  { question: "How far is Jeddah from Dubai by road?", answer: "About 2,007 km from Downtown Dubai to central Jeddah, roughly 21 hours of driving before stops and the border." },
  { question: "Can you take me straight to my hotel in Makkah?", answer: "Yes, at the same starting price as Jeddah. Makkah is about 1,924 km from Downtown Dubai." },
  { question: "Where is the miqat on the road from Dubai?", answer: "At Qarn al-Manazil in As-Sayl al-Kabir, about 83 km before Makkah. Tell us when you book and the driver stops there for you to enter ihram." },
  { question: "Which border do you cross into Saudi Arabia?", answer: "Al Ghuwaifat on the UAE side and Al Batha on the Saudi side, about 464 km from Dubai." },
  { question: "Does the time change on the way?", answer: "Yes. Saudi Arabia is one hour behind the UAE, so you gain an hour at the border." },
  { question: "Which way does the car go?", answer: "West on the E11 past Abu Dhabi to the border, north to Al-Ahsa, west on Highway 40 through Riyadh and over the Hejaz to Makkah and Jeddah." },
  { question: "Can you collect me in Sharjah?", answer: "Yes, on request. Sharjah is about 2,029 km from central Jeddah. Send us the address." },
];

export const XDJ_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dubai to Jeddah. Pickup, drop-off (Jeddah / Makkah), date and passengers:",
  waUmrah: "Hello! I'm going from Dubai to Makkah for Umrah and would like a price. Date and passengers:",
  waOthers: "Ask for another car",
  waUmrahLabel: "Plan my Umrah trip on WhatsApp",
  waLabel: "Prefer WhatsApp?",
  k: { pickups: "Pickup", countdown: "The road", umrah: "Umrah", border: "The border", included: "Included", arrive: "Arrival", related: "Related trips", booking: "Booking", faq: "Questions" },
  left: "km to Jeddah",
  stepsTitle: "Book in four steps",
  faqTitle: "Dubai to Jeddah questions",
  relatedTitle: "Other trips you might need",
  form: { serviceType: "Cross-border Transfer", route: "Dubai to Jeddah", pickup: "Dubai", dropoff: "Jeddah", message: "Your Dubai address, Jeddah or Makkah address, Umrah (miqat stop?), passengers, bags" },
};

export const XDJ_UI_AR: typeof XDJ_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من دبي إلى جدة. مكان الاستلام والوصول (جدة / مكة) والتاريخ وعدد الركاب:",
  waUmrah: "مرحبًا، سأسافر من دبي إلى مكة لأداء العمرة وأرغب في معرفة السعر. التاريخ وعدد الركاب:",
  waOthers: "اسأل عن سيارة أخرى",
  waUmrahLabel: "خطّط لرحلة العمرة عبر واتساب",
  waLabel: "تفضّل واتساب؟",
  k: { pickups: "الاستلام", countdown: "الطريق", umrah: "العمرة", border: "الحدود", included: "يشمل السعر", arrive: "الوصول", related: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  left: "كم حتى جدة",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من دبي إلى جدة",
  relatedTitle: "رحلات أخرى قد تحتاجها",
  form: { serviceType: "نقل عبر الحدود", route: "Dubai to Jeddah", pickup: "Dubai", dropoff: "Jeddah", message: "عنوانك في دبي، العنوان في جدة أو مكة، العمرة (التوقف في الميقات؟)، عدد الركاب، الحقائب" },
};

export const XDJ_PHOTOS_AR: typeof XDJ_PHOTOS = {
  hero: { ...XDJ_PHOTOS.hero, alt: "وسط دبي وبرج خليفة من الجو", caption: "وسط دبي وبرج خليفة" },
  marina: { ...XDJ_PHOTOS.marina, alt: "أبراج دبي مارينا على القناة المائية", caption: "دبي مارينا" },
  dxb: { ...XDJ_PHOTOS.dxb, alt: "ممر المبنى 3 في مطار دبي الدولي", caption: "المبنى 3، مطار دبي الدولي (DXB)" },
  jumeirah: { ...XDJ_PHOTOS.jumeirah, alt: "جميرا ليلًا وبرج العرب في الأفق", caption: "جميرا وبرج العرب" },
  road: { ...XDJ_PHOTOS.road, alt: "حركة السيارات على شارع الشيخ زايد في دبي", caption: "على الطريق خارج دبي" },
  desert: { ...XDJ_PHOTOS.desert, alt: "كثبان الربع الخالي عند الغروب", caption: "الصحراء بعد منفذ البطحاء" },
  riyadh: { ...XDJ_PHOTOS.riyadh, alt: "أفق الرياض عند الغروب مع برج المملكة", caption: "الرياض في منتصف الطريق" },
  miqat: { ...XDJ_PHOTOS.miqat, alt: "مئذنة مسجد الميقات وساحته في قرن المنازل والحجاج بملابس الإحرام البيضاء", caption: "مسجد الميقات في قرن المنازل (السيل الكبير)" },
  courtyard: { ...XDJ_PHOTOS.courtyard, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  abraj: { ...XDJ_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام", caption: "أبراج البيت، مكة المكرمة" },
  balad: { ...XDJ_PHOTOS.balad, alt: "بوابة مرممة من الحجر المرجاني بأبراج دائرية في جدة التاريخية", caption: "البلد، جدة التاريخية" },
  corniche: { ...XDJ_PHOTOS.corniche, alt: "ممشى كورنيش جدة بأعمدة الإنارة والأبراج بجانب البحر الأحمر", caption: "كورنيش جدة" },
  kaia: { ...XDJ_PHOTOS.kaia, alt: "مطار الملك عبدالعزيز الدولي من نافذة طائرة", caption: "مطار الملك عبدالعزيز الدولي" },
};

export const XDJ_AR: typeof XDJ = {
  h1: "من دبي إلى جدة بسيارة خاصة",
  kicker: "دبي ← جدة أو مكة · السيارة نفسها طوال الطريق",
  summary:
    "سيارة خاصة من دبي إلى جدة: نحو 2,007 كم من وسط دبي، وقرابة 21 ساعة من القيادة إضافة إلى التوقفات ومنفذ الغويفات ـ البطحاء، في يوم واحد طويل. يبدأ سعر GMC Yukon (حتى 7 ركاب) من 8,000 ريال في اتجاه واحد للسيارة كاملة، بالسيارة والسائق أنفسهما طوال الطريق. نوصلك إلى فندقك في مكة بالسعر المبدئي نفسه، ويتوقف السائق عند الميقات إن كنت ذاهبًا للعمرة.",
  intro:
    "من بابك في دبي إلى جدة، أو مباشرة إلى فندقك في مكة، بسيارة واحدة. ذاهب للعمرة؟ أخبرنا ويتوقف السائق عند الميقات في الطريق.",
  price: { label: "يبدأ من", value: "8,000 ريال", note: "GMC Yukon · للسيارة كاملة · اتجاه واحد" },
  facts: [
    { k: "الطريق", v: "نحو 2,007 كم" },
    { k: "القيادة", v: "نحو 21 ساعة + التوقفات" },
    { k: "المنفذ", v: "الغويفات ← البطحاء" },
    { k: "الساعة", v: "ترجع ساعة" },
  ],
  formTitle: "اطلب سعر رحلتك من دبي إلى جدة",
  pickups: {
    heading: "نستلمك من أي مكان في دبي",
    intro: "المسافة بالطريق إلى وسط جدة. الشارقة والإمارات الأخرى عند الطلب.",
    items: [
      { name: "دبي مارينا وجي بي آر", km: "نحو 1,987 كم", photo: "marina" as Pk },
      { name: "وسط دبي والخليج التجاري", km: "نحو 2,007 كم", photo: "hero" as Pk },
      { name: "مطار دبي الدولي (DXB)", km: "نحو 2,021 كم", photo: "dxb" as Pk },
      { name: "جميرا والنخلة", km: "نحو 1,992 إلى 1,996 كم", photo: "jumeirah" as Pk },
    ],
    more: "ديرة نحو 2,016 كم · الشارقة نحو 2,029 كم",
  },
  countdown: {
    heading: "العدّ التنازلي حتى جدة",
    intro: "في هذا الاتجاه يمر الطريق عادة شمالًا عبر الأحساء بدلًا من حرض. الكيلومترات المتبقية حتى وسط جدة:",
    items: [
      { left: "2,007", title: "دبي", text: "الاستلام من بابك." },
      { left: "≈1,867", title: "أبوظبي", text: "غربًا على الطريق E11 حول العاصمة." },
      { left: "≈1,543", title: "الغويفات ← البطحاء", text: "الخروج من الإمارات ثم الدخول إلى السعودية. ترجع الساعة ساعة واحدة." },
      { left: "≈1,278", title: "الأحساء", text: "واحة الهفوف: مكان مناسب لاستراحة طويلة." },
      { left: "≈957", title: "الرياض", text: "غربًا على الطريق 40 مرورًا بالعاصمة." },
      { left: "≈362", title: "المويه", text: "عبر هضبة الحجاز." },
      { left: "≈166", title: "قرن المنازل (السيل الكبير)", text: "الميقات. يتوقف السائق إن طلبت." },
      { left: "≈83", title: "مكة المكرمة", text: "فندقك إن كانت مكة وجهتك." },
      { left: "0", title: "جدة", text: "عنوانك أو فندقك أو المطار." },
    ],
  },
  umrah: {
    heading: "ذاهب للعمرة؟",
    intro: "يسافر كثيرون من دبي إلى مكة بالسيارة لأداء العمرة. هكذا تتناسب الرحلة مع ذلك.",
    items: [
      { title: "الميقات في الطريق", text: "يمر الطريق بقرن المنازل في السيل الكبير، قبل مكة بنحو 83 كم. أخبرنا ويتوقف السائق لتُحرم من هناك." },
      { title: "مباشرة إلى فندقك", text: "نوصلك إلى فندقك في مكة بالسعر المبدئي نفسه من جدة." },
      { title: "تصريحك", text: "تصدر تصاريح العمرة عبر منصة نسك التابعة لوزارة الحج والعمرة. احجز تصريحك قبل السفر." },
    ],
    source: { href: "https://www.nusuk.sa", label: "نسك (تصاريح العمرة)" },
  },
  border: {
    heading: "الدخول إلى السعودية",
    intro: "على بعد نحو 464 كم من دبي تغادر الإمارات من الغويفات وتدخل السعودية من البطحاء. تبقى مع السيارة، ويتولى السائق أوراقها وتفتيشها.",
    items: [
      "جواز سفر ساري لكل مسافر بمن فيهم الأطفال",
      "تأشيرة السعودية إذا كانت جنسيتك تحتاجها",
      "المقيمون في السعودية: إقامة سارية وتأشيرة عودة",
      "أي شيء يجب التصريح عنه في الجمارك السعودية",
    ],
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية" },
      { href: "https://zatca.gov.sa", label: "الجمارك السعودية (زاتكا)" },
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية (الخروج من الإمارات)" },
    ],
    note: "قرارات الدخول بيد السلطات الإماراتية والسعودية. لا نعد بمدة محددة للعبور.",
  },
  included: {
    heading: "ما تشمله 8,000 ريال",
    items: ["سيارة GMC Yukon حتى 7 ركاب لمجموعتك وحدها", "السيارة والسائق أنفسهما من دبي إلى جدة", "الوقود ورسوم الطرق", "تأمين السيارة وتصاريحها في الإمارات", "المساعدة عند الحدود في أوراق السيارة وتفتيشها", "المساعدة في حمل الأمتعة"],
    others: "تريد سيدان أو هيونداي ستاريا أو تويوتا هايس أو مرسيدس الفئة S بدلًا من ذلك؟ اسأل عبر واتساب ونرسل لك السعر.",
  },
  arrive: {
    heading: "الوصول إلى جدة أو مكة",
    intro: "المسافة بالطريق من وسط دبي.",
    items: [
      { name: "البلد، جدة", km: "نحو 1,999 كم", text: "جدة التاريخية والفنادق حولها.", photo: "balad" as Pk },
      { name: "الكورنيش، جدة", km: "نحو 2,019 كم", text: "فنادق ومنازل على البحر في شمال المدينة.", photo: "corniche" as Pk },
      { name: "مطار الملك عبدالعزيز الدولي", km: "نحو 2,017 كم", text: "لرحلة جوية تالية من جدة.", photo: "kaia" as Pk },
      { name: "فندقك في مكة", km: "نحو 1,924 كم", text: "حول الحرم؛ بالسعر المبدئي نفسه من جدة.", photo: "abraj" as Pk },
    ],
  },
  related:
    "ستعود لاحقًا؟ رحلة [من جدة إلى دبي](/routes/jeddah-to-dubai) هي رحلة العودة وتشرح اليوم ساعة بساعة. تريد الوصول إلى العاصمة فقط؟ رحلة [من دبي إلى الرياض](/routes/dubai-to-riyadh) نصف المسافة، ورحلة [من دبي إلى الدمام](/routes/dubai-to-dammam) تصل إلى المنطقة الشرقية. وبعد وصولك إلى الحجاز هناك رحلة [من جدة إلى مكة](/routes/jeddah-to-makkah) و[تاكسي مكة](/taxi-service/makkah) و[خدمة تاكسي العمرة](/umrah-taxi-service). وللعبور نفسه اقرأ [دليل الحدود الإماراتية](/border-transfers/uae-border).",
  steps: [
    { title: "أرسل الرحلة", text: "مكان الاستلام في دبي، والعنوان في جدة أو مكة، والتاريخ، وعدد الركاب والحقائب." },
    { title: "أخبرنا عن العمرة", text: "إن أردت التوقف عند الميقات فاذكر ذلك عند الحجز." },
    { title: "احصل على السعر", text: "ابتداءً من 8,000 ريال لسيارة GMC Yukon، وسيارات أخرى عند الطلب." },
    { title: "سافر", text: "السيارة نفسها حتى بابك. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد للأطفال. أخبرنا بعددها وأعمار الأطفال لنتأكد من توفرها.",
  cta: { heading: "احجز سيارتك من دبي إلى جدة", text: "أرسل مكان الاستلام في دبي، والعنوان في جدة أو مكة، والتاريخ، وعدد الركاب والحقائب، وهل أنت ذاهب للعمرة، ونرد عليك بالسيارة والسعر." },
};

export const XDJ_FAQS_AR: Faq[] = [
  { question: "كم سعر السيارة الخاصة من دبي إلى جدة؟", answer: "يبدأ من 8,000 ريال في اتجاه واحد لسيارة GMC Yukon (حتى 7 ركاب) للسيارة كاملة. أسعار السيارات الأخرى عند الطلب." },
  { question: "كم المسافة بين دبي وجدة بالسيارة؟", answer: "نحو 2,007 كم من وسط دبي إلى وسط جدة، وقرابة 21 ساعة من القيادة قبل التوقفات والحدود." },
  { question: "هل توصلونني مباشرة إلى فندقي في مكة؟", answer: "نعم، بالسعر المبدئي نفسه من جدة. تبعد مكة نحو 1,924 كم عن وسط دبي." },
  { question: "أين الميقات على الطريق من دبي؟", answer: "في قرن المنازل بالسيل الكبير، قبل مكة بنحو 83 كم. أخبرنا عند الحجز ويتوقف السائق هناك لتُحرم." },
  { question: "من أي منفذ تدخلون السعودية؟", answer: "الغويفات على الجانب الإماراتي والبطحاء على الجانب السعودي، على بعد نحو 464 كم من دبي." },
  { question: "هل يتغير التوقيت في الطريق؟", answer: "نعم. توقيت السعودية متأخر ساعة عن الإمارات، فتكسب ساعة عند الحدود." },
  { question: "ما الطريق الذي تسلكه السيارة؟", answer: "غربًا على الطريق E11 مرورًا بأبوظبي إلى الحدود، ثم شمالًا إلى الأحساء، ثم غربًا على الطريق 40 عبر الرياض وهضبة الحجاز إلى مكة وجدة." },
  { question: "هل تستلمونني من الشارقة؟", answer: "نعم، عند الطلب. تبعد الشارقة نحو 2,029 كم عن وسط جدة. أرسل لنا العنوان." },
];
