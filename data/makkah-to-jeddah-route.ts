import type { Faq } from "@/data/faqs";
import { MP } from "@/data/makkah-photos";
import { JEDDAH_PHOTOS } from "@/data/jeddah-city-page";
import { JPORT_PHOTOS } from "@/data/jeddah-port-to-airport";
import { MJ_PHOTOS } from "@/data/makkah-pages/jeddah-makkah-routes";

/**
 * /routes/makkah-to-jeddah and its Arabic page: copy for components/routes/MakkahToJeddahRouteView.tsx (rebuilt
 * 12 Dec 2026, replacing the 30 Nov quote-only version). Angle: Umrah is done and Jeddah is the next part of the
 * trip. A "which Jeddah?" switcher of six destinations with photos and distances, the road west, Zamzam and
 * luggage, a checklist, the airport pointer and a strip of related trips.
 *
 * PRICES: derived by the owner's rules (reverse direction = same, 10 Dec 2026) from "jeddah-to-makkah": sedan 300,
 * Hyundai Staria 350, Toyota HiAce 500, GMC Yukon XL 600. Flagged to the owner for confirmation.
 * Owner operations: 24/7, stops anywhere on request, no overnight stays, drivers speak Arabic and Urdu.
 * Routing (OSRM, 12 Dec 2026) from Al-Masjid al-Haram (21.4225, 39.8262): Sulaymaniyah station 78.3 km (55 min) ·
 *   Jeddah Islamic Port 82.4 (64) · Al-Balad 82.8 (61) · Al-Safa 85.3 (62) · Tahlia 88.0 (64) · Al-Rawdah 90.4 (66) ·
 *   King Fahd's Fountain 91.6 (80) · Jeddah Waterfront 103.3 (79) · Al-Hamdaniyah 103.3 (77) · Obhur 118.2 (90).
 *   Main road: Highway 40, the Makkah–Jeddah Expressway; Bahra about 47 km from the Haram.
 * Not claimed: free waiting, guaranteed arrival times, vehicle access to every hotel near the Haram.
 */

export const MTJ_PATH = "/routes/makkah-to-jeddah";
export const MTJ_REVIEWED = "2026-12-12";

export const MTJ_PHOTOS = {
  hero: { ...JEDDAH_PHOTOS.fountain, w: 1600, h: 1067 },
  balad: { ...JEDDAH_PHOTOS.balad, w: 1600, h: 1067 },
  baladGate: { ...JEDDAH_PHOTOS.gate, w: 1600, h: 1067 },
  tahlia: MJ_PHOTOS.tahlia,
  waterfront: { ...JEDDAH_PHOTOS.waterfront, w: 1600, h: 1067 },
  rahmah: { ...JEDDAH_PHOTOS.rahmah, w: 1600, h: 1067 },
  corniche: { ...JEDDAH_PHOTOS.corniche, w: 1600, h: 1067 },
  port: JPORT_PHOTOS.port,
  gate: MP.gate,
  abraj: MP.abraj,
  t1: MP.t1,
  nabawi: MP.nabawi,
  hada: MP.hada,
};
type Pk = keyof typeof MTJ_PHOTOS;

