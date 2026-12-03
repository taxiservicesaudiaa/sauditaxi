"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Microsoft Clarity project ID (owner, Dec 2026). */
const CLARITY_ID = "znczux86ty";

/**
 * Paths that show customers' personal data (lead details, quotations, invoices). Clarity records sessions, so it is
 * never loaded on these.
 */
const PRIVATE_PREFIXES = ["/admin", "/quote/", "/invoice/"];

/**
 * Microsoft Clarity tag, rendered once in each root layout (app/(main)/layout.tsx and app/ar/layout.tsx).
 * next/script with the default `afterInteractive` strategy injects it into <head> after hydration, which is the
 * Next.js-recommended way to add a site-wide third-party script without delaying the first render.
 */
export function MicrosoftClarity() {
  const pathname = usePathname() ?? "/";
  if (PRIVATE_PREFIXES.some((p) => pathname === p.replace(/\/$/, "") || pathname.startsWith(p))) return null;
  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_ID}");`}
    </Script>
  );
}
