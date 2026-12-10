import type { Faq } from "@/data/faqs";

/**
 * /routes/dammam-airport-to-bahrain — copy for components/routes/DmmBahrainRouteView.tsx (rebuilt 10 Dec 2026).
 *
 * OWNER-CONFIRMED: one car and one driver from the pickup to the Bahrain address (1 Dec 2026); toll wording
 * verbatim (see data/dammam-to-bahrain-route.ts); 24/7, stops on request, no overnight stays (owner operations).
 * DMM rules (21 Nov 2026, lib/airport-ops.ts): flight tracking YES; the meeting point is confirmed individually
 * with the booking (no arrivals-hall, name-board or pickup-zone promise); waiting is NOT advertised as free;
 * no luggage-help promise. Prices (owner price list, 10 Dec 2026; airport = city price): sedan from 500 SAR,
 * full-size SUV from 600 SAR, starting prices for the whole car.
 * NOT stated: fixed / all-in price, crossing times, peak-time claims, "meet and greet", free waiting.
 *
 * Routing (OSRM, 10 Dec 2026) from King Fahd International Airport (26.4712, 49.7979):
 *   Seef 98.8 km 72 min · Riffa 100.7 km 75 min · central Manama (Bab Al Bahrain) 103.2 km 74 min ·
 *   Juffair 103.5 km 75 min · Bahrain Bay 104.0 km 77 min · Bahrain International Airport 110.5 km 83 min ·
 *   Amwaj Islands 115.7 km 85 min. Along the line to Manama: Passport Island ≈73 km, Umm an Nasan ≈80 km,
 *   Al Jasra ≈86 km, so the causeway starts ≈61 km out. Roads: Airport Rd → King Fahd Rd → Abu Hadriyah Rd →
 *   GCC Rd (Majlis Al Taawun) → King Fahd Causeway, passing west of Dammam and Khobar rather than through them.
 *   DMM → central Dammam 37 km (data/dammam-airport-page.ts).
 * Facts: Wikipedia "King Fahd International Airport" (IATA DMM), "King Fahd Causeway". Official sources checked
 *   1 Dec 2026: evisa.gov.bh, kfca.sa/en, zatca.gov.sa.
 */

export const DMB_PATH = "/routes/dammam-airport-to-bahrain";
export const DMB_REVIEWED = "2026-12-10";

