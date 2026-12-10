import type { Faq } from "@/data/faqs";
import { DUBAI_PHOTOS } from "@/data/riyadh-to-dubai-route";
import { UAE_PHOTO } from "@/data/uae-border-page";
import { D2B_PHOTOS } from "@/data/dammam-to-bahrain-route";

/**
 * /routes/dammam-to-dubai and its Arabic page — copy for components/routes/DammamDubaiRouteView.tsx
 * (rebuilt 10 Dec 2026). Angle: the Eastern Province's shorter road to Dubai — two countries in one car,
 * the border at the 345 km mark, the clock going forward an hour, a pre-trip checklist. The reverse page
 * (data/dubai-to-dammam-route.ts) covers Dubai pickups, the day hour by hour and entering Saudi Arabia.
 *
 * OWNER-CONFIRMED (10 Dec 2026: "same as Riyadh–Dubai"; see data/riyadh-to-dubai-route.ts, 4 Dec 2026):
 *   same car and driver from Dammam into Dubai; included: fuel and road tolls, the vehicle's UAE insurance and
 *   permits, help at the border with the car's papers and inspection, luggage help; 24/7, stops on request, no
 *   overnight stays; drivers speak Arabic and Urdu. Price (owner price list): GMC Yukon from 4,000 SAR, one way,
 *   whole car; other vehicles on request (owner, 10 Dec 2026).
 *   NOT published: border waiting times, guaranteed arrival times, passenger visa help, flight tracking, free waiting.
 * Routing (OSRM, 10 Dec 2026) from central Dammam (26.4344, 50.1033): Al Maktoum airport (DWC) 778.8 km 464 min ·
 *   Dubai Marina 782.1 km 456 min · Palm Jumeirah 788.8 km 462 min · Business Bay 799.5 km 468 min ·
 *   Downtown Dubai 801.0 km 469 min · Deira 812.0 km 479 min · DXB T3 816.0 km 484 min ·
 *   Abu Dhabi Corniche 709.7 km 420 min. Khobar Corniche → Downtown 799.2 km; King Fahd Intl Airport → Downtown
 *   817.7 km. Along the line: Salwa junction ≈227 km, Al Batha ≈345 km, Al Ghuwaifat ≈347 km, Ruwais ≈474 km,
 *   Abu Dhabi (Mussafah) ≈667 km, Jebel Ali ≈770 km. Roads: Routes 615 / 95 to Al Batha, then E11. The old page
 *   said ~850–870 km.
 * Time zones: Saudi Arabia UTC+3, UAE UTC+4. Border facts: data/uae-border-page.ts, data/riyadh-to-dubai-route.ts.
 */

export const D2X_PATH = "/routes/dammam-to-dubai";
export const D2X_REVIEWED = "2026-12-10";

export const D2X_PHOTOS = {
  hero: DUBAI_PHOTOS.sunrise,
  dammam: D2B_PHOTOS.hero,
  desert: UAE_PHOTO,
  mosque: DUBAI_PHOTOS.mosque,
  downtown: DUBAI_PHOTOS.downtownAerial,
  marina: DUBAI_PHOTOS.marina,
  businessBay: DUBAI_PHOTOS.businessBay,
  dxb: DUBAI_PHOTOS.dxb,
  creek: DUBAI_PHOTOS.creek,
};
type Pk = keyof typeof D2X_PHOTOS;

