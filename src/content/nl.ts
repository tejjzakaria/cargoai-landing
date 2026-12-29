import type { Lang } from "@/config/pages";

/**
 * All Dutch text on the site, including the drawn examples and the descriptions of the screenshots.
 * Names, licence plates, amounts and dates under `screens` are made up.
 */

export const nl = {
  lang: "nl" as Lang,
  locale: "nl_NL",

  /** The addresses of the sections, as in /#prijzen. In the order of the page. */
  sections: {
    day: "dag",
    office: "functies",
    app: "chauffeursapp",
    ai: "ai",
    pay: "uitbetaling",
    security: "veiligheid",
    pricing: "prijzen",
    faq: "vragen",
    demo: "demo",
  },

  meta: {
    title: "CargoAI: planning, chauffeursapp en uitbetaling voor bezorgbedrijven",
    description:
      "Eén systeem voor bezorgbedrijven met chauffeurs voor DPD, GLS of FedEx. Planning, buscheck, uren, documenten en uitbetaling. Plan een demo.",
    shareAlt: "CargoAI. Van planning tot uitbetaling, in één systeem.",
    shareLine: "Voor bezorgbedrijven: kantoor, teamleiders en chauffeurs.",
  },

  common: {
    skip: "Naar de inhoud",
    demo: "Plan een demo",
    example: "Voorbeeld",
    home: "CargoAI, naar het begin van de pagina",
  },

  nav: {
    label: "Hoofdmenu",
    open: "Menu openen",
    close: "Menu sluiten",
    language: "Taal",
    theme: { toLight: "Licht thema aanzetten", toDark: "Donker thema aanzetten", light: "Licht thema", dark: "Donker thema" },
    links: [
      { label: "Functies", section: "office" },
      { label: "Chauffeursapp", section: "app" },
      { label: "AI", section: "ai" },
      { label: "Prijzen", section: "pricing" },
      { label: "Vragen", section: "faq" },
    ] as { label: string; section: "office" | "app" | "ai" | "pricing" | "faq" }[],
  },

  hero: {
    badge: "Planning, chauffeursapp en uitbetaling",
    title: "Van planning tot uitbetaling, in één systeem.",
    lead: "CargoAI is gemaakt voor bezorgbedrijven. Kantoor, teamleiders en chauffeurs werken met dezelfde gegevens.",
    secondary: "Bekijk hoe het werkt",
    laptopAlt:
      "Schermafbeelding van de planning in CargoAI: week 50 voor depot Diemen. Per dag staat er welke chauffeurs op welke route rijden en hoeveel diensten nog open zijn.",
    phoneAlt:
      "Schermafbeelding van de chauffeursapp: Ahmad ziet zijn route CX136, het kenteken van zijn bus en de knop om de QR-code te scannen.",
  },

  carriers: { label: "Voor bezorgbedrijven die rijden voor" },

  problem: {
    title: "Nu staat alles op een andere plek",
    lead: "Een spreadsheet voor de week, WhatsApp voor de rest en een map met papier. Dit verandert er.",
    nowLabel: "Nu",
    withLabel: "Met CargoAI",
    rows: [
      {
        topic: "Planning",
        now: "Je maakt de week in een spreadsheet. Is iemand ziek, dan ga je appen tot je vervanging hebt.",
        with: "Je plant per depot en per dag. Je ziet wat nog open staat en chauffeurs melden zich aan in de app.",
      },
      {
        topic: "Bus en schade",
        now: "Foto's van schade staan in een groepsapp. Wie er die dag reed, zoek je terug op papier.",
        with: "De chauffeur controleert de bus voor vertrek, met foto's. Je ziet per dag wie welke bus had.",
      },
      {
        topic: "Uitbetaling",
        now: "Je typt de afrekening van de vervoerder over en rekent per chauffeur uit wat je moet betalen.",
        with: "Je uploadt de afrekening. CargoAI rekent de uitbetaling uit en jij keurt goed.",
      },
    ],
    artefacts: {
      chat: ["Wie kan morgen route 114 rijden?", "Ik niet, sorry", "Misschien, hoe laat?"],
      openShift: { title: "Route 114 · do 3 dec", status: "2 aanmeldingen" },
      photo: { name: "IMG_4471.jpg", line: "deze kras zat er al??" },
      check: { title: "V-418-EA · Youssef Amrani", status: "Buscheck klaar, 6 foto's" },
      sheet: [
        ["Route", "Stops", "Tarief"],
        ["114", "141", "??"],
        ["118", "127", "zie mail"],
      ],
      pay: { title: "Week 48 · Bram Kuipers", status: "Klaar om te controleren" },
    },
  },

  day: {
    title: "Een dag met CargoAI",
    lead: "Wat kantoor plant, ziet de chauffeur. Wat de chauffeur doet, ziet kantoor.",
    note: "De tijden zijn een voorbeeld.",
    steps: [
      {
        who: "Kantoor",
        time: "Dag ervoor",
        title: "Plannen",
        text: "Chauffeur, bus en route staan klaar. Je publiceert naar de app.",
      },
      {
        who: "Chauffeur",
        time: "07:10",
        title: "Buscheck",
        text: "QR-code in de bus scannen, foto's maken en schade melden.",
      },
      {
        who: "Chauffeur",
        time: "07:25",
        title: "Inklokken",
        text: "Eén knop in de app. De uren lopen vanaf dat moment.",
      },
      {
        who: "Chauffeur",
        time: "07:45",
        title: "Bezorgen",
        text: "Pauze doorgeven en chatten met kantoor gaat in dezelfde app.",
      },
      {
        who: "Teamleider",
        time: "16:30",
        title: "Uren goedkeuren",
        text: "De teamleider bekijkt de uren van het depot en keurt ze goed.",
      },
      {
        who: "Kantoor",
        time: "Einde periode",
        title: "Uitbetalen",
        text: "De bedragen per chauffeur staan klaar. Jij controleert en keurt goed.",
      },
    ],
  },

  office: {
    title: "Voor kantoor: planning, documenten en wagenpark",
    lead: "Dit zijn schermen uit CargoAI, met verzonnen gegevens. Ze staan hier in het Engels. Met één klik wissel je naar Nederlands.",
    planning: {
      title: "Planning",
      points: [
        "Plan chauffeurs en bussen per depot en per dag.",
        "Kopieer een week, pas hem aan en publiceer naar de app.",
        "Chauffeurs geven hun beschikbaarheid door en kunnen diensten ruilen.",
      ],
      alt: "Schermafbeelding van de weekplanning van depot Diemen. Op maandag zijn 17 van de 18 diensten gevuld. Onder elke dag staan de chauffeurs met hun route en bus.",
    },
    documents: {
      title: "Chauffeurs en documenten",
      points: [
        "Eén dossier per chauffeur: ID, rijbewijs, contract en passen.",
        "Je krijgt een melding als iets verloopt.",
      ],
      alt: "Schermafbeelding van de lijst met chauffeurs: 200 in totaal, met per chauffeur de vervoerder en de route.",
      detailAlt: "Schermafbeelding van de documenten van één chauffeur. De ID-kaart is verlopen, het rijbewijs, de VOG en de andere documenten zijn in orde.",
    },
    fleet: {
      title: "Wagenpark",
      points: [
        "APK, huur, verzekering, schade en tankpas staan bij elkaar.",
        "Je ziet wie welke bus rijdt en wie hem eerder had.",
      ],
      alt: "Schermafbeelding van het wagenpark: 62 voertuigen op de weg en 12 met een APK die binnen 30 dagen verloopt. In de lijst staan het kenteken, de chauffeur en het depot.",
    },
  },

  app: {
    title: "De app voor chauffeurs en teamleiders",
    lead: "De app opent in de browser van de telefoon. Zet hem op het beginscherm en hij staat tussen de andere apps. In het Nederlands en het Engels.",
    phones: [
      {
        title: "Vandaag",
        text: "De chauffeur ziet de route, de bus en de stappen van de dag. De volgende stap gaat vanzelf open.",
        alt: "Schermafbeelding van de app: route CX136 vanaf depot Diemen, bus G-402-ZV en zes stappen. De eerste stap is de QR-code van de bus scannen.",
      },
      {
        title: "Buscheck",
        text: "Bus gescand, foto's gemaakt, schade gemeld of niet. Alles gaat naar kantoor en daarna klokt de chauffeur in.",
        alt: "Schermafbeelding van de app: de buscheck is klaar. De bus is gescand, er zijn zes foto's gemaakt en er is geen nieuwe schade. Onderaan staat de schuifknop om in te klokken.",
      },
    ],
    moreTitle: "Ook in de app",
    more: ["Diensten en ruilen", "Uren", "Documenten", "Loonstroken", "Boetes", "Verlof aanvragen", "Ziek melden", "Chat met kantoor"],
    leadersTitle: "Voor teamleiders",
    leaders:
      "Teamleiders zien in de app hun eigen depots. Ze passen diensten aan, keuren uren goed, beantwoorden verlof- en ruilverzoeken en melden schade.",
  },

  ai: {
    title: "AI leest het document, jij controleert",
    lead: "CargoAI leest identiteitsbewijzen, rijbewijzen, boetes en afrekeningen van vervoerders en vult de gegevens in. Een medewerker kijkt ze altijd na. De AI beslist niet over mensen of geld.",
    steps: ["Document uploaden", "AI vult in", "Gecontroleerd door kantoor"],
    docAlt:
      "Voorbeeld van een brief over een verkeersboete met het kenteken, de datum, de plaats, het bedrag en de betaaldatum gemarkeerd.",
    formAlt:
      "De ingevulde gegevens van de boete in CargoAI. De plaats is aangepast door een medewerker, de rest klopt. De boete is gecontroleerd door kantoor.",
  },

  pay: {
    title: "Van afrekening naar uitbetaling",
    lead: "Upload een afrekening van DPD, GLS of FedEx. CargoAI koppelt de routes aan je chauffeurs en rekent met het eigen tarief van elke chauffeur.",
    steps: [
      { title: "Afrekening uploaden", text: "Het bestand van de vervoerder, zoals je het krijgt." },
      { title: "Routes koppelen", text: "Elke route komt bij de chauffeur die hem reed." },
      { title: "Uitbetaling berekenen", text: "Met huur van de bus, brandstof, boetes en werkkleding." },
      { title: "Controleren en goedkeuren", text: "Kantoor kijkt elk bedrag na. Pas daarna is het definitief." },
    ],
    payrollTitle: "Werknemers in loondienst",
    payroll: "Uren, verlof en inhoudingen staan per maand klaar voor de loonadministratie. Is een periode verwerkt, dan ziet de chauffeur in de app welke weken betaald zijn.",
    payrollAlt: "Schermafbeelding van de loonperiodes van 2026 met begindatum, einddatum en status. Periode 11 en 12 zijn geëxporteerd, de eerdere periodes zijn afgesloten.",
    alt: "Voorbeeldberekening voor zzp-chauffeur Bram Kuipers over week 48. Verdiend: 1.030,60 euro. Inhoudingen: 386,90 euro. Uit te betalen: 643,70 euro. De berekening wacht op goedkeuring.",
  },

  security: {
    title: "Je bepaalt wie wat ziet",
    lead: "In CargoAI staan persoonsgegevens van je chauffeurs. Zo zijn ze beschermd.",
    points: [
      { title: "Inloggen in twee stappen", text: "Na het wachtwoord volgt voor kantoor een tweede controle." },
      { title: "Rechten per persoon en per onderdeel", text: "Een planner hoeft geen uitbetalingen te zien." },
      { title: "ID- en bankgegevens versleuteld", text: "BSN, ID-nummer en IBAN worden versleuteld opgeslagen. Je ziet alleen de laatste vier cijfers." },
      { title: "Logboek van wijzigingen", text: "Je ziet wie wat heeft aangepast en wie een volledig nummer heeft bekeken." },
    ],
    detailsAlt: "Schermafbeelding van de privégegevens van een chauffeur. Van het BSN, de IBAN en het paspoortnummer zijn alleen de laatste vier cijfers te zien. Een volledig nummer tonen wordt in het logboek gezet.",
  },

  pricing: {
    title: "Kies het pakket dat bij je bedrijf past",
    lead: "Je betaalt een vast bedrag per maand en een bedrag per werkende chauffeur.",
    slider: {
      label: "Hoeveel chauffeurs werken er voor je?",
      value: "{n} chauffeurs",
      note: "Je betaalt voor minimaal {n} chauffeurs.",
    },
    recommended: "Ons advies",
    perMonth: "per maand bij {n} chauffeurs",
    base: "Vast bedrag per maand",
    perDriver: "Per werkende chauffeur",
    credits: "AI-credits per chauffeur",
    setup: "Inrichten, eenmalig",
    cta: "Plan een demo",
    plans: [
      {
        name: "Start",
        text: "Voor kleine bedrijven die van Excel en WhatsApp af willen.",
        listTitle: "In Start",
        items: ["Planning", "Inklokken en de chauffeursapp", "Documenten en contracten", "Verlof", "Chat"],
      },
      {
        name: "Pro",
        text: "Voor bedrijven met eigen bussen en meerdere partners.",
        listTitle: "Alles van Start, plus",
        items: [
          "Wagenpark",
          "Buschecks en documenten nakijken met hulp van AI",
          "Facturatie van partners",
          "Loonadministratie en inhoudingen",
          "Prestaties, sollicitaties en werkkleding",
        ],
      },
      {
        name: "Complete",
        text: "Voor bedrijven die kantoorwerk willen automatiseren.",
        listTitle: "Alles van Pro, plus",
        items: ["AI-assistent", "Klachten en rekeningen uit de mail", "Opvolging als iemand te laat start", "Bank", "Garageportaal"],
      },
    ],
    rulesTitle: "Dit geldt voor elk pakket",
    rules: [
      { title: "Eerst 14 dagen proberen", text: "Na de demo werk je 14 dagen met Complete, met 200 AI-credits. Daarna kies je een pakket." },
      { title: "10% korting bij jaarbetaling", text: "Betaal je een jaar vooraf, dan gaat er 10% van de prijs af." },
      { title: "Jij bepaalt het maximum voor AI", text: "Een extra credit kost {credit}. Is jouw maximum bereikt, dan stopt de AI en werk je met de hand verder." },
      { title: "Geen losse modules", text: "Heb je een onderdeel uit een groter pakket nodig, dan stap je over op dat pakket." },
    ],
    vatNote: "Alle prijzen zijn exclusief btw. Wat de AI invult, controleert iemand van kantoor.",
  },

  faq: {
    title: "Vragen over CargoAI",
    items: [
      {
        q: "Met welke vervoerders werkt CargoAI?",
        a: "Je kunt afrekeningen van DPD, GLS en FedEx uploaden. Rijd je ook voor een andere vervoerder? Zet het in je aanvraag, dan bespreken we het in de demo. CargoAI is een zelfstandig systeem en geen partner van deze vervoerders.",
      },
      {
        q: "Moeten chauffeurs iets installeren?",
        a: "Nee. De app opent in de browser van de telefoon. Een chauffeur kan hem op het beginscherm zetten, dan is hij met één tik open.",
      },
      {
        q: "Wat gebeurt er als de AI-credits op zijn?",
        a: "Dan gebruik je extra credits, tot het maximum dat je zelf instelt. Is dat bereikt, dan stopt de AI. De rest blijft werken en je typt de gegevens van een document zelf in.",
      },
      {
        q: "Kunnen we onze gegevens overzetten?",
        a: "Dat bekijken we samen. Laat in de demo zien waar je nu mee werkt, bijvoorbeeld lijsten met chauffeurs en bussen. Dan hoor je wat we kunnen overnemen.",
      },
      {
        q: "Is CargoAI geschikt voor werknemers en zzp'ers?",
        a: "Ja. Voor zzp'ers rekent CargoAI de uitbetaling uit met hun eigen tarieven. Voor werknemers staan uren, verlof en inhoudingen per maand in één overzicht.",
      },
    ],
  },

  demo: {
    title: "Plan een demo",
    lead: "Vul het formulier in, dan nemen we contact met je op om een moment te kiezen.",
    agendaTitle: "In de demo zie je",
    agenda: [
      "hoe je een week plant en publiceert",
      "wat een chauffeur in de app ziet",
      "hoe een afrekening een uitbetaling wordt",
    ],
    requiredNote: "Velden met een * zijn verplicht.",
    fields: {
      name: "Naam",
      company: "Bedrijf",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      drivers: "Aantal chauffeurs",
      message: "Bericht",
    },
    driversChoose: "Maak een keuze",
    drivers: [
      { value: "1-9", label: "Minder dan 10" },
      { value: "10-24", label: "10 tot en met 24" },
      { value: "25-49", label: "25 tot en met 49" },
      { value: "50-99", label: "50 tot en met 99" },
      { value: "100-150", label: "100 tot en met 150" },
      { value: "151+", label: "Meer dan 150" },
    ],
    messageHint: "Bijvoorbeeld voor welke vervoerders je rijdt en hoeveel depots je hebt.",
    honeypot: "Laat dit veld leeg",
    privacyBefore: "In de ",
    privacyLink: "privacyverklaring",
    privacyAfter: " lees je hoe we met je gegevens omgaan.",
    submit: "Vraag een demo aan",
    sending: "Versturen…",
    errors: {
      name: { required: "Vul je naam in.", invalid: "Deze naam is te lang." },
      company: { required: "Vul de naam van je bedrijf in.", invalid: "Deze bedrijfsnaam is te lang." },
      email: {
        required: "Vul je e-mailadres in.",
        invalid: "Dit e-mailadres klopt niet. Controleer het, bijvoorbeeld naam@bedrijf.nl.",
      },
      phone: {
        required: "Vul je telefoonnummer in.",
        invalid: "Dit telefoonnummer klopt niet. Gebruik alleen cijfers, spaties, + of -.",
      },
      drivers: { required: "Kies hoeveel chauffeurs je hebt.", invalid: "Kies een aantal uit de lijst." },
      message: { required: "Vul een bericht in.", invalid: "Je bericht is te lang. Gebruik maximaal 2000 tekens." },
    },
    invalidTitle: "Controleer de velden met een melding.",
    failTitle: "Je aanvraag is niet verstuurd.",
    failText: "Er ging iets mis aan onze kant. Wat je hebt ingevuld staat er nog. Probeer het zo opnieuw.",
    successTitle: "Je aanvraag is verstuurd.",
    successText: "We nemen contact met je op om een moment voor de demo te kiezen.",
  },

  footer: {
    tagline: "Planning, chauffeursapp en uitbetaling voor bezorgbedrijven. Kantoor, teamleiders en chauffeurs werken met dezelfde gegevens.",
    contactTitle: "Vragen of een demo?",
    contactText: "Mail of bel ons, of plan direct een demo.",
    email: "E-mail",
    phone: "Telefoon",
    product: "Product",
    productLinks: [
      { label: "Functies", section: "office" },
      { label: "Chauffeursapp", section: "app" },
      { label: "AI", section: "ai" },
      { label: "Uitbetaling", section: "pay" },
      { label: "Veiligheid", section: "security" },
      { label: "Prijzen", section: "pricing" },
    ] as { label: string; section: "office" | "app" | "ai" | "pay" | "security" | "pricing" }[],
    help: "Hulp",
    faq: "Veelgestelde vragen",
    login: "Inloggen",
    loginNote: "opent het portaal",
    legal: "Juridisch",
    privacy: "Privacyverklaring",
    terms: "Algemene voorwaarden",
    facts: ["Twee-staps inloggen voor kantoor", "ID- en bankgegevens versleuteld", "Geen cookies op deze website", "In het Nederlands en Engels"],
    rights: "Alle rechten voorbehouden.",
    kvk: "KvK",
    language: "Taal kiezen",
    top: "Naar boven",
    independence: "DPD, GLS, FedEx, Amazon en Transmission zijn merken van hun eigenaren. CargoAI is geen partner van deze bedrijven.",
  },

  legalPages: {
    back: "Terug naar de homepage",
    updated: "Laatst bijgewerkt:",
    draftTitle: "Concept",
    draftText:
      "Deze tekst is een concept, geschreven op basis van wat deze website en CargoAI doen. Laat hem nakijken door een jurist voordat de site live gaat.",
    missing: {
      company: "bedrijfsnaam in te vullen",
      address: "adres in te vullen",
      kvk: "KvK-nummer in te vullen",
      email: "e-mailadres in te vullen",
    },
    privacy: { title: "Privacyverklaring" },
    terms: { title: "Algemene voorwaarden" },
  },

  notFound: { title: "Deze pagina bestaat niet", text: "Controleer het adres of ga terug naar de homepage." },

  /* ------------------------------------------------------------------ */
  /* Text inside the interface images. Everything here is made up.       */
  /* ------------------------------------------------------------------ */
  screens: {
    fine: {
      example: "Voorbeeld",
      letterTitle: "Verkeersboete",
      letterIntro: "Met het voertuig hieronder is een verkeersregel overtreden.",
      letter: [
        ["Kenteken", "V-307-OB"],
        ["Datum en tijd", "12-11-2026, 10:42"],
        ["Plaats", "Stationsstr. 1e ged."],
        ["Bedrag", "€ 69,00"],
        ["Betalen voor", "07-01-2027"],
      ],
      letterFoot: "Deze brief is verzonnen en dient alleen als voorbeeld.",
      formTitle: "Nieuwe boete",
      formMeta: "Ingevuld door AI",
      form: [
        { label: "Kenteken", value: "V-307-OB" },
        { label: "Datum en tijd", value: "12-11-2026, 10:42" },
        { label: "Plaats", value: "Stationsstraat", edited: "Aangepast door Sanne" },
        { label: "Bedrag", value: "€ 69,00" },
        { label: "Betalen voor", value: "07-01-2027" },
      ] as { label: string; value: string; edited?: string }[],
      checkedTitle: "Gecontroleerd door kantoor",
      checkedMeta: "Sanne de Wit · 2 dec, 14:12",
    },

    calc: {
      example: "Voorbeeld",
      name: "Bram Kuipers",
      meta: "Zzp-chauffeur · week 48",
      status: "Wacht op goedkeuring",
      earnedTitle: "Verdiend",
      earned: [
        ["Route 118", "5 dagen × € 185,00", "€ 925,00"],
        ["Extra stops", "96 stops × € 1,10", "€ 105,60"],
      ],
      deductedTitle: "Inhoudingen",
      deducted: [
        ["Huur bus", "5 dagen × € 35,00", "− € 175,00"],
        ["Brandstof", "Tankpas 09", "− € 118,40"],
        ["Boete", "12 november", "− € 69,00"],
        ["Werkkleding", "Jas", "− € 24,50"],
      ],
      totalLabel: "Uit te betalen, excl. btw",
      total: "€ 643,70",
      footnote: "Verzonnen bedragen, alleen om de berekening te laten zien.",
    },
  },
};

export type Content = typeof nl;
