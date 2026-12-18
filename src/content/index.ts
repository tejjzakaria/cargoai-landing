import type { Lang } from "@/config/pages";
import { en } from "./en";
import { nl, type Content } from "./nl";

/**
 * Every word on the site comes from nl.ts and en.ts. Both have the same shape: a text that is added
 * to one and forgotten in the other is an error when the site is built.
 */
export const contents: Record<Lang, Content> = { nl, en };
export type { Content };
