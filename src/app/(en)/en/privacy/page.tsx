import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";
import { en } from "@/content/en";
import { addresses } from "@/lib/metadata";

const { title, text } = en.legalPages.privacy;

export const metadata: Metadata = { title, alternates: addresses(en, "privacy"), robots: { index: false } };

export default function PrivacyPage() {
  return <SimplePage content={en} page="privacy" title={title} text={text} placeholder />;
}
