import { VEHICLE_PHOTOS, type VehiclePhoto } from "@/data/route-vehicle-fares";

/**
 * Fleet pages (new, 31 Dec 2026): /fleet and /fleet/{category}, plus their Arabic pages. The owner confirmed on
 * 31 Dec 2026 that every class listed here is available. No prices on these pages (owner: "it varies from area to
 * area, so it should be quoted at the time of quotation"). Models are examples ("or similar"); seat and bag figures
 * are typical for the class. New photos come from Wikimedia Commons and are credited on /image-credits.
 */

const BYSA3DE = { licence: "CC BY-SA 3.0 DE", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en" };
const BYSA4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const CC0 = { licence: "CC0 1.0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const FLEET_PHOTOS = {
  accent: {
    src: "/images/vehicles/hyundai-accent.webp",
    alt: "A silver Hyundai Accent sedan parked on a residential street, seen from the front left",
    caption: "Hyundai Accent",
    w: 1000, h: 642,
    credit: { title: "2021 Hyundai Accent SE in Olympus Silver, front left", author: "Cutlass", ...CC0, source: commons("2021 Hyundai Accent SE in Olympus Silver, front left, 08-30-2026.jpg") },
  },
  eclass: {
    src: "/images/vehicles/mercedes-e-class.webp",
    alt: "A white Mercedes-Benz E-Class sedan parked beside a road, seen from the front left",
    caption: "Mercedes-Benz E-Class",
    w: 1000, h: 475,
    credit: { title: "Mercedes-Benz W214 1X7A1841", author: "Alexander-93", ...BYSA4, source: commons("Mercedes-Benz W214 1X7A1841.jpg") },
  },
  escalade: {
    src: "/images/vehicles/cadillac-escalade.webp",
    alt: "A white Cadillac Escalade SUV parked on a street, seen from the front",
    caption: "Cadillac Escalade",
    w: 1000, h: 634,
    credit: { title: "2021 Cadillac Escalade Premium Luxury, front 3.7.22", author: "Kevauto", ...BYSA4, source: commons("2021 Cadillac Escalade Premium Luxury, front 3.7.22.jpg") },
  },
  vclass: {
    src: "/images/vehicles/mercedes-v-class.webp",
    alt: "A silver Mercedes-Benz V-Class people carrier parked in a car park, seen from the front right",
    caption: "Mercedes-Benz V-Class",
    w: 1000, h: 523,
    credit: { title: "Mercedes-Benz V 250 d Exclusive AMG Line Lang (V 447) – Frontansicht, 29. Juni 2016, Düsseldorf", author: "M 93", ...BYSA3DE, source: commons("Mercedes-Benz V 250 d Exclusive AMG Line Lang (V 447) – Frontansicht, 29. Juni 2016, Düsseldorf.jpg") },
  },
  sprinter: {
    src: "/images/vehicles/mercedes-sprinter.webp",
    alt: "A white Mercedes-Benz Sprinter passenger minibus parked by a hedge, seen from the front left",
    caption: "Mercedes-Benz Sprinter",
    w: 1000, h: 723,
    credit: { title: "Mercedes-Benz Sprinter Transfer - Navette Alpespace (Montmélian)", author: "Rollingjoe", ...BYSA4, source: commons("Mercedes-Benz Sprinter Transfer - Navette Alpespace (Montmélian).jpg") },
  },
  coaster: {
    src: "/images/vehicles/toyota-coaster.webp",
    alt: "A champagne and black Toyota Coaster minibus parked outdoors, seen from the front left",
    caption: "Toyota Coaster",
    w: 1000, h: 613,
    credit: { title: "Toyota Coaster EX XZB70", author: "Ypy31", ...CC0, source: commons("Toyota Coaster EX XZB70.jpg") },
  },
  coach: {
    src: "/images/vehicles/mercedes-tourismo-coach.webp",
    alt: "A white Mercedes-Benz Tourismo touring coach parked on a city street, seen from the front left",
    caption: "Mercedes-Benz Tourismo coach",
    w: 1000, h: 563,
    credit: { title: "Mercedes-Benz Tourismo, Berlin (20180910 131307)", author: "Matti Blume", ...BYSA4, source: commons("Mercedes-Benz Tourismo, Berlin (20180910 131307).jpg") },
  },
} satisfies Record<string, VehiclePhoto>;

type T = { en: string; ar: string };

export type FleetCategoryId = "sedans" | "suvs" | "family-vans" | "passenger-vans" | "minibuses-and-coaches";

export interface FleetClass {
  id: string;
  name: T;
  /** Short tag, e.g. "Most booked". */
  tag?: T;
  models: string[];
  seats: T;
  bags: T;
  goodFor: { en: string[]; ar: string[] };
  photo: VehiclePhoto;
  altAr: string;
}

export interface FleetCategory {
  id: FleetCategoryId;
  arSlug: string;
  name: T;
  /** "Sedans in Saudi Arabia" — the page heading. */
  h1: T;
  metaTitle: T;
  metaDescription: T;
  intro: T;
  /** One line for the hub card. */
  blurb: T;
  seatsRange: T;
  classes: FleetClass[];
  related: { href: string; label: T }[];
  faqs: { q: T; a: T }[];
}

const PRICE_FAQ = {
  q: { en: "How much does it cost?", ar: "كم السعر؟" },
  a: {
    en: "The price depends on the route, the area and the time, so we confirm it in your quotation. Send us your trip on WhatsApp or with the form and we'll reply with the price.",
    ar: "يعتمد السعر على المسار والمنطقة والوقت، لذا نؤكده لك في عرض السعر. أرسل لنا رحلتك عبر واتساب أو النموذج ونرد عليك بالسعر.",
  },
};

const MODEL_FAQ = {
  q: { en: "Can I ask for a specific model?", ar: "هل يمكنني طلب طراز معيّن؟" },
  a: {
    en: "Yes. The models on this page are examples of each class. Tell us the car you'd like and we'll confirm the car in your quotation.",
    ar: "نعم. الطرازات في هذه الصفحة أمثلة على كل فئة. أخبرنا بالسيارة التي تفضّلها ونؤكد لك السيارة في عرض السعر.",
  },
};

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "sedans",
    arSlug: "سيارات-سيدان-في-السعودية",
    name: { en: "Sedans", ar: "سيارات السيدان" },
    h1: { en: "Sedans in Saudi Arabia", ar: "سيارات السيدان في السعودية" },
    metaTitle: { en: "Sedan with Driver in Saudi Arabia | Economy to Luxury Cars | Get a Quote", ar: "سيارة سيدان مع سائق في السعودية | من الاقتصادية إلى الفاخرة | اطلب عرض سعر" },
    metaDescription: {
      en: "Private sedans with a driver across Saudi Arabia: economy, standard, business and luxury classes, from the Hyundai Accent and Toyota Camry to the Mercedes E-Class and S-Class. Up to 3 passengers. Price confirmed in your quotation.",
      ar: "سيارات سيدان خاصة مع سائق في أنحاء السعودية: الفئة الاقتصادية والعادية ورجال الأعمال والفاخرة، من هيونداي أكسنت وتويوتا كامري إلى مرسيدس الفئة E والفئة S. حتى 3 ركاب. يُؤكد السعر في عرض السعر.",
    },
    intro: {
      en: "Four classes of sedan, each with a driver, for up to 3 passengers. Pick a simple car for a short trip or a Mercedes for a business guest. We confirm the car and the price in your quotation.",
      ar: "أربع فئات من سيارات السيدان، كلها مع سائق، حتى 3 ركاب. اختر سيارة بسيطة لمشوار قصير أو مرسيدس لضيف أعمال. نؤكد لك السيارة والسعر في عرض السعر.",
    },
    blurb: { en: "Economy, standard, business and luxury cars for up to 3.", ar: "سيارات اقتصادية وعادية ولرجال الأعمال وفاخرة حتى 3 ركاب." },
    seatsRange: { en: "Up to 3 passengers", ar: "حتى 3 ركاب" },
    classes: [
      {
        id: "economy",
        name: { en: "Economy sedan", ar: "سيدان اقتصادية" },
        models: ["Hyundai Accent", "Toyota Yaris", "Kia Pegas", "Nissan Sunny"],
        seats: { en: "Up to 3 passengers", ar: "حتى 3 ركاب" },
        bags: { en: "About 2 suitcases", ar: "نحو حقيبتين" },
        goodFor: { en: ["Short trips inside the city", "One or two travellers with light bags", "Simple airport runs"], ar: ["المشاوير القصيرة داخل المدينة", "مسافر أو اثنان بأمتعة خفيفة", "التنقل البسيط من المطار وإليه"] },
        photo: FLEET_PHOTOS.accent,
        altAr: "سيارة هيونداي أكسنت سيدان فضية متوقفة في شارع سكني",
      },
      {
        id: "standard",
        name: { en: "Standard sedan", ar: "سيدان عادية" },
        tag: { en: "Most booked", ar: "الأكثر حجزًا" },
        models: ["Toyota Camry", "Hyundai Sonata", "Kia K5", "Toyota Corolla", "Hyundai Elantra", "Nissan Altima", "Ford Taurus"],
        seats: { en: "Up to 3 passengers", ar: "حتى 3 ركاب" },
        bags: { en: "About 3 suitcases", ar: "نحو 3 حقائب" },
        goodFor: { en: ["Airport and hotel transfers", "Jeddah to Makkah and Makkah to Madinah", "Long drives between cities"], ar: ["التنقل من المطارات وإلى الفنادق", "من جدة إلى مكة ومن مكة إلى المدينة", "الرحلات الطويلة بين المدن"] },
        photo: VEHICLE_PHOTOS.camry,
        altAr: "سيارة تويوتا كامري سيدان فضية متوقفة في موقف سيارات",
      },
      {
        id: "business",
        name: { en: "Business sedan", ar: "سيدان رجال الأعمال" },
        models: ["Mercedes-Benz E-Class", "BMW 5 Series", "Lexus ES", "Genesis G80"],
        seats: { en: "Up to 3 passengers", ar: "حتى 3 ركاب" },
        bags: { en: "About 3 suitcases", ar: "نحو 3 حقائب" },
        goodFor: { en: ["Business meetings and corporate guests", "A quieter, more comfortable ride", "Airport pickups for executives"], ar: ["اجتماعات العمل وضيوف الشركات", "رحلة أهدأ وأكثر راحة", "استقبال كبار الموظفين من المطار"] },
        photo: FLEET_PHOTOS.eclass,
        altAr: "سيارة مرسيدس بنز الفئة E سيدان بيضاء متوقفة بجانب الطريق",
      },
      {
        id: "luxury",
        name: { en: "Luxury sedan (VIP)", ar: "سيدان فاخرة (VIP)" },
        models: ["Mercedes-Benz S-Class", "BMW 7 Series", "Lexus LS", "Genesis G90"],
        seats: { en: "Up to 3 passengers", ar: "حتى 3 ركاب" },
        bags: { en: "About 3 suitcases", ar: "نحو 3 حقائب" },
        goodFor: { en: ["VIP guests and official visits", "Weddings and special occasions", "The most comfortable rear seats"], ar: ["كبار الضيوف والزيارات الرسمية", "حفلات الزواج والمناسبات الخاصة", "أكثر المقاعد الخلفية راحة"] },
        photo: VEHICLE_PHOTOS["s-class"],
        altAr: "سيارة مرسيدس بنز الفئة S سيدان فاخرة",
      },
    ],
    related: [
      { href: "/airport-transfers", label: { en: "Airport transfers", ar: "خدمات المطارات" } },
      { href: "/routes/jeddah-to-makkah", label: { en: "Jeddah to Makkah", ar: "من جدة إلى مكة" } },
      { href: "/routes/makkah-to-madinah", label: { en: "Makkah to Madinah", ar: "من مكة إلى المدينة" } },
    ],
    faqs: [
      {
        q: { en: "Which sedan should I choose?", ar: "أي سيارة سيدان أختار؟" },
        a: {
          en: "A standard sedan such as the Toyota Camry suits most trips. Choose economy for short city trips with light bags, and business or luxury when you want a Mercedes-class car for a guest or an occasion.",
          ar: "السيدان العادية مثل تويوتا كامري تناسب أغلب الرحلات. اختر الاقتصادية للمشاوير القصيرة داخل المدينة بأمتعة خفيفة، وفئة رجال الأعمال أو الفاخرة إن أردت سيارة بمستوى مرسيدس لضيف أو مناسبة.",
        },
      },
      {
        q: { en: "How many bags fit in a sedan?", ar: "كم حقيبة تتسع لها السيدان؟" },
        a: {
          en: "About 2 large suitcases in an economy car and about 3 in the larger sedans. If you have more bags, an SUV or a family van is the better choice.",
          ar: "نحو حقيبتين كبيرتين في السيارة الاقتصادية ونحو 3 في السيدان الأكبر. وإن كانت حقائبك أكثر فالدفع الرباعي أو الفان العائلي خيار أفضل.",
        },
      },
      PRICE_FAQ,
      MODEL_FAQ,
    ],
  },
  {
    id: "suvs",
    arSlug: "سيارات-دفع-رباعي-في-السعودية",
    name: { en: "SUVs", ar: "سيارات الدفع الرباعي" },
    h1: { en: "SUVs in Saudi Arabia", ar: "سيارات الدفع الرباعي في السعودية" },
    metaTitle: { en: "SUV with Driver in Saudi Arabia | Fortuner, GMC Yukon, Escalade | Get a Quote", ar: "سيارة دفع رباعي مع سائق في السعودية | فورتشنر ويوكن وإسكاليد | اطلب عرض سعر" },
    metaDescription: {
      en: "Private SUVs with a driver across Saudi Arabia: mid-size, full-size, extended and luxury, from the Toyota Fortuner and GMC Yukon to the Yukon XL and Cadillac Escalade. Up to 7 passengers. Price confirmed in your quotation.",
      ar: "سيارات دفع رباعي خاصة مع سائق في أنحاء السعودية: متوسطة وكبيرة وممتدة وفاخرة، من تويوتا فورتشنر وجي إم سي يوكن إلى يوكن XL وكاديلاك إسكاليد. حتى 7 ركاب. يُؤكد السعر في عرض السعر.",
    },
    intro: {
      en: "Four sizes of SUV, each with a driver, for families and groups of up to 7. More room for bags than a sedan, and a comfortable ride on long drives and border crossings. We confirm the car and the price in your quotation.",
      ar: "أربعة أحجام من سيارات الدفع الرباعي، كلها مع سائق، للعائلات والمجموعات حتى 7 ركاب. مساحة للأمتعة أكبر من السيدان، ورحلة مريحة في الطرق الطويلة والعبور بين الدول. نؤكد لك السيارة والسعر في عرض السعر.",
    },
    blurb: { en: "Mid-size, full-size, extended and luxury SUVs for up to 7.", ar: "دفع رباعي متوسط وكبير وممتد وفاخر حتى 7 ركاب." },
    seatsRange: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
    classes: [
      {
        id: "midsize",
        name: { en: "Mid-size SUV", ar: "دفع رباعي متوسط" },
        models: ["Toyota Fortuner", "Hyundai Santa Fe", "Toyota Highlander", "Kia Sorento"],
        seats: { en: "Up to 5 passengers", ar: "حتى 5 ركاب" },
        bags: { en: "About 4 suitcases", ar: "نحو 4 حقائب" },
        goodFor: { en: ["Families of four or five", "More room for bags than a sedan", "Mountain roads to Taif and Abha"], ar: ["العائلات من 4 أو 5 أفراد", "مساحة للأمتعة أكبر من السيدان", "الطرق الجبلية إلى الطائف وأبها"] },
        photo: VEHICLE_PHOTOS.fortuner,
        altAr: "سيارة تويوتا فورتشنر بيضاء من نوع الدفع الرباعي متوقفة في شارع",
      },
      {
        id: "fullsize",
        name: { en: "Full-size SUV", ar: "دفع رباعي كبير" },
        tag: { en: "Most booked", ar: "الأكثر حجزًا" },
        models: ["GMC Yukon", "Chevrolet Tahoe", "Ford Expedition", "Nissan Patrol", "Toyota Land Cruiser", "Toyota Prado"],
        seats: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
        bags: { en: "About 5 suitcases", ar: "نحو 5 حقائب" },
        goodFor: { en: ["Families and groups of up to 7", "Long intercity and cross-border trips", "Umrah families with luggage"], ar: ["العائلات والمجموعات حتى 7 أفراد", "الرحلات الطويلة بين المدن وبين الدول", "عائلات العمرة مع أمتعتها"] },
        photo: VEHICLE_PHOTOS.yukon,
        altAr: "سيارة جي إم سي يوكن دينالي رمادية داكنة متوقفة في موقف سيارات",
      },
      {
        id: "extended",
        name: { en: "Extended SUV", ar: "دفع رباعي ممتد" },
        models: ["GMC Yukon XL", "Chevrolet Suburban"],
        seats: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
        bags: { en: "About 7 suitcases", ar: "نحو 7 حقائب" },
        goodFor: { en: ["Seven passengers with full luggage", "Airport runs with many suitcases", "Long drives across the Kingdom"], ar: ["7 ركاب مع كامل أمتعتهم", "التنقل من المطار مع حقائب كثيرة", "الرحلات الطويلة عبر المملكة"] },
        photo: VEHICLE_PHOTOS["yukon-xl"],
        altAr: "سيارة جي إم سي يوكن XL رمادية طويلة متوقفة أمام منزل",
      },
      {
        id: "luxury-suv",
        name: { en: "Luxury SUV", ar: "دفع رباعي فاخر" },
        models: ["Cadillac Escalade", "Lexus LX", "Range Rover", "Mercedes-Benz GLS"],
        seats: { en: "Up to 6 passengers", ar: "حتى 6 ركاب" },
        bags: { en: "About 4 suitcases", ar: "نحو 4 حقائب" },
        goodFor: { en: ["VIP and executive travel", "Weddings and special occasions", "A premium airport pickup"], ar: ["رحلات كبار الضيوف والتنفيذيين", "حفلات الزواج والمناسبات الخاصة", "استقبال مميز من المطار"] },
        photo: FLEET_PHOTOS.escalade,
        altAr: "سيارة كاديلاك إسكاليد بيضاء من نوع الدفع الرباعي متوقفة في شارع",
      },
    ],
    related: [
      { href: "/border-transfers", label: { en: "Border transfers", ar: "خدمات المنافذ الحدودية" } },
      { href: "/routes/riyadh-to-dubai", label: { en: "Riyadh to Dubai", ar: "من الرياض إلى دبي" } },
      { href: "/routes/jeddah-to-taif", label: { en: "Jeddah to Taif", ar: "من جدة إلى الطائف" } },
    ],
    faqs: [
      {
        q: { en: "Which SUV should I choose?", ar: "أي سيارة دفع رباعي أختار؟" },
        a: {
          en: "A mid-size SUV such as the Toyota Fortuner fits up to 5. For 6 or 7 passengers choose a full-size SUV such as the GMC Yukon, or the extended Yukon XL if you have a lot of luggage. The luxury class is for VIP and special trips.",
          ar: "الدفع الرباعي المتوسط مثل تويوتا فورتشنر يتسع لـ5 ركاب. ولـ6 أو 7 ركاب اختر الكبير مثل جي إم سي يوكن، أو يوكن XL الممتد إن كانت أمتعتكم كثيرة. والفئة الفاخرة لرحلات كبار الضيوف والمناسبات.",
        },
      },
      {
        q: { en: "Do you use SUVs for border crossings?", ar: "هل تستخدمون سيارات الدفع الرباعي في العبور بين الدول؟" },
        a: {
          en: "Yes. Many of our trips to Bahrain, Qatar, the UAE and Kuwait are in a GMC Yukon or similar. Each border page explains how the crossing works on that route.",
          ar: "نعم. كثير من رحلاتنا إلى البحرين وقطر والإمارات والكويت تكون بسيارة جي إم سي يوكن أو ما يماثلها. وتشرح صفحة كل منفذ كيف يتم العبور في ذلك المسار.",
        },
      },
      PRICE_FAQ,
      MODEL_FAQ,
    ],
  },
  {
    id: "family-vans",
    arSlug: "فانات-عائلية-في-السعودية",
    name: { en: "Family vans", ar: "الفانات العائلية" },
    h1: { en: "Family Vans in Saudi Arabia", ar: "الفانات العائلية في السعودية" },
    metaTitle: { en: "Family Van with Driver in Saudi Arabia | Hyundai Staria, V-Class | Get a Quote", ar: "فان عائلي مع سائق في السعودية | هيونداي ستاريا ومرسيدس V | اطلب عرض سعر" },
    metaDescription: {
      en: "Family vans (MPVs) with a driver across Saudi Arabia: Hyundai Staria, Kia Carnival, Toyota Granvia and Mercedes V-Class, with sliding doors and room for up to 7 and their bags. Price confirmed in your quotation.",
      ar: "فانات عائلية مع سائق في أنحاء السعودية: هيونداي ستاريا وكيا كرنفال وتويوتا جرانفيا ومرسيدس الفئة V، بأبواب منزلقة ومساحة حتى 7 ركاب مع أمتعتهم. يُؤكد السعر في عرض السعر.",
    },
    intro: {
      en: "People carriers with sliding doors, high roofs and room for up to 7 with their bags. Easy to get in and out of, which helps with children and older travellers. We confirm the van and the price in your quotation.",
      ar: "فانات لنقل الركاب بأبواب منزلقة وسقف مرتفع ومساحة حتى 7 ركاب مع أمتعتهم. سهلة الصعود والنزول، وهذا يريح الأطفال وكبار السن. نؤكد لك الفان والسعر في عرض السعر.",
    },
    blurb: { en: "Staria, Carnival and V-Class people carriers for up to 7.", ar: "فانات ستاريا وكرنفال وV-Class حتى 7 ركاب." },
    seatsRange: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
    classes: [
      {
        id: "mpv",
        name: { en: "Family van (MPV)", ar: "فان عائلي" },
        models: ["Hyundai Staria", "Hyundai H1", "Kia Carnival", "Toyota Granvia", "Toyota Innova"],
        seats: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
        bags: { en: "About 6 suitcases", ar: "نحو 6 حقائب" },
        goodFor: { en: ["Families of up to 7 with luggage", "Umrah and Ziyarat groups", "Sliding doors for older travellers"], ar: ["العائلات حتى 7 أفراد مع أمتعتهم", "مجموعات العمرة والزيارة", "أبواب منزلقة تريح كبار السن"] },
        photo: VEHICLE_PHOTOS.staria,
        altAr: "سيارة هيونداي ستاريا فضية لنقل الركاب متوقفة في المدينة",
      },
      {
        id: "vip-mpv",
        name: { en: "VIP family van", ar: "فان عائلي VIP" },
        models: ["Mercedes-Benz V-Class", "Hyundai Staria VIP"],
        seats: { en: "Up to 7 passengers", ar: "حتى 7 ركاب" },
        bags: { en: "About 5 suitcases", ar: "نحو 5 حقائب" },
        goodFor: { en: ["Families who want extra comfort", "Business groups and delegations", "Long trips in captain's seats"], ar: ["العائلات التي تريد راحة أكبر", "مجموعات الأعمال والوفود", "الرحلات الطويلة بمقاعد فردية مريحة"] },
        photo: FLEET_PHOTOS.vclass,
        altAr: "سيارة مرسيدس بنز الفئة V فضية لنقل الركاب متوقفة في موقف سيارات",
      },
    ],
    related: [
      { href: "/umrah-taxi-service", label: { en: "Umrah taxi service", ar: "تاكسي العمرة" } },
      { href: "/ziyarat-taxi-service", label: { en: "Ziyarat taxi service", ar: "تاكسي الزيارة" } },
      { href: "/routes/jeddah-to-makkah", label: { en: "Jeddah to Makkah", ar: "من جدة إلى مكة" } },
    ],
    faqs: [
      {
        q: { en: "Is a family van better than an SUV?", ar: "هل الفان العائلي أفضل من الدفع الرباعي؟" },
        a: {
          en: "Both seat up to 7. A van has sliding doors, a higher roof and more space between the seats, so it's easier for children and older travellers. An SUV suits long highway and border trips.",
          ar: "كلاهما يتسع حتى 7 ركاب. الفان فيه أبواب منزلقة وسقف أعلى ومسافة أكبر بين المقاعد، فهو أسهل للأطفال وكبار السن. والدفع الرباعي يناسب الطرق السريعة الطويلة والعبور بين الدول.",
        },
      },
      {
        q: { en: "Can I have a child seat in the van?", ar: "هل يمكنني طلب مقعد أطفال في الفان؟" },
        a: {
          en: "Child seats can be requested. Tell us how many you need and the children's ages so we can confirm availability.",
          ar: "يمكن طلب مقاعد الأطفال. أخبرنا بعددها وأعمار الأطفال لنؤكد توفرها.",
        },
      },
      PRICE_FAQ,
      MODEL_FAQ,
    ],
  },
  {
    id: "passenger-vans",
    arSlug: "فانات-ركاب-في-السعودية",
    name: { en: "Passenger vans", ar: "فانات الركاب" },
    h1: { en: "Passenger Vans in Saudi Arabia", ar: "فانات الركاب في السعودية" },
    metaTitle: { en: "Passenger Van with Driver in Saudi Arabia | Toyota HiAce, Sprinter | Get a Quote", ar: "فان ركاب مع سائق في السعودية | تويوتا هايس ومرسيدس سبرينتر | اطلب عرض سعر" },
    metaDescription: {
      en: "Passenger vans with a driver across Saudi Arabia for groups of 8 to 16: Toyota HiAce, Mercedes Sprinter, Ford Transit and Chevrolet Express. Airport, Umrah and intercity group transfers. Price confirmed in your quotation.",
      ar: "فانات ركاب مع سائق في أنحاء السعودية للمجموعات من 8 إلى 16 راكبًا: تويوتا هايس ومرسيدس سبرينتر وفورد ترانزيت وشيفروليه إكسبريس. تنقل المجموعات من المطار وللعمرة وبين المدن. يُؤكد السعر في عرض السعر.",
    },
    intro: {
      en: "High-roof vans for groups of 8 to 16, with room at the back for group luggage. One vehicle and one driver for the whole group, from the airport to the hotel or across the country. We confirm the van and the price in your quotation.",
      ar: "فانات بسقف مرتفع للمجموعات من 8 إلى 16 راكبًا، مع مساحة خلفية لأمتعة المجموعة. سيارة واحدة وسائق واحد للمجموعة كلها، من المطار إلى الفندق أو عبر المملكة. نؤكد لك الفان والسعر في عرض السعر.",
    },
    blurb: { en: "HiAce and Sprinter vans for groups of 8 to 16.", ar: "فانات هايس وسبرينتر للمجموعات من 8 إلى 16." },
    seatsRange: { en: "8 to 16 passengers", ar: "من 8 إلى 16 راكبًا" },
    classes: [
      {
        id: "van",
        name: { en: "Passenger van", ar: "فان ركاب" },
        tag: { en: "Most booked", ar: "الأكثر حجزًا" },
        models: ["Toyota HiAce (high roof)", "Ford Transit", "Chevrolet Express", "GMC Savana"],
        seats: { en: "10 to 13 passengers", ar: "من 10 إلى 13 راكبًا" },
        bags: { en: "Room for group luggage", ar: "مساحة لأمتعة المجموعة" },
        goodFor: { en: ["Groups of 8 to 13", "Umrah groups and family gatherings", "Airport transfers for teams"], ar: ["المجموعات من 8 إلى 13 راكبًا", "مجموعات العمرة والتجمعات العائلية", "تنقل فرق العمل من المطار"] },
        photo: VEHICLE_PHOTOS.hiace,
        altAr: "حافلة تويوتا هايس فضية لنقل الركاب متوقفة في شارع",
      },
      {
        id: "sprinter",
        name: { en: "Executive van", ar: "فان تنفيذي" },
        models: ["Mercedes-Benz Sprinter", "Mercedes-Benz Sprinter VIP"],
        seats: { en: "12 to 16 passengers", ar: "من 12 إلى 16 راكبًا" },
        bags: { en: "Room for group luggage", ar: "مساحة لأمتعة المجموعة" },
        goodFor: { en: ["Business groups and delegations", "Event and wedding guests", "Longer group trips in more comfort"], ar: ["مجموعات الأعمال والوفود", "ضيوف الفعاليات وحفلات الزواج", "رحلات المجموعات الطويلة براحة أكبر"] },
        photo: FLEET_PHOTOS.sprinter,
        altAr: "حافلة مرسيدس بنز سبرينتر بيضاء لنقل الركاب متوقفة بجانب سياج",
      },
    ],
    related: [
      { href: "/umrah-taxi-service", label: { en: "Umrah taxi service", ar: "تاكسي العمرة" } },
      { href: "/airport-transfers", label: { en: "Airport transfers", ar: "خدمات المطارات" } },
      { href: "/intercity-transfers", label: { en: "Intercity transfers", ar: "الرحلات بين المدن" } },
    ],
    faqs: [
      {
        q: { en: "How many people fit in a passenger van?", ar: "كم شخصًا يتسع فان الركاب؟" },
        a: {
          en: "A Toyota HiAce seats 10 to 13 depending on the layout, and a Mercedes Sprinter 12 to 16. Tell us how many of you are travelling and how many bags you have, and we'll suggest the right van.",
          ar: "يتسع تويوتا هايس من 10 إلى 13 راكبًا حسب ترتيب المقاعد، ومرسيدس سبرينتر من 12 إلى 16. أخبرنا بعددكم وعدد حقائبكم ونقترح الفان المناسب.",
        },
      },
      {
        q: { en: "Can the van stop on the way?", ar: "هل يتوقف الفان في الطريق؟" },
        a: {
          en: "Yes. The driver stops wherever the group needs, for prayer, food or rest.",
          ar: "نعم. يتوقف السائق حيث تحتاج المجموعة، للصلاة أو الطعام أو الراحة.",
        },
      },
      PRICE_FAQ,
      MODEL_FAQ,
    ],
  },
  {
    id: "minibuses-and-coaches",
    arSlug: "حافلات-صغيرة-وكبيرة-في-السعودية",
    name: { en: "Minibuses and coaches", ar: "الحافلات الصغيرة والكبيرة" },
    h1: { en: "Minibuses and Coaches in Saudi Arabia", ar: "الحافلات الصغيرة والكبيرة في السعودية" },
    metaTitle: { en: "Minibus & Coach Hire with Driver in Saudi Arabia | Toyota Coaster to 50 Seats | Get a Quote", ar: "استئجار حافلة صغيرة أو كبيرة مع سائق في السعودية | من تويوتا كوستر حتى 50 مقعدًا | اطلب عرض سعر" },
    metaDescription: {
      en: "Minibuses and coaches with a driver across Saudi Arabia: Toyota Coaster and Mitsubishi Rosa for 22–30 passengers, and full-size coaches for 45–50. Umrah groups, events and company trips. Price confirmed in your quotation.",
      ar: "حافلات صغيرة وكبيرة مع سائق في أنحاء السعودية: تويوتا كوستر وميتسوبيشي روزا لـ22 إلى 30 راكبًا، وحافلات كبيرة لـ45 إلى 50 راكبًا. لمجموعات العمرة والفعاليات ورحلات الشركات. يُؤكد السعر في عرض السعر.",
    },
    intro: {
      en: "For large groups: minibuses for 22 to 30 passengers and full-size coaches for 45 to 50, each with a driver. Umrah groups, weddings, events and company trips. We confirm the bus and the price in your quotation.",
      ar: "للمجموعات الكبيرة: حافلات صغيرة من 22 إلى 30 راكبًا وحافلات كبيرة من 45 إلى 50 راكبًا، كلها مع سائق. لمجموعات العمرة وحفلات الزواج والفعاليات ورحلات الشركات. نؤكد لك الحافلة والسعر في عرض السعر.",
    },
    blurb: { en: "Coaster minibuses and full-size coaches for 22 to 50.", ar: "حافلات كوستر وحافلات كبيرة من 22 إلى 50 راكبًا." },
    seatsRange: { en: "22 to 50 passengers", ar: "من 22 إلى 50 راكبًا" },
    classes: [
      {
        id: "minibus",
        name: { en: "Minibus", ar: "حافلة صغيرة" },
        models: ["Toyota Coaster", "Mitsubishi Rosa", "King Long", "Higer", "Yutong"],
        seats: { en: "22 to 30 passengers", ar: "من 22 إلى 30 راكبًا" },
        bags: { en: "Room for group luggage", ar: "مساحة لأمتعة المجموعة" },
        goodFor: { en: ["Umrah and Ziyarat groups", "Wedding and event guests", "Company and school trips"], ar: ["مجموعات العمرة والزيارة", "ضيوف حفلات الزواج والفعاليات", "رحلات الشركات والمدارس"] },
        photo: FLEET_PHOTOS.coaster,
        altAr: "حافلة تويوتا كوستر صغيرة بلون ذهبي وأسود متوقفة في الهواء الطلق",
      },
      {
        id: "coach",
        name: { en: "Full-size coach", ar: "حافلة كبيرة" },
        models: ["Mercedes-Benz Tourismo", "MAN Lion's Coach", "Yutong", "King Long"],
        seats: { en: "45 to 50 passengers", ar: "من 45 إلى 50 راكبًا" },
        bags: { en: "Luggage hold under the floor", ar: "مخزن أمتعة أسفل الحافلة" },
        goodFor: { en: ["Large Umrah groups", "Conferences and events", "Long group journeys between cities"], ar: ["مجموعات العمرة الكبيرة", "المؤتمرات والفعاليات", "رحلات المجموعات الطويلة بين المدن"] },
        photo: FLEET_PHOTOS.coach,
        altAr: "حافلة سياحية كبيرة بيضاء من طراز مرسيدس بنز توريزمو متوقفة في شارع",
      },
    ],
    related: [
      { href: "/umrah-taxi-service", label: { en: "Umrah taxi service", ar: "تاكسي العمرة" } },
      { href: "/ziyarat-taxi-service", label: { en: "Ziyarat taxi service", ar: "تاكسي الزيارة" } },
      { href: "/intercity-transfers", label: { en: "Intercity transfers", ar: "الرحلات بين المدن" } },
    ],
    faqs: [
      {
        q: { en: "Which bus do I need?", ar: "أي حافلة أحتاج؟" },
        a: {
          en: "A minibus such as the Toyota Coaster seats 22 to 30. For 31 or more, choose a full-size coach of 45 to 50 seats, or two smaller buses if your group is going to different places.",
          ar: "الحافلة الصغيرة مثل تويوتا كوستر تتسع من 22 إلى 30 راكبًا. ولـ31 راكبًا فأكثر اختر حافلة كبيرة من 45 إلى 50 مقعدًا، أو حافلتين أصغر إن كانت مجموعتك ستذهب إلى أماكن مختلفة.",
        },
      },
      {
        q: { en: "What should I send for a group booking?", ar: "ماذا أرسل لحجز مجموعة؟" },
        a: {
          en: "The number of passengers, the pickup and drop-off for each trip, the dates and times, and roughly how much luggage the group has.",
          ar: "عدد الركاب، ومكان الانطلاق والوصول لكل رحلة، والتواريخ والأوقات، وتقدير تقريبي لأمتعة المجموعة.",
        },
      },
      PRICE_FAQ,
      MODEL_FAQ,
    ],
  },
];

