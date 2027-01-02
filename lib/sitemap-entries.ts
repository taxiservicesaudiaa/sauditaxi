import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { cities } from "@/data/cities";
import { airports } from "@/data/airports";
import { routes } from "@/data/routes";
import { borders } from "@/data/borders";
import { services } from "@/data/services";
import { hotelCities } from "@/lib/hotel-transfers";
import { pointTransfers } from "@/lib/point-transfers";
import { pointTransfersV2 } from "@/lib/point-transfers-v2";
import { listPublishedBlogsStrict } from "@/lib/blogs";
// Lightweight index (slug/enPath/type/h1), not ar.ts's full ~26,700-line
// content dataset — sitemap generation only ever needed paths and types.
import { arPageIndex, arIndexPath, getArPathForEnPathLight } from "@/data/translations/ar-index";
import { distancePages } from "@/data/distance-pages";
import { journeyPages } from "@/data/journey-pages";
import { distanceGuideV2Pages } from "@/data/distance-guide-v2";
import { journeyGuideV2Pages } from "@/data/journey-guide-v2";
// Real per-page "content last changed" dates, maintained by
// scripts/update-page-lastmod.mjs (`npm run build && npm run lastmod`).
import pageLastmod from "@/data/page-lastmod.json";

// <lastmod> must only move when a page's content changes; stamping the deploy
// time on every URL (the old behaviour) teaches Google to ignore it.
// Pages missing from the manifest fall back to the manifest's baseline date.
const LASTMOD = pageLastmod as Record<string, { d: string; h: string }>;
const BASELINE = "2026-12-08";
function lastmodFor(path: string): string {
  return LASTMOD[path]?.d ?? BASELINE;
}

// Served by app/sitemap.xml/route.ts (index) and app/sitemaps/[file]/route.ts,
// both prerendered at deploy time with no `revalidate`: on the Cloudflare Workers
// Free plan an hourly regeneration render exceeded the CPU limit (error 1102).
// Newly published blog posts enter the sitemap on the next deploy.

export type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * Sections of the split sitemap (/sitemap.xml is an index of /sitemaps/{id}.xml).
 * One file per page type so Search Console's Page indexing report can be
 * filtered by sitemap and show which kind of page Google does or doesn't index.
 * Every URL that was in the single sitemap is in exactly one section.
 */
export const SITEMAP_SECTIONS = [
  { id: "pages", label: "Main, service, city, airport, border and local transfer pages" },
  { id: "routes", label: "Route pages (/routes)" },
  { id: "distance", label: "Distance guides (/distance)" },
  { id: "blog", label: "Blog posts (/blog)" },
  { id: "ar-pages", label: "Arabic main, city, airport and local pages" },
  { id: "ar-routes", label: "Arabic route pages" },
  { id: "ar-distance", label: "Arabic distance guides" },
  { id: "ar-blog", label: "Arabic blog posts" },
] as const;
export type SitemapSectionId = (typeof SITEMAP_SECTIONS)[number]["id"];

function sectionForEnPath(path: string): "pages" | "routes" | "distance" {
  if (path.startsWith("/routes/")) return "routes";
  if (path.startsWith("/distance/")) return "distance";
  return "pages";
}

