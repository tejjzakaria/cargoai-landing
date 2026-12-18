import { LegalPage, legalMetadata } from "@/components/legal-page";
import { nl } from "@/content/nl";

export const metadata = legalMetadata(nl, "privacy");

export default function PrivacyPage() {
  return <LegalPage content={nl} page="privacy" />;
}
