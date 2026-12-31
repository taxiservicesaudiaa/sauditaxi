import { FARE_VEHICLES, ROUTE_FARES, type RouteFare } from "@/data/route-vehicle-fares";

/**
 * Instant price for the quote forms (31 Dec 2026). Reads only the prices already published in ROUTE_FARES: no
 * derived routes, no reverse-direction guesses. One owner rule is applied: an airport pickup or drop-off costs the
 * same as its city (owner, 10 Dec 2026), so "King Khalid Airport → Dammam" finds Riyadh → Dammam when there's no
 * separate airport price. Anything else gets "we'll quote this trip".
 */

/** ROUTE_FARES place name → lookup key. "@air" marks the city's airport. */
const PLACE_KEY: Record<string, string> = {
  Abha: "abha", "Abha Airport": "abha@air", Abqaiq: "abqaiq", "Abu Dhabi": "abudhabi", "Al Khobar": "khobar", Khobar: "khobar",
  AlUla: "alula", "AlUla Airport": "alula@air", Amman: "amman", Bahrain: "bahrain", "Bahrain Airport": "bahrain@air", Manama: "manama",
  Dammam: "dammam", "Dammam Airport": "dammam@air", Doha: "doha", Dubai: "dubai", Hail: "hail", Hofuf: "hofuf", Jeddah: "jeddah",
  "Jeddah Airport": "jeddah@air", "Jeddah Islamic Port": "jeddahport", Jizan: "jizan", Jubail: "jubail", "Khafji Border": "khafji",
  "Kuwait Airport": "kuwait@air", "Kuwait City": "kuwait", Madinah: "madinah", Makkah: "makkah", NEOM: "neom", Qassim: "qassim",
  "Qatar Border": "salwa", Riyadh: "riyadh", "Riyadh Airport": "riyadh@air", Tabuk: "tabuk", Taif: "taif", "Taif Airport": "taif@air",
  Yanbu: "yanbu",
};

/** Words people type for each place (English spellings, Arabic, landmarks), matched on normalised text. */
const ALIASES: [string, string[]][] = [
  ["makkah", ["makkah", "mecca", "makka", "mekka", "mekkah", "makah", "مكه"]],
  ["madinah", ["madinah", "medina", "madina", "المنوره"]],
  ["jeddahport", ["jeddah islamic port", "jeddah port", "ميناء جده"]],
  ["jeddah", ["jeddah", "jedda", "jiddah", "jidda", "جده"]],
  ["riyadh", ["riyadh", "riyad", "الرياض"]],
  ["dammam", ["dammam", "damam", "الدمام"]],
  ["khobar", ["khobar", "الخبر"]],
  ["manama", ["manama", "المنامه"]],
  ["bahrain", ["bahrain", "البحرين"]],
  ["doha", ["doha", "الدوحه"]],
  ["dubai", ["dubai", "دبي"]],
  ["abudhabi", ["abu dhabi", "abudhabi", "ابوظبي", "ابو ظبي"]],
  ["kuwait", ["kuwait", "الكويت"]],
  ["abha", ["abha", "ابها"]],
  ["abqaiq", ["abqaiq", "buqayq", "بقيق"]],
  ["alula", ["alula", "al ula", "al-ula", "el ula", "العلا"]],
  ["amman", ["amman", "عمان"]],
  ["hail", ["hail", "ha'il", "حائل", "حايل"]],
  ["hofuf", ["hofuf", "hufuf", "al ahsa", "al-ahsa", "alahsa", "ahsa", "الهفوف", "الاحساء"]],
  ["jizan", ["jizan", "jazan", "gizan", "جازان", "جيزان"]],
  ["jubail", ["jubail", "jubayl", "الجبيل"]],
  ["khafji", ["khafji", "الخفجي"]],
  ["neom", ["neom", "نيوم"]],
  ["qassim", ["qassim", "qasim", "buraidah", "buraydah", "unaizah", "القصيم", "بريده"]],
  ["salwa", ["salwa", "qatar border", "سلوى"]],
  ["tabuk", ["tabuk", "تبوك"]],
  ["taif", ["taif", "ta'if", "الطائف"]],
  ["yanbu", ["yanbu", "ينبع"]],
];