export const MTJ = {
  h1: "Makkah to Jeddah by Private Car",
  kicker: "After Umrah · Makkah hotel → your Jeddah address",
  intro:
    "Your Umrah is complete, and Jeddah is the next part of the trip: a few days by the Red Sea, family in the city, or the old town you've always meant to see. A private car takes you from your Makkah hotel to that exact door, about 80–100 km west. From SAR 300 for the whole car.",
  summary:
    "Makkah to Jeddah is about 83–90 km by road from Al-Masjid al-Haram to central Jeddah, roughly an hour of driving on Highway 40, the Makkah–Jeddah Expressway. The seafront in the north of the city is about 100 km away and Obhur about 118 km. A private car costs from SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car, from your hotel to your address. Flying out? The Makkah to Jeddah Airport transfer is planned around your flight.",
  price: { label: "From", value: "SAR 300", note: "sedan, whole car · 24/7" },
  formTitle: "Get your price for Makkah to Jeddah",
  picker: {
    heading: "Which Jeddah are you heading for?",
    intro: "Pick a part of the city. Distances are from the Haram, driving time in light traffic.",
    items: [
      { id: "balad", name: "Al-Balad", km: "≈83 km", time: "about 1 h", photo: "balad" as Pk, text: "The old town of coral-stone houses, carved wooden balconies and covered souqs, a UNESCO World Heritage Site. Hotels here put you a short walk from the souqs.", tip: "Go in the late afternoon, when the lanes are cooler and the shops open up." },
      { id: "central", name: "Tahlia and central Jeddah", km: "≈88 km", time: "about 1 h", photo: "tahlia" as Pk, text: "Business hotels, shopping streets and the residential districts where many families stay with relatives.", tip: "Send the exact building or a location pin; central streets are one-way in places." },
      { id: "fountain", name: "King Fahd's Fountain", km: "≈92 km", time: "about 1¼ h", photo: "hero" as Pk, text: "The seafront around the fountain that throws water high over the Red Sea, best seen after sunset.", tip: "Hotels along the Corniche road here are a stroll from the promenade." },
      { id: "waterfront", name: "Jeddah Waterfront", km: "≈103 km", time: "about 1¼ h", photo: "waterfront" as Pk, text: "The long landscaped seafront in the north, with beaches, cafés and family promenades.", tip: "Ideal for a few quiet days by the sea before the flight home." },
      { id: "rahmah", name: "The northern Corniche", km: "≈100–110 km", time: "about 1¼ h", photo: "rahmah" as Pk, text: "The floating Al-Rahmah Mosque and the seafront hotels and apartments north of the city centre.", tip: "Traffic on the Corniche is busiest on weekend evenings." },
      { id: "obhur", name: "Obhur", km: "≈118 km", time: "about 1½ h", photo: "corniche" as Pk, text: "The creek and resorts at the northern tip of Jeddah, where many families keep weekend homes.", tip: "The furthest drop-off in the city; send the compound or resort name." },
    ],
  },
  road: {
    heading: "The road west",
    paragraphs: [
      "The car collects you at your hotel or at a point agreed with you. Near the Haram, cars can't always reach the entrance, so if yours is one of those streets we settle on a nearby spot the day before.",
      "Out of the valley, under the Quran Gate arch, and onto Highway 40. Bahra is roughly halfway. Within the hour the buildings of Jeddah begin, and the driver takes you through the city to your address.",
    ],
    photo: "gate" as Pk,
  },
  luggage: {
    heading: "Zamzam and luggage",
    intro: "At the end of an Umrah most families carry more than they arrived with. Tell us exactly what's coming so the right car is sent.",
    items: [
      { title: "Suitcases", text: "Count every bag, including the small ones, and say how many are large." },
      { title: "Zamzam", text: "Tell us how many containers you have. They're heavy and take up boot space." },
      { title: "Big items", text: "Wheelchairs, pushchairs or boxes of gifts: mention them so there's room." },
      { title: "Bigger groups", text: "A Toyota HiAce seats up to 11; a Staria or Yukon XL up to 7." },
    ],
  },
  checklist: {
    heading: "Before you check out",
    intro: "Tick as you go. Nothing is saved or sent.",
    items: [
      "Agree the pickup point if your hotel is right by the Haram",
      "Leave time to check out and bring the bags down",
      "Send the exact Jeddah address or a location pin",
      "Count passengers, bags and Zamzam",
      "Ask for child seats, with the children's ages",
      "Keep water and medicines in the car, not the boot",
    ],
  },
  airport: {
    heading: "Flying home instead?",
    text: "If you're going straight from Makkah to King Abdulaziz International Airport, book the airport transfer. We work back from your flight time to set the pickup.",
    href: "/routes/makkah-to-jeddah-airport",
    label: "Makkah to Jeddah Airport",
    photo: "t1" as Pk,
  },
  strip: {
    heading: "Related trips",
    items: [
      { href: "/routes/jeddah-to-makkah", label: "Jeddah to Makkah", photo: "abraj" as Pk },
      { href: "/routes/makkah-to-madinah", label: "Makkah to Madinah", photo: "nabawi" as Pk },
      { href: "/routes/makkah-to-jeddah-port", label: "Makkah to Jeddah Port", photo: "port" as Pk },
      { href: "/routes/makkah-to-taif", label: "Makkah to Taif", photo: "hada" as Pk },
    ],
    chips: [
      { href: "/taxi-service/jeddah", label: "Jeddah taxi" },
      { href: "/jeddah/hotels-to-al-balad", label: "Jeddah hotels to Al-Balad" },
      { href: "/distance/makkah-to-jeddah-distance", label: "Makkah to Jeddah distance" },
    ],
  },
  steps: [
    { title: "Send the details", text: "Makkah hotel, Jeddah address, date, time, passengers, bags and Zamzam." },
    { title: "Pick the car", text: "Sedan, Hyundai Staria, Toyota HiAce or GMC Yukon XL." },
    { title: "Get the price", text: "We confirm the car, pickup time and price, from SAR 300." },
    { title: "Travel", text: "Hotel to door, stops when you ask. Drivers speak Arabic and Urdu." },
  ],
  childSeats: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
  cta: { heading: "Book Your Makkah to Jeddah Car", text: "Send your Makkah hotel, your Jeddah address, the date, time and how many passengers and bags. We reply with your car and price." },
};

