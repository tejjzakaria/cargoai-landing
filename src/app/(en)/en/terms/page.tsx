import { LegalPage, legalMetadata } from "@/components/legal-page";
import { en } from "@/content/en";

export const metadata = legalMetadata(en, "terms");

export default function TermsPage() {
  return <LegalPage content={en} page="terms" />;
}