export const D2X = {
  h1: "Dammam to Dubai Private Transfer",
  kicker: "Dammam → Dubai · one car, two countries",
  summary:
    "A private car from Dammam to Dubai with the same driver all the way: about 801 km to Downtown Dubai, roughly 7¾ hours of driving plus the Al Batha–Al Ghuwaifat border. GMC Yukon from 4,000 SAR for the whole car, with fuel, tolls and the car's UAE insurance included.",
  intro: "The Eastern Province is the short way to Dubai: about 200 km closer than Riyadh. One driver collects you in Dammam, crosses at Al Batha with you and drops you at your hotel, home or office in Dubai.",
  facts: [
    { k: "Distance", v: "≈801 km" },
    { k: "Driving", v: "about 7¾ h" },
    { k: "Border", v: "Al Batha → Al Ghuwaifat" },
    { k: "GMC Yukon", v: "from 4,000 SAR" },
  ],
  formTitle: "Get your Dammam to Dubai price",
  split: {
    heading: "Two countries, one car",
    intro: "Distances from central Dammam along the usual road.",
    sa: { km: "≈345 km", title: "In Saudi Arabia", text: "South through the Eastern Province on Routes 615 and 95, past the Salwa junction, to Al Batha. About 4 hours." },
    uae: { km: "≈455 km", title: "In the UAE", text: "From Al Ghuwaifat along the E11, past Ruwais, Abu Dhabi and Jebel Ali, into Dubai." },
    clock: "Your watch goes forward one hour at the border: Saudi Arabia is UTC+3, the UAE UTC+4.",
  },
  story: [
    { title: "Morning in Dammam", text: "Your driver collects you anywhere in Dammam or Al Khobar, or at King Fahd International Airport, and heads south out of the city.", photo: "dammam" as Pk },
    { title: "Open desert", text: "Past the Salwa junction the road runs through open desert, with few towns, towards Al Batha.", photo: "desert" as Pk },
    { title: "Abu Dhabi on the way", text: "In the UAE the E11 follows the coast past Ruwais and Abu Dhabi, home of the Sheikh Zayed Grand Mosque.", photo: "mosque" as Pk },
    { title: "Into Dubai", text: "Jebel Ali first, then the Marina, Sheikh Zayed Road and your address.", photo: "downtown" as Pk },
  ],
  checklist: {
    heading: "Your pre-trip checklist",
    intro: "Go through it the night before. It saves time at the border.",
    groups: [
      { title: "Documents", items: ["Passport for every traveller, valid for the whole trip", "UAE visa if your nationality needs one (GCC citizens usually use their national ID)", "Saudi residents: Iqama and an exit/re-entry visa if you're coming back", "Children's documents too"] },
      { title: "In the car", items: ["Documents in a bag inside the car, not in the boot", "Water and snacks for about 8 hours", "Phone charger and some cash", "Medicines and anything for the children"] },
      { title: "Plan", items: ["Your Dubai address or hotel name", "Time of any check-in, meeting or flight", "Tell us about stops you want", "Note the one-hour time change"] },
    ],
  },
  border: {
    heading: "Crossing at Al Batha and Al Ghuwaifat",
    steps: [
      { title: "Al Batha: leaving Saudi Arabia", text: "Saudi passport control checks everyone's exit permission; the car's registration and exit papers are checked at the same time." },
      { title: "Al Ghuwaifat: entering the UAE", text: "UAE immigration checks each passport and entry permission. The car needs valid UAE insurance and may be inspected." },
    ],
    driver: "Your driver carries the car's papers and UAE insurance, handles the vehicle inspection and shows you which queue to join.",
    note: "Waiting times at the border change with the day and the hour, so we don't promise a crossing time.",
    sources: [
      { href: "https://icp.gov.ae/en/", label: "ICP (UAE visas and entry)" },
      { href: "https://www.absher.sa", label: "Absher (Saudi exit/re-entry visas)" },
      { href: "https://www.gdrfad.gov.ae/en", label: "GDRFA Dubai" },
    ],
  },
  dubai: {
    heading: "Where in Dubai?",
    intro: "Road distance and driving time from central Dammam. Border time is extra.",
    items: [
      { name: "Al Maktoum Airport (DWC)", km: "≈779 km", time: "about 7 h 45", photo: null as Pk | null },
      { name: "Dubai Marina", km: "≈782 km", time: "about 7 h 35", photo: "marina" as Pk },
      { name: "Palm Jumeirah", km: "≈789 km", time: "about 7 h 40", photo: null },
      { name: "Business Bay", km: "≈800 km", time: "about 7 h 50", photo: "businessBay" as Pk },
      { name: "Downtown Dubai", km: "≈801 km", time: "about 7 h 50", photo: "downtown" as Pk },
      { name: "Deira", km: "≈812 km", time: "about 8 h", photo: "creek" as Pk },
      { name: "DXB Terminal 3", km: "≈816 km", time: "about 8 h 05", photo: "dxb" as Pk },
    ],
    abuDhabi: "Stopping in Abu Dhabi instead? The Corniche is about 710 km from Dammam.",
  },
  vehicles: {
    heading: "The car",
    main: { name: "GMC Yukon / Chevrolet Tahoe", price: "4,000", pax: "Up to 7 passengers", bags: "4–5 suitcases" },
    onRequestTitle: "Also available on request",
    onRequest: ["Sedan (Toyota Camry or similar)", "Toyota Fortuner", "Cadillac Escalade", "Hyundai Staria VIP", "Mercedes S-Class", "Mercedes Sprinter for groups"],
  },
  included: {
    heading: "What's included",
    yes: ["The private car and driver for the whole trip", "One driver across the border", "Fuel and road tolls", "The car's UAE insurance and permits", "Help at the border with the car's papers and inspection", "Help with your luggage", "Stops whenever you ask"],
    noTitle: "Not included",
    no: ["Passports, visas and any immigration fees", "Meals and drinks", "Detours or long waits not agreed when you booked"],
  },
  related: "Starting in Riyadh instead? [Riyadh to Dubai](/routes/riyadh-to-dubai) is about 995 km. Only going as far as the border? [Dammam to Al Batha border](/routes/dammam-to-al-batha-border) takes you to the Saudi side. Coming back later? [Dubai to Dammam](/routes/dubai-to-dammam) is the return trip, and our [UAE border guide](/border-transfers/uae-border) explains the crossing.",
  steps: [
    { title: "Send the trip", text: "Dammam pickup, Dubai address, date, passengers and bags." },
    { title: "Get the price", text: "We reply with the car and the price, GMC Yukon from 4,000 SAR." },
    { title: "Confirm", text: "Check the details and the pickup time." },
    { title: "Travel", text: "One driver from your door to Dubai. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: { heading: "Book Your Dammam to Dubai Car", text: "Send your Dammam pickup, Dubai address, date and number of passengers. We reply with your price." },
};

export const D2X_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam to Dubai?", answer: "A private GMC Yukon or Chevrolet Tahoe from Dammam to Dubai starts from 4,000 SAR, one way for the whole car, with fuel, tolls and the car's UAE insurance included. Other cars are available on request." },
  { question: "How far is Dammam from Dubai by road?", answer: "About 801 km from central Dammam to Downtown Dubai, roughly 7¾ hours of driving plus time at the border. Dubai Marina is about 782 km." },
  { question: "Do I change cars at the border?", answer: "No. The same car and driver take you from Dammam across Al Batha and Al Ghuwaifat to your address in Dubai." },
  { question: "Where is the border?", answer: "About 345 km from Dammam: Al Batha on the Saudi side and Al Ghuwaifat on the UAE side." },
  { question: "What is included in the price?", answer: "The car and driver for the whole trip, fuel and road tolls, the car's UAE insurance and permits, help with the car's papers and inspection at the border, and help with your luggage." },
  { question: "What documents do I need?", answer: "A valid passport for every traveller and a UAE visa if your nationality needs one; GCC citizens usually use their national ID. Saudi residents need their Iqama and an exit/re-entry visa if they're coming back." },
  { question: "Does the time change on the way?", answer: "Yes. The UAE is one hour ahead of Saudi Arabia, so add an hour when you plan your arrival time." },
  { question: "Can you collect me from Khobar or Dammam airport?", answer: "Yes. Al Khobar is about the same distance; King Fahd International Airport is about 818 km from Downtown Dubai." },
  { question: "Can we stop on the way?", answer: "Yes, whenever you need. We don't provide overnight stays." },
  { question: "What languages do the drivers speak?", answer: "Arabic and Urdu." },
];

export const D2X_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Dammam to Dubai.",
  waLabel: "Prefer WhatsApp?",
  k: { split: "The route", story: "The day", check: "Checklist", border: "The border", dubai: "Drop-off", car: "Vehicle", incl: "Price", more: "Related", booking: "Booking", faq: "Questions" },
  from: "from",
  sar: "SAR",
  storyTitle: "The trip in four scenes",
  stepsTitle: "Book in four steps",
  faqTitle: "Dammam to Dubai questions",
  askCar: "Ask about another car",
  form: { serviceType: "Cross-border Transfer", route: "Dammam to Dubai", pickup: "Dammam", dropoff: "Dubai", message: "Your Dammam address, Dubai address, bags, child seats" },
};