export async function sitemapSections(): Promise<Record<SitemapSectionId, SitemapEntry[]>> {
  const staticPaths: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.5, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/get-quote", priority: 0.9, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    // /intercity-transfers is intentionally NOT listed here — it's already
    // emitted once via servicePaths below (data/services.ts has a matching
    // entry with href: "/intercity-transfers"); listing it here too produced
    // a duplicate <url> entry in sitemap.xml.
    { path: "/help-centre", priority: 0.6, changeFrequency: "monthly" },
    { path: "/flight-cancelled-transfers", priority: 0.8, changeFrequency: "weekly" },
    { path: "/fleet", priority: 0.7, changeFrequency: "monthly" },
    { path: "/fleet/sedans", priority: 0.6, changeFrequency: "monthly" },
    { path: "/fleet/suvs", priority: 0.6, changeFrequency: "monthly" },
    { path: "/fleet/family-vans", priority: 0.6, changeFrequency: "monthly" },
    { path: "/fleet/passenger-vans", priority: 0.6, changeFrequency: "monthly" },
    { path: "/fleet/minibuses-and-coaches", priority: 0.6, changeFrequency: "monthly" },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  ];

  const servicePaths = services.map((s) => ({
    path: s.href,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const cityPaths = cities.map((c) => ({
    path: `/taxi-service/${c.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const airportPaths = airports.map((a) => ({
    path: `/airport-transfer/${a.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const routePaths = routes.map((r) => ({
    path: `/routes/${r.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const borderPaths = borders.map((b) => ({
    path: `/border-transfers/${b.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  // City airport-transfer hubs (parent pages for the hotel-transfer system).
  const cityHubPaths = hotelCities().map((c) => ({
    path: `/cities/${c.slug}`,
    priority: 0.8,
    changeFrequency: "weekly" as const,
  }));

  // The 174 individual hotel-transfer pages (airport ↔ hotel) 301-redirect to
  // their city hub's hotel table (proxy.ts) and are deliberately NOT listed
  // here — see HOTEL_TRANSFER_SIMILARITY.md for why. cityHubPaths above
  // carries the same content now. Point transfers (attractions, ports,
  // railways, services) are unaffected and still listed below.

  // Attraction / landmark transfer pages (point transfers). Migrating one
  // city at a time to pointTransfersV2 (see PointTransferV2View) — a slug
  // lives in exactly one of the two arrays at a time, so v2Keys prevents a
  // duplicate <url> entry mid-migration.
  const v2Keys = new Set(pointTransfersV2.map((t) => `${t.citySlug}/${t.slug}`));
  const pointTransferPaths = [
    ...pointTransfersV2.map((t) => ({
      path: `/${t.citySlug}/${t.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...pointTransfers
      .filter((t) => !v2Keys.has(`${t.citySlug}/${t.slug}`))
      .map((t) => ({
        path: `/${t.citySlug}/${t.slug}`,
        priority: 0.7,
        changeFrequency: "monthly" as const,
      })),
  ];

  // Informational distance/travel-time pages — separate intent from the
  // commercial route pages above, see data/distance-pages.ts.
  const distancePagePaths = distancePages.map((p) => ({
    path: `/distance/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  // "Rich journey" distance pages — same /distance/{slug} prefix, a distinct
  // visual design, separate data source (see data/journey-pages.ts).
  const journeyPagePaths = journeyPages.map((p) => ({
    path: `/distance/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  // "Road Distance Guide V2" pages — same /distance/{slug} prefix, a third
  // distinct visual design (see data/distance-guide-v2.ts).
  const distanceGuideV2Paths = distanceGuideV2Pages.map((p) => ({
    path: `/distance/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  // "Journey V2" pages — same /distance/{slug} prefix, the premium
  // long-distance planning-guide design replacing journeyPages/journeyPagePaths
  // above (see data/journey-guide-v2.ts).
  const journeyGuideV2Paths = journeyGuideV2Pages.map((p) => ({
    path: `/distance/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  const base = [
    ...staticPaths,
    ...servicePaths,
    ...cityPaths,
    ...airportPaths,
    ...routePaths,
    ...borderPaths,
    ...cityHubPaths,
    ...distancePagePaths,
    ...journeyPagePaths,
    ...distanceGuideV2Paths,
    ...journeyGuideV2Paths,
    ...pointTransferPaths,
  ].map((entry) => {
    const section = sectionForEnPath(entry.path);
    // Cross-link to the Arabic version, when one exists, for hreflang in the sitemap.
    // The Arabic homepage (/ar) isn't an arPageIndex entry, so pair "/" with it
    // explicitly — reciprocating the /ar entry below, as the page HTML does.
    const ar = entry.path === "/" ? "/ar" : getArPathForEnPathLight(entry.path);
    return {
      section,
      url: absoluteUrl(entry.path),
      lastModified: lastmodFor(entry.path),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...(ar
        ? { alternates: { languages: { en: absoluteUrl(entry.path), ar: absoluteUrl(ar) } } }
        : {}),
    };
  });

  // Published blog posts (pulled live from the database).
  // Strict: throws rather than caching a sitemap with no blog posts (see lib/blogs.ts).
  const blogs = await listPublishedBlogsStrict();
  const blogEntries: MetadataRoute.Sitemap = blogs.map((b) => {
    const path = `/blog/${b.slug}`;
    const ar = getArPathForEnPathLight(path);
    return {
      url: absoluteUrl(path),
      lastModified: new Date(b.updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
      ...(ar ? { alternates: { languages: { en: absoluteUrl(path), ar: absoluteUrl(ar) } } } : {}),
    };
  });

  // Native Arabic pages (/ar/{slug}) — each cross-links back to its English
  // original. type: "hotel-transfer" (41 entries) 301-redirects to its Arabic
  // city-hub anchor (proxy.ts) and is excluded here, mirroring hotelTransfers
  // above; type: "city-hub" (5 entries, the Arabic /cities/{city} counterpart)
  // is included normally like every other type.
  const arSection = (enPath: string): SitemapSectionId =>
    enPath.startsWith("/routes/") ? "ar-routes" : enPath.startsWith("/distance/") ? "ar-distance" : enPath.startsWith("/blog/") ? "ar-blog" : "ar-pages";
  const arEntries: (SitemapEntry & { section: SitemapSectionId })[] = arPageIndex
    .filter((p) => p.type !== "hotel-transfer")
    .map((p) => ({
    section: arSection(p.enPath),
    url: absoluteUrl(arIndexPath(p)),
    lastModified: lastmodFor(arIndexPath(p)),
    changeFrequency: "monthly",
    priority: p.type === "about" || p.type === "contact" ? 0.5 : 0.7,
    alternates: {
      languages: p.notEnTranslation
        ? { ar: absoluteUrl(arIndexPath(p)) }
        : { en: absoluteUrl(p.enPath), ar: absoluteUrl(arIndexPath(p)) },
    },
  }));
  // The Arabic homepage itself.
  arEntries.push({
    section: "ar-pages",
    url: absoluteUrl("/ar"),
    lastModified: lastmodFor("/ar"),
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages: { en: absoluteUrl("/"), ar: absoluteUrl("/ar") } },
  });

  const out = Object.fromEntries(SITEMAP_SECTIONS.map((x) => [x.id, [] as SitemapEntry[]])) as Record<SitemapSectionId, SitemapEntry[]>;
  for (const { section, ...entry } of base) out[section].push(entry);
  out.blog.push(...blogEntries);
  for (const { section, ...entry } of arEntries) out[section].push(entry);
  return out;
}
