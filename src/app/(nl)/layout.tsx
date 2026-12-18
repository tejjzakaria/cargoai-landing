import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/site-layout";
import { nl } from "@/content/nl";
import { siteMetadata } from "@/lib/metadata";

export const metadata: Metadata = siteMetadata(nl);
export const viewport: Viewport = { themeColor: "#030C12", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout content={nl}>{children}</SiteLayout>;
}
