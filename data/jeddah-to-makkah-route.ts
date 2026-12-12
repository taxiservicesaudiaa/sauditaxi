import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";

/**
 * /routes/jeddah-to-makkah and its Arabic page: copy for components/routes/JeddahToMakkahRouteView.tsx (rebuilt
 * 12 Dec 2026, replacing the 29 Nov quote-only version). Angle: you're already in Jeddah (home, hotel, office) and
 * Makkah is an hour away. "The hour to the Haram" dial, pickups across Jeddah with measured distances, the ihram
 * question for people in Jeddah, ways people use the trip, arriving at the Haram, a tick-box checklist and a
 * postcard rack of related trips. Airport arrivals stay on /makkah/jeddah-airport-to-makkah-umrah.
 *
 * PRICES (data/route-vehicle-fares.ts, unchanged by the owner's 10 Dec list): sedan 300, Hyundai Staria 350,
 * Toyota HiAce 500, GMC Yukon XL 600. Partner sheet "More routes": Jeddah ⇄ Makkah, ask us.
 * Owner operations: 24/7, stops anywhere on request, no overnight stays, drivers speak Arabic and Urdu.
 * Routing (OSRM, 12 Dec 2026) to Al-Masjid al-Haram (21.4225, 39.8262): Sulaymaniyah station 82.1 km (60 min) ·
 *   Al-Balad 85.1 (62) · Jeddah Islamic Port 84.6 (65) · Al-Safa 87.5 (64) · Tahlia 90.7 (66) · Al-Rawdah 92.9 (69) ·
 *   King Fahd's Fountain 95.1 (78) · Jeddah Waterfront 99.9 (74) · Al-Hamdaniyah 109.0 (81) · Obhur 120.9 (90).
 *   Main road: Highway 40, the Makkah–Jeddah Expressway; Bahra lies on it about 47 km from the Haram.
 * Ihram: general guidance only ("scholars generally say ... ask your scholar"). Not claimed: driver waiting during
 *   Umrah, vehicle access to every hotel near the Haram, arrival times.
 */

export const JTM_PATH = "/routes/jeddah-to-makkah";
export const JTM_REVIEWED = "2026-12-12";

export const JTM_PHOTOS = {
  hero: MP.gate,
  abraj: MP.abraj,
  courtyard: MP.courtyard,
  marwa: MP.marwa,
  night: MP.night,
  balad: { ...JEDDAH_PHOTOS.balad, w: 1600, h: 1067 },
  tahlia: MJ_PHOTOS.tahlia,
  waterfront: { ...JEDDAH_PHOTOS.waterfront, w: 1600, h: 1067 },
  rahmah: { ...JEDDAH_PHOTOS.rahmah, w: 1600, h: 1067 },
  fountain: { ...JEDDAH_PHOTOS.fountain, w: 1600, h: 1067 },
  t1: MP.t1,
  train: MP.train,
  hada: MP.hada,
  nabawi: MP.nabawi,
};
type Pk = keyof typeof JTM_PHOTOS;

