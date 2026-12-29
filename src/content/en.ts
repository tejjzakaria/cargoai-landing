import type { Content } from "./nl";

/**
 * All English text on the site. Same shape as nl.ts: change a text here, and check whether nl.ts needs it too.
 * Names, licence plates, amounts and dates under `screens` are made up.
 */
export const en: Content = {
  lang: "en",
  locale: "en_GB",

  sections: {
    day: "day",
    office: "features",
    app: "driver-app",
    ai: "ai",
    pay: "pay",
    security: "security",
    pricing: "pricing",
    faq: "questions",
    demo: "demo",
  },

  meta: {
    title: "CargoAI: planning, driver app and driver pay for delivery companies",
    description:
      "One system for delivery companies with drivers for DPD, GLS or FedEx. Planning, van checks, hours, documents and driver pay. Book a demo.",
    shareAlt: "CargoAI. From planning to driver pay, in one system.",
    shareLine: "For delivery companies: office, team leaders and drivers.",
  },

  common: {
    skip: "Skip to content",
    demo: "Book a demo",
    example: "Example",
    home: "CargoAI, back to the top of the page",
  },

  nav: {
    label: "Main menu",
    open: "Open menu",
    close: "Close menu",
    language: "Language",
    theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme", light: "Light theme", dark: "Dark theme" },
    links: [
      { label: "Features", section: "office" },
      { label: "Driver app", section: "app" },
      { label: "AI", section: "ai" },
      { label: "Pricing", section: "pricing" },
      { label: "Questions", section: "faq" },
    ],
  },

  hero: {
    badge: "Planning, driver app and driver pay",
    title: "From planning to driver pay, in one system.",
    lead: "CargoAI is made for delivery companies. Office, team leaders and drivers all work with the same information.",
    secondary: "See how it works",
    laptopAlt:
      "Screenshot of the planning in CargoAI: week 50 for the Diemen depot. Each day shows which drivers are on which route and how many shifts are still open.",
    phoneAlt:
      "Screenshot of the driver app: Ahmad sees his route CX136, the plate of his van and the button to scan the QR code.",
  },

  carriers: { label: "For delivery companies that drive for" },

  problem: {
    title: "Right now, everything is in a different place",
    lead: "A spreadsheet for the week, WhatsApp for the rest and a folder of paper. Here is what changes.",
    nowLabel: "Now",
    withLabel: "With CargoAI",
    rows: [
      {
        topic: "Planning",
        now: "You make the week in a spreadsheet. When someone is ill, you keep messaging people until you find cover.",
        with: "You plan per depot and per day. You see what is still open, and drivers put themselves forward in the app.",
      },
      {
        topic: "Van and damage",
        now: "Photos of damage are in a group chat. To find out who drove that day, you go back to the paper.",
        with: "The driver checks the van before leaving, with photos. You see who had which van on each day.",
      },
      {
        topic: "Driver pay",
        now: "You retype the carrier's statement and work out what to pay each driver.",
        with: "You upload the statement. CargoAI works out the pay and you approve it.",
      },
    ],
    artefacts: {
      chat: ["Who can do route 114 tomorrow?", "Not me, sorry", "Maybe, what time?"],
      openShift: { title: "Route 114 · Thu 3 Dec", status: "2 drivers available" },
      photo: { name: "IMG_4471.jpg", line: "was this scratch already there??" },
      check: { title: "V-418-EA · Youssef Amrani", status: "Van check done, 6 photos" },
      sheet: [
        ["Route", "Stops", "Rate"],
        ["114", "141", "??"],
        ["118", "127", "see email"],
      ],
      pay: { title: "Week 48 · Bram Kuipers", status: "Ready to check" },
    },
  },

  day: {
    title: "A day with CargoAI",
    lead: "What the office plans, the driver sees. What the driver does, the office sees.",
    note: "The times are an example.",
    steps: [
      {
        who: "Office",
        time: "The day before",
        title: "Plan",
        text: "Driver, van and route are ready. You publish them to the app.",
      },
      {
        who: "Driver",
        time: "07:10",
        title: "Van check",
        text: "Scan the QR code in the van, take photos and report damage.",
      },
      {
        who: "Driver",
        time: "07:25",
        title: "Clock in",
        text: "One button in the app. The hours count from that moment.",
      },
      {
        who: "Driver",
        time: "07:45",
        title: "Deliver",
        text: "Logging a break and chatting with the office happen in the same app.",
      },
      {
        who: "Team leader",
        time: "16:30",
        title: "Approve hours",
        text: "The team leader looks at the depot's hours and approves them.",
      },
      {
        who: "Office",
        time: "End of the period",
        title: "Pay drivers",
        text: "The amounts per driver are ready. You check them and approve.",
      },
    ],
  },

  office: {
    title: "For the office: planning, documents and fleet",
    lead: "These are screens from CargoAI, with made-up data. The portal and the app work in English and Dutch.",
    planning: {
      title: "Planning",
      points: [
        "Plan drivers and vans per depot and per day.",
        "Copy a week, adjust it and publish it to the app.",
        "Drivers pass on when they can work and can swap shifts.",
      ],
      alt: "Screenshot of the week planning for the Diemen depot. On Monday 17 of the 18 shifts are filled. Under each day are the drivers with their route and van.",
    },
    documents: {
      title: "Drivers and documents",
      points: [
        "One file per driver: ID, driving licence, contract and passes.",
        "You get a notification when something expires.",
      ],
      alt: "Screenshot of the list of drivers: 200 in total, with the carrier and route for each driver.",
      detailAlt:
        "Screenshot of one driver's documents. The ID card has expired. The driving licence, the certificate of conduct (VOG) and the other documents are in order.",
    },
    fleet: {
      title: "Fleet",
      points: [
        "APK inspection, rent, insurance, damage and fuel card in one place.",
        "You see who drives which van and who had it before.",
      ],
      alt: "Screenshot of the fleet: 62 vehicles on the road and 12 with an APK inspection that is due within 30 days. The list shows the plate, the driver and the depot.",
    },
  },

  app: {
    title: "The app for drivers and team leaders",
    lead: "The app opens in the phone's browser. Add it to the home screen and it sits with the other apps. In English and Dutch.",
    phones: [
      {
        title: "Today",
        text: "The driver sees the route, the van and the steps for the day. The next step opens by itself.",
        alt: "Screenshot of the app: route CX136 from the Diemen depot, van G-402-ZV and six steps. The first step is to scan the QR code of the van.",
      },
      {
        title: "Van check",
        text: "Van scanned, photos taken, damage reported or not. It all goes to the office, and then the driver clocks in.",
        alt: "Screenshot of the app: the van check is complete. The van is scanned, six photos are taken and there is no new damage. At the bottom is the slider to clock in.",
      },
    ],
    moreTitle: "Also in the app",
    more: ["Shifts and swaps", "Hours", "Documents", "Payslips", "Fines", "Request leave", "Report sick", "Chat with the office"],
    leadersTitle: "For team leaders",
    leaders:
      "Team leaders see their own depots in the app. They change shifts, approve hours, answer leave and swap requests and report damage.",
  },

  ai: {
    title: "AI reads the document, you check it",
    lead: "CargoAI reads ID documents, driving licences, fines and carrier statements and fills in the details. Someone in your office always checks them. The AI does not decide about people or money.",
    steps: ["Upload the document", "AI fills it in", "Checked by the office"],
    docAlt:
      "Example of a letter about a traffic fine, with the plate, the date, the place, the amount and the payment date marked.",
    formAlt:
      "The details of the fine filled in in CargoAI. Someone in the office corrected the place, the rest is right. The fine has been checked by the office.",
  },

  pay: {
    title: "From statement to driver pay",
    lead: "Upload a statement from DPD, GLS or FedEx. CargoAI matches the routes to your drivers and uses each driver's own rate.",
    steps: [
      { title: "Upload the statement", text: "The carrier's file, just as you receive it." },
      { title: "Match the routes", text: "Each route goes to the driver who drove it." },
      { title: "Work out the pay", text: "Including van rent, fuel, fines and work clothes." },
      { title: "Check and approve", text: "The office checks every amount. Only then is it final." },
    ],
    payrollTitle: "Drivers on your payroll",
    payroll:
      "Hours, leave and deductions are ready for payroll every month. Once a period has been processed, drivers see in the app which weeks have been paid.",
    payrollAlt:
      "Screenshot of the 2026 pay periods with start date, end date and status. Periods 11 and 12 have been exported, the earlier periods are closed.",
    alt: "Example calculation for self-employed driver Bram Kuipers for week 48. Earned: 1,030.60 euros. Deductions: 386.90 euros. To pay: 643.70 euros. The calculation is waiting for approval.",
  },

  security: {
    title: "You decide who sees what",
    lead: "CargoAI holds your drivers' personal details. This is how they are protected.",
    points: [
      { title: "Two-step sign-in", text: "After the password, office staff go through a second check." },
      { title: "Rights per person and per section", text: "A planner does not need to see what people are paid." },
      { title: "ID and bank details encrypted", text: "BSN, ID number and IBAN are stored encrypted. You only see the last four digits." },
      { title: "Log of changes", text: "You see who changed what, and who looked at a full number." },
    ],
    detailsAlt:
      "Screenshot of a driver's private details. Only the last four digits of the BSN, the IBAN and the passport number are visible. Showing a full number is written to the activity log.",
  },

  pricing: {
    title: "Choose the plan that fits your company",
    lead: "You pay a fixed amount per month and an amount per working driver.",
    slider: {
      label: "How many drivers work for you?",
      value: "{n} drivers",
      note: "You pay for at least {n} drivers.",
    },
    recommended: "Our advice",
    perMonth: "per month with {n} drivers",
    base: "Fixed amount per month",
    perDriver: "Per working driver",
    credits: "AI credits per driver",
    setup: "Setup, once",
    cta: "Book a demo",
    plans: [
      {
        name: "Start",
        text: "For small companies that want to leave Excel and WhatsApp behind.",
        listTitle: "In Start",
        items: ["Planning", "Clocking in and the driver app", "Documents and contracts", "Leave", "Chat"],
      },
      {
        name: "Pro",
        text: "For companies with their own vans and several partners.",
        listTitle: "Everything in Start, plus",
        items: [
          "Fleet",
          "Van checks and document checks with help from AI",
          "Partner invoicing",
          "Payroll and deductions",
          "Performance, applications and work clothes",
        ],
      },
      {
        name: "Complete",
        text: "For companies that want to automate office work.",
        listTitle: "Everything in Pro, plus",
        items: ["AI assistant", "Complaints and bills from the mail", "Follow-up when someone starts late", "Bank", "Garage portal"],
      },
    ],
    rulesTitle: "The same for every plan",
    rules: [
      { title: "Try it for 14 days first", text: "After the demo you work with Complete for 14 days, with 200 AI credits. Then you choose a plan." },
      { title: "10% off when you pay yearly", text: "Pay a year upfront and 10% comes off the price." },
      { title: "You set the maximum for AI", text: "An extra credit costs {credit}. At your maximum the AI stops and you carry on by hand." },
      { title: "No separate modules", text: "If you need something from a larger plan, you move to that plan." },
    ],
    vatNote: "All prices exclude VAT. Someone in your office checks what the AI fills in.",
  },

  faq: {
    title: "Questions about CargoAI",
    items: [
      {
        q: "Which carriers does CargoAI work with?",
        a: "You can upload statements from DPD, GLS and FedEx. Do you drive for another carrier too? Mention it in your request and we will discuss it in the demo. CargoAI is an independent system and not a partner of these carriers.",
      },
      {
        q: "Do drivers need to install anything?",
        a: "No. The app opens in the phone's browser. A driver can add it to the home screen, and then it opens with one tap.",
      },
      {
        q: "What happens when the AI credits run out?",
        a: "Then you use extra credits, up to the maximum you set yourself. At that maximum the AI stops. Everything else keeps working and you type in the details of a document yourself.",
      },
      {
        q: "Can we bring our existing data?",
        a: "We look at that together. Show us in the demo what you work with now, such as lists of drivers and vans. Then you will hear what we can take over.",
      },
      {
        q: "Does CargoAI suit both employees and self-employed drivers?",
        a: "Yes. For self-employed drivers (zzp), CargoAI works out the pay with their own rates. For employees, hours, leave and deductions are in one overview per month.",
      },
    ],
  },

  demo: {
    title: "Book a demo",
    lead: "Fill in the form and we will contact you to choose a time.",
    agendaTitle: "In the demo you see",
    agenda: ["how to plan and publish a week", "what a driver sees in the app", "how a statement becomes driver pay"],
    requiredNote: "Fields with a * are required.",
    fields: {
      name: "Name",
      company: "Company",
      email: "Email address",
      phone: "Phone number",
      drivers: "Number of drivers",
      message: "Message",
    },
    driversChoose: "Choose one",
    drivers: [
      { value: "1-9", label: "Fewer than 10" },
      { value: "10-24", label: "10 to 24" },
      { value: "25-49", label: "25 to 49" },
      { value: "50-99", label: "50 to 99" },
      { value: "100-150", label: "100 to 150" },
      { value: "151+", label: "More than 150" },
    ],
    messageHint: "For example, which carriers you drive for and how many depots you have.",
    honeypot: "Leave this field empty",
    privacyBefore: "Our ",
    privacyLink: "privacy statement",
    privacyAfter: " explains how we handle your details.",
    submit: "Request a demo",
    sending: "Sending…",
    errors: {
      name: { required: "Enter your name.", invalid: "This name is too long." },
      company: { required: "Enter the name of your company.", invalid: "This company name is too long." },
      email: {
        required: "Enter your email address.",
        invalid: "This email address is not right. Check it, for example name@company.com.",
      },
      phone: {
        required: "Enter your phone number.",
        invalid: "This phone number is not right. Use only digits, spaces, + or -.",
      },
      drivers: { required: "Choose how many drivers you have.", invalid: "Choose a number from the list." },
      message: { required: "Enter a message.", invalid: "Your message is too long. Use 2000 characters at most." },
    },
    invalidTitle: "Check the fields with a message.",
    failTitle: "Your request was not sent.",
    failText: "Something went wrong on our side. What you filled in is still here. Please try again in a moment.",
    successTitle: "Your request has been sent.",
    successText: "We will contact you to choose a time for the demo.",
  },

  footer: {
    tagline: "Planning, driver app and driver pay for delivery companies. Office, team leaders and drivers work with the same information.",
    contactTitle: "Questions or a demo?",
    contactText: "Email or call us, or book a demo straight away.",
    email: "Email",
    phone: "Phone",
    product: "Product",
    productLinks: [
      { label: "Features", section: "office" },
      { label: "Driver app", section: "app" },
      { label: "AI", section: "ai" },
      { label: "Driver pay", section: "pay" },
      { label: "Security", section: "security" },
      { label: "Pricing", section: "pricing" },
    ],
    help: "Help",
    faq: "Frequently asked questions",
    login: "Sign in",
    loginNote: "opens the portal",
    legal: "Legal",
    privacy: "Privacy statement",
    terms: "Terms and conditions",
    facts: ["Two-step sign-in for the office", "ID and bank details encrypted", "No cookies on this website", "In Dutch and English"],
    rights: "All rights reserved.",
    kvk: "Chamber of Commerce",
    language: "Choose language",
    top: "Back to top",
    independence:
      "DPD, GLS, FedEx, Amazon and Transmission are trademarks of their owners. CargoAI is not a partner of these companies.",
  },

  legalPages: {
    back: "Back to the homepage",
    updated: "Last updated:",
    draftTitle: "Draft",
    draftText:
      "This text is a draft, written from what this website and CargoAI do. Have it checked by a lawyer before the site goes live.",
    missing: {
      company: "company name to fill in",
      address: "address to fill in",
      kvk: "Chamber of Commerce number to fill in",
      email: "email address to fill in",
    },
    privacy: { title: "Privacy statement" },
    terms: { title: "Terms and conditions" },
  },

  notFound: { title: "This page does not exist", text: "Check the address or go back to the homepage." },

  /* ------------------------------------------------------------------ */
  /* Text inside the drawn examples. Everything here is made up.         */
  /* ------------------------------------------------------------------ */
  screens: {
    fine: {
      example: "Example",
      letterTitle: "Traffic fine",
      letterIntro: "A traffic offence was committed with the vehicle below.",
      letter: [
        ["Plate", "V-307-OB"],
        ["Date and time", "12-11-2026, 10:42"],
        ["Place", "Stationsstr. 1e ged."],
        ["Amount", "€ 69.00"],
        ["Pay before", "07-01-2027"],
      ],
      letterFoot: "This letter is made up and only serves as an example.",
      formTitle: "New fine",
      formMeta: "Filled in by AI",
      form: [
        { label: "Plate", value: "V-307-OB" },
        { label: "Date and time", value: "12-11-2026, 10:42" },
        { label: "Place", value: "Stationsstraat", edited: "Changed by Sanne" },
        { label: "Amount", value: "€ 69.00" },
        { label: "Pay before", value: "07-01-2027" },
      ],
      checkedTitle: "Checked by the office",
      checkedMeta: "Sanne de Wit · 2 Dec, 14:12",
    },

    calc: {
      example: "Example",
      name: "Bram Kuipers",
      meta: "Self-employed driver · week 48",
      status: "Waiting for approval",
      earnedTitle: "Earned",
      earned: [
        ["Route 118", "5 days × € 185.00", "€ 925.00"],
        ["Extra stops", "96 stops × € 1.10", "€ 105.60"],
      ],
      deductedTitle: "Deductions",
      deducted: [
        ["Van rent", "5 days × € 35.00", "− € 175.00"],
        ["Fuel", "Fuel card 09", "− € 118.40"],
        ["Fine", "12 November", "− € 69.00"],
        ["Work clothes", "Jacket", "− € 24.50"],
      ],
      totalLabel: "To pay, excl. VAT",
      total: "€ 643.70",
      footnote: "Made-up amounts, only to show the calculation.",
    },
  },
};
