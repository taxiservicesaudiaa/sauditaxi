import type { Faq } from "@/data/faqs";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { UAE_PHOTO } from "@/data/uae-border-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";
import { DMB_PHOTOS } from "@/data/dammam-airport-to-bahrain-route";
import { KHOBAR_PHOTOS } from "@/data/khobar-city-page";

/**
 * /routes/dubai-to-dammam and its Arabic page — copy for components/routes/DubaiDammamRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: leaving Dubai for the Eastern Province — pickups across Dubai, the day
 * hour by hour, entering Saudi Arabia at Al Batha (documents, customs), the clock going back an hour, and
 * arrival points in Dammam, Khobar, Dhahran and the airport. The forward page (data/dammam-to-dubai-route.ts)
 * covers the split of the route, the pre-trip checklist and Dubai drop-offs; FAQs do not repeat.
 *
 * OWNER-CONFIRMED: same as Riyadh–Dubai (10 Dec 2026; see data/riyadh-to-dubai-route.ts): same car and driver
 *   from Dubai into the Eastern Province; fuel, tolls, the vehicle's UAE insurance and permits, help with the
 *   car's papers and inspection, luggage help; 24/7; stops on request; no overnight stays; Arabic and Urdu.
 *   Price (owner price list): GMC Yukon from 4,500 SAR, one way, whole car (owner priced this direction higher
 *   than Dammam → Dubai's 4,000); other vehicles on request.
 * Routing (OSRM, 10 Dec 2026) from Downtown Dubai (25.1972, 55.2744): Dhahran (Saudi Aramco) 797.3 km ·
 *   Al Khobar Corniche 803.7 km · central Dammam 805.7 km 476 min · Dammam Corniche 805.9 km ·
 *   King Fahd International Airport 822.9 km · Jubail 873.1 km. Dubai pickup distances are the reverse of
 *   the measured Dammam → Dubai figures (≈). Timeline: km from Downtown Dubai along the same line
 *   (Jebel Ali ≈31, Abu Dhabi/Mussafah ≈134, Ruwais ≈327, Al Ghuwaifat ≈454, Al Batha ≈456, Salwa junction
 *   ≈574, Dammam ≈806); hours are proportional to the OSRM driving time, rounded, border time excluded.
 * Saudi entry: visas via ksavisa.sa; customs ZATCA; residents need a valid Iqama and re-entry visa.
 */

export const X2D_PATH = "/routes/dubai-to-dammam";
export const X2D_REVIEWED = "2026-12-10";

export const X2D_PHOTOS = {
  hero: DUBAI_PHOTOS.jumeirah,
  road: DUBAI_PHOTOS.road,
  desert: UAE_PHOTO,
  dammam: D2B_PHOTOS.hero,
  khobar: KHOBAR_PHOTOS.waterTower,
  dhahran: KHOBAR_PHOTOS.ithra,
  airport: DMB_PHOTOS.hero,
};
type Pk = keyof typeof X2D_PHOTOS;

