import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import type { Faq } from "@/data/faqs";
import type { MPhoto } from "@/data/makkah-photos";
import { whatsappLink } from "@/lib/site";

/**
 * Small shared primitives for the Makkah transfer pages (reports 81+). Each page
 * composes its own layout, palette and sections from these; they only remove
 * repetition (headings, pictures, link chips, FAQ list, quote panel).
 */

export function Head({ id, kicker, title, intro, light = false, center = false }: { id: string; kicker: string; title: string; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <header className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.18em] rtl:tracking-normal ${light ? "text-brass" : "text-brass"}`}>{kicker}</p>
      <h2 id={id} className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-3 text-[17px] leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p> : null}
    </header>
  );
}

export function Pic({ p, ratio, sizes, priority = false, rounded = "rounded-3xl", caption, light = false }: { p: MPhoto; ratio: string; sizes: string; priority?: boolean; rounded?: string; caption?: boolean; light?: boolean }) {
  return (
    <figure className="m-0">
      <div className={`relative w-full overflow-hidden ${ratio} ${rounded}`}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {caption ? <figcaption className={`mt-2 text-xs ${light ? "text-white/60" : "text-ink-muted"}`}>{p.caption}</figcaption> : null}
    </figure>
  );
}

export function Chip({ href, label, light = false }: { href: string; label: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={
        light
          ? "inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-sm font-semibold text-white transition hover:border-brass hover:text-brass"
          : "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-hairline transition hover:ring-brass"
      }
    >
      {label} <ArrowRight className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
    </Link>
  );
}

export function FaqList({ faqs, id = "faq-h", title, kicker = "Questions", bg = "bg-white" }: { faqs: Faq[]; id?: string; title: string; kicker?: string; bg?: string }) {
  return (
    <section aria-labelledby={id} className={`${bg} py-16`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Head id={id} kicker={kicker} title={title} />
        <div className="mt-8 max-w-4xl divide-y divide-hairline rounded-2xl bg-white px-5 ring-1 ring-hairline sm:px-8">
          {faqs.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 marker:hidden">
                <h3 className="text-base font-semibold text-ink">{f.question}</h3>
                <ChevronDown className="mt-0.5 size-5 shrink-0 text-brass transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuotePanel({
  title,
  text,
  bg,
  wa,
  form,
  waLabel = "Prefer WhatsApp?",
}: {
  title: string;
  text: string;
  bg: string;
  wa: string;
  waLabel?: string;
  form: { serviceType: string; route?: string; city?: string; pickup?: string; dropoff?: string; dropoffPlaceholder?: string; messagePlaceholder?: string; flight?: "always" | "airport" };
}) {
  return (
    <div id="quote" className="grid scroll-mt-28 gap-8 rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]" style={{ background: bg }}>
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="mt-3 leading-relaxed text-white/80">{text}</p>
        <a href={whatsappLink(wa)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:border-brass hover:text-brass">
          <MessageCircle className="size-4" aria-hidden="true" /> {waLabel}
        </a>
      </div>
      <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
        <QuoteForm
          serviceType={form.serviceType}
          route={form.route}
          city={form.city}
          defaultPickup={form.pickup}
          defaultDropoff={form.dropoff}
          dropoffPlaceholder={form.dropoffPlaceholder}
          messagePlaceholder={form.messagePlaceholder}
          flightField={form.flight ?? "airport"}
        />
      </div>
    </div>
  );
}

/**
 * Background for a light hero: a midnight band behind the transparent site
 * header (whose nav text is white), then the page colour. Pair with the
 * LIGHT_HERO_PAD top padding so content starts below the band.
 */
export const lightHeroBg = (color: string) => ({ background: `linear-gradient(to bottom, var(--midnight) 0, var(--midnight) 7.25rem, ${color} 7.25rem)` });
export const LIGHT_HERO_PAD = "pt-36 sm:pt-40 lg:pt-44";
