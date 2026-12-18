import type { Lang } from "@/config/pages";
import { legalEn } from "./en";
import { legalNl } from "./nl";
import type { LegalTexts } from "./types";

export const legalTexts: Record<Lang, LegalTexts> = { nl: legalNl, en: legalEn };
