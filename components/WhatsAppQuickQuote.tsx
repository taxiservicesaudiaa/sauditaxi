"use client";

import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { whatsappLink } from "@/lib/site";

/**
 * "Quick Quote on WhatsApp" button for the hero quote forms. Place it inside a
 * <form>: on click it reads whatever the visitor has filled in (pickup,
 * destination, date, time, passengers) and opens WhatsApp with those details
 * in the message. Nothing is submitted to the site, so the normal quote-form
 * flow (/get-quote → /api/leads) is untouched. Owner request, 8 Dec 2026.
 */
export function WhatsAppQuickQuote({ locale = "en", className = "" }: { locale?: "en" | "ar"; className?: string }) {
  const ar = locale === "ar";

  function open(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    const get = (k: string) => ((form ? new FormData(form).get(k) : null) as string | null)?.trim() || "";
    const rows: [string, string, string][] = [
      ["pickup", "Pickup", "مكان الاستلام"],
      ["dropoff", "Destination", "الوجهة"],
      ["date", "Date", "التاريخ"],
      ["time", "Time", "الوقت"],
      ["passengers", "Passengers", "عدد الركاب"],
    ];
    const lines = rows.filter(([k]) => get(k)).map(([k, en, arLabel]) => `${ar ? arLabel : en}: ${get(k)}`);
    const intro = ar ? "مرحباً! أود عرض سعر سريع لنقل خاص." : "Hello! I'd like a quick quote for a private transfer.";
    const msg = lines.length ? `${intro}\n${lines.join("\n")}` : intro;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <button
      type="button"
      onClick={open}
      className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1ebe5b] ${className}`}
    >
      <WhatsAppIcon className="size-5" />
      {ar ? "عرض سعر سريع عبر واتساب" : "Quick Quote on WhatsApp"}
    </button>
  );
}
