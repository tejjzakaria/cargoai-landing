/**
 * The plans on the pricing cards: euros per month, excluding VAT.
 * Names, texts and what is in each plan: src/content/nl.ts and en.ts, under pricing.plans, in the same order.
 * The terms (src/content/legal) name the minimum number of drivers, the trial and the yearly discount too.
 */
export const plans = [
  { base: 149, perDriver: 9, credits: 5, setup: 1500 },
  { base: 249, perDriver: 15, credits: 15, setup: 2000 },
  { base: 399, perDriver: 22, credits: 25, setup: 3000 },
];

/** The plan that stands out (0 = the first). */
export const recommendedPlan = 1;

/** Price of one extra AI credit, the same in every plan. */
export const extraCredit = 0.08;

/** The driver slider above the cards. The minimum is also the smallest number of drivers a company pays for. */
export const drivers = { min: 15, max: 150, step: 5, start: 20 };
