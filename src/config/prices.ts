/**
 * The prices on the pricing cards: starting prices in euros, excluding VAT.
 * null = the card shows a clearly marked "to fill in" label instead of an amount.
 * The text under each amount ("per month", "per driver per month", "per 100 documents") is in src/content/nl.ts and en.ts,
 * under pricing.cards[].unit. Change it there if the real price works differently.
 */
export const prices: { base: number | null; perDriver: number | null; aiCredit: number | null } = {
  /** Fixed amount per month, for the whole company. */
  base: 99,
  /** Amount per driver per month. */
  perDriver: 2,
  /** Price of the smallest AI credit bundle. */
  aiCredit: 25,
};

/** Number of documents in the smallest AI credit bundle. */
export const aiBundleDocuments = 100;

/** The company size used in the worked example under the cards. */
export const exampleDrivers = 40;
