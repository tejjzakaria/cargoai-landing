export type Lang = "nl" | "en";
export type PageName = "home" | "privacy" | "terms";

/** Every page in every language. Dutch is the main language and has the short addresses. */
export const paths: Record<PageName, Record<Lang, string>> = {
  home: { nl: "/", en: "/en" },
  privacy: { nl: "/privacy", en: "/en/privacy" },
  terms: { nl: "/voorwaarden", en: "/en/terms" },
};

export const otherLang = (lang: Lang): Lang => (lang === "nl" ? "en" : "nl");