export const D2X_UI_AR: typeof D2X_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من الدمام إلى دبي.",
  waLabel: "تفضّل واتساب؟",
  k: { split: "الطريق", story: "اليوم", check: "قائمة التحقق", border: "الحدود", dubai: "الوصول", car: "السيارة", incl: "السعر", more: "رحلات ذات صلة", booking: "الحجز", faq: "أسئلة" },
  from: "يبدأ من",
  sar: "ريال",
  storyTitle: "الرحلة في أربعة مشاهد",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من الدمام إلى دبي",
  askCar: "اسأل عن سيارة أخرى",
  form: { serviceType: "نقل عبر الحدود", route: "Dammam to Dubai", pickup: "Dammam", dropoff: "Dubai", message: "عنوانك في الدمام، العنوان في دبي، الحقائب، مقاعد الأطفال" },
};

export const D2X_PHOTOS_AR: typeof D2X_PHOTOS = {
  hero: { ...D2X_PHOTOS.hero, alt: "أفق دبي وبرج خليفة مع أول ضوء الصباح", caption: "أفق دبي مع أول ضوء" },
  dammam: { ...D2X_PHOTOS.dammam, alt: "جزيرة المرجان على كورنيش الدمام عبر مياه زرقاء هادئة", caption: "جزيرة المرجان على كورنيش الدمام" },
  desert: { ...D2X_PHOTOS.desert, alt: "كثبان رملية في صحراء الربع الخالي عند الغروب", caption: "صحراء الربع الخالي عند الغروب" },
  mosque: { ...D2X_PHOTOS.mosque, alt: "جامع الشيخ زايد الكبير في أبوظبي ليلًا", caption: "جامع الشيخ زايد الكبير، أبوظبي" },
  downtown: { ...D2X_PHOTOS.downtown, alt: "وسط مدينة دبي وبرج خليفة من الجو", caption: "وسط دبي وبرج خليفة من الجو" },
  marina: { ...D2X_PHOTOS.marina, alt: "أبراج دبي مارينا", caption: "دبي مارينا" },
  businessBay: { ...D2X_PHOTOS.businessBay, alt: "قناة دبي المائية في الخليج التجاري عند الغروب", caption: "قناة دبي المائية في الخليج التجاري" },
  dxb: { ...D2X_PHOTOS.dxb, alt: "صالة في المبنى 3 بمطار دبي الدولي", caption: "المبنى 3، مطار دبي الدولي" },
  creek: { ...D2X_PHOTOS.creek, alt: "خور دبي مع ديرة على الضفة المقابلة", caption: "خور دبي وديرة" },
};

