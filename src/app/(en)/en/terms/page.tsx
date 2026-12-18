import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";
import { en } from "@/content/en";
import { addresses } from "@/lib/metadata";

const { title, text } = en.legalPages.terms;

export const metadata: Metadata = { title, alternates: addresses(en, "terms"), robots: { index: false } };

export default function TermsPage() {
  return <SimplePage content={en} page="terms" title={title} text={text} placeholder />;
}