export const X2D = {
  h1: "Dubai to Dammam Private Transfer",
  kicker: "Dubai → Dammam · back to the Eastern Province",
  summary:
    "A private car from anywhere in Dubai to Dammam, Al Khobar or Dhahran with the same driver all the way: about 806 km from Downtown Dubai to central Dammam, roughly 8 hours of driving plus the border. GMC Yukon from 4,500 SAR for the whole car, with fuel, tolls and the car's UAE insurance included.",
  intro: "Leaving Dubai for the Gulf coast of Saudi Arabia? We collect you from your hotel or home in Dubai and drive you through Abu Dhabi, across Al Ghuwaifat and Al Batha, to your door in the Eastern Province.",
  stats: [
    { k: "≈806 km", v: "Downtown Dubai → Dammam" },
    { k: "about 8 h", v: "of driving + border" },
    { k: "4,500 SAR", v: "GMC Yukon, from" },
  ],
  formTitle: "Get your Dubai to Dammam price",
  pickups: {
    heading: "We collect you anywhere in Dubai",
    intro: "Approximate road distance to central Dammam.",
    items: [
      { name: "Al Maktoum Airport (DWC)", km: "≈779 km" },
      { name: "Dubai Marina & JBR", km: "≈782 km" },
      { name: "Palm Jumeirah", km: "≈789 km" },
      { name: "Business Bay", km: "≈800 km" },
      { name: "Downtown Dubai", km: "≈806 km" },
      { name: "Deira", km: "≈812 km" },
      { name: "DXB, after a flight", km: "≈816 km" },
    ],
  },
  timeline: {
    heading: "The day, hour by hour",
    intro: "Leaving Downtown Dubai. Hours are driving time only; add your time at the border.",
    items: [
      { at: "0:00", km: "0 km", title: "Leave Dubai", text: "Onto Sheikh Zayed Road heading south-west." },
      { at: "≈0:20", km: "≈31 km", title: "Jebel Ali", text: "The last of Dubai." },
      { at: "≈1:20", km: "≈134 km", title: "Abu Dhabi", text: "The E11 skirts the capital." },
      { at: "≈3:10", km: "≈327 km", title: "Ruwais", text: "A good place for a break before the border." },
      { at: "≈4:25", km: "≈454 km", title: "Al Ghuwaifat → Al Batha", text: "Leave the UAE, enter Saudi Arabia. Your watch goes back an hour." },
      { at: "≈5:35", km: "≈574 km", title: "Salwa junction", text: "North through the Eastern Province." },
      { at: "≈7:50", km: "≈806 km", title: "Dammam", text: "Or Khobar, Dhahran or the airport." },
    ],
  },
  entry: {
    heading: "Entering Saudi Arabia at Al Batha",
    intro: "UAE exit first at Al Ghuwaifat, then Saudi passport control and customs at Al Batha.",
    you: {
      title: "What you need",
      items: ["A valid passport for every traveller, children included", "A Saudi visa if your nationality needs one (check the KSA Visa platform)", "Saudi residents: a valid Iqama and re-entry visa", "Anything you must declare to Saudi customs"],
    },
    driver: {
      title: "What your driver handles",
      items: ["The car's registration and papers", "The vehicle inspection", "Showing you which queue to join", "Your luggage at the inspection"],
    },
    note: "We don't promise a crossing time: it changes with the day and the hour.",
    sources: [
      { href: "https://ksavisa.sa", label: "KSA Visa (Saudi visa platform)" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE exit and entry)" },
    ],
  },
  arrivals: {
    heading: "Where in the Eastern Province?",
    intro: "Road distance from Downtown Dubai.",
    items: [
      { name: "Dhahran", km: "≈797 km", note: "Saudi Aramco, KFUPM, Ithra", photo: "dhahran" as Pk },
      { name: "Al Khobar", km: "≈804 km", note: "The Corniche, Al Rakah, Thuqbah", photo: "khobar" as Pk },
      { name: "Dammam", km: "≈806 km", note: "City centre and the Corniche", photo: "dammam" as Pk },
      { name: "King Fahd International Airport", km: "≈823 km", note: "For an onward flight", photo: "airport" as Pk },
    ],
    more: "Going further? Jubail is about 873 km from Downtown Dubai.",
  },
  vehicles: {
    heading: "The car",
    main: { name: "GMC Yukon / Chevrolet Tahoe", price: "4,500", pax: "Up to 7 passengers", bags: "4–5 suitcases" },
    onRequestTitle: "Also available on request",
    onRequest: ["Sedan (Toyota Camry or similar)", "Toyota Fortuner", "Cadillac Escalade", "Hyundai Staria VIP", "Mercedes S-Class", "Mercedes Sprinter for groups"],
  },
  included: {
    heading: "What's included",
    yes: ["The private car and driver for the whole trip", "One driver across the border", "Fuel and road tolls", "The car's UAE insurance and permits", "Help with the car's papers and inspection", "Help with your luggage"],
    noTitle: "Not included",
    no: ["Passports, visas and any immigration fees", "Meals and drinks", "Detours or long waits not agreed when you booked"],
  },
  related: "Heading to Riyadh instead? [Dubai to Riyadh](/routes/dubai-to-riyadh) is about 1,000 km. Going the other way later? [Dammam to Dubai](/routes/dammam-to-dubai) starts from 4,000 SAR. Staying in the east? Our [Dammam taxi service](/taxi-service/dammam) and [Khobar taxi service](/taxi-service/khobar) cover local trips, and [Dammam Airport transfers](/airport-transfer/dammam-airport) cover flights.",
  steps: [
    { title: "Send the trip", text: "Dubai pickup, Eastern Province address, date, passengers and bags." },
    { title: "Get the price", text: "We reply with the car and the price, GMC Yukon from 4,500 SAR." },
    { title: "Confirm", text: "Check the details and the pickup time." },
    { title: "Travel", text: "One driver from Dubai to your door. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Dubai to Dammam Car", text: "Send your Dubai pickup, your address in Dammam, Khobar or Dhahran, the date and number of passengers. We reply with your price." },
};

export const X2D_FAQS: Faq[] = [
  { question: "How much is a taxi from Dubai to Dammam?", answer: "A private GMC Yukon or Chevrolet Tahoe from Dubai to Dammam starts from 4,500 SAR, one way for the whole car, with fuel, tolls and the car's UAE insurance included. Other cars are available on request." },
  { question: "How long is the drive from Dubai to Dammam?", answer: "About 8 hours of driving for roughly 806 km from Downtown Dubai to central Dammam, plus time at the border. You gain an hour on the clock when you enter Saudi Arabia." },
  { question: "Can you pick me up at Dubai airport?", answer: "Yes. DXB is about 816 km from central Dammam and Al Maktoum Airport (DWC) about 779 km." },
  { question: "What do I need to enter Saudi Arabia?", answer: "A valid passport and a Saudi visa if your nationality needs one; check the KSA Visa platform. Saudi residents need a valid Iqama and re-entry visa." },
  { question: "Can you drop me in Al Khobar or Dhahran?", answer: "Yes. Dhahran is about 797 km and Al Khobar about 804 km from Downtown Dubai." },
  { question: "Can I go straight to King Fahd International Airport?", answer: "Yes. It's about 823 km from Downtown Dubai. Leave a generous margin for the border before your flight." },
  { question: "Where is the best place to stop?", answer: "Ruwais, about 3 hours from Dubai, is a good break before the border. The driver stops wherever you ask; we don't provide overnight stays." },
  { question: "Is the price the same as Dammam to Dubai?", answer: "No. Dubai to Dammam starts from 4,500 SAR and Dammam to Dubai from 4,000 SAR for a GMC Yukon." },
];

export const X2D_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dubai to Dammam.",
  waLabel: "Prefer WhatsApp?",
  k: { pickups: "Pickup", timeline: "The day", entry: "The border", arrivals: "Arrival", car: "Vehicle", incl: "Price", more: "Related", booking: "Booking", faq: "Questions" },
  from: "from",
  sar: "SAR",
  stepsTitle: "Book in four steps",
  faqTitle: "Dubai to Dammam questions",
  askCar: "Ask about another car",
  form: { serviceType: "Cross-border Transfer", route: "Dubai to Dammam", pickup: "Dubai", dropoff: "Dammam", message: "Your Dubai address, Eastern Province address, bags, child seats" },
};

