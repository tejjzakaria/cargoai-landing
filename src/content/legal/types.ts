/**
 * A legal text. In every string, {company}, {address}, {kvk} and {email} are filled in from
 * src/config/company.ts and src/config/site.ts.
 */
export type LegalDoc = {
  /** Date of this version, as it is shown on the page. */
  updated: string;
  intro: string;
  sections: { heading: string; blocks: (string | string[])[] }[];
};

export type LegalTexts = { privacy: LegalDoc; terms: LegalDoc };
