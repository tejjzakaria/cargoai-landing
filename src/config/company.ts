/**
 * The company behind CargoAI, as it appears in the privacy statement and the terms.
 * null = the page shows a clearly marked "to fill in" label in its place.
 */
export const company: { name: string | null; address: string | null; kvk: string | null } = {
  /** Legal name, for example "OpsCargo B.V.". */
  name: null,
  /** Street, postcode and town of the registered office. */
  address: null,
  /** Chamber of Commerce (KvK) number. */
  kvk: null,
};

/**
 * Set to true once a lawyer has checked the privacy statement and the terms (src/content/legal).
 * Until then both pages show a "draft" notice and ask search engines not to list them.
 */
export const legalTextsChecked = false;
