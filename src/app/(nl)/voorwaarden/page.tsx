import { LegalPage, legalMetadata } from "@/components/legal-page";
import { nl } from "@/content/nl";

export const metadata = legalMetadata(nl, "terms");

export default function TermsPage() {
  return <LegalPage content={nl} page="terms" />;
}