export const MTJ_FAQS: Faq[] = [
  { question: "How much is a taxi from Makkah to Jeddah?", answer: "From SAR 300 for a sedan (up to 3 passengers), SAR 350 for a Hyundai Staria, SAR 500 for a Toyota HiAce and SAR 600 for a GMC Yukon XL, one way for the whole car. We confirm your exact price when you book." },
  { question: "How far is Jeddah from Makkah?", answer: "About 83–90 km by road from the Haram to central Jeddah. The Waterfront is about 103 km away and Obhur about 118 km." },
  { question: "How long does the drive take?", answer: "About an hour to central Jeddah in light traffic, and up to 1½ hours to Obhur. Leaving the Haram area at busy times and traffic inside Jeddah add time." },
  { question: "Can you take us to a hotel or a private address?", answer: "Yes. Send the hotel name or the address, or a location pin, and the driver takes you to that door." },
  { question: "Can we go to Al-Balad or the Corniche?", answer: "Yes. Al-Balad is about 83 km from the Haram and King Fahd's Fountain about 92 km. Tell us where you're going when you book." },
  { question: "We have Zamzam and lots of bags. Which car?", answer: "Tell us how many bags and Zamzam containers you have. A Hyundai Staria or GMC Yukon XL seats up to 7, and a Toyota HiAce up to 11 with more room for luggage." },
  { question: "Can I go straight to Jeddah Airport?", answer: "Yes. Book the Makkah to Jeddah Airport transfer, where we plan the pickup back from your flight time." },
  { question: "Can you collect us late at night?", answer: "Yes, we run 24 hours a day. Tell us the time you'd like to leave your hotel." },
];

export const MTJ_UI = {
  whatsapp: "Chat on WhatsApp",
  wa: "Hello! I'd like a price for a private car from Makkah to Jeddah. My hotel, Jeddah address and date:",
  waLabel: "Prefer WhatsApp?",
  k: { picker: "Destinations", road: "The road", luggage: "Luggage", checklist: "Checklist", airport: "Flights", strip: "Connections", booking: "Booking", faq: "Questions" },
  tipLabel: "Good to know",
  stepsTitle: "Book in four steps",
  faqTitle: "Makkah to Jeddah questions",
  form: { serviceType: "Intercity Transfer", route: "Makkah to Jeddah", pickup: "Makkah", dropoff: "Jeddah", message: "Makkah hotel, Jeddah address, passengers, bags and Zamzam, child seats" },
};