/** Airports named without their city (codes and official names). */
const AIRPORT_NAMES: [string, RegExp][] = [
  ["jeddah@air", /\b(jed|kaia|king abdulaziz)\b|مطار الملك عبدالعزيز/],
  ["riyadh@air", /\b(ruh|kkia|king khalid)\b|مطار الملك خالد/],
  ["dammam@air", /\b(dmm|kfia|king fahd (international )?airport)\b|مطار الملك فهد/],
  ["madinah@air", /\b(med|prince mohammad|prince mohammed)\b|مطار الامير محمد/],
  ["bahrain@air", /\bbah\b/],
];

const AIRPORT_WORD = /airport|terminal|مطار|\b(jed|ruh|dmm|med|bah|kfia|kkia|kaia)\b/;

/** Same place, broader: a Manama address can use a Bahrain price, an airport its city's price. */
const FALLBACK: Record<string, string[]> = { manama: ["bahrain"], jeddahport: ["jeddah"] };

export function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

/** Lookup keys for what someone typed, most specific first (e.g. ["riyadh@air", "riyadh"]). */
export function placeKeys(text: string): string[] {
  const t = normalise(text);
  if (t.length < 3) return [];
  for (const [key, re] of AIRPORT_NAMES) if (re.test(t)) return [key, key.replace("@air", "")];
  let best: { key: string; at: number } | null = null;
  for (const [key, words] of ALIASES) {
    for (const w of words) {
      const at = /^[a-z]/.test(w) ? t.search(new RegExp(`(^|[^a-z])${w}`)) : t.indexOf(w); // aliases hold only letters, spaces, - and '
      if (at >= 0 && (!best || at < best.at)) best = { key, at };
    }
  }
  // "المدينة" alone also means "the city", so it only counts as Madinah when no other place is named.
  if (!best && t.includes("المدينه")) best = { key: "madinah", at: 0 };
  if (!best) return [];
  const keys = AIRPORT_WORD.test(t) ? [`${best.key}@air`, best.key] : [best.key];
  return [...keys, ...(FALLBACK[best.key] ?? [])];
}

type Entry = { slug: string; from: string; to: string; fares: RouteFare[]; note?: { en: string; ar: string } };

const INDEX: Map<string, Entry> = new Map(
  Object.entries(ROUTE_FARES).flatMap(([slug, set]) => {
    const a = PLACE_KEY[set.from];
    const b = PLACE_KEY[set.to];
    return a && b ? [[`${a}>${b}`, { slug, ...set }] as [string, Entry]] : [];
  }),
);

/** The route page that shows these prices (a few airport routes live on their airport page). */
const HREF: Record<string, string> = { "jeddah-airport-to-makkah": "/airport-transfer/jeddah-airport" };
export const fareHref = (slug: string) => HREF[slug] ?? `/routes/${slug}`;

export type FareMatch = Entry & { href: string };

/** Published starting prices for a pickup → drop-off pair, or null when we don't list one. */
export function findFare(pickup: string, dropoff: string): FareMatch | null {
  const P = placeKeys(pickup);
  const D = placeKeys(dropoff);
  for (const a of P) for (const b of D) {
    if (a === b) continue;
    const e = INDEX.get(`${a}>${b}`);
    if (e) return { ...e, href: fareHref(e.slug) };
  }
  return null;
}

/** True when both fields name a place we recognise (used to word the "no price" note). */
export function bothRecognised(pickup: string, dropoff: string): boolean {
  return placeKeys(pickup).length > 0 && placeKeys(dropoff).length > 0;
}

export { FARE_VEHICLES };