const commons = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const DMB_PHOTOS = {
  hero: {
    src: "/images/dammam/king-fahd-airport-terminal-apron.webp",
    alt: "The passenger terminal of King Fahd International Airport in Dammam seen from the apron at dawn, with its name on the facade, boarding stairs and service vehicles in front",
    caption: "King Fahd International Airport (DMM), Dammam",
    w: 960,
    h: 600,
    credit: { title: "King Fahd Airport mosque 2", author: "Ashashyou", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("King Fahd Airport mosque 2.jpg") },
  },
  border: {
    src: "/images/bahrain/causeway-border-area.webp",
    alt: "An aerial view of the border area on the King Fahd Causeway, with the long bridge running out to sea and buildings beside the road",
    caption: "The border area on the King Fahd Causeway, about 73 km from the airport",
    w: 1600,
    h: 1058,
    credit: { title: "KingFahdCauseway01", author: "Navin Shetty Brahmavar", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", source: commons("KingFahdCauseway01.jpg") },
  },
  bay: {
    src: "/images/bahrain/bahrain-bay-manama-towers.webp",
    alt: "Towers around Bahrain Bay in Manama under a hazy sky, with the twisting glass tower in the centre and the twin sails of the Bahrain Financial Harbour on the left",
    caption: "Bahrain Bay, Manama",
    w: 1400,
    h: 704,
    credit: { title: "Manama Bahrain Bay 01", author: "Zairon", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: commons("Manama Bahrain Bay 01.jpg") },
  },
};

export const DMB = {
  h1: "Dammam Airport to Bahrain Private Transfer",
  kicker: "King Fahd International Airport (DMM) → Bahrain",
  summary:
    "A private car from King Fahd International Airport (DMM) straight to your address in Bahrain, with the same driver across the King Fahd Causeway: about 103 km to central Manama, roughly 1¼ hours of driving plus the border. Your flight is tracked. Sedan from 500 SAR, SUV from 600 SAR, for the whole car.",
  intro:
    "Land at King Fahd International Airport, get in one car and get out in Bahrain. The driver takes the highways west of Dammam and Khobar straight to the causeway, so you don't go through either city on the way.",
  board: {
    title: "From DMM",
    note: "Road distance from the airport and normal driving time. Add your time at the border.",
    rows: [
      { to: "Seef", km: "99 km", time: "1 h 10" },
      { to: "Riffa", km: "101 km", time: "1 h 15" },
      { to: "Manama", km: "103 km", time: "1 h 15" },
      { to: "Juffair", km: "104 km", time: "1 h 15" },
      { to: "Bahrain Bay", km: "104 km", time: "1 h 20" },
      { to: "BAH Airport", km: "111 km", time: "1 h 25" },
      { to: "Amwaj Islands", km: "116 km", time: "1 h 25" },
    ],
  },
  timeline: {
    heading: "From landing to Bahrain",
    intro: "What happens after you touch down, with distances from the airport on the way to central Manama.",
    items: [
      { km: "Before", title: "Send your flight number", text: "We track the flight, so the pickup follows your real landing time, early or late." },
      { km: "0 km", title: "Meet your driver", text: "At the meeting point confirmed with your booking. Follow those instructions rather than looking for a sign." },
      { km: "≈61 km", title: "Straight to the causeway", text: "Airport Road, King Fahd Road and the GCC Road take you past Dammam and Khobar without driving through them." },
      { km: "≈73 km", title: "Passport Island", text: "Saudi exit, then Bahraini entry and customs. The car and driver stay with you." },
      { km: "≈86 km", title: "Into Bahrain", text: "Off the causeway at Al Jasra and onto the highways towards Manama." },
      { km: "≈99–116 km", title: "Your door", text: "Hotel, home or office anywhere in Bahrain." },
    ],
  },
  send: {
    heading: "What to send when you book",
    items: [
      "Flight number and landing date",
      "Your Bahrain address, hotel name or a map pin",
      "Number of passengers and suitcases",
      "Child seats, if you need them, with the children's ages",
    ],
  },
  delays: {
    heading: "If your flight is late",
    text: "Because we track the flight, the pickup is planned around when you actually land. Waiting time isn't advertised as free: anything about waiting is set out in your confirmed booking. If your plans change, message us on WhatsApp.",
  },
  why: [
    { title: "One car, airport to Bahrain", text: "No airport taxi, no second booking at the border." },
    { title: "Toll, insurance and permits", text: "The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
    { title: "Day and night", text: "We work 24/7, so late arrivals are fine." },
    { title: "Stops on request", text: "Prayer, food or a rest after the flight: just ask." },
  ],
  border: {
    heading: "At Passport Island",
    paragraphs: [
      "About 73 km from the airport, the causeway reaches Passport Island, where both countries check you: Saudi passport control first, then Bahraini entry and customs.",
      "Time there depends on traffic and the officers on duty, so we don't promise a crossing time. The King Fahd Causeway Authority publishes average crossing times.",
    ],
  },
  documents: {
    heading: "Documents for Bahrain",
    items: [
      "A valid passport (or other valid travel document) for every passenger, children included",
      "Bahrain entry permission if your nationality needs it; many visitors can use the eVisa",
      "Saudi residents: your Iqama and valid exit and re-entry permission",
      "Anything you need to declare at customs",
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "Bahrain eVisa" },
      { href: "https://www.kfca.sa/en", label: "King Fahd Causeway Authority" },
      { href: "https://zatca.gov.sa/en/", label: "Saudi customs (ZATCA)" },
    ],
    note: "Entry decisions belong to the Saudi and Bahraini authorities. Check the rules for your nationality before you fly.",
  },
  city: {
    heading: "Starting in Dammam city instead?",
    text: "From central Dammam it's a shorter drive, about 73 km to Manama, at the same starting price.",
    href: "/routes/dammam-to-bahrain",
    label: "Dammam to Bahrain",
  },
  ret: {
    heading: "Flying out of Dammam later?",
    text: "We also drive the other way, from Bahrain back to King Fahd International Airport for your departure. Allow plenty of time for the border before check-in.",
    href: "/routes/bahrain-airport-to-dammam",
    label: "Bahrain Airport to Dammam",
  },
  childSeats: "Child seats can be requested. Please tell us how many you need and the children's ages so availability can be confirmed.",
  cta: {
    heading: "Book Your Dammam Airport to Bahrain Car",
    text: "Send your flight number, Bahrain address and number of passengers. We reply with your price and the car.",
  },
};

export const DMB_FAQS: Faq[] = [
  { question: "How much is a taxi from Dammam Airport to Bahrain?", answer: "A private sedan from King Fahd International Airport to Bahrain starts from 500 SAR and a full-size SUV from 600 SAR, one way for the whole car. It's the same starting price as from Dammam city. Send your flight and address and we confirm the exact price." },
  { question: "How far is Dammam Airport from Bahrain?", answer: "About 103 km by road from King Fahd International Airport to central Manama, roughly 1¼ hours of driving plus time at the border. Seef is about 99 km and Bahrain International Airport about 111 km." },
  { question: "Do we drive through Dammam city?", answer: "No. The usual route takes Airport Road, King Fahd Road and the GCC Road past Dammam and Khobar, reaching the causeway about 61 km from the airport." },
  { question: "Where do I meet my driver at Dammam Airport?", answer: "At the meeting point confirmed with your booking. Follow those instructions rather than expecting a particular spot or sign." },
  { question: "What if my flight is delayed?", answer: "We track your flight, so the pickup is planned around when you actually land. Waiting isn't advertised as free; anything about waiting is set out in your confirmed booking." },
  { question: "Do I change cars at the border?", answer: "No. The same driver and car take you from the airport across the King Fahd Causeway to your address in Bahrain." },
  { question: "Are the causeway toll and insurance included?", answer: "Yes. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
  { question: "What documents do I need?", answer: "A valid passport for every passenger and any Bahrain entry permission your nationality needs; many visitors can use Bahrain's eVisa. Saudi residents also need their Iqama and valid exit and re-entry permission." },
  { question: "Can you take me to Bahrain International Airport?", answer: "Yes. It's about 111 km from King Fahd International Airport, roughly 1 hour 25 minutes of driving plus the border. Leave a generous margin for the crossing before your flight." },
  { question: "Do you pick up late at night?", answer: "Yes. We work 24/7." },
];

/** Interface labels for DmmBahrainRouteView, per locale. */
export const DMB_UI = {
  seePrices: "See cars and prices",
  waFlight: "WhatsApp your flight",
  wa: "Hello! I'd like a price for a private car from Dammam Airport (King Fahd International) to Bahrain. My flight number is:",
  waLabel: "Prefer WhatsApp?",
  boardTo: "Bahrain",
  cols: { to: "To", road: "Road", drive: "Drive" },
  boardCaption: "Road distance and driving time from King Fahd International Airport to places in Bahrain",
  sendWa: "Send it on WhatsApp",
  k: { journey: "The journey", booking: "Booking", delays: "Delays", why: "Same driver, same car", border: "The border", faq: "Questions" },
  whyTitle: "Why book one car from the airport",
  relatedLabel: "Related trips",
  faqTitle: "Dammam Airport to Bahrain questions",
  chips: {
    causeway: { href: "/border-transfers/bahrain-causeway", label: "King Fahd Causeway transfers" },
    airport: { href: "/airport-transfer/dammam-airport", label: "Dammam Airport transfers" },
    related: [
      { href: "/routes/khobar-to-bahrain", label: "Khobar to Bahrain" },
      { href: "/routes/riyadh-to-bahrain", label: "Riyadh to Bahrain" },
      { href: "/distance/dammam-airport-to-bahrain-distance", label: "Dammam Airport to Bahrain distance" },
      { href: "/taxi-service/dammam", label: "Dammam taxi service" },
    ],
  },
  form: { serviceType: "Cross-border Transfer", route: "Dammam Airport to Bahrain", pickup: "King Fahd International Airport (DMM)", dropoff: "Bahrain", message: "Flight number, Bahrain address, bags, child seats" },
};

export const DMB_UI_AR: typeof DMB_UI = {
  seePrices: "السيارات والأسعار",
  waFlight: "أرسل رحلتك عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مطار الملك فهد الدولي بالدمام إلى البحرين. رقم رحلتي:",
  waLabel: "تفضّل واتساب؟",
  boardTo: "البحرين",
  cols: { to: "إلى", road: "الطريق", drive: "القيادة" },
  boardCaption: "المسافة بالطريق ومدة القيادة من مطار الملك فهد الدولي إلى مناطق البحرين",
  sendWa: "أرسلها عبر واتساب",
  k: { journey: "الرحلة", booking: "الحجز", delays: "التأخير", why: "السائق نفسه والسيارة نفسها", border: "الحدود", faq: "أسئلة" },
  whyTitle: "لماذا تحجز سيارة واحدة من المطار",
  relatedLabel: "رحلات ذات صلة",
  faqTitle: "أسئلة عن الرحلة من مطار الدمام إلى البحرين",
  chips: {
    causeway: { href: "/border-transfers/bahrain-causeway", label: "النقل عبر جسر الملك فهد" },
    airport: { href: "/airport-transfer/dammam-airport", label: "النقل من مطار الدمام" },
    related: [
      { href: "/routes/khobar-to-bahrain", label: "من الخبر إلى البحرين" },
      { href: "/routes/riyadh-to-bahrain", label: "من الرياض إلى البحرين" },
      { href: "/distance/dammam-airport-to-bahrain-distance", label: "المسافة من مطار الدمام إلى البحرين" },
      { href: "/taxi-service/dammam", label: "تاكسي الدمام" },
    ],
  },
  form: { serviceType: "نقل عبر الحدود", route: "Dammam Airport to Bahrain", pickup: "King Fahd International Airport (DMM)", dropoff: "Bahrain", message: "رقم الرحلة، العنوان في البحرين، الحقائب، مقاعد الأطفال" },
};

export const DMB_PHOTOS_AR: typeof DMB_PHOTOS = {
  hero: { ...DMB_PHOTOS.hero, alt: "مبنى الركاب في مطار الملك فهد الدولي بالدمام من ساحة الطائرات عند الفجر، واسم المطار على الواجهة وسلالم الصعود وعربات الخدمة أمامه", caption: "مطار الملك فهد الدولي (DMM)، الدمام" },
  border: { ...DMB_PHOTOS.border, alt: "منظر جوي لمنطقة الحدود على جسر الملك فهد، والجسر الطويل ممتد في البحر والمباني بجانب الطريق", caption: "منطقة الحدود على جسر الملك فهد، على بعد نحو 73 كم من المطار" },
  bay: { ...DMB_PHOTOS.bay, alt: "أبراج خليج البحرين في المنامة تحت سماء ضبابية، والبرج الزجاجي الملتوي في الوسط وبرجا مرفأ البحرين المالي على اليسار", caption: "خليج البحرين، المنامة" },
};

export const DMB_AR: typeof DMB = {
  h1: "نقل خاص من مطار الدمام إلى البحرين",
  kicker: "مطار الملك فهد الدولي (DMM) ← البحرين",
  summary:
    "سيارة خاصة من مطار الملك فهد الدولي (DMM) مباشرة إلى عنوانك في البحرين، مع السائق نفسه عبر جسر الملك فهد: نحو 103 كم إلى وسط المنامة، وقرابة ساعة وربع من القيادة إضافة إلى الحدود. نتابع رحلتك الجوية. السيدان يبدأ من 500 ريال والـSUV من 600 ريال، للسيارة كاملة.",
  intro:
    "تهبط في مطار الملك فهد الدولي، وتركب سيارة واحدة، وتنزل في البحرين. يسلك السائق الطرق السريعة غرب الدمام والخبر مباشرة إلى الجسر، فلا تمر بأي من المدينتين في الطريق.",
  board: {
    title: "من DMM",
    note: "المسافة بالطريق من المطار ومدة القيادة المعتادة. أضف وقت الحدود.",
    rows: [
      { to: "السيف", km: "99 كم", time: "1 س 10 د" },
      { to: "الرفاع", km: "101 كم", time: "1 س 15 د" },
      { to: "المنامة", km: "103 كم", time: "1 س 15 د" },
      { to: "الجفير", km: "104 كم", time: "1 س 15 د" },
      { to: "خليج البحرين", km: "104 كم", time: "1 س 20 د" },
      { to: "مطار البحرين", km: "111 كم", time: "1 س 25 د" },
      { to: "جزر أمواج", km: "116 كم", time: "1 س 25 د" },
    ],
  },
  timeline: {
    heading: "من الهبوط إلى البحرين",
    intro: "ما يحدث بعد هبوط طائرتك، مع المسافات من المطار على الطريق إلى وسط المنامة.",
    items: [
      { km: "قبل الرحلة", title: "أرسل رقم رحلتك", text: "نتابع الرحلة الجوية، فيتبع موعد الاستلام وقت هبوطك الفعلي، مبكرًا كان أو متأخرًا." },
      { km: "0 كم", title: "قابل سائقك", text: "في نقطة اللقاء المؤكدة مع حجزك. اتبع تلك التعليمات بدلًا من البحث عن لافتة." },
      { km: "نحو 61 كم", title: "مباشرة إلى الجسر", text: "طريق المطار وطريق الملك فهد وطريق مجلس التعاون تمر بك بجوار الدمام والخبر دون الدخول إليهما." },
      { km: "نحو 73 كم", title: "جزيرة الجوازات", text: "الخروج السعودي، ثم الدخول والجمارك البحرينية. يبقى معك السائق والسيارة." },
      { km: "نحو 86 كم", title: "داخل البحرين", text: "النزول من الجسر عند الجسرة، ثم الطرق السريعة نحو المنامة." },
      { km: "نحو 99–116 كم", title: "باب وجهتك", text: "فندق أو منزل أو مكتب في أي مكان بالبحرين." },
    ],
  },
  send: {
    heading: "ما ترسله عند الحجز",
    items: [
      "رقم الرحلة وتاريخ الوصول",
      "عنوانك في البحرين أو اسم الفندق أو موقع على الخريطة",
      "عدد الركاب والحقائب",
      "مقاعد الأطفال إن احتجتها، مع أعمار الأطفال",
    ],
  },
  delays: {
    heading: "إذا تأخرت رحلتك",
    text: "لأننا نتابع الرحلة، يُخطَّط الاستلام حسب وقت هبوطك الفعلي. وقت الانتظار غير معلن على أنه مجاني: أي ترتيبات للانتظار تُذكر في حجزك المؤكد. وإذا تغيرت خططك، راسلنا عبر واتساب.",
  },
  why: [
    { title: "سيارة واحدة من المطار إلى البحرين", text: "لا تاكسي مطار ولا حجز ثانٍ عند الحدود." },
    { title: "الرسوم والتأمين والتصاريح", text: "رسوم عبور الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
    { title: "ليلًا ونهارًا", text: "نعمل على مدار الساعة، فالوصول المتأخر لا مشكلة فيه." },
    { title: "توقف عند الطلب", text: "للصلاة أو الطعام أو الراحة بعد الرحلة: اطلب ذلك فقط." },
  ],
  border: {
    heading: "في جزيرة الجوازات",
    paragraphs: [
      "على بعد نحو 73 كم من المطار يصل الجسر إلى جزيرة الجوازات، حيث يُجري البلدان إجراءاتهما: الجوازات السعودية أولًا، ثم الدخول والجمارك البحرينية.",
      "تعتمد المدة هناك على الازدحام والموظفين المناوبين، لذلك لا نَعِد بوقت محدد للعبور. تنشر المؤسسة العامة لجسر الملك فهد متوسط أوقات العبور.",
    ],
  },
  documents: {
    heading: "مستندات دخول البحرين",
    items: [
      "جواز سفر ساري (أو وثيقة سفر سارية) لكل راكب بمن فيهم الأطفال",
      "إذن دخول البحرين إذا كانت جنسيتك تحتاجه، ويستطيع كثير من الزوار استخدام التأشيرة الإلكترونية",
      "المقيمون في السعودية: الإقامة وتأشيرة خروج وعودة سارية",
      "أي شيء يلزم الإفصاح عنه في الجمارك",
    ],
    sources: [
      { href: "https://www.evisa.gov.bh/", label: "التأشيرة الإلكترونية للبحرين" },
      { href: "https://www.kfca.sa/en", label: "المؤسسة العامة لجسر الملك فهد" },
      { href: "https://zatca.gov.sa/en/", label: "هيئة الزكاة والضريبة والجمارك" },
    ],
    note: "قرارات الدخول تعود إلى السلطات السعودية والبحرينية. تحقق من القواعد الخاصة بجنسيتك قبل رحلتك.",
  },
  city: {
    heading: "ستنطلق من مدينة الدمام بدلًا من المطار؟",
    text: "من وسط الدمام الطريق أقصر، نحو 73 كم إلى المنامة، وبسعر البداية نفسه.",
    href: "/routes/dammam-to-bahrain",
    label: "من الدمام إلى البحرين",
  },
  ret: {
    heading: "ستغادر من مطار الدمام لاحقًا؟",
    text: "نوصلك أيضًا في الاتجاه المعاكس، من البحرين إلى مطار الملك فهد الدولي لرحلة مغادرتك. اترك وقتًا كافيًا للحدود قبل تسجيل الوصول.",
    href: "/routes/bahrain-airport-to-dammam",
    label: "من مطار البحرين إلى الدمام",
  },
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
  cta: {
    heading: "احجز سيارتك من مطار الدمام إلى البحرين",
    text: "أرسل رقم رحلتك وعنوانك في البحرين وعدد الركاب، ونرد عليك بالسعر والسيارة.",
  },
};

export const DMB_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مطار الدمام إلى البحرين؟", answer: "يبدأ سعر السيدان الخاصة من مطار الملك فهد الدولي إلى البحرين من 500 ريال، والـSUV الكبيرة من 600 ريال، للاتجاه الواحد وللسيارة كاملة. وهو سعر البداية نفسه من مدينة الدمام. أرسل رحلتك وعنوانك ونؤكد لك السعر النهائي." },
  { question: "كم يبعد مطار الدمام عن البحرين؟", answer: "نحو 103 كم بالطريق من مطار الملك فهد الدولي إلى وسط المنامة، وقرابة ساعة وربع من القيادة إضافة إلى وقت الحدود. السيف على بعد نحو 99 كم، ومطار البحرين الدولي نحو 111 كم." },
  { question: "هل نمر بمدينة الدمام؟", answer: "لا. يسلك الطريق المعتاد طريق المطار وطريق الملك فهد وطريق مجلس التعاون بجوار الدمام والخبر، ويصل إلى الجسر على بعد نحو 61 كم من المطار." },
  { question: "أين ألتقي بالسائق في مطار الدمام؟", answer: "في نقطة اللقاء المؤكدة مع حجزك. اتبع تلك التعليمات بدلًا من توقع مكان أو لافتة بعينها." },
  { question: "ماذا لو تأخرت رحلتي؟", answer: "نتابع رحلتك الجوية، فيُخطَّط الاستلام حسب وقت هبوطك الفعلي. وقت الانتظار غير معلن على أنه مجاني، وأي ترتيبات للانتظار تُذكر في حجزك المؤكد." },
  { question: "هل أغيّر السيارة عند الحدود؟", answer: "لا. السائق والسيارة نفسهما ينقلانك من المطار عبر جسر الملك فهد إلى عنوانك في البحرين." },
  { question: "هل رسوم الجسر والتأمين مشمولة؟", answer: "نعم. رسوم عبور الجسر وتأمين المركبة وتصاريحها في البحرين مشمولة في عرض السعر." },
  { question: "ما المستندات المطلوبة؟", answer: "جواز سفر ساري لكل راكب وأي إذن دخول إلى البحرين تحتاجه جنسيتك، ويستطيع كثير من الزوار استخدام التأشيرة الإلكترونية البحرينية. ويحتاج المقيمون في السعودية أيضًا إلى الإقامة وتأشيرة خروج وعودة سارية." },
  { question: "هل توصلونني إلى مطار البحرين الدولي؟", answer: "نعم. يبعد نحو 111 كم عن مطار الملك فهد الدولي، أي قرابة ساعة و25 دقيقة من القيادة إضافة إلى الحدود. اترك هامشًا واسعًا للعبور قبل رحلتك." },
  { question: "هل تستقبلون الرحلات المتأخرة ليلًا؟", answer: "نعم. نعمل على مدار الساعة." },
];