export const MTJ_UI_AR: typeof MTJ_UI = {
  whatsapp: "تحدث معنا عبر واتساب",
  wa: "مرحبًا، أرغب في معرفة سعر سيارة خاصة من مكة المكرمة إلى جدة. الفندق وعنواني في جدة والتاريخ:",
  waLabel: "تفضّل واتساب؟",
  k: { picker: "الوجهات", road: "الطريق", luggage: "الأمتعة", checklist: "قائمة التحقق", airport: "الرحلات الجوية", strip: "رحلات مرتبطة", booking: "الحجز", faq: "أسئلة" },
  tipLabel: "معلومة مفيدة",
  stepsTitle: "احجز في أربع خطوات",
  faqTitle: "أسئلة عن الرحلة من مكة إلى جدة",
  form: { serviceType: "نقل بين المدن", route: "Makkah to Jeddah", pickup: "Makkah", dropoff: "Jeddah", message: "فندقك في مكة، عنوانك في جدة، عدد الركاب، الحقائب وماء زمزم، مقاعد الأطفال" },
};

export const MTJ_PHOTOS_AR: typeof MTJ_PHOTOS = {
  hero: { ...MTJ_PHOTOS.hero, alt: "نافورة الملك فهد في جدة تقذف الماء في سماء الغروب البرتقالية فوق النخيل", caption: "نافورة الملك فهد عند الغروب" },
  balad: { ...MTJ_PHOTOS.balad, alt: "بيوت حجازية تقليدية بشرفات خشبية حول ساحة في البلد بجدة", caption: "البيوت التقليدية حول بيت البلد في جدة التاريخية" },
  baladGate: { ...MTJ_PHOTOS.baladGate, alt: "بوابة مرممة من الحجر المرجاني بأبراج دائرية في جدة التاريخية", caption: "بوابة مرممة في البلد" },
  tahlia: { ...MTJ_PHOTOS.tahlia, alt: "شارع واسع تحفه النخيل في وسط جدة من الأعلى، مع السيارات والمباني الإدارية", caption: "شارع التحلية في وسط جدة" },
  waterfront: { ...MTJ_PHOTOS.waterfront, alt: "منظر جوي لواجهة جدة البحرية والكورنيش ومسجد على الشاطئ والأبراج بجانب البحر الأحمر", caption: "واجهة جدة البحرية" },
  rahmah: { ...MTJ_PHOTOS.rahmah, alt: "مسجد الرحمة الأبيض فوق الماء على كورنيش جدة بجوار منحوتة برونزية كبيرة", caption: "مسجد الرحمة على الكورنيش" },
  corniche: { ...MTJ_PHOTOS.corniche, alt: "ممشى كورنيش جدة بأعمدة الإنارة والأبراج بجانب البحر الأحمر", caption: "ممشى الكورنيش" },
  port: { ...MTJ_PHOTOS.port, alt: "ميناء جدة الإسلامي عبر مياه البحر الأحمر الزرقاء، مع الرافعات والأرصفة على الشاطئ", caption: "ميناء جدة الإسلامي من البحر" },
  gate: { ...MTJ_PHOTOS.gate, alt: "قوس بوابة مكة (بوابة القرآن) فوق الطريق السريع عند مدخل مكة من جهة جدة", caption: "بوابة مكة على طريق جدة" },
  abraj: { ...MTJ_PHOTOS.abraj, alt: "أبراج البيت وبرج الساعة بجوار مآذن المسجد الحرام في مكة", caption: "أبراج البيت، مكة المكرمة" },
  t1: { ...MTJ_PHOTOS.t1, alt: "السقف المنحني ومظلات المدخل في الصالة 1 بمطار الملك عبدالعزيز الدولي في جدة", caption: "الصالة 1 في مطار الملك عبدالعزيز الدولي" },
  nabawi: { ...MTJ_PHOTOS.nabawi, alt: "ساحة المسجد النبوي في المدينة المنورة عند الغسق، مع المآذن والقبة الخضراء منعكسة على الرخام", caption: "المسجد النبوي الشريف" },
  hada: { ...MTJ_PHOTOS.hada, alt: "طريق يتعرج عبر وادٍ عميق بين سلاسل جبلية ضبابية على جرف الهدا", caption: "الطريق صعودًا عبر جبال الهدا" },
};

