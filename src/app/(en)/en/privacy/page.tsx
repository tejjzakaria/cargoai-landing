import { LegalPage, legalMetadata } from "@/components/legal-page";
import { en } from "@/content/en";

export const metadata = legalMetadata(en, "privacy");

export default function PrivacyPage() {
  return <LegalPage content={en} page="privacy" />;
}
