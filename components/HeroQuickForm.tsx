"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { QuoteStepTwo, readTrip, type QuickTrip } from "@/components/quote/QuoteStepTwo";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { getDictionary, localeFromPathname } from "@/lib/i18n";
import { WhatsAppQuickQuote } from "@/components/WhatsAppQuickQuote";
import { InstantPrice } from "@/components/quote/InstantPrice";

const passengerOptions = ["1", "2", "3", "4", "5", "6", "7+"];

/**
 * Compact quote form for the homepage hero, in two steps on the same card: the
 * trip (step 1), then contact details (step 2, components/quote/QuoteStepTwo.tsx),
 * which submits to /api/leads. No hand-off to /get-quote.
 */
export function HeroQuickForm() {
  const locale = localeFromPathname(usePathname());
  const dict = getDictionary(locale);
  const t = dict.heroQuickForm;

  const [trip, setTrip] = useState<QuickTrip | null>(null);
  // Pickup / drop-off as typed, for the instant price under the two fields.
  const [route, setRoute] = useState({ pickup: "", dropoff: "" });

  function handleInput(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    if (name !== "pickup" && name !== "dropoff") return;
    const form = e.currentTarget;
    const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "";
    setRoute({ pickup: get("pickup"), dropoff: get("dropoff") });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTrip(readTrip(e.currentTarget));
  }

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 text-start shadow-2xl sm:p-6">
      <div hidden={!!trip}>
      <h2 className="text-xl font-bold text-navy">{t.heading}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t.subheading}</p>

      <form onSubmit={handleSubmit} onInput={handleInput} className="mt-4 space-y-3.5" aria-label="Quick quote form">
        <div>
          <Label htmlFor="hq-pickup">{t.pickup}</Label>
          <Input id="hq-pickup" name="pickup" placeholder={t.pickupPlaceholder} required />
        </div>
        <div>
          <Label htmlFor="hq-dropoff">{t.dropoff}</Label>
          <Input id="hq-dropoff" name="dropoff" placeholder={t.dropoffPlaceholder} required />
        </div>
        <InstantPrice pickup={route.pickup} dropoff={route.dropoff} locale={locale === "ar" ? "ar" : "en"} />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="hq-date">{t.date}</Label>
            <Input id="hq-date" name="date" type="date" required />
          </div>
          <div>
            <Label htmlFor="hq-time">{t.time}</Label>
            <Input id="hq-time" name="time" type="time" required />
          </div>
        </div>
        <div>
          <Label htmlFor="hq-passengers">{t.passengers}</Label>
          <Select id="hq-passengers" name="passengers" defaultValue="2">
            {passengerOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </Select>
        </div>

        <Button type="submit" variant="gold" size="lg" className="w-full">
          {t.continue}
          <ArrowRight className="size-5 rtl:rotate-180" />
        </Button>
        <WhatsAppQuickQuote locale={locale === "ar" ? "ar" : "en"} />
      </form>
      </div>
      {trip && <QuoteStepTwo trip={trip} onBack={() => setTrip(null)} />}
    </div>
  );
}
