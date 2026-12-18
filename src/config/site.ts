import { paths, type Lang } from "./pages";

/** Settings that differ per environment. See .env.example for what each one does. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL || null,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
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
