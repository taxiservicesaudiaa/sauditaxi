import type { Crumb } from "@/components/Breadcrumbs";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { HelpCentreView } from "@/components/help/HelpCentreView";
import { HELP_AR, HELP_EN, HELP_PATH, HELP_TOPICS_AR, HELP_TOPICS_EN } from "@/data/help-centre";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/site";

/** Server half of the help centre: localises links, emits WebPage / FAQPage / BreadcrumbList schema. */
export function HelpCentrePage({ crumbs, locale = "en", path = HELP_PATH }: { crumbs: Crumb[]; locale?: "en" | "ar"; path?: string }) {
  const ar = locale === "ar";
  const c = ar ? HELP_AR : HELP_EN;
  const loc = (h: string) => (ar ? getArPathForEnPathLight(h) ?? h : h);
  const topics = (ar ? HELP_TOPICS_AR : HELP_TOPICS_EN).map((t) => ({ ...t, links: t.links.map((l) => ({ ...l, href: loc(l.href) })) }));
  const faqs = topics.flatMap((t) => t.qas.map((x) => ({ question: x.q, answer: x.a })));
  const url = absoluteUrl(path);
  return (
    <>
      <SchemaScript schema={breadcrumbSchema(crumbs)} />
      <SchemaScript
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: c.h1,
          description: c.metaDescription,
          inLanguage: ar ? "ar" : "en",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
          dateModified: "2026-12-31",
        }}
      />
      <SchemaScript schema={faqSchema(faqs)} />
      <HelpCentreView topics={topics} crumbs={crumbs} wa={whatsappLink(c.waMessage)} email={siteConfig.email} quoteHref={loc(c.quoteHref)} locale={locale} />
    </>
  );
}
