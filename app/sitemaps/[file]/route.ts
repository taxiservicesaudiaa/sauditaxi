import { SITEMAP_SECTIONS, sitemapSections, type SitemapSectionId } from "@/lib/sitemap-entries";
import { XML_HEADERS, urlsetXml } from "@/lib/sitemap-xml";

// One section of the split sitemap, e.g. /sitemaps/routes.xml. Listed in the
// index at /sitemap.xml. Prerendered at deploy time; unknown files are 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SITEMAP_SECTIONS.map((s) => ({ file: `${s.id}.xml` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const id = file.replace(/\.xml$/, "") as SitemapSectionId;
  if (!SITEMAP_SECTIONS.some((s) => s.id === id)) return new Response("Not found", { status: 404 });
  const sections = await sitemapSections();
  return new Response(urlsetXml(sections[id]), { headers: XML_HEADERS });
}
