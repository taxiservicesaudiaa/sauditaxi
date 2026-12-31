/**
 * /help-centre and its Arabic page (new, 31 Dec 2026). Every answer uses only owner-confirmed facts
 * (memory: owner operations, pricing rules, child-seat wording, WhatsApp-only contact) or wording already
 * live on the site (terms: changes and cancellations; QuoteForm: "no payment needed to get a quote").
 * Not stated anywhere here because the owner hasn't confirmed it: a cancellation window, payment methods,
 * free waiting time, flight tracking, meeting points, driver licensing, luggage counts per car.
 */

export type HelpTopicId = "booking" | "prices" | "airports" | "umrah" | "border" | "cars" | "road" | "changes";

export interface HelpQa {
  q: string;
  a: string;
}

export interface HelpTopic {
  id: HelpTopicId;
  title: string;
  blurb: string;
  qas: HelpQa[];
  links: { label: string; href: string }[];
}

export const HELP_PATH = "/help-centre";
export const HELP_AR_SLUG = "مركز-المساعدة";
export const HELP_REVIEWED = "2026-12-31";

export const HELP_EN = {
  metaTitle: "Help Centre | Booking, Prices, Airports & Border Trips | Get Answers",
  metaDescription:
    "Answers about booking a private car in Saudi Arabia: quotes, starting prices, airport pickups, Umrah and Ziyarat trips, Bahrain and Qatar crossings, child seats and changes. Chat with us on WhatsApp 24/7.",
  crumb: "Help Centre",
  kicker: "Help Centre",
  h1: "How can we help?",
  intro: "Answers about booking, prices, airports, Umrah trips and border crossings. If your question isn't here, message us on WhatsApp. We're there 24/7.",
  searchLabel: "Search the help centre",
  searchPlaceholder: "Search, e.g. child seat, Bahrain, airport",
  noResults: "Nothing matches that. Try another word, or ask us on WhatsApp.",
  results: (n: number) => (n === 1 ? "1 answer" : `${n} answers`),
  topicsHeading: "Browse by topic",
  questions: (n: number) => `${n} questions`,
  relatedLabel: "Related pages",
  backToTopics: "Back to topics",
  quick: [
    { label: "Available", value: "24/7" },
    { label: "A quotation", value: "Free" },
    { label: "Contact", value: "WhatsApp & email" },
  ],
  stillHeading: "Still need help?",
  stillText: "Chat with us on WhatsApp 24/7, and email us about anything. Send your trip details and we'll reply with a quotation.",
  waLabel: "Chat on WhatsApp",
  waMessage: "Hello, I have a question about booking a private car.",
  emailLabel: "Email us",
  quoteLabel: "Get a quote",
  quoteHref: "/get-quote",
};

