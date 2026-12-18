import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";
import { nl } from "@/content/nl";
import { addresses } from "@/lib/metadata";

const { title, text } = nl.legalPages.privacy;

export const metadata: Metadata = { title, alternates: addresses(nl, "privacy"), robots: { index: false } };

export default function PrivacyPage() {
  return <SimplePage content={nl} page="privacy" title={title} text={text} placeholder />;
}