export const D2X_AR: typeof D2X = {
  h1: "نقل خاص من الدمام إلى دبي",
  kicker: "الدمام ← دبي · سيارة واحدة، دولتان",
  summary:
    "سيارة خاصة من الدمام إلى دبي مع السائق نفسه طوال الطريق: نحو 801 كم إلى وسط دبي، وقرابة 7 ساعات و45 دقيقة من القيادة إضافة إلى منفذ البطحاء ـ الغويفات. جي إم سي يوكن يبدأ من 4,000 ريال للسيارة كاملة، شاملًا الوقود والرسوم وتأمين السيارة في الإمارات.",
  intro: "المنطقة الشرقية هي الطريق الأقصر إلى دبي: أقرب بنحو 200 كم من الرياض. يستلمك سائق واحد في الدمام، ويعبر معك منفذ البطحاء، ويوصلك إلى فندقك أو منزلك أو مكتبك في دبي.",
  facts: [
    { k: "المسافة", v: "نحو 801 كم" },
    { k: "القيادة", v: "نحو 7 س 45 د" },
    { k: "المنفذ", v: "البطحاء ← الغويفات" },
    { k: "جي إم سي يوكن", v: "من 4,000 ريال" },
  ],
  formTitle: "اطلب سعر رحلتك من الدمام إلى دبي",
  split: {
    heading: "دولتان، سيارة واحدة",
    intro: "المسافات من وسط الدمام على الطريق المعتاد.",
    sa: { km: "نحو 345 كم", title: "في السعودية", text: "جنوبًا عبر المنطقة الشرقية على الطريقين 615 و95، مرورًا بتقاطع سلوى، حتى البطحاء. نحو 4 ساعات." },
    uae: { km: "نحو 455 كم", title: "في الإمارات", text: "من الغويفات على الطريق E11، مرورًا بالرويس وأبوظبي وجبل علي، حتى دبي." },
    clock: "تتقدم ساعتك ساعة واحدة عند الحدود: توقيت السعودية UTC+3 والإمارات UTC+4.",
  },
  story: [
    { title: "صباح في الدمام", text: "يستلمك سائقك من أي مكان في الدمام أو الخبر أو من مطار الملك فهد الدولي، ويتجه جنوبًا خارج المدينة.", photo: "dammam" as Pk },
    { title: "صحراء مفتوحة", text: "بعد تقاطع سلوى يمر الطريق عبر صحراء مفتوحة قليلة المدن نحو البطحاء.", photo: "desert" as Pk },
    { title: "أبوظبي في الطريق", text: "في الإمارات يتبع الطريق E11 الساحل مرورًا بالرويس وأبوظبي، مدينة جامع الشيخ زايد الكبير.", photo: "mosque" as Pk },
    { title: "الوصول إلى دبي", text: "جبل علي أولًا، ثم المارينا وشارع الشيخ زايد وصولًا إلى عنوانك.", photo: "downtown" as Pk },
  ],
  checklist: {
    heading: "قائمة التحقق قبل السفر",
    intro: "راجعها في الليلة السابقة؛ فهي توفر الوقت عند الحدود.",
    groups: [
      { title: "المستندات", items: ["جواز سفر لكل مسافر صالح طوال الرحلة", "تأشيرة الإمارات إذا كانت جنسيتك تحتاجها (مواطنو الخليج يستخدمون الهوية الوطنية عادة)", "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة إن كنت ستعود", "مستندات الأطفال أيضًا"] },
      { title: "في السيارة", items: ["المستندات في حقيبة داخل السيارة لا في الصندوق", "ماء ووجبات خفيفة لنحو 8 ساعات", "شاحن الهاتف وبعض النقود", "الأدوية وما يحتاجه الأطفال"] },
      { title: "التخطيط", items: ["عنوانك في دبي أو اسم الفندق", "موعد تسجيل الدخول أو الاجتماع أو الرحلة الجوية", "أخبرنا بالتوقفات التي تريدها", "تذكّر فرق الساعة الواحدة"] },
    ],
  },
  border: {
    heading: "العبور في البطحاء والغويفات",
    steps: [
      { title: "البطحاء: مغادرة السعودية", text: "تتحقق الجوازات السعودية من إذن الخروج لكل مسافر، وتُفحص أوراق تسجيل السيارة وخروجها في الوقت نفسه." },
      { title: "الغويفات: دخول الإمارات", text: "تتحقق الجوازات الإماراتية من كل جواز وإذن دخول. يجب أن يكون للسيارة تأمين إماراتي ساري، وقد تخضع للتفتيش." },
    ],
    driver: "يحمل سائقك أوراق السيارة وتأمينها الإماراتي، ويتولى تفتيش المركبة، ويرشدك إلى المسار الصحيح.",
    note: "تتغير أوقات الانتظار عند الحدود حسب اليوم والساعة، لذلك لا نَعِد بوقت محدد للعبور.",
    sources: [
      { href: "https://icp.gov.ae/en/", label: "الهيئة الاتحادية للهوية والجنسية (تأشيرات الإمارات)" },
      { href: "https://www.absher.sa", label: "أبشر (تأشيرة الخروج والعودة)" },
      { href: "https://www.gdrfad.gov.ae/en", label: "إقامة دبي" },
    ],
  },
  dubai: {
    heading: "إلى أين في دبي؟",
    intro: "المسافة بالطريق ومدة القيادة من وسط الدمام. وقت الحدود إضافي.",
    items: [
      { name: "مطار آل مكتوم (DWC)", km: "نحو 779 كم", time: "نحو 7 س 45 د", photo: null as Pk | null },
      { name: "دبي مارينا", km: "نحو 782 كم", time: "نحو 7 س 35 د", photo: "marina" as Pk },
      { name: "نخلة جميرا", km: "نحو 789 كم", time: "نحو 7 س 40 د", photo: null },
      { name: "الخليج التجاري", km: "نحو 800 كم", time: "نحو 7 س 50 د", photo: "businessBay" as Pk },
      { name: "وسط دبي", km: "نحو 801 كم", time: "نحو 7 س 50 د", photo: "downtown" as Pk },
      { name: "ديرة", km: "نحو 812 كم", time: "نحو 8 ساعات", photo: "creek" as Pk },
      { name: "مطار دبي، المبنى 3", km: "نحو 816 كم", time: "نحو 8 س 5 د", photo: "dxb" as Pk },
    ],
    abuDhabi: "ستتوقف في أبوظبي بدلًا من دبي؟ يبعد الكورنيش نحو 710 كم عن الدمام.",
  },
  vehicles: {
    heading: "السيارة",
    main: { name: "جي إم سي يوكن / شيفروليه تاهو", price: "4,000", pax: "حتى 7 ركاب", bags: "4 ـ 5 حقائب" },
    onRequestTitle: "متوفرة أيضًا عند الطلب",
    onRequest: ["سيدان (تويوتا كامري أو ما يماثلها)", "تويوتا فورتشنر", "كاديلاك إسكاليد", "هيونداي ستاريا VIP", "مرسيدس الفئة S", "مرسيدس سبرينتر للمجموعات"],
  },
  included: {
    heading: "ما يشمله السعر",
    yes: ["السيارة الخاصة والسائق طوال الرحلة", "سائق واحد عبر الحدود", "الوقود ورسوم الطرق", "تأمين السيارة وتصاريحها في الإمارات", "المساعدة عند الحدود في أوراق السيارة وتفتيشها", "المساعدة في حمل الأمتعة", "التوقف متى طلبت"],
    noTitle: "لا يشمل",
    no: ["الجوازات والتأشيرات وأي رسوم هجرة", "الوجبات والمشروبات", "التحويلات أو الانتظار الطويل غير المتفق عليه عند الحجز"],
  },
  related: "تنطلق من الرياض بدلًا من ذلك؟ رحلة [من الرياض إلى دبي](/routes/riyadh-to-dubai) نحو 995 كم. تريد الوصول إلى الحدود فقط؟ رحلة [من الدمام إلى منفذ البطحاء](/routes/dammam-to-al-batha-border) توصلك إلى الجانب السعودي. ستعود لاحقًا؟ رحلة [من دبي إلى الدمام](/routes/dubai-to-dammam) هي رحلة العودة، ويشرح [دليل الحدود الإماراتية](/border-transfers/uae-border) العبور.",
  steps: [
    { title: "أرسل تفاصيل الرحلة", text: "مكان الاستلام في الدمام، والعنوان في دبي، والتاريخ، وعدد الركاب والحقائب." },
    { title: "استلم السعر", text: "نرد عليك بالسيارة والسعر، جي إم سي يوكن من 4,000 ريال." },
    { title: "أكّد الحجز", text: "راجع التفاصيل وموعد الاستلام." },
    { title: "انطلق", text: "سائق واحد من بابك إلى دبي. يتحدث سائقونا العربية والأوردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من الدمام إلى دبي", text: "أرسل مكان الاستلام في الدمام والعنوان في دبي والتاريخ وعدد الركاب، ونرد عليك بالسعر." },
};

export const D2X_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من الدمام إلى دبي؟", answer: "يبدأ سعر جي إم سي يوكن أو شيفروليه تاهو الخاصة من الدمام إلى دبي من 4,000 ريال، للاتجاه الواحد وللسيارة كاملة، شاملًا الوقود والرسوم وتأمين السيارة في الإمارات. وتتوفر سيارات أخرى عند الطلب." },
  { question: "كم المسافة بين الدمام ودبي بالسيارة؟", answer: "نحو 801 كم من وسط الدمام إلى وسط دبي، وقرابة 7 ساعات و45 دقيقة من القيادة إضافة إلى وقت الحدود. دبي مارينا على بعد نحو 782 كم." },
  { question: "هل أغيّر السيارة عند الحدود؟", answer: "لا. السيارة والسائق نفسهما ينقلانك من الدمام عبر البطحاء والغويفات إلى عنوانك في دبي." },
  { question: "أين تقع الحدود؟", answer: "على بعد نحو 345 كم من الدمام: البطحاء على الجانب السعودي والغويفات على الجانب الإماراتي." },
  { question: "ماذا يشمل السعر؟", answer: "السيارة والسائق طوال الرحلة، والوقود ورسوم الطرق، وتأمين السيارة وتصاريحها في الإمارات، والمساعدة في أوراق السيارة وتفتيشها عند الحدود، والمساعدة في الأمتعة." },
  { question: "ما المستندات المطلوبة؟", answer: "جواز سفر ساري لكل مسافر وتأشيرة الإمارات إذا كانت جنسيتك تحتاجها؛ ومواطنو الخليج يستخدمون الهوية الوطنية عادة. ويحتاج المقيمون في السعودية إلى الإقامة وتأشيرة خروج وعودة إن كانوا سيعودون." },
  { question: "هل يتغير التوقيت في الطريق؟", answer: "نعم. الإمارات متقدمة ساعة على السعودية، فأضف ساعة عند تخطيط موعد وصولك." },
  { question: "هل تستلمونني من الخبر أو مطار الدمام؟", answer: "نعم. الخبر على المسافة نفسها تقريبًا، ومطار الملك فهد الدولي على بعد نحو 818 كم من وسط دبي." },
  { question: "هل يمكن التوقف في الطريق؟", answer: "نعم، متى احتجت. لا نوفر رحلات تتضمن المبيت." },
  { question: "ما اللغات التي يتحدثها السائقون؟", answer: "العربية والأوردية." },
];