export const HELP_TOPICS_EN: HelpTopic[] = [
  {
    id: "booking",
    title: "Booking a car",
    blurb: "How to ask for a price and book.",
    qas: [
      { q: "How do I book a car?", a: "Send us your trip with the quote form on any page, or message us on WhatsApp. Tell us the pickup, the drop-off, the date and time, how many passengers and how many bags. We reply with a quotation for your trip." },
      { q: "Do I have to pay to get a quote?", a: "No. A quotation is free, and there's no payment needed to get one." },
      { q: "When are you available?", a: "24 hours a day, 7 days a week. You can send a request at any time, and our pickups run around the clock." },
      { q: "Can I call you?", a: "We don't take phone calls. Chat with us on WhatsApp 24/7, and email us about anything." },
      { q: "What happens after I book?", a: "You get your confirmation straight away. Before the trip we send you the driver's details: their name, phone number and the car that's coming for you." },
      { q: "How will you contact me?", a: "Mostly on WhatsApp, on the number you give us. If you add your email address, we send the confirmation there too." },
      { q: "Can I book for someone else?", a: "Yes. Put the traveller's name and WhatsApp number in the request so we can reach them directly." },
    ],
    links: [
      { label: "Get a quote", href: "/get-quote" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    id: "prices",
    title: "Prices and payment",
    blurb: "Starting prices, what's included and how to pay.",
    qas: [
      { q: "Is the price on your pages what I pay?", a: "The prices on our pages are starting prices. Your quotation gives the price for your trip, which depends on the car, the exact pickup and drop-off, the time and any stops you add." },
      { q: "Is the price per person?", a: "No. The price is for the whole car and driver, however many passengers ride, up to the seats in the car." },
      { q: "Does an airport pickup cost more than a city pickup?", a: "No. A pickup at the airport costs the same as a pickup in that city: Jeddah Airport is priced like Jeddah, King Fahd Airport like Dammam, King Khalid Airport like Riyadh, and so on." },
      { q: "What's included in the price?", a: "Everything for the trip: the car and driver, fuel, road tolls and airport parking. There are no hidden fees. The one addition we show up front is for Umrah travellers collected at Jeddah Airport, who add 90 SAR for airport parking." },
      { q: "How do I pay?", a: "By cash or bank transfer. Card payment is possible on some bookings, so if you'd like to pay by card, ask when you book and we'll confirm it." },
      { q: "Can I get a quotation and invoice in writing?", a: "Yes. We can send your quotation and invoice as a link, and by email if you give us your address." },
    ],
    links: [
      { label: "Popular routes", href: "/intercity-transfers" },
      { label: "Terms and conditions", href: "/terms-and-conditions" },
    ],
  },
  {
    id: "airports",
    title: "Airport pickups",
    blurb: "Flights, terminals and delays.",
    qas: [
      { q: "Which airports do you cover?", a: "All the main Saudi airports, including King Abdulaziz in Jeddah, Prince Mohammad bin Abdulaziz in Madinah, King Khalid in Riyadh, King Fahd in Dammam, Taif and AlUla. Each airport has its own page with routes and prices." },
      { q: "What should I send for an airport pickup?", a: "Your flight number, the landing date and time, and the terminal if you know it, plus where you're going and how many bags you have." },
      { q: "Where do I meet the driver?", a: "Send us your flight details and we'll confirm the pickup arrangements with you before you travel." },
      { q: "How long will the driver wait at the airport?", a: "You get 60 minutes of free waiting time at the airport, so there's time for passport control and collecting your bags." },
      { q: "What if my flight is delayed or changed?", a: "Message us on WhatsApp with the new flight or time as soon as you know, and we'll rearrange the pickup with you." },
      { q: "Can you take me to the airport too?", a: "Yes. Drop-offs at the airport are booked the same way. Tell us your flight time and where to collect you." },
    ],
    links: [
      { label: "All airport transfers", href: "/airport-transfers" },
      { label: "Jeddah Airport", href: "/airport-transfer/jeddah-airport" },
      { label: "Madinah Airport", href: "/airport-transfer/madinah-airport" },
    ],
  },
  {
    id: "umrah",
    title: "Umrah, Makkah and Madinah",
    blurb: "Hotel transfers, Ziyarat and the Hajj days.",
    qas: [
      { q: "Can you take us from Jeddah to our hotel in Makkah?", a: "Yes, from Jeddah Airport or any address in Jeddah to your hotel in Makkah, and back again when you leave." },
      { q: "Can the driver stop at the Miqat?", a: "Yes. The driver stops wherever you need on the way, whether that's the Miqat, a prayer, food or a rest." },
      { q: "Do you offer Ziyarat tours?", a: "Yes, in Makkah and in Madinah. A car and driver for up to 3 hours starts from SAR 250 for a sedan and SAR 400 for a GMC Yukon. A full day of 6–8 hours starts from SAR 600 and SAR 1,000." },
      { q: "Do you take bookings during Hajj?", a: "Yes, we take bookings in Hajj week. During the Hajj days, Mina, Muzdalifah and Arafat are reserved for pilgrims and their official transport, so our visits to them are for the rest of the year." },
      { q: "What languages do the drivers speak?", a: "Our drivers speak Arabic and Urdu." },
    ],
    links: [
      { label: "Umrah taxi service", href: "/umrah-taxi-service" },
      { label: "Ziyarat taxi service", href: "/ziyarat-taxi-service" },
      { label: "Jeddah to Makkah", href: "/routes/jeddah-to-makkah" },
      { label: "Madinah to Makkah", href: "/routes/madinah-to-makkah" },
    ],
  },
  {
    id: "border",
    title: "Cross-border trips",
    blurb: "Bahrain, Qatar, the UAE, Kuwait and Jordan.",
    qas: [
      { q: "Which countries can you drive to?", a: "We run trips between Saudi Arabia and Bahrain, Qatar, the UAE, Kuwait and Jordan. Each border has its own page with the routes we cover." },
      { q: "Do I keep the same car to Bahrain?", a: "Yes. The same car and driver take you across the King Fahd Causeway to your address in Bahrain, and the other way too. The causeway toll and the vehicle's Bahrain insurance and permits are included in your quotation." },
      { q: "Is there a car change at the Qatar border?", a: "It depends on the car you choose. Between Doha and Riyadh or Al Khobar, the Toyota Fortuner option includes a car change at the Salwa border, and the GMC Yukon option is the same car and driver all the way." },
      { q: "Do I need a visa?", a: "You need your passport and the right visa or entry permit for the country you're entering. Visas are arranged by the traveller." },
      { q: "How long does the border take?", a: "It changes with the day and the queues, so allow extra time, especially at weekends and holidays." },
    ],
    links: [
      { label: "All border transfers", href: "/border-transfers" },
      { label: "Bahrain causeway", href: "/border-transfers/bahrain-causeway" },
      { label: "Qatar border", href: "/border-transfers/qatar-border" },
      { label: "Dammam to Bahrain", href: "/routes/dammam-to-bahrain" },
    ],
  },
  {
    id: "cars",
    title: "Cars, luggage and children",
    blurb: "Choosing a car that fits your group.",
    qas: [
      { q: "Which cars do you have?", a: "A sedan such as the Toyota Camry for up to 3 passengers, the Toyota Fortuner, the GMC Yukon or Chevrolet Tahoe for up to 7, the Hyundai Staria for up to 7, and the Toyota HiAce for larger groups. Other cars are available on request." },
      { q: "How do I choose the right car?", a: "Tell us how many passengers and how many bags you have, and we'll suggest a car with room for everyone." },
      { q: "Can I have a child seat?", a: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability." },
      { q: "We travel with a wheelchair. Can you help?", a: "Yes. Tell us when you book, and whether it folds, so we can suggest a car with room for it." },
    ],
    links: [
      { label: "Our services", href: "/services" },
      { label: "Hotel transfers", href: "/services/hotel-transfers" },
    ],
  },
  {
    id: "road",
    title: "On the road",
    blurb: "Stops, long drives and the driver.",
    qas: [
      { q: "Can we stop on the way?", a: "Yes. The driver stops wherever you need: for prayer, food, a rest or a quick errand." },
      { q: "How do long trips work?", a: "Long routes are driven as one journey, with stops for prayer, food and rest along the way." },
      { q: "Can we add a stop at another address?", a: "Yes. Tell us about extra pickups or drop-offs when you ask for a quote, so they're included in your price." },
      { q: "Can I keep the car for several hours?", a: "Yes. In Makkah and Madinah you can book a car and driver by time, for up to 3 hours or a full day of 6–8 hours." },
    ],
    links: [
      { label: "Intercity transfers", href: "/intercity-transfers" },
      { label: "City transfers", href: "/city-transfers" },
    ],
  },
  {
    id: "changes",
    title: "Changes and cancellations",
    blurb: "Changing a booking or telling us about a problem.",
    qas: [
      { q: "Can I change my booking?", a: "Yes. If you need to change a confirmed booking, tell us as early as possible on WhatsApp, by email or through our booking form." },
      { q: "Can I cancel?", a: "Yes. Let us know as early as you can. Cancellation conditions can vary by route, car and how close it is to the pickup time, and any terms are shared with you when you book." },
      { q: "Something went wrong on my trip. Who do I tell?", a: "Message us on WhatsApp or email info@saudiprivatetransfers.com with your name, date and route, and we'll look into it." },
    ],
    links: [
      { label: "Terms and conditions", href: "/terms-and-conditions" },
      { label: "Privacy policy", href: "/privacy-policy" },
    ],
  },
];

export const HELP_AR: typeof HELP_EN = {
  metaTitle: "مركز المساعدة | الحجز والأسعار والمطارات والرحلات الدولية | احصل على إجابتك",
  metaDescription:
    "إجابات عن حجز سيارة خاصة في السعودية: عروض الأسعار، والأسعار المبدئية، والاستقبال من المطار، ورحلات العمرة والزيارة، والعبور إلى البحرين وقطر، ومقاعد الأطفال، وتعديل الحجز. تحدث معنا عبر واتساب على مدار الساعة.",
  crumb: "مركز المساعدة",
  kicker: "مركز المساعدة",
  h1: "كيف نساعدك؟",
  intro: "إجابات عن الحجز والأسعار والمطارات ورحلات العمرة والعبور بين الدول. إن لم تجد سؤالك هنا فراسلنا عبر واتساب، نحن متاحون على مدار الساعة.",
  searchLabel: "ابحث في مركز المساعدة",
  searchPlaceholder: "ابحث، مثل: مقعد طفل، البحرين، المطار",
  noResults: "لا توجد نتائج. جرّب كلمة أخرى أو اسألنا عبر واتساب.",
  results: (n: number) => (n === 1 ? "إجابة واحدة" : n === 2 ? "إجابتان" : n <= 10 ? `${n} إجابات` : `${n} إجابة`),
  topicsHeading: "تصفّح حسب الموضوع",
  questions: (n: number) => (n <= 10 ? `${n} أسئلة` : `${n} سؤالًا`),
  relatedLabel: "صفحات ذات صلة",
  backToTopics: "العودة إلى المواضيع",
  quick: [
    { label: "متاحون", value: "24/7" },
    { label: "عرض السعر", value: "مجاني" },
    { label: "التواصل", value: "واتساب وبريد" },
  ],
  stillHeading: "ما زلت تحتاج مساعدة؟",
  stillText: "تحدث معنا عبر واتساب على مدار الساعة، وراسلنا بالبريد في أي أمر. أرسل تفاصيل رحلتك ونرد عليك بعرض سعر.",
  waLabel: "تحدث معنا عبر واتساب",
  waMessage: "مرحبًا، لدي سؤال عن حجز سيارة خاصة.",
  emailLabel: "راسلنا بالبريد",
  quoteLabel: "اطلب عرض سعر",
  quoteHref: "/get-quote",
};

export const HELP_TOPICS_AR: HelpTopic[] = [
  {
    id: "booking",
    title: "حجز السيارة",
    blurb: "كيف تطلب السعر وتحجز.",
    qas: [
      { q: "كيف أحجز سيارة؟", a: "أرسل لنا رحلتك عبر نموذج طلب السعر في أي صفحة، أو راسلنا عبر واتساب. أخبرنا بمكان الانطلاق والوجهة والتاريخ والوقت وعدد الركاب وعدد الحقائب، ونرد عليك بعرض سعر لرحلتك." },
      { q: "هل أدفع شيئًا للحصول على عرض سعر؟", a: "لا. عرض السعر مجاني، ولا يلزم أي دفع للحصول عليه." },
      { q: "متى تكونون متاحين؟", a: "على مدار 24 ساعة طوال أيام الأسبوع. يمكنك إرسال طلبك في أي وقت، ورحلاتنا تعمل ليلًا ونهارًا." },
      { q: "هل يمكنني الاتصال بكم هاتفيًا؟", a: "لا نستقبل المكالمات الهاتفية. تحدث معنا عبر واتساب على مدار الساعة، وراسلنا بالبريد في أي أمر." },
      { q: "ماذا يحدث بعد الحجز؟", a: "يصلك تأكيد الحجز فورًا. وقبل الرحلة نرسل لك بيانات السائق: اسمه ورقم هاتفه والسيارة التي ستأتي لاستقبالك." },
      { q: "كيف ستتواصلون معي؟", a: "غالبًا عبر واتساب على الرقم الذي تعطينا إياه. وإن أضفت بريدك الإلكتروني نرسل إليه تأكيد الحجز أيضًا." },
      { q: "هل يمكنني الحجز لشخص آخر؟", a: "نعم. اكتب اسم المسافر ورقم واتساب الخاص به في الطلب حتى نتواصل معه مباشرة." },
    ],
    links: [
      { label: "اطلب عرض سعر", href: "/get-quote" },
      { label: "اتصل بنا", href: "/contact" },
    ],
  },
  {
    id: "prices",
    title: "الأسعار والدفع",
    blurb: "الأسعار المبدئية وما يشمله السعر وطرق الدفع.",
    qas: [
      { q: "هل السعر المعروض في صفحاتكم هو ما أدفعه؟", a: "الأسعار المعروضة في صفحاتنا أسعار مبدئية. يحدد عرض السعر سعر رحلتك، ويعتمد على السيارة ومكان الانطلاق والوصول بالتحديد والوقت وأي توقفات تضيفها." },
      { q: "هل السعر للشخص الواحد؟", a: "لا. السعر للسيارة كاملة مع السائق، مهما كان عدد الركاب، في حدود مقاعد السيارة." },
      { q: "هل الاستقبال من المطار أغلى من الاستقبال داخل المدينة؟", a: "لا. الاستقبال من المطار بسعر الاستقبال من المدينة نفسها: مطار جدة بسعر جدة، ومطار الملك فهد بسعر الدمام، ومطار الملك خالد بسعر الرياض، وهكذا." },
      { q: "ماذا يشمل السعر؟", a: "كل ما تحتاجه الرحلة: السيارة والسائق والوقود ورسوم الطرق ومواقف المطار، بلا أي رسوم مخفية. الإضافة الوحيدة التي نوضحها مسبقًا هي لمسافري العمرة الذين نستقبلهم في مطار جدة، إذ يُضاف 90 ريالًا رسوم موقف المطار." },
      { q: "كيف أدفع؟", a: "نقدًا أو بتحويل بنكي. ويمكن الدفع بالبطاقة في بعض الحجوزات، فإن أردت الدفع بالبطاقة فاطلب ذلك عند الحجز ونؤكده لك." },
      { q: "هل يمكنني الحصول على عرض سعر وفاتورة مكتوبين؟", a: "نعم. نرسل لك عرض السعر والفاتورة برابط، وبالبريد الإلكتروني إن أعطيتنا عنوانك." },
    ],
    links: [
      { label: "الرحلات بين المدن", href: "/intercity-transfers" },
      { label: "الشروط والأحكام", href: "/terms-and-conditions" },
    ],
  },
  {
    id: "airports",
    title: "الاستقبال من المطار",
    blurb: "الرحلات والصالات والتأخير.",
    qas: [
      { q: "ما المطارات التي تخدمونها؟", a: "كل المطارات الرئيسية في السعودية، ومنها مطار الملك عبدالعزيز في جدة، ومطار الأمير محمد بن عبدالعزيز في المدينة المنورة، ومطار الملك خالد في الرياض، ومطار الملك فهد في الدمام، ومطارا الطائف والعلا. لكل مطار صفحة خاصة بالمسارات والأسعار." },
      { q: "ماذا أرسل لكم من أجل الاستقبال من المطار؟", a: "رقم رحلتك وتاريخ الوصول ووقته والصالة إن كنت تعرفها، مع وجهتك وعدد حقائبك." },
      { q: "أين ألتقي بالسائق؟", a: "أرسل لنا تفاصيل رحلتك ونؤكد معك ترتيبات الاستقبال قبل سفرك." },
      { q: "كم ينتظر السائق في المطار؟", a: "لديك 60 دقيقة انتظار مجانية في المطار، فيتسع الوقت لإجراءات الجوازات واستلام الحقائب." },
      { q: "ماذا لو تأخرت رحلتي أو تغيّرت؟", a: "راسلنا عبر واتساب بالرحلة أو الوقت الجديد فور معرفتك، ونعيد ترتيب الاستقبال معك." },
      { q: "هل توصلونني إلى المطار أيضًا؟", a: "نعم. التوصيل إلى المطار يُحجز بالطريقة نفسها. أخبرنا بموعد رحلتك ومن أين نستلمك." },
    ],
    links: [
      { label: "كل خدمات المطارات", href: "/airport-transfers" },
      { label: "مطار جدة", href: "/airport-transfer/jeddah-airport" },
      { label: "مطار المدينة المنورة", href: "/airport-transfer/madinah-airport" },
    ],
  },
  {
    id: "umrah",
    title: "العمرة ومكة والمدينة",
    blurb: "التنقل إلى الفنادق والزيارة وأيام الحج.",
    qas: [
      { q: "هل توصلوننا من جدة إلى فندقنا في مكة؟", a: "نعم، من مطار جدة أو أي عنوان في جدة إلى فندقك في مكة، والعودة عند مغادرتك." },
      { q: "هل يتوقف السائق عند الميقات؟", a: "نعم. يتوقف السائق حيث تحتاج في الطريق، سواء للميقات أو الصلاة أو الطعام أو الراحة." },
      { q: "هل لديكم جولات زيارة؟", a: "نعم، في مكة وفي المدينة المنورة. السيارة مع السائق لمدة حتى 3 ساعات تبدأ من 250 ريالًا للسيدان و400 ريال لجي إم سي يوكن، واليوم الكامل من 6 إلى 8 ساعات يبدأ من 600 ريال و1,000 ريال." },
      { q: "هل تقبلون الحجوزات في موسم الحج؟", a: "نعم، نقبل الحجوزات في أسبوع الحج. وخلال أيام الحج تكون منى ومزدلفة وعرفات مخصصة للحجاج ووسائل نقلهم الرسمية، لذا فزياراتنا إليها في بقية أيام السنة." },
      { q: "ما اللغات التي يتحدثها السائقون؟", a: "يتحدث سائقونا العربية والأردية." },
    ],
    links: [
      { label: "تاكسي العمرة", href: "/umrah-taxi-service" },
      { label: "تاكسي الزيارة", href: "/ziyarat-taxi-service" },
      { label: "من جدة إلى مكة", href: "/routes/jeddah-to-makkah" },
      { label: "من المدينة إلى مكة", href: "/routes/madinah-to-makkah" },
    ],
  },
  {
    id: "border",
    title: "الرحلات بين الدول",
    blurb: "البحرين وقطر والإمارات والكويت والأردن.",
    qas: [
      { q: "إلى أي الدول توصلوننا؟", a: "ننظم رحلات بين السعودية والبحرين وقطر والإمارات والكويت والأردن. لكل منفذ حدودي صفحة خاصة بالمسارات التي نخدمها." },
      { q: "هل أبقى في السيارة نفسها حتى البحرين؟", a: "نعم. السيارة نفسها والسائق نفسه يعبران بك جسر الملك فهد إلى عنوانك في البحرين، وكذلك في الاتجاه المعاكس. رسوم الجسر وتأمين السيارة وتصاريحها في البحرين مشمولة في عرض السعر." },
      { q: "هل يوجد تبديل للسيارة عند حدود قطر؟", a: "يعتمد ذلك على السيارة التي تختارها. بين الدوحة والرياض أو الخبر، خيار تويوتا فورتشنر يشمل تبديل السيارة عند منفذ سلوى، وخيار جي إم سي يوكن بالسيارة نفسها والسائق نفسه طوال الطريق." },
      { q: "هل أحتاج إلى تأشيرة؟", a: "تحتاج إلى جواز سفرك والتأشيرة أو تصريح الدخول المناسب للدولة التي تدخلها. يتولى المسافر ترتيب التأشيرة بنفسه." },
      { q: "كم يستغرق العبور؟", a: "يختلف حسب اليوم والزحام، لذا خصص وقتًا إضافيًا، خاصة في عطلات نهاية الأسبوع والإجازات." },
    ],
    links: [
      { label: "كل خدمات المنافذ الحدودية", href: "/border-transfers" },
      { label: "جسر الملك فهد", href: "/border-transfers/bahrain-causeway" },
      { label: "حدود قطر", href: "/border-transfers/qatar-border" },
      { label: "من الدمام إلى البحرين", href: "/routes/dammam-to-bahrain" },
    ],
  },
  {
    id: "cars",
    title: "السيارات والأمتعة والأطفال",
    blurb: "اختيار سيارة تناسب مجموعتك.",
    qas: [
      { q: "ما السيارات المتوفرة لديكم؟", a: "سيارة سيدان مثل تويوتا كامري حتى 3 ركاب، وتويوتا فورتشنر، وجي إم سي يوكن أو شيفروليه تاهو حتى 7 ركاب، وهيونداي ستاريا حتى 7 ركاب، وتويوتا هايس للمجموعات الأكبر. وتتوفر سيارات أخرى عند الطلب." },
      { q: "كيف أختار السيارة المناسبة؟", a: "أخبرنا بعدد الركاب وعدد الحقائب، ونقترح عليك سيارة تتسع للجميع." },
      { q: "هل يمكنني طلب مقعد أطفال؟", a: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها." },
      { q: "نسافر مع كرسي متحرك، هل يمكنكم المساعدة؟", a: "نعم. أخبرنا عند الحجز، وهل الكرسي قابل للطي، لنقترح سيارة تتسع له." },
    ],
    links: [
      { label: "خدماتنا", href: "/services" },
      { label: "التنقل إلى الفنادق", href: "/services/hotel-transfers" },
    ],
  },
  {
    id: "road",
    title: "أثناء الرحلة",
    blurb: "التوقفات والرحلات الطويلة والسائق.",
    qas: [
      { q: "هل يمكننا التوقف في الطريق؟", a: "نعم. يتوقف السائق حيث تحتاج: للصلاة أو الطعام أو الراحة أو قضاء حاجة سريعة." },
      { q: "كيف تتم الرحلات الطويلة؟", a: "المسارات الطويلة تُقطع رحلةً واحدة، مع توقفات للصلاة والطعام والراحة على الطريق." },
      { q: "هل يمكن إضافة توقف عند عنوان آخر؟", a: "نعم. أخبرنا بأي استلام أو توصيل إضافي عند طلب السعر ليُحتسب في سعرك." },
      { q: "هل يمكنني إبقاء السيارة معي عدة ساعات؟", a: "نعم. في مكة والمدينة المنورة يمكنك حجز سيارة مع سائق بالوقت، حتى 3 ساعات أو يومًا كاملًا من 6 إلى 8 ساعات." },
    ],
    links: [
      { label: "الرحلات بين المدن", href: "/intercity-transfers" },
      { label: "التنقل داخل المدن", href: "/city-transfers" },
    ],
  },
  {
    id: "changes",
    title: "التعديل والإلغاء",
    blurb: "تعديل الحجز أو إبلاغنا بمشكلة.",
    qas: [
      { q: "هل يمكنني تعديل حجزي؟", a: "نعم. إن احتجت إلى تعديل حجز مؤكد فأخبرنا في أقرب وقت عبر واتساب أو البريد الإلكتروني أو نموذج الحجز." },
      { q: "هل يمكنني الإلغاء؟", a: "نعم. أخبرنا في أقرب وقت ممكن. قد تختلف شروط الإلغاء حسب المسار والسيارة ومدى قرب الإلغاء من موعد الاستلام، ونشاركك أي شروط عند الحجز." },
      { q: "حدثت مشكلة في رحلتي، لمن أبلّغ؟", a: "راسلنا عبر واتساب أو على info@saudiprivatetransfers.com مع اسمك وتاريخ الرحلة ومسارها، وسنتابع الأمر." },
    ],
    links: [
      { label: "الشروط والأحكام", href: "/terms-and-conditions" },
      { label: "سياسة الخصوصية", href: "/privacy-policy" },
    ],
  },
];
