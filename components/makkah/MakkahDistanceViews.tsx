import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, MapPin, Plane, TrainFront } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { MP } from "@/data/makkah-photos";
import { JED_MKK_DIST, MKK_JED_DIST, MKK_MED_DIST, MED_MKK_DIST, DIST_REVIEWED, type DistKey, type DistPage } from "@/data/makkah-pages/makkah-distances";
import { Chip, FaqList, Head, Pic, lightHeroBg, LIGHT_HERO_PAD } from "@/components/makkah/kit";

/**
 * Four Makkah distance pages (report 82), each with its own layout:
 *  - Jeddah → Makkah: a kilometre ruler with Jeddah start points marked on it.
 *  - Makkah → Jeddah: destination cards with a colour bar, over a Corniche hero.
 *  - Makkah → Madinah: door-to-door ledger, car against train, with photo pair.
 *  - Madinah → Makkah: proportional split bar showing the miqat leg.
 * The tail (where to book, related, FAQs, method) is shared but takes each page's accent.
 */

function Answer({ text, accent, light = false }: { text: string; accent: string; light?: boolean }) {
  return (
    <div className={`mt-6 rounded-2xl border-l-4 p-5 ${light ? "bg-white/10" : "bg-white ring-1 ring-hairline"}`} style={{ borderLeftColor: accent }}>
      <p className={`text-xs font-bold uppercase tracking-wider ${light ? "text-brass" : "text-brass"}`}>Short answer</p>
      <p className={`mt-1 text-[17px] leading-relaxed ${light ? "text-white" : "text-ink"}`}>{text}</p>
    </div>
  );
}

function Tail({ p, accent, faqBg = "bg-white" }: { p: DistPage; accent: string; faqBg?: string }) {
  return (
    <>
      <section aria-labelledby="book-h" className="bg-offwhite py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="book-h" kicker="Travelling this way?" title={`Book a private car from ${p.from} to ${p.to}`} />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {p.book.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-white p-6 ring-1 ring-hairline transition hover:ring-2">
                  <span>
                    <span className="block text-lg font-bold text-ink">{b.label}</span>
                    <span className="mt-1 block text-ink-soft">{b.text}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full text-white transition group-hover:translate-x-1" style={{ background: accent }}>
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-ink">Related:</span>
            {p.related.map((r) => (
              <Chip key={r.href} href={r.href} label={r.label} />
            ))}
          </div>
        </div>
      </section>
      <FaqList faqs={p.faqs} title={`${p.from} to ${p.to} distance questions`} bg={faqBg} />
      <section className="bg-white pb-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-ink-muted sm:px-6 lg:px-8">
          How we measured: road distances and free-flow times from two OpenStreetMap routing services (OSRM and Valhalla), rounded. Real journeys take longer at prayer times, in Ramadan and in the Hajj season. Checked {DIST_REVIEWED}.
        </p>
      </section>
    </>
  );
}

