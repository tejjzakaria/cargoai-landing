import type { ReactNode } from "react";
import type { Content } from "@/content";
import { fonts } from "@/lib/fonts";
import { themeScript } from "./theme-switch";
import "@/app/globals.css";

/** The page around everything, in one language. */
export function SiteLayout({ content, children }: { content: Content; children: ReactNode }) {
  return (
    // The theme script sets data-theme on <html> before React runs, so React must not complain about it.
    <html lang={content.lang} className={`${fonts} antialiased`} suppressHydrationWarning>
      {/* A plain <head> is allowed in an App Router root layout; this rule is meant for the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-bright focus:px-5 focus:py-3 focus:font-semibold focus:text-navy"
        >
          {content.common.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