export const FLEET_PATH = "/fleet";
export const FLEET_AR_SLUG = "أسطول-السيارات";
export const fleetCategoryPath = (id: FleetCategoryId) => `/fleet/${id}`;
export const getFleetCategory = (id: string) => FLEET_CATEGORIES.find((c) => c.id === id);

/** Which category fits a group size (hub guide). */
export const FLEET_GROUP_GUIDE: { size: T; pick: T; category: FleetCategoryId }[] = [
  { size: { en: "1–3", ar: "1–3" }, pick: { en: "Sedan", ar: "سيدان" }, category: "sedans" },
  { size: { en: "4–5", ar: "4–5" }, pick: { en: "Mid-size SUV", ar: "دفع رباعي متوسط" }, category: "suvs" },
  { size: { en: "6–7", ar: "6–7" }, pick: { en: "Full-size SUV or family van", ar: "دفع رباعي كبير أو فان عائلي" }, category: "family-vans" },
  { size: { en: "8–16", ar: "8–16" }, pick: { en: "Passenger van", ar: "فان ركاب" }, category: "passenger-vans" },
  { size: { en: "17–30", ar: "17–30" }, pick: { en: "Minibus", ar: "حافلة صغيرة" }, category: "minibuses-and-coaches" },
  { size: { en: "31–50", ar: "31–50" }, pick: { en: "Full-size coach", ar: "حافلة كبيرة" }, category: "minibuses-and-coaches" },
];