/* ── Jeddah → Makkah: the ruler ─────────────────────────────────────────── */
function JeddahToMakkahDistance({ crumbs }: { crumbs: Crumb[] }) {
  const p = JED_MKK_DIST;
  const GREEN = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("#ffffff")}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{p.h1}</h1>
            <p className="mt-4 text-6xl font-bold tracking-tight sm:text-7xl" style={{ color: GREEN }}>{p.big}</p>
            <p className="mt-1 text-ink-muted">{p.bigNote}</p>
            <Answer text={p.answer} accent={GREEN} />
          </div>
          <Pic p={MP.gate} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" priority caption />
        </div>
      </section>

      <section aria-labelledby="ruler-h" className="py-16 text-white" style={{ background: GREEN }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="ruler-h" kicker="Where you start matters" title="Distance to the Haram from three parts of Jeddah" light />
          <div className="mt-12 hidden sm:block" aria-hidden="true">
            <div className="relative mx-8 h-28">
              <div className="absolute inset-x-0 top-14 h-1 rounded bg-white/25" />
              {[60, 70, 80, 90, 100].map((k) => (
                <span key={k} className="absolute top-16 mt-1 -translate-x-1/2 text-xs text-white/50" style={{ left: `${((k - 60) / 40) * 100}%` }}>{k} km</span>
              ))}
              {p.scale.map((s, i) => (
                <span key={s.label} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: `${((s.km - 60) / 40) * 100}%`, top: i === 1 ? 0 : 20 }}>
                  <span className="whitespace-nowrap text-xs font-semibold text-brass">{s.label}</span>
                  <span className="mt-1 w-1 rounded bg-brass" style={{ height: i === 1 ? 38 : 18 }} />
                </span>
              ))}
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {p.scale.map((s) => (
              <li key={s.label} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="text-sm text-white/70">{s.label}</p>
                <p className="mt-1 text-3xl font-bold">≈{s.km} km</p>
                <p className="text-sm text-brass">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/60">Jeddah Airport Terminal 1 is 92–96 km depending on the exit used; 94 km is the middle of that range.</p>
        </div>
      </section>

      <section aria-labelledby="modes-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="modes-h" kicker="Car or train" title="How long it takes" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {p.modes.map((m, i) => (
              <li key={m.mode} className="flex gap-4 rounded-2xl p-6 ring-1 ring-hairline">
                {i === 0 ? <Car className="size-7 shrink-0 text-brass" aria-hidden="true" /> : <TrainFront className="size-7 shrink-0 text-brass" aria-hidden="true" />}
                <div>
                  <h3 className="text-lg font-bold text-ink">{m.mode} <span className="font-semibold text-ink-muted">· {m.time}</span></h3>
                  <p className="mt-1 text-ink-soft">{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Pic p={MP.station} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={MP.plaza} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>
      <Tail p={p} accent={GREEN} />
    </>
  );
}

/* ── Makkah → Jeddah: destination cards ─────────────────────────────────── */
function MakkahToJeddahDistance({ crumbs }: { crumbs: Crumb[] }) {
  const p = MKK_JED_DIST;
  const TEAL = "#0b1726";
  const colours = ["#0b1726", "#c8a96b", "#0b1726", "#0b1726"];
  return (
    <>
      <section className="relative isolate overflow-hidden text-white" style={{ background: TEAL }}>
        <Image src={MP.jeddahCorniche.src} alt={MP.jeddahCorniche.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:pt-36">
          <Breadcrumbs items={crumbs} onDark />
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.h1}</h1>
          <p className="mt-3 text-5xl font-bold text-brass sm:text-6xl">{p.big}</p>
          <p className="text-white/70">{p.bigNote}</p>
          <Answer text={p.answer} accent="#d9c092" light />
          <p className="mt-3 text-xs text-white/55">{MP.jeddahCorniche.caption}</p>
        </div>
      </section>

      <section aria-labelledby="dest-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="dest-h" kicker="By destination" title="From the Haram to four places in Jeddah" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.board.map((b, i) => (
              <li key={b.to} className="flex overflow-hidden rounded-2xl ring-1 ring-hairline">
                <span className="w-2 shrink-0" style={{ background: colours[i] }} aria-hidden="true" />
                <div className="flex-1 p-5">
                  <h3 className="flex items-center gap-2 font-bold text-ink">
                    {i === 0 ? <Plane className="size-4 text-brass" aria-hidden="true" /> : <MapPin className="size-4 text-brass" aria-hidden="true" />} {b.to}
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-ink">{b.km}</p>
                  <p className="text-sm font-semibold" style={{ color: colours[i] }}>{b.time}</p>
                  <p className="mt-2 text-sm text-ink-soft">{b.tip}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Pic p={MP.t1} ratio="aspect-[16/9]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={MP.alBalad} ratio="aspect-[16/9]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>
      <Tail p={p} accent={TEAL} />
    </>
  );
}

/* ── Makkah → Madinah: door-to-door ledger ──────────────────────────────── */
function MakkahToMadinahDistance({ crumbs }: { crumbs: Crumb[] }) {
  const p = MKK_MED_DIST;
  const GREEN = "#0b1726";
  return (
    <>
      <section className={`pb-14 ${LIGHT_HERO_PAD}`} style={lightHeroBg("#f3ede3")}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{p.h1}</h1>
              <p className="mt-4 text-6xl font-bold tracking-tight" style={{ color: GREEN }}>{p.big}</p>
              <p className="mt-1 text-ink-muted">{p.bigNote}</p>
              <Answer text={p.answer} accent={GREEN} />
            </div>
            <div className="grid grid-cols-2 gap-3 self-center">
              <Pic p={MP.aerial} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 22vw, 50vw" priority rounded="rounded-2xl" />
              <Pic p={MP.nabawiAerial} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 22vw, 50vw" priority rounded="rounded-2xl" />
              <p className="col-span-2 text-xs text-ink-muted">{MP.aerial.caption} · {MP.nabawiAerial.caption}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ledger-h" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Head id="ledger-h" kicker="Door to door" title="Car and train, from hotel to hotel" intro="The train is faster between stations. The full trip depends on what happens at each end." />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b-2 border-ink text-sm">
                  <th scope="col" className="py-3 pr-4 font-semibold text-ink-muted">Stage</th>
                  <th scope="col" className="py-3 pr-4 font-bold text-ink"><Car className="mr-1 inline size-4 text-brass" aria-hidden="true" />Car</th>
                  <th scope="col" className="py-3 font-bold text-ink"><TrainFront className="mr-1 inline size-4 text-brass" aria-hidden="true" />Train</th>
                </tr>
              </thead>
              <tbody>
                {p.doors.map((d) => (
                  <tr key={d.label} className="border-b border-hairline">
                    <th scope="row" className="py-4 pr-4 text-sm font-semibold text-ink-muted">{d.label}</th>
                    <td className="py-4 pr-4 text-ink">{d.car}</td>
                    <td className="py-4 text-ink-soft">{d.train}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10">
            <Pic p={MP.train} ratio="aspect-[21/9]" sizes="(min-width: 1024px) 64rem, 100vw" caption />
          </div>
        </div>
      </section>
      <Tail p={p} accent={GREEN} faqBg="bg-offwhite" />
    </>
  );
}

/* ── Madinah → Makkah: split bar with the miqat ─────────────────────────── */
function MadinahToMakkahDistance({ crumbs }: { crumbs: Crumb[] }) {
  const p = MED_MKK_DIST;
  const PLUM = "#0b1726";
  return (
    <>
      <section className="py-0 text-white" style={{ background: PLUM }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-0 lg:grid-cols-2">
          <div className="px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
            <Breadcrumbs items={crumbs} onDark />
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.h1}</h1>
            <p className="mt-3 text-6xl font-bold text-brass">{p.big}</p>
            <p className="text-white/70">{p.bigNote}</p>
            <Answer text={p.answer} accent="#d9c092" light />
          </div>
          <figure className="relative m-0 min-h-[280px]">
            <Image src={MP.dhulHulaifah.src} alt={MP.dhulHulaifah.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs">{MP.dhulHulaifah.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="split-h" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Head id="split-h" kicker="The journey in two parts" title="14 km to the miqat, then 430 km to Makkah" />
          <div className="mt-10 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
            <span className="h-full bg-brass" style={{ width: "4%" }} />
            <span className="h-full" style={{ width: "96%", background: PLUM }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-muted" aria-hidden="true">
            <span>Prophet&apos;s Mosque</span>
            <span>Dhul Hulaifah</span>
            <span>Al-Masjid al-Haram</span>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {p.split.map((s, i) => (
              <li key={s.label} className="rounded-2xl p-6 ring-1 ring-hairline" style={i === 1 ? { background: "#f3ede3" } : undefined}>
                <p className="text-sm font-semibold text-brass">{s.km !== "—" ? s.km : "Stop"} · {s.time}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{s.label}</h3>
                <p className="mt-2 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Pic p={MP.nabawiGate} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
            <Pic p={MP.courtyard} ratio="aspect-[16/10]" sizes="(min-width: 768px) 50vw, 100vw" caption />
          </div>
        </div>
      </section>
      <Tail p={p} accent={PLUM} faqBg="bg-offwhite" />
    </>
  );
}

const VIEWS: Record<DistKey, (props: { crumbs: Crumb[] }) => ReactNode> = {
  "jeddah-to-makkah-distance": JeddahToMakkahDistance,
  "makkah-to-jeddah-distance": MakkahToJeddahDistance,
  "makkah-to-madinah-distance": MakkahToMadinahDistance,
  "madinah-to-makkah-distance": MadinahToMakkahDistance,
};

export function MakkahDistanceView({ slug, crumbs }: { slug: DistKey; crumbs: Crumb[] }) {
  const V = VIEWS[slug];
  return <V crumbs={crumbs} />;
}