export const X2D_UI_AR: typeof X2D_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من دبي إلى الدمام.",
  waLabel: "تفضّل واتساب؟",
  k: { pickups: "الاستلام", timeline: "اليوم", entry: "الحدود", arrivals: "الوصول", car: "السيارة", incl: "السعر", more: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  from: "يبدأ من",
  sar: "ريال",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من دبي إلى الدمام",
  askCar: "اسأل عن سيارة أخرى",
  form: { serviceType: "نقل عبر الحدود", route: "Dubai to Dammam", pickup: "Dubai", dropoff: "Dammam", message: "عنوانك في دبي، العنوان في المنطقة الشرقية، الحقائب، مقاعد الأطفال" },
};

export const X2D_PHOTOS_AR: typeof X2D_PHOTOS = {
  hero: { ...X2D_PHOTOS.hero, alt: "جميرا ليلًا وبرج العرب في الخلفية", caption: "جميرا وبرج العرب" },
  road: { ...X2D_PHOTOS.road, alt: "حركة السير على شارع الشيخ زايد في دبي", caption: "على الطريق خارج دبي" },
  desert: { ...X2D_PHOTOS.desert, alt: "كثبان رملية عند الغروب", caption: "الصحراء عند الغروب" },
  dammam: { ...X2D_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام", caption: "جزيرة المرجان، الدمام" },
  khobar: { ...X2D_PHOTOS.khobar, alt: "برج المياه على كورنيش الخبر", caption: "برج المياه، الخبر" },
  dhahran: { ...X2D_PHOTOS.dhahran, alt: "نوافير مركز إثراء في الظهران", caption: "إثراء، الظهران" },
  airport: { ...X2D_PHOTOS.airport, alt: "مبنى الركاب في مطار الملك فهد الدولي بالدمام", caption: "مطار الملك فهد الدولي" },
};

export const X2D_AR: typeof X2D = {
  h1: "نقل خاص من دبي إلى الدمام",
  kicker: "دبي ← الدمام · العودة إلى المنطقة الشرقية",
  summary:
    "سيارة خاصة من أي مكان في دبي إلى الدمام أو الخبر أو الظهران مع السائق نفسه طوال الطريق: نحو 806 كم من وسط دبي إلى وسط الدمام، وقرابة 8 ساعات من القيادة إضافة إلى الحدود. جي إم سي يوكن يبدأ من 4,500 ريال للسيارة كاملة، شاملًا الوقود والرسوم وتأمين السيارة في الإمارات.",
  intro: "مغادر دبي إلى ساحل الخليج في السعودية؟ نستلمك من فندقك أو منزلك في دبي، ونقطع بك أبوظبي، ونعبر الغويفات والبطحاء، حتى بابك في المنطقة الشرقية.",
  stats: [
    { k: "نحو 806 كم", v: "من وسط دبي إلى الدمام" },
    { k: "نحو 8 ساعات", v: "قيادة + الحدود" },
    { k: "4,500 ريال", v: "جي إم سي يوكن، يبدأ من" },
  ],
  formTitle: "اطلب سعر رحلتك من دبي إلى الدمام",
  pickups: {
    heading: "نستلمك من أي مكان في دبي",
    intro: "المسافة التقريبية بالطريق إلى وسط الدمام.",
    items: [
      { name: "مطار آل مكتوم (DWC)", km: "نحو 779 كم" },
      { name: "دبي مارينا وجي بي آر", km: "نحو 782 كم" },
      { name: "نخلة جميرا", km: "نحو 789 كم" },
      { name: "الخليج التجاري", km: "نحو 800 كم" },
      { name: "وسط دبي", km: "نحو 806 كم" },
      { name: "ديرة", km: "نحو 812 كم" },
      { name: "مطار دبي، بعد رحلتك", km: "نحو 816 كم" },
    ],
  },
  timeline: {
    heading: "اليوم ساعة بساعة",
    intro: "الانطلاق من وسط دبي. الساعات للقيادة فقط؛ أضف وقت الحدود.",
    items: [
      { at: "0:00", km: "0 كم", title: "مغادرة دبي", text: "على شارع الشيخ زايد باتجاه الجنوب الغربي." },
      { at: "≈0:20", km: "نحو 31 كم", title: "جبل علي", text: "آخر دبي." },
      { at: "≈1:20", km: "نحو 134 كم", title: "أبوظبي", text: "يمر الطريق E11 بمحاذاة العاصمة." },
      { at: "≈3:10", km: "نحو 327 كم", title: "الرويس", text: "مكان مناسب لاستراحة قبل الحدود." },
      { at: "≈4:25", km: "نحو 454 كم", title: "الغويفات ← البطحاء", text: "مغادرة الإمارات ودخول السعودية. تتأخر ساعتك ساعة واحدة." },
      { at: "≈5:35", km: "نحو 574 كم", title: "تقاطع سلوى", text: "شمالًا عبر المنطقة الشرقية." },
      { at: "≈7:50", km: "نحو 806 كم", title: "الدمام", text: "أو الخبر أو الظهران أو المطار." },
    ],
  },
  entry: {
    heading: "دخول السعودية من منفذ البطحاء",
    intro: "الخروج من الإمارات أولًا في الغويفات، ثم الجوازات والجمارك السعودية في البطحاء.",
    you: {
      title: "ما تحتاجه",
      items: ["جواز سفر ساري لكل مسافر بمن فيهم الأطفال", "تأشيرة السعودية إذا كانت جنسيتك تحتاجها (تحقق عبر منصة التأشيرات السعودية)", "المقيمون في السعودية: إقامة سارية وتأشيرة عودة", "أي شيء يلزم الإفصاح عنه للجمارك السعودية"],
    },
    driver: {
      title: "ما يتولاه سائقك",
      items: ["أوراق تسجيل السيارة", "تفتيش المركبة", "إرشادك إلى المسار الصحيح", "أمتعتك عند التفتيش"],
    },
    note: "لا نَعِد بوقت محدد للعبور: فهو يتغير حسب اليوم والساعة.",
    sources: [
      { href: "https://ksavisa.sa", label: "منصة التأشيرات السعودية" },
      { href: "https://zatca.gov.sa/en/", label: "هيئة الزكاة والضريبة والجمارك" },
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية" },
    ],
  },
  arrivals: {
    heading: "إلى أين في المنطقة الشرقية؟",
    intro: "المسافة بالطريق من وسط دبي.",
    items: [
      { name: "الظهران", km: "نحو 797 كم", note: "أرامكو السعودية، الجامعة، إثراء", photo: "dhahran" as Pk },
      { name: "الخبر", km: "نحو 804 كم", note: "الكورنيش، الراكة، الثقبة", photo: "khobar" as Pk },
      { name: "الدمام", km: "نحو 806 كم", note: "وسط المدينة والكورنيش", photo: "dammam" as Pk },
      { name: "مطار الملك فهد الدولي", km: "نحو 823 كم", note: "لرحلة طيران لاحقة", photo: "airport" as Pk },
    ],
    more: "ستذهب أبعد؟ تبعد الجبيل نحو 873 كم عن وسط دبي.",
  },
  vehicles: {
    heading: "السيارة",
    main: { name: "جي إم سي يوكن / شيفروليه تاهو", price: "4,500", pax: "حتى 7 ركاب", bags: "4 ـ 5 حقائب" },
    onRequestTitle: "متوفرة أيضًا عند الطلب",
    onRequest: ["سيدان (تويوتا كامري أو ما يماثلها)", "تويوتا فورتشنر", "كاديلاك إسكاليد", "هيونداي ستاريا VIP", "مرسيدس الفئة S", "مرسيدس سبرينتر للمجموعات"],
  },
  included: {
    heading: "ما يشمله السعر",
    yes: ["السيارة الخاصة والسائق طوال الرحلة", "سائق واحد عبر الحدود", "الوقود ورسوم الطرق", "تأمين السيارة وتصاريحها في الإمارات", "المساعدة في أوراق السيارة وتفتيشها", "المساعدة في حمل الأمتعة"],
    noTitle: "لا يشمل",
    no: ["الجوازات والتأشيرات وأي رسوم هجرة", "الوجبات والمشروبات", "التحويلات أو الانتظار الطويل غير المتفق عليه عند الحجز"],
  },
  related: "متجه إلى الرياض بدلًا من ذلك؟ رحلة [من دبي إلى الرياض](/routes/dubai-to-riyadh) نحو 1,000 كم. ستسافر في الاتجاه المعاكس لاحقًا؟ رحلة [من الدمام إلى دبي](/routes/dammam-to-dubai) تبدأ من 4,000 ريال. ستبقى في الشرقية؟ تغطي [خدمة التاكسي في الدمام](/taxi-service/dammam) و[خدمة التاكسي في الخبر](/taxi-service/khobar) التنقلات المحلية، و[النقل من مطار الدمام](/airport-transfer/dammam-airport) الرحلات الجوية.",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في دبي، والعنوان في المنطقة الشرقية، والتاريخ، وعدد الركاب والحقائب." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر، جي إم سي يوكن من 4,500 ريال." },
    { title: "أكّد الحجز", text: "راجع التفاصيل وموعد الاستلام." },
    { title: "انطلق", text: "سائق واحد من دبي إلى بابك. يتحدث سائقونا العربية والأوردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من دبي إلى الدمام", text: "أرسل مكان الاستلام في دبي وعنوانك في الدمام أو الخبر أو الظهران والتاريخ وعدد الركاب، ونرد عليك بالسعر." },
};

