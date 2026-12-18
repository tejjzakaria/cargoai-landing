import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/site-layout";
import { en } from "@/content/en";
import { siteMetadata } from "@/lib/metadata";

export const metadata: Metadata = siteMetadata(en);
export const viewport: Viewport = { themeColor: "#030C12", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout content={en}>{children}</SiteLayout>;
}