export const MTJ_AR: typeof MTJ = {
  h1: "من مكة المكرمة إلى جدة بسيارة خاصة",
  kicker: "بعد العمرة · من فندقك في مكة إلى عنوانك في جدة",
  intro:
    "أتممت عمرتك، وجدة هي المحطة التالية: أيام قليلة على البحر الأحمر، أو أهل في المدينة، أو البلد القديمة التي طالما أردت رؤيتها. تنقلك سيارة خاصة من فندقك في مكة إلى ذلك الباب بعينه، على بعد نحو 80 إلى 100 كم غربًا. من 300 ريال للسيارة كاملة.",
  summary:
    "تبلغ المسافة من مكة المكرمة إلى جدة نحو 83 إلى 90 كم بالطريق من المسجد الحرام إلى وسط جدة، أي قرابة ساعة من القيادة على الطريق السريع 40 (طريق مكة جدة السريع). والواجهة البحرية في شمال المدينة على بعد نحو 100 كم، وأبحر نحو 118 كم. سعر السيارة الخاصة من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة، من فندقك إلى عنوانك. مسافر جوًا؟ التوصيل من مكة إلى مطار جدة يُخطَّط حول موعد رحلتك.",
  price: { label: "من", value: "300 ريال", note: "سيدان، للسيارة كاملة · على مدار الساعة" },
  formTitle: "اعرف سعر رحلتك من مكة إلى جدة",
  picker: {
    heading: "إلى أي جزء من جدة؟",
    intro: "اختر جزءًا من المدينة. المسافات من الحرم، ووقت القيادة في حركة سير خفيفة.",
    items: [
      { id: "balad", name: "البلد", km: "نحو 83 كم", time: "نحو ساعة", photo: "balad", text: "البلدة القديمة ببيوتها من الحجر المرجاني ورواشينها الخشبية وأسواقها المسقوفة، وهي من مواقع التراث العالمي لليونسكو. والفنادق هنا على مسافة قصيرة سيرًا من الأسواق.", tip: "زرها في آخر العصر، حين تبرد الأزقة وتفتح المحلات." },
      { id: "central", name: "التحلية ووسط جدة", km: "نحو 88 كم", time: "نحو ساعة", photo: "tahlia", text: "فنادق الأعمال وشوارع التسوق والأحياء السكنية التي تقيم فيها عائلات كثيرة عند الأقارب.", tip: "أرسل اسم المبنى أو موقعًا على الخريطة؛ فبعض شوارع الوسط باتجاه واحد." },
      { id: "fountain", name: "نافورة الملك فهد", km: "نحو 92 كم", time: "نحو ساعة وربع", photo: "hero", text: "الواجهة البحرية حول النافورة التي ترمي الماء عاليًا فوق البحر الأحمر، وأجمل ما تكون بعد الغروب.", tip: "الفنادق على طريق الكورنيش هنا على بعد خطوات من الممشى." },
      { id: "waterfront", name: "واجهة جدة البحرية", km: "نحو 103 كم", time: "نحو ساعة وربع", photo: "waterfront", text: "الواجهة البحرية الطويلة في الشمال، بشواطئها ومقاهيها وممشاها العائلي.", tip: "مثالية لأيام هادئة على البحر قبل رحلة العودة." },
      { id: "rahmah", name: "شمال الكورنيش", km: "نحو 100 إلى 110 كم", time: "نحو ساعة وربع", photo: "rahmah", text: "مسجد الرحمة العائم، والفنادق والشقق المطلة على البحر شمال وسط المدينة.", tip: "حركة السير على الكورنيش في أشدها مساء عطلة نهاية الأسبوع." },
      { id: "obhur", name: "أبحر", km: "نحو 118 كم", time: "نحو ساعة ونصف", photo: "corniche", text: "الشرم والمنتجعات في الطرف الشمالي لجدة، حيث لكثير من العائلات بيوت لعطلة نهاية الأسبوع.", tip: "أبعد نقطة توصيل في المدينة؛ أرسل اسم المجمع أو المنتجع." },
    ],
  },
  road: {
    heading: "الطريق غربًا",
    paragraphs: [
      "تستلمك السيارة من فندقك أو من نقطة نتفق عليها معك. وقرب الحرم لا تصل السيارات دائمًا إلى المدخل، فإن كان فندقك في أحد تلك الشوارع نتفق على مكان قريب في اليوم السابق.",
      "تخرج من الوادي، وتمر تحت قوس بوابة القرآن، ثم إلى الطريق 40. وبحرة في منتصف الطريق تقريبًا. وخلال ساعة تبدأ مباني جدة، ويأخذك السائق عبر المدينة إلى عنوانك.",
    ],
    photo: "gate",
  },
  luggage: {
    heading: "ماء زمزم والأمتعة",
    intro: "في نهاية العمرة تحمل أكثر العائلات أكثر مما جاءت به. أخبرنا بما معك بالضبط لتصل السيارة المناسبة.",
    items: [
      { title: "الحقائب", text: "عُدّ كل حقيبة، صغيرة كانت أو كبيرة، وأخبرنا كم منها كبير." },
      { title: "ماء زمزم", text: "أخبرنا بعدد العبوات، فهي ثقيلة وتأخذ مساحة من الصندوق." },
      { title: "الأغراض الكبيرة", text: "الكراسي المتحركة وعربات الأطفال وصناديق الهدايا: اذكرها ليكون لها مكان." },
      { title: "المجموعات الأكبر", text: "تويوتا هايس تتسع حتى 11 راكبًا، وستاريا أو يوكن إكس إل حتى 7." },
    ],
  },
  checklist: {
    heading: "قبل تسجيل الخروج",
    intro: "ضع علامة على كل بند. لا يُحفظ شيء ولا يُرسل.",
    items: [
      "اتفق معنا على نقطة الاستلام إن كان فندقك ملاصقًا للحرم",
      "اترك وقتًا لتسجيل الخروج وإنزال الحقائب",
      "أرسل عنوانك الدقيق في جدة أو موقعًا على الخريطة",
      "عُدّ الركاب والحقائب وعبوات زمزم",
      "اطلب مقاعد الأطفال مع أعمار الأطفال",
      "أبقِ الماء والأدوية معك في السيارة، لا في الصندوق",
    ],
  },
  airport: {
    heading: "مسافر جوًا بدل ذلك؟",
    text: "إن كنت متجهًا مباشرة من مكة إلى مطار الملك عبدالعزيز الدولي فاحجز توصيل المطار. نحسب وقت الاستلام بالرجوع من موعد رحلتك.",
    href: "/routes/makkah-to-jeddah-airport",
    label: "من مكة إلى مطار جدة",
    photo: "t1",
  },
  strip: {
    heading: "رحلات ذات صلة",
    items: [
      { href: "/routes/jeddah-to-makkah", label: "من جدة إلى مكة", photo: "abraj" },
      { href: "/routes/makkah-to-madinah", label: "من مكة إلى المدينة", photo: "nabawi" },
      { href: "/routes/makkah-to-jeddah-port", label: "من مكة إلى ميناء جدة", photo: "port" },
      { href: "/routes/makkah-to-taif", label: "من مكة إلى الطائف", photo: "hada" },
    ],
    chips: [
      { href: "/taxi-service/jeddah", label: "تاكسي جدة" },
      { href: "/jeddah/hotels-to-al-balad", label: "من فنادق جدة إلى البلد" },
      { href: "/distance/makkah-to-jeddah-distance", label: "المسافة من مكة إلى جدة" },
    ],
  },
  steps: [
    { title: "أرسل التفاصيل", text: "فندقك في مكة، وعنوانك في جدة، والتاريخ والوقت، وعدد الركاب والحقائب وعبوات زمزم." },
    { title: "اختر السيارة", text: "سيدان أو هيونداي ستاريا أو تويوتا هايس أو جي إم سي يوكن إكس إل." },
    { title: "استلم السعر", text: "نؤكد لك السيارة ووقت الاستلام والسعر، من 300 ريال." },
    { title: "سافر", text: "من الفندق إلى الباب، والتوقف متى طلبت. السائقون يتحدثون العربية والأردية." },
  ],
  childSeats: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وبأعمار الأطفال لنؤكد توفرها.",
  cta: { heading: "احجز سيارتك من مكة إلى جدة", text: "أرسل فندقك في مكة، وعنوانك في جدة، والتاريخ والوقت، وعدد الركاب والحقائب، ونرد عليك بالسيارة والسعر." },
};