export const X2D_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من دبي إلى الدمام؟", answer: "يبدأ سعر جي إم سي يوكن أو شيفروليه تاهو الخاصة من دبي إلى الدمام من 4,500 ريال، للاتجاه الواحد وللسيارة كاملة، شاملًا الوقود والرسوم وتأمين السيارة في الإمارات. وتتوفر سيارات أخرى عند الطلب." },
  { question: "كم تستغرق القيادة من دبي إلى الدمام؟", answer: "نحو 8 ساعات من القيادة لمسافة تقارب 806 كم من وسط دبي إلى وسط الدمام، إضافة إلى وقت الحدود. وتكسب ساعة على الساعة عند دخول السعودية." },
  { question: "هل تستلمونني من مطار دبي؟", answer: "نعم. يبعد مطار دبي الدولي نحو 816 كم عن وسط الدمام، ومطار آل مكتوم نحو 779 كم." },
  { question: "ماذا أحتاج لدخول السعودية؟", answer: "جواز سفر ساري وتأشيرة السعودية إذا كانت جنسيتك تحتاجها؛ تحقق عبر منصة التأشيرات السعودية. ويحتاج المقيمون في السعودية إلى إقامة سارية وتأشيرة عودة." },
  { question: "هل توصلونني إلى الخبر أو الظهران؟", answer: "نعم. الظهران على بعد نحو 797 كم والخبر نحو 804 كم من وسط دبي." },
  { question: "هل يمكنني الذهاب مباشرة إلى مطار الملك فهد الدولي؟", answer: "نعم. يبعد نحو 823 كم عن وسط دبي. اترك هامشًا واسعًا للحدود قبل رحلتك." },
  { question: "أين أفضل مكان للتوقف؟", answer: "الرويس، على بعد نحو 3 ساعات من دبي، مكان مناسب لاستراحة قبل الحدود. يتوقف السائق حيث تطلب؛ ولا نوفر رحلات تتضمن المبيت." },
  { question: "هل السعر نفسه من الدمام إلى دبي؟", answer: "لا. من دبي إلى الدمام يبدأ من 4,500 ريال، ومن الدمام إلى دبي من 4,000 ريال لسيارة جي إم سي يوكن." },
];
