import type { LegalTexts } from "./types";

/** Draft. Have these texts checked by a lawyer before the site goes live. */
export const legalEn: LegalTexts = {
  privacy: {
    updated: "18 December 2026",
    intro: "This statement explains which details {company} processes through this website, why we do so and what your rights are.",
    sections: [
      {
        heading: "Who we are",
        blocks: [
          "{company}, with its office at {address} and registered with the Dutch Chamber of Commerce under number {kvk}, is responsible for the details that reach us through this website.",
          "Do you have a question about your details? Email {email}.",
        ],
      },
      {
        heading: "Which details we process",
        blocks: [
          "When you book a demo, we receive the details you fill in on the form:",
          ["your name", "the name of your company", "your email address", "your phone number", "the number of drivers", "your message, if you write one", "the language of the page on which you filled in the form"],
          "You can look at the website without filling in any details.",
        ],
      },
      {
        heading: "What we use them for",
        blocks: [
          "We only use your details to contact you about the demo, to plan the demo and to give you a price for your company.",
          "We do this because you ask us to, before we may enter into an agreement (Article 6(1)(b) GDPR). We do not send you a newsletter and do not use your details for advertising.",
        ],
      },
      {
        heading: "How long we keep them",
        blocks: [
          "We keep your request for as long as we need it to plan and follow up the demo, and no longer than two years after our last contact. If you become a customer, we keep the details needed for the agreement while it runs, and after that for as long as the law requires.",
        ],
      },
      {
        heading: "Who receives your details",
        blocks: [
          "We do not sell your details. These parties help us and only receive what they need for that:",
          ["Resend, Inc. in the United States, which sends your request to us as an email.", "The party that hosts this website."],
          "If details are transferred outside the European Union, this happens with appropriate safeguards, such as the standard contractual clauses of the European Commission.",
        ],
      },
      {
        heading: "Cookies and measuring",
        blocks: [
          "This website does not place cookies and does not use trackers, analytics or advertising networks. Fonts and images come from our own server.",
          "The party that hosts the website may briefly keep technical details such as your IP address, to keep the site safe and available.",
        ],
      },
      {
        heading: "Security",
        blocks: ["The form is sent over an encrypted connection (https). Only the people who plan demos can read your request."],
      },
      {
        heading: "Your rights",
        blocks: [
          "You may ask us to see, correct, delete or transfer your details. You can also object to their use or ask us to limit it. To do so, email {email}. We reply within one month.",
          "Do you disagree with how we handle your details? Then you can file a complaint with the Dutch Data Protection Authority (autoriteitpersoonsgegevens.nl).",
        ],
      },
      {
        heading: "Details in CargoAI itself",
        blocks: [
          "This statement is about the website. For the details customers put in CargoAI, such as details of their drivers, the customer is responsible. We process those details on the customer's behalf and agree on this in a data processing agreement.",
        ],
      },
      {
        heading: "Changes",
        blocks: ["If anything changes in how we handle details, we update this statement. The date of the latest version is at the top."],
      },
      {
        heading: "Language",
        blocks: ["This is a translation. If the Dutch and the English text differ, the Dutch text applies."],
      },
    ],
  },

  terms: {
    updated: "29 December 2026",
    intro: "These terms apply to the use of CargoAI by companies. They are short and written in plain language.",
    sections: [
      {
        heading: "1. Definitions",
        blocks: [
          [
            "We: {company}, with its office at {address}, Chamber of Commerce number {kvk}.",
            "Customer: the company that enters into an agreement with us about CargoAI.",
            "CargoAI: the online portal for the office and the app for drivers and team leaders.",
            "Users: the people who use CargoAI on behalf of the customer, such as planners, team leaders and drivers.",
            "Customer data: all data the customer or its users put in CargoAI.",
          ],
        ],
      },
      {
        heading: "2. When these terms apply",
        blocks: [
          "These terms apply to every quote and every agreement about CargoAI. CargoAI is meant for companies, not for consumers. The customer's own terms do not apply, unless we agree on this in writing.",
        ],
      },
      {
        heading: "3. Quote and agreement",
        blocks: ["A quote is valid for 30 days. The agreement starts as soon as the customer accepts the quote in writing or by email."],
      },
      {
        heading: "4. What CargoAI does",
        blocks: [
          "We give the customer and its users access to CargoAI over the internet. We maintain and improve CargoAI. Features may change, but we do not remove an important feature without telling the customer at least 30 days in advance.",
          "CargoAI can use AI to read documents and statements and fill in details. Those details are a suggestion. The customer checks them before using them. CargoAI does not make decisions about people or money; the customer does.",
        ],
      },
      {
        heading: "5. Accounts and use",
        blocks: [
          "The customer decides who gets an account and which rights each person has. Users keep their sign-in details secret. The customer tells us straight away about any misuse of an account.",
          "The customer does not use CargoAI for anything against the law and does not try to get around its security.",
        ],
      },
      {
        heading: "6. Data and privacy",
        blocks: [
          "Customer data belongs to the customer. The customer is responsible for the personal data it puts in CargoAI, such as details of drivers. We only process that data on the customer's behalf. The arrangements for this are in a data processing agreement, which is part of the agreement.",
        ],
      },
      {
        heading: "7. Availability and maintenance",
        blocks: [
          "We do our best to keep CargoAI available at all times, but cannot promise it will never be down. We plan maintenance outside working hours where possible and announce it in advance.",
        ],
      },
      {
        heading: "8. Prices and payment",
        blocks: [
          "The price depends on the chosen plan. It consists of a fixed amount per month, an amount per working driver per month and one-off setup costs, as stated in the quote. The customer pays for at least 15 drivers. All amounts exclude VAT.",
          "We invoice monthly in advance. We count the number of working drivers at the start of the month. A customer who pays a year upfront gets 10% off. The customer pays invoices within 14 days.",
          "Every plan includes a number of AI credits per driver. We charge extra credits individually, up to the maximum the customer sets. At that maximum the AI stops and the rest of CargoAI keeps working. Unused credits are not refunded.",
          "If our prices change, we announce this at least 30 days in advance. The customer may then end the agreement on the date the new price starts.",
        ],
      },
      {
        heading: "9. Term and ending the agreement",
        blocks: [
          "Before choosing a plan, the customer can work with the Complete plan for 14 days, with 200 AI credits. The agreement starts when the customer then chooses a plan.",
          "The agreement runs month by month, unless we agree otherwise. Either party can end it with one month's notice.",
          "After the agreement ends, the customer can download its data for another 30 days. After that we delete it, unless the law requires us to keep it longer.",
        ],
      },
      {
        heading: "10. Liability",
        blocks: [
          "Our liability is limited to the amount the customer paid us in the 12 months before the damage. We are not liable for indirect damage, such as lost revenue or fines from third parties. These limits do not apply in case of intent or gross negligence.",
        ],
      },
      {
        heading: "11. Intellectual property",
        blocks: ["CargoAI, the software and everything we make remain ours. The customer gets the right to use CargoAI while the agreement runs."],
      },
      {
        heading: "12. Confidentiality",
        blocks: ["We keep each other's confidential information secret, also after the agreement ends."],
      },
      {
        heading: "13. Applicable law",
        blocks: [
          "Dutch law applies to these terms and the agreement. If we cannot resolve a dispute together, the competent court in the district where {company} has its office decides.",
          "This is a translation. If the Dutch and the English text differ, the Dutch text applies.",
        ],
      },
    ],
  },
};
