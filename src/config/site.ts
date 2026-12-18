import { paths, type Lang } from "./pages";

/** The site's address and contact details. Each can be changed with a setting, see .env.example. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://opscargo.ai",
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL || "https://app.opscargo.ai",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@opscargo.ai",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+31 6 25524463",
};

/** Where the privacy statement and the terms are: the address from the settings, or our own placeholder page. */
export const legalLinks: Record<Lang, { privacy: string; terms: string }> = {
  nl: {
    privacy: process.env.NEXT_PUBLIC_PRIVACY_URL || paths.privacy.nl,
    terms: process.env.NEXT_PUBLIC_TERMS_URL || paths.terms.nl,
  },
  en: {
    privacy: process.env.NEXT_PUBLIC_PRIVACY_URL_EN || paths.privacy.en,
    terms: process.env.NEXT_PUBLIC_TERMS_URL_EN || paths.terms.en,
  },
};