export const FLEET_HUB = {
  metaTitle: { en: "Our Fleet in Saudi Arabia | Sedans, SUVs, Vans, Minibuses & Coaches | Get a Quote", ar: "أسطول سياراتنا في السعودية | سيدان ودفع رباعي وفانات وحافلات | اطلب عرض سعر" },
  metaDescription: {
    en: "Every car we offer with a driver in Saudi Arabia: economy to luxury sedans, mid-size to luxury SUVs, family vans, passenger vans, minibuses and coaches for up to 50. Price confirmed in your quotation.",
    ar: "كل السيارات التي نقدّمها مع سائق في السعودية: سيدان من الاقتصادية إلى الفاخرة، ودفع رباعي من المتوسط إلى الفاخر، وفانات عائلية وفانات ركاب، وحافلات صغيرة وكبيرة حتى 50 راكبًا. يُؤكد السعر في عرض السعر.",
  },
  crumb: { en: "Our fleet", ar: "أسطول السيارات" },
  kicker: { en: "Our fleet", ar: "أسطولنا" },
  h1: { en: "Our Fleet in Saudi Arabia", ar: "أسطول سياراتنا في السعودية" },
  intro: {
    en: "From a sedan for one traveller to a coach for 50, every car comes with a driver. Choose by group size and luggage, then send us your trip. We confirm the car and the price in your quotation.",
    ar: "من سيارة سيدان لمسافر واحد إلى حافلة لـ50 راكبًا، كل سياراتنا مع سائق. اختر حسب عدد الركاب والأمتعة، ثم أرسل لنا رحلتك. نؤكد لك السيارة والسعر في عرض السعر.",
  },
  faqs: [
    {
      q: { en: "How do I choose the right car?", ar: "كيف أختار السيارة المناسبة؟" },
      a: {
        en: "Count your passengers and bags. A sedan takes up to 3, a mid-size SUV up to 5, a full-size SUV or family van up to 7, a passenger van up to 16 and a bus up to 50. Tell us your group and we'll suggest a car.",
        ar: "احسب عدد الركاب والحقائب. السيدان حتى 3 ركاب، والدفع الرباعي المتوسط حتى 5، والكبير أو الفان العائلي حتى 7، وفان الركاب حتى 16، والحافلة حتى 50. أخبرنا بمجموعتك ونقترح عليك السيارة.",
      },
    },
    PRICE_FAQ,
    MODEL_FAQ,
    {
      q: { en: "Does every car come with a driver?", ar: "هل كل السيارات مع سائق؟" },
      a: {
        en: "Yes. Every car, van and bus is booked with a driver. Our drivers speak Arabic and Urdu.",
        ar: "نعم. كل سيارة وفان وحافلة تُحجز مع سائق. ويتحدث سائقونا العربية والأردية.",
      },
    },
  ],
};