export const JTM = {
  h1: "Jeddah to Makkah by Private Car",
  kicker: "From your Jeddah door to the Haram · about an hour",
  intro:
    "You live in Jeddah, or you're staying in a hotel there, and Makkah is an hour up the road. A private car collects you at your door and drives you about 85–90 km east to your Makkah hotel or the nearest point to the Haram. From SAR 300 for the whole car.",
  summary:
    "Jeddah to Makkah is about 85–90 km by road from central Jeddah to Al-Masjid al-Haram, roughly an hour of driving on Highway 40, the Makkah–Jeddah Expressway. From Al-Balad it's about 85 km; from the northern Corniche and Obhur it's 100–120 km. A private car costs from SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. Landing at Jeddah Airport instead? That's a separate airport transfer.",
  price: { label: "From", value: "SAR 300", note: "sedan, whole car · 24/7" },
  formTitle: "Get your price for Jeddah to Makkah",
  dial: {
    heading: "The hour to the Haram",
    intro: "Counted in minutes from Al-Balad in light traffic. From the north of Jeddah, add 10–30 minutes.",
    center: { v: "≈62", s: "minutes" },
    marks: [
      { min: 0, label: "Your door", text: "Collected at your home, hotel or office anywhere in Jeddah." },
      { min: 8, label: "Highway 40", text: "Onto the Makkah–Jeddah Expressway, heading east." },
      { min: 28, label: "Bahra", text: "Roughly halfway, with fuel stations along the road." },
      { min: 52, label: "The Makkah Gate", text: "The Quran Gate arch over the road as you reach Makkah." },
      { min: 62, label: "The Haram", text: "Your hotel, or the nearest point open to cars that day." },
    ],
  },
  pickups: {
    heading: "From your part of Jeddah",
    intro: "Road distance to Al-Masjid al-Haram, measured for this page. Driving time in light traffic.",
    rows: [
      { area: "Sulaymaniyah (Haramain station)", km: "≈82 km", time: "about 1 h" },
      { area: "Al-Balad, the old town", km: "≈85 km", time: "about 1 h" },
      { area: "Jeddah Islamic Port", km: "≈85 km", time: "about 1 h" },
      { area: "Al-Safa", km: "≈88 km", time: "about 1 h" },
      { area: "Tahlia Street", km: "≈91 km", time: "about 1 h" },
      { area: "Al-Rawdah", km: "≈93 km", time: "about 1¼ h" },
      { area: "King Fahd's Fountain, Corniche", km: "≈95 km", time: "about 1¼ h" },
      { area: "Jeddah Waterfront", km: "≈100 km", time: "about 1¼ h" },
      { area: "Al-Hamdaniyah", km: "≈109 km", time: "about 1¼ h" },
      { area: "Obhur", km: "≈121 km", time: "about 1½ h" },
    ],
    note: "Rush hour inside Jeddah, prayer times near the Haram and Ramadan evenings all add time.",
    photos: ["balad", "tahlia", "waterfront"] as Pk[],
  },
  ihram: {
    heading: "Going for Umrah from Jeddah?",
    text: "Jeddah lies inside the miqat boundary. Scholars generally say that people who live in Jeddah, or who are staying there, enter ihram where they are, before they set off. If you've just arrived from abroad, the ruling for your miqat may be different. Ask your scholar or group leader; the car leaves whenever you're ready, and you can be in ihram from your front door.",
    items: ["Ihram clothes on before you leave", "Your Umrah permit in the Nusuk app, if you have one", "Water for the road", "Slippers that are easy to slip off at the Haram"],
    source: { href: "https://www.nusuk.sa", label: "Nusuk (official Umrah platform)" },
  },
  ways: {
    heading: "How people use this trip",
    items: [
      { title: "Umrah and home the same day", text: "Out in the morning, back in the evening. Book the return as a second ride from Makkah; it's the same starting price.", link: { href: "/routes/makkah-to-jeddah", label: "Makkah to Jeddah" } },
      { title: "A few nights in Makkah", text: "To your hotel with your bags, and the trip home on another day.", link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "Hotel to Haram rides" } },
      { title: "Prayers at the Haram", text: "Friday prayer or Ramadan nights: tell us which prayer you want to reach and we suggest a pickup time.", link: null as { href: string; label: string } | null },
      { title: "Visitors staying in Jeddah", text: "Collected at your hotel instead of hunting for a taxi on the street.", link: { href: "/taxi-service/jeddah", label: "Jeddah taxi" } as { href: string; label: string } | null },
    ],
  },
  arrive: {
    heading: "Arriving at the Haram",
    text: "The streets closest to the Haram are often closed to cars, especially around prayer times. The driver takes you to your hotel if cars can reach it, or to the nearest open point, and you walk the last few minutes. If you're staying in Aziziyah or further out, the car goes to the hotel door.",
    photo: "courtyard" as Pk,
  },
  checklist: {
    heading: "Before you leave home",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Your Jeddah address or a location pin",
      "Your Makkah hotel, or 'the Haram' if it's a day trip",
      "The prayer you'd like to be in time for",
      "How many passengers and bags",
      "Any child seats, with the children's ages",
      "A wheelchair or walker, if you need one",
    ],
  },
  rack: {
    heading: "Related trips",
    intro: "Going home, flying in, or carrying on from Makkah.",
    cards: [
      { href: "/routes/makkah-to-jeddah", tag: "The way home", title: "Makkah to Jeddah", photo: "fountain" as Pk },
      { href: "/makkah/jeddah-airport-to-makkah-umrah", tag: "Landing at JED?", title: "Jeddah Airport to Makkah", photo: "t1" as Pk },
      { href: "/routes/makkah-to-madinah", tag: "After Umrah", title: "Makkah to Madinah", photo: "nabawi" as Pk },
      { href: "/routes/jeddah-to-taif", tag: "Cooler air", title: "Jeddah to Taif", photo: "hada" as Pk },
    ],
    chips: [
      { href: "/umrah-taxi-service", label: "Umrah taxi" },
      { href: "/taxi-service/makkah", label: "Makkah taxi" },
      { href: "/distance/jeddah-to-makkah-distance", label: "Jeddah to Makkah distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Jeddah address, Makkah hotel or the Haram, date, time, passengers." },
    { title: "Pick the car", text: "Sedan, Hyundai Staria, Toyota HiAce or GMC Yukon XL." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 300." },
    { title: "Travel", text: "Door to Makkah, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Jeddah to Makkah Car", text: "Send your Jeddah address, your Makkah hotel or 'the Haram', the date, time and number of passengers. We reply with your car and price." },
};

export const JTM_FAQS: Faq[] = [
  { question: "How much is a taxi from Jeddah to Makkah?", answer: "From SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Makkah from Jeddah?", answer: "About 85–90 km by road from central Jeddah to Al-Masjid al-Haram. From Al-Balad it's about 85 km, from the Waterfront about 100 km and from Obhur about 120 km." },
  { question: "How long does the drive take?", answer: "About an hour from central Jeddah in light traffic, up to 1½ hours from Obhur. Rush hour in Jeddah and prayer times near the Haram add time." },
  { question: "Where do people in Jeddah enter ihram for Umrah?", answer: "Jeddah is inside the miqat boundary, and scholars generally say people living or staying in Jeddah enter ihram where they are. If you've just arrived from abroad the ruling may differ, so ask your scholar or group leader." },
  { question: "Can you drop us at the Haram?", answer: "We take you to your hotel, or to the nearest point open to cars that day. The streets closest to the Haram are often closed, so the last few minutes may be on foot." },
  { question: "Can we go and come back the same day?", answer: "Yes. Book the return as a second ride from Makkah to Jeddah, which also starts from SAR 300." },
  { question: "I'm landing at Jeddah Airport. Is this the right page?", answer: "For flights, see the Jeddah Airport to Makkah transfer. Umrah travellers collected at the airport pay an extra SAR 90 for airport parking." },
  { question: "Do you run at night?", answer: "Yes, 24 hours a day, including early-morning and late-night trips for prayers at the Haram." },
];

export const JTM_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Jeddah to Makkah. My area in Jeddah and the date:",
  waLabel: "Prefer WhatsApp?",
  k: { dial: "The drive", pickups: "Pickup", ihram: "Umrah", ways: "Trips", arrive: "Makkah", checklist: "Checklist", rack: "Connections", booking: "Booking", faq: "Questions" },
  stepsTitle: "Book in four steps",
  faqTitle: "Jeddah to Makkah questions",
  min: "min",
  th: { area: "Pickup area", km: "To the Haram", time: "Driving" },
  form: { serviceType: "Intercity Transfer", route: "Jeddah to Makkah", pickup: "Jeddah", dropoff: "Makkah", message: "Your Jeddah address, Makkah hotel or the Haram, passengers, bags, child seats" },
};

export const JTM_UI_AR: typeof JTM_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من جدة إلى مكة المكرمة. الحي في جدة والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { dial: "الطريق", pickups: "الاستلام", ihram: "العمرة", ways: "الرحلات", arrive: "مكة", checklist: "قائمة التحقق", rack: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من جدة إلى مكة",
  min: "دقيقة",
  th: { area: "منطقة الاستلام", km: "إلى الحرم", time: "القيادة" },
  form: { serviceType: "نقل بين المدن", route: "Jeddah to Makkah", pickup: "Jeddah", dropoff: "Makkah", message: "عنوانك في جدة، فندقك في مكة أو الحرم، عدد الركاب، الحقائب، مقاعد الأطفال" },
};

export const JTM_PHOTOS_AR: typeof JTM_PHOTOS = {
  hero: { ...JTM_PHOTOS.hero, alt: "قوس بوابة مكة (بوابة القرآن) فوق الطريق السريع عند مدخل مكة من جهة جدة", caption: "بوابة مكة على طريق جدة" },
  abraj: { ...JTM_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  courtyard: { ...JTM_PHOTOS.courtyard, alt: "الحجاج حول الكعبة في صحن المسجد الحرام عند الغروب", caption: "المسجد الحرام، مكة المكرمة" },
  marwa: { ...JTM_PHOTOS.marwa, alt: "برج الساعة فوق واجهة المسجد الحرام من جهة المروة، والحجاج في الساحة أسفله", caption: "برج الساعة من جهة المروة" },
  night: { ...JTM_PHOTOS.night, alt: "مكة ليلًا من التلال، والمسجد الحرام وبرج الساعة مضاءان تحت سماء غائمة", caption: "مكة المكرمة ليلًا" },
  balad: { ...JTM_PHOTOS.balad, alt: "بيوت حجازية تقليدية بشرفات خشبية حول ساحة في البلد بجدة", caption: "البيوت التقليدية حول بيت البلد في جدة التاريخية" },
  tahlia: { ...JTM_PHOTOS.tahlia, alt: "شارع واسع تحفه النخيل في وسط جدة من الأعلى، مع السيارات والمباني الإدارية", caption: "شارع التحلية في وسط جدة" },
  waterfront: { ...JTM_PHOTOS.waterfront, alt: "منظر جوي لواجهة جدة البحرية والكورنيش ومسجد على الشاطئ والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  rahmah: { ...JTM_PHOTOS.rahmah, alt: "مسجد الرحمة الأبيض فوق الماء على كورنيش جدة بجوار منحوتة برونزية كبيرة", caption: "مسجد الرحمة على الكورنيش" },
  fountain: { ...JTM_PHOTOS.fountain, alt: "نافورة الملك فهد في جدة تقذف الماء في سماء الغروب البرتقالية فوق النخيل", caption: "نافورة الملك فهد عند الغروب" },
  t1: { ...JTM_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  train: { ...JTM_PHOTOS.train, alt: "قطار الحرمين السريع الأبيض متوقف على رصيف المحطة", caption: "قطار الحرمين السريع" },
  hada: { ...JTM_PHOTOS.hada, alt: "طريق يتعرج عبر وادٍ عميق بين سلاسل جبلية ضبابية على جرف الهدا", caption: "الطريق صعودًا عبر جبال الهدا" },
  nabawi: { ...JTM_PHOTOS.nabawi, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
};

export const JTM_AR: typeof JTM = {
  h1: "من جدة إلى مكة المكرمة بسيارة خاصة",
  kicker: "من بابك في جدة إلى الحرم · نحو ساعة",
  intro:
    "تسكن في جدة أو تقيم في فندق فيها، ومكة على بعد ساعة. تستلمك سيارة خاصة من بابك وتقطع بك نحو 85 إلى 90 كم شرقًا حتى فندقك في مكة أو أقرب نقطة إلى الحرم. من 300 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من جدة إلى مكة المكرمة نحو 85 إلى 90 كم بالطريق من وسط جدة إلى المسجد الحرام، أي قرابة ساعة من القيادة على الطريق السريع 40 (طريق مكة جدة السريع). من البلد نحو 85 كم، ومن شمال الكورنيش وأبحر بين 100 و120 كم. سعر السيارة الخاصة من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. تصل إلى مطار جدة؟ لذلك صفحة توصيل مطار مستقلة.",
  price: { label: "من", value: "300 ريال", note: "سيدان، للسيارة كاملة · على مدار الساعة" },
  formTitle: "اعرف سعر رحلتك من جدة إلى مكة",
  dial: {
    heading: "ساعة إلى الحرم",
    intro: "بالدقائق من البلد في حركة سير خفيفة. ومن شمال جدة أضف من 10 إلى 30 دقيقة.",
    center: { v: "نحو 62", s: "دقيقة" },
    marks: [
      { min: 0, label: "بابك", text: "الاستلام من بيتك أو فندقك أو مكتبك في أي مكان في جدة." },
      { min: 8, label: "الطريق 40", text: "إلى طريق مكة جدة السريع شرقًا." },
      { min: 28, label: "بحرة", text: "منتصف الطريق تقريبًا، ومحطات الوقود على جانبيه." },
      { min: 52, label: "بوابة مكة", text: "قوس بوابة القرآن فوق الطريق عند وصولك إلى مكة." },
      { min: 62, label: "الحرم", text: "فندقك، أو أقرب نقطة مفتوحة للسيارات في ذلك اليوم." },
    ],
  },
  pickups: {
    heading: "من حيّك في جدة",
    intro: "المسافة بالطريق إلى المسجد الحرام، قسناها لهذه الصفحة. وقت القيادة في حركة سير خفيفة.",
    rows: [
      { area: "السليمانية (محطة قطار الحرمين)", km: "نحو 82 كم", time: "نحو ساعة" },
      { area: "البلد، جدة التاريخية", km: "نحو 85 كم", time: "نحو ساعة" },
      { area: "ميناء جدة الإسلامي", km: "نحو 85 كم", time: "نحو ساعة" },
      { area: "الصفا", km: "نحو 88 كم", time: "نحو ساعة" },
      { area: "شارع التحلية", km: "نحو 91 كم", time: "نحو ساعة" },
      { area: "الروضة", km: "نحو 93 كم", time: "نحو ساعة وربع" },
      { area: "نافورة الملك فهد، الكورنيش", km: "نحو 95 كم", time: "نحو ساعة وربع" },
      { area: "واجهة جدة البحرية", km: "نحو 100 كم", time: "نحو ساعة وربع" },
      { area: "الحمدانية", km: "نحو 109 كم", time: "نحو ساعة وربع" },
      { area: "أبحر", km: "نحو 121 كم", time: "نحو ساعة ونصف" },
    ],
    note: "ساعة الذروة داخل جدة، وأوقات الصلاة قرب الحرم، وليالي رمضان، كلها تزيد الوقت.",
    photos: ["balad", "tahlia", "waterfront"],
  },
  ihram: {
    heading: "متجه إلى العمرة من جدة؟",
    text: "تقع جدة داخل حدود المواقيت. ويقول العلماء عمومًا إن من يسكن جدة أو يقيم فيها يُحرم من مكانه قبل أن ينطلق. وإن كنت قد وصلت للتو من الخارج فقد يختلف حكم ميقاتك. اسأل عالمك أو مرشد مجموعتك؛ والسيارة تنطلق متى كنت جاهزًا، ويمكنك أن تكون محرمًا من باب بيتك.",
    items: ["لبس ثياب الإحرام قبل الخروج", "تصريح العمرة في تطبيق نسك، إن كان لديك", "ماء للطريق", "نعال يسهل خلعها عند الحرم"],
    source: { href: "https://www.nusuk.sa", label: "نسك (المنصة الرسمية للعمرة)" },
  },
  ways: {
    heading: "كيف يستخدم الناس هذه الرحلة",
    items: [
      { title: "عمرة والعودة في اليوم نفسه", text: "تخرج صباحًا وتعود مساءً. احجز العودة رحلة ثانية من مكة، وسعر البداية نفسه.", link: { href: "/routes/makkah-to-jeddah", label: "من مكة إلى جدة" } },
      { title: "بضع ليالٍ في مكة", text: "إلى فندقك مع حقائبك، والعودة في يوم آخر.", link: { href: "/makkah/makkah-hotel-to-haram-transfer", label: "مشاوير من الفندق إلى الحرم" } },
      { title: "الصلاة في الحرم", text: "صلاة الجمعة أو ليالي رمضان: أخبرنا بالصلاة التي تريد إدراكها ونقترح وقت الاستلام.", link: null },
      { title: "زوار يقيمون في جدة", text: "الاستلام من فندقك بدل البحث عن تاكسي في الشارع.", link: { href: "/taxi-service/jeddah", label: "تاكسي جدة" } },
    ],
  },
  arrive: {
    heading: "الوصول إلى الحرم",
    text: "الشوارع الأقرب إلى الحرم كثيرًا ما تُغلق أمام السيارات، خصوصًا قرب أوقات الصلاة. يوصلك السائق إلى فندقك إن أمكن للسيارات الوصول إليه، أو إلى أقرب نقطة مفتوحة، وتكون الدقائق الأخيرة سيرًا على الأقدام. وإن كانت إقامتك في العزيزية أو أبعد، تصل السيارة إلى باب الفندق.",
    photo: "courtyard",
  },
  checklist: {
    heading: "قبل أن تخرج من البيت",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "عنوانك في جدة أو موقع على الخريطة",
      "فندقك في مكة، أو «الحرم» إن كانت رحلة يوم واحد",
      "الصلاة التي تريد إدراكها",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال إن احتجتها، مع أعمار الأطفال",
      "كرسي متحرك أو مشاية إن احتجت",
    ],
  },
  rack: {
    heading: "رحلات ذات صلة",
    intro: "العودة إلى البيت، أو الوصول جوًا، أو مواصلة الرحلة من مكة.",
    cards: [
      { href: "/routes/makkah-to-jeddah", tag: "طريق العودة", title: "من مكة إلى جدة", photo: "fountain" },
      { href: "/makkah/jeddah-airport-to-makkah-umrah", tag: "تصل إلى مطار جدة؟", title: "من مطار جدة إلى مكة", photo: "t1" },
      { href: "/routes/makkah-to-madinah", tag: "بعد العمرة", title: "من مكة إلى المدينة", photo: "nabawi" },
      { href: "/routes/jeddah-to-taif", tag: "هواء أبرد", title: "من جدة إلى الطائف", photo: "hada" },
    ],
    chips: [
      { href: "/umrah-taxi-service", label: "تاكسي العمرة" },
      { href: "/taxi-service/makkah", label: "تاكسي مكة" },
      { href: "/distance/jeddah-to-makkah-distance", label: "المسافة من جدة إلى مكة" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "عنوانك في جدة، وفندقك في مكة أو الحرم، والتاريخ والوقت وعدد الركاب." },
    { title: "اختر السيارة", text: "سيدان أو هيونداي ستاريا أو تويوتا هايس أو جي إم سي يوكن إكس إل." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 300 ريال." },
    { title: "سافر", text: "من بابك إلى مكة، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من جدة إلى مكة", text: "أرسل عنوانك في جدة، وفندقك في مكة أو «الحرم»، والتاريخ والوقت وعدد الركاب، ونرد عليك بالسيارة والسعر." },
};

export const JTM_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من جدة إلى مكة؟", answer: "من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد مكة عن جدة؟", answer: "نحو 85 إلى 90 كم بالطريق من وسط جدة إلى المسجد الحرام. من البلد نحو 85 كم، ومن الواجهة البحرية نحو 100 كم، ومن أبحر نحو 120 كم." },
  { question: "كم تستغرق الرحلة؟", answer: "نحو ساعة من وسط جدة في حركة سير خفيفة، وحتى ساعة ونصف من أبحر. وساعة الذروة في جدة وأوقات الصلاة قرب الحرم تزيد الوقت." },
  { question: "من أين يُحرم أهل جدة للعمرة؟", answer: "تقع جدة داخل حدود المواقيت، ويقول العلماء عمومًا إن من يسكن جدة أو يقيم فيها يُحرم من مكانه. وإن كنت قد وصلت للتو من الخارج فقد يختلف الحكم، فاسأل عالمك أو مرشد مجموعتك." },
  { question: "هل توصلوننا إلى الحرم؟", answer: "نوصلك إلى فندقك، أو إلى أقرب نقطة مفتوحة للسيارات في ذلك اليوم. والشوارع الأقرب إلى الحرم كثيرًا ما تكون مغلقة، فقد تكون الدقائق الأخيرة سيرًا على الأقدام." },
  { question: "هل يمكننا الذهاب والعودة في اليوم نفسه؟", answer: "نعم. احجز العودة رحلة ثانية من مكة إلى جدة، وتبدأ كذلك من 300 ريال." },
  { question: "سأصل إلى مطار جدة، فهل هذه الصفحة المناسبة؟", answer: "للرحلات الجوية راجع صفحة التوصيل من مطار جدة إلى مكة. ويُضاف لمسافري العمرة الذين نستقبلهم في المطار 90 ريالًا رسوم موقف المطار." },
  { question: "هل تعملون ليلًا؟", answer: "نعم، على مدار الساعة، ومنها الرحلات المبكرة والمتأخرة للصلاة في الحرم." },
];
