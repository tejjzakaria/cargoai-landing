import type { Metadata } from "next";
import { SimplePage } from "@/components/simple-page";
import { nl } from "@/content/nl";
import { addresses } from "@/lib/metadata";

const { title, text } = nl.legalPages.terms;

export const metadata: Metadata = { title, alternates: addresses(nl, "terms"), robots: { index: false } };

export default function TermsPage() {
  return <SimplePage content={nl} page="terms" title={title} text={text} placeholder />;
}