export const FLEET_UI = {
  en: {
    home: "Home",
    wa: (what: string) => `Hello, I'd like a quote for a ${what}.`,
    waLabel: "Chat on WhatsApp",
    askLabel: "Ask about this car",
    seeCars: "See the cars",
    classesKicker: "The cars",
    classesHeading: (n: number) => (n === 1 ? "The class" : `${n} classes to choose from`),
    compareCols: { cls: "Class", models: "Example models", seats: "Seats", bags: "Luggage" },
    modelsLabel: "Example models",
    goodForLabel: "Good for",
    orSimilar: "or similar",
    priceKicker: "Prices",
    priceHeading: "Priced for your trip",
    priceText: "Prices change from area to area and with the route and time, so each trip is priced on its own. Send us your trip and we'll confirm the car and the price in your quotation.",
    pricePoints: ["Price for the whole car and driver", "A quotation is free", "Starting prices on our route pages"],
    routesLabel: "Popular trips",
    otherKicker: "More of the fleet",
    otherHeading: "Other cars",
    faqTitle: (name: string) => `${name}: questions`,
    faqKicker: "Questions",
    quoteHeading: () => "Ask for a quote",
    quoteText: "Send us your trip, how many passengers and how many bags. We'll reply with the car and the price.",
    formTitle: "Get your price",
    hubCategoriesKicker: "Categories",
    hubCategoriesHeading: "Five types of vehicle",
    classesCount: (n: number) => (n === 1 ? "1 class" : `${n} classes`),
    guideKicker: "Group size",
    guideHeading: "Which car for your group?",
    guideCols: { size: "Passengers", pick: "Best choice" },
    allKicker: "Every class",
    allHeading: "All our cars at a glance",
    view: "View",
  },
  ar: {
    home: "الرئيسية",
    wa: (what: string) => `مرحبًا، أريد عرض سعر لـ${what}.`,
    waLabel: "تحدث معنا عبر واتساب",
    askLabel: "اسأل عن هذه السيارة",
    seeCars: "شاهد السيارات",
    classesKicker: "السيارات",
    classesHeading: (n: number) => (n === 1 ? "الفئة" : n === 2 ? "فئتان للاختيار" : `${n} فئات للاختيار`),
    compareCols: { cls: "الفئة", models: "طرازات للمثال", seats: "المقاعد", bags: "الأمتعة" },
    modelsLabel: "طرازات للمثال",
    goodForLabel: "مناسبة لـ",
    orSimilar: "أو ما يماثلها",
    priceKicker: "الأسعار",
    priceHeading: "سعر يناسب رحلتك",
    priceText: "تختلف الأسعار من منطقة إلى أخرى وحسب المسار والوقت، لذا نسعّر كل رحلة على حدة. أرسل لنا رحلتك ونؤكد لك السيارة والسعر في عرض السعر.",
    pricePoints: ["السعر للسيارة كاملة مع السائق", "عرض السعر مجاني", "أسعار مبدئية في صفحات المسارات"],
    routesLabel: "رحلات شائعة",
    otherKicker: "المزيد من الأسطول",
    otherHeading: "سيارات أخرى",
    faqTitle: (name: string) => `أسئلة عن ${name}`,
    faqKicker: "أسئلة",
    quoteHeading: () => "اطلب عرض سعر",
    quoteText: "أرسل لنا رحلتك وعدد الركاب وعدد الحقائب، ونرد عليك بالسيارة والسعر.",
    formTitle: "اعرف سعر رحلتك",
    hubCategoriesKicker: "الفئات",
    hubCategoriesHeading: "خمسة أنواع من المركبات",
    classesCount: (n: number) => (n === 1 ? "فئة واحدة" : n === 2 ? "فئتان" : `${n} فئات`),
    guideKicker: "عدد الركاب",
    guideHeading: "أي سيارة تناسب مجموعتك؟",
    guideCols: { size: "الركاب", pick: "الخيار الأنسب" },
    allKicker: "كل الفئات",
    allHeading: "كل سياراتنا في لمحة",
    view: "عرض",
  },
};
