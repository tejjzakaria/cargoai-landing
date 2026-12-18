/**
 * The prices on the pricing cards, in euros. The page shows each number exactly as it is written here.
 * null = the card shows a clearly marked "to fill in" label instead of an amount.
 * The text under each amount ("per month", "per driver per month", "as you use it") is in src/content/nl.ts and en.ts,
 * under pricing.cards[].unit. Change it there if the real price works differently.
 */
export const prices: { base: number | null; perDriver: number | null; aiCredit: number | null } = {
  /** Fixed amount per month, for the whole company. */
  base: null,
  /** Amount per driver per month. */
  perDriver: null,
  /** AI credit. */
  aiCredit: null,
};

/** The company size used in the worked example under the cards. */
export const exampleDrivers = 40;