export const MTJ_FAQS_AR: Faq[] = [
  { question: "كم سعر التاكسي من مكة إلى جدة؟", answer: "من 300 ريال للسيدان (حتى 3 ركاب)، و350 ريالًا لهيونداي ستاريا، و500 ريال لتويوتا هايس، و600 ريال لجي إم سي يوكن إكس إل، للاتجاه الواحد وللسيارة كاملة. نؤكد لك السعر الدقيق عند الحجز." },
  { question: "كم تبعد جدة عن مكة؟", answer: "نحو 83 إلى 90 كم بالطريق من الحرم إلى وسط جدة. والواجهة البحرية على بعد نحو 103 كم، وأبحر نحو 118 كم." },
  { question: "كم تستغرق الرحلة؟", answer: "نحو ساعة إلى وسط جدة في حركة سير خفيفة، وحتى ساعة ونصف إلى أبحر. والخروج من منطقة الحرم في أوقات الزحام وحركة السير داخل جدة يزيدان الوقت." },
  { question: "هل توصلوننا إلى فندق أو عنوان خاص؟", answer: "نعم. أرسل اسم الفندق أو العنوان أو موقعًا على الخريطة، ويوصلك السائق إلى ذلك الباب." },
  { question: "هل يمكننا الذهاب إلى البلد أو الكورنيش؟", answer: "نعم. البلد على بعد نحو 83 كم من الحرم، ونافورة الملك فهد نحو 92 كم. أخبرنا بوجهتك عند الحجز." },
  { question: "معنا ماء زمزم وحقائب كثيرة، فأي سيارة نختار؟", answer: "أخبرنا بعدد الحقائب وعبوات زمزم. هيونداي ستاريا أو جي إم سي يوكن إكس إل تتسعان حتى 7 ركاب، وتويوتا هايس حتى 11 مع مساحة أكبر للأمتعة." },
  { question: "هل يمكنني الذهاب مباشرة إلى مطار جدة؟", answer: "نعم. احجز التوصيل من مكة إلى مطار جدة، ونحسب فيه وقت الاستلام بالرجوع من موعد رحلتك." },
  { question: "هل تستلموننا في وقت متأخر من الليل؟", answer: "نعم، نعمل على مدار الساعة. أخبرنا بالوقت الذي تريد مغادرة فندقك فيه." },
];
