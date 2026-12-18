import type { Metadata } from "next";
import { paths, type PageName } from "@/config/pages";
import { site } from "@/config/site";
import type { Content } from "@/content";

/** What every page in one language shares. */
export function siteMetadata({ meta, locale }: Content): Metadata {
  const { title, description } = meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: "%s | CargoAI" },
    description,
    openGraph: { title, description, type: "website", locale, siteName: "CargoAI" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Tells search engines the address of this page, and where it is in the other language. */
export function addresses({ lang }: Content, page: PageName): Metadata["alternates"] {
  return { canonical: paths[page][lang], languages: { ...paths[page], "x-default": paths[page].nl } };
}
