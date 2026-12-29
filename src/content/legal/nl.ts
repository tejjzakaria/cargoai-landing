import type { LegalTexts } from "./types";

/** Concept. Laat deze teksten nakijken door een jurist voordat de site live gaat. */
export const legalNl: LegalTexts = {
  privacy: {
    updated: "18 december 2026",
    intro:
      "In deze verklaring lees je welke gegevens {company} verwerkt via deze website, waarom we dat doen en welke rechten je hebt.",
    sections: [
      {
        heading: "Wie wij zijn",
        blocks: [
          "{company}, gevestigd op {address} en ingeschreven bij de Kamer van Koophandel onder nummer {kvk}, is verantwoordelijk voor de gegevens die via deze website binnenkomen.",
          "Heb je een vraag over je gegevens? Mail naar {email}.",
        ],
      },
      {
        heading: "Welke gegevens we verwerken",
        blocks: [
          "Als je een demo aanvraagt, krijgen we de gegevens die je in het formulier invult:",
          ["je naam", "de naam van je bedrijf", "je e-mailadres", "je telefoonnummer", "het aantal chauffeurs", "je bericht, als je er een schrijft", "de taal van de pagina waarop je het formulier invulde"],
          "Alleen bekijken van de website kan zonder dat je gegevens invult.",
        ],
      },
      {
        heading: "Waarvoor we ze gebruiken",
        blocks: [
          "We gebruiken je gegevens alleen om contact met je op te nemen over de demo, om de demo te plannen en om je een prijs voor je bedrijf te geven.",
          "We doen dit omdat je ons daar zelf om vraagt, voordat we misschien een overeenkomst sluiten (artikel 6 lid 1 sub b AVG). We sturen je geen nieuwsbrief en gebruiken je gegevens niet voor reclame.",
        ],
      },
      {
        heading: "Hoe lang we ze bewaren",
        blocks: [
          "We bewaren je aanvraag zolang dat nodig is om de demo te plannen en op te volgen, en uiterlijk twee jaar na ons laatste contact. Word je klant, dan bewaren we de gegevens die nodig zijn voor de overeenkomst zolang die loopt, en daarna zolang de wet dat vraagt.",
        ],
      },
      {
        heading: "Wie je gegevens krijgt",
        blocks: [
          "We verkopen je gegevens niet. Deze partijen helpen ons en krijgen alleen wat daarvoor nodig is:",
          [
            "Resend, Inc. in de Verenigde Staten, die je aanvraag als e-mail naar ons stuurt.",
            "De partij die deze website host.",
          ],
          "Komen gegevens buiten de Europese Unie terecht, dan gebeurt dat met passende waarborgen, zoals de standaardcontractbepalingen van de Europese Commissie.",
        ],
      },
      {
        heading: "Cookies en meten",
        blocks: [
          "Deze website plaatst geen cookies en gebruikt geen trackers, analysediensten of advertentienetwerken. Lettertypen en afbeeldingen komen van onze eigen server.",
          "De partij die de website host, kan technische gegevens zoals je IP-adres kort bewaren om de site veilig en bereikbaar te houden.",
        ],
      },
      {
        heading: "Beveiliging",
        blocks: [
          "Het formulier gaat over een versleutelde verbinding (https). Alleen de mensen die demo's plannen, kunnen je aanvraag lezen.",
        ],
      },
      {
        heading: "Je rechten",
        blocks: [
          "Je mag ons vragen om je gegevens in te zien, te verbeteren, te verwijderen of over te dragen. Je kunt ook bezwaar maken tegen het gebruik of vragen het gebruik te beperken. Mail daarvoor naar {email}. We antwoorden binnen een maand.",
          "Ben je het niet eens met hoe we met je gegevens omgaan? Dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).",
        ],
      },
      {
        heading: "Gegevens in CargoAI zelf",
        blocks: [
          "Deze verklaring gaat over de website. Voor de gegevens die klanten in CargoAI zetten, zoals gegevens van hun chauffeurs, is de klant verantwoordelijk. Wij verwerken die gegevens in opdracht van de klant en maken daar afspraken over in een verwerkersovereenkomst.",
        ],
      },
      {
        heading: "Wijzigingen",
        blocks: ["Verandert er iets aan hoe we met gegevens omgaan, dan passen we deze verklaring aan. Bovenaan staat de datum van de laatste versie."],
      },
    ],
  },

  terms: {
    updated: "29 december 2026",
    intro: "Deze voorwaarden gelden voor het gebruik van CargoAI door bedrijven. Ze zijn kort en in gewone taal geschreven.",
    sections: [
      {
        heading: "1. Begrippen",
        blocks: [
          [
            "Wij: {company}, gevestigd op {address}, KvK-nummer {kvk}.",
            "Klant: het bedrijf dat met ons een overeenkomst sluit over CargoAI.",
            "CargoAI: het online portaal voor kantoor en de app voor chauffeurs en teamleiders.",
            "Gebruikers: de mensen die namens de klant CargoAI gebruiken, zoals planners, teamleiders en chauffeurs.",
            "Klantgegevens: alle gegevens die de klant of zijn gebruikers in CargoAI zetten.",
          ],
        ],
      },
      {
        heading: "2. Wanneer deze voorwaarden gelden",
        blocks: [
          "Deze voorwaarden gelden voor elke offerte en elke overeenkomst over CargoAI. CargoAI is bedoeld voor bedrijven, niet voor consumenten. Voorwaarden van de klant zelf gelden niet, tenzij we dat schriftelijk afspreken.",
        ],
      },
      {
        heading: "3. Offerte en overeenkomst",
        blocks: [
          "Een offerte is 30 dagen geldig. De overeenkomst begint zodra de klant de offerte schriftelijk of per e-mail accepteert.",
        ],
      },
      {
        heading: "4. Wat CargoAI doet",
        blocks: [
          "We geven de klant en zijn gebruikers toegang tot CargoAI via internet. We onderhouden en verbeteren CargoAI. Functies kunnen veranderen, maar we halen geen belangrijke functie weg zonder dit minstens 30 dagen van tevoren te melden.",
          "CargoAI kan met AI documenten en afrekeningen lezen en gegevens invullen. Die gegevens zijn een voorstel. De klant controleert ze voordat hij ze gebruikt. CargoAI neemt geen beslissingen over mensen of over geld; dat doet de klant.",
        ],
      },
      {
        heading: "5. Accounts en gebruik",
        blocks: [
          "De klant bepaalt wie een account krijgt en welke rechten iemand heeft. Gebruikers houden hun inloggegevens geheim. De klant meldt misbruik van een account meteen aan ons.",
          "De klant gebruikt CargoAI niet voor iets dat in strijd is met de wet en probeert de beveiliging niet te omzeilen.",
        ],
      },
      {
        heading: "6. Gegevens en privacy",
        blocks: [
          "Klantgegevens zijn en blijven van de klant. De klant is verantwoordelijk voor de persoonsgegevens die hij in CargoAI zet, zoals gegevens van chauffeurs. Wij verwerken die gegevens alleen in opdracht van de klant. De afspraken daarover staan in een verwerkersovereenkomst, die bij de overeenkomst hoort.",
        ],
      },
      {
        heading: "7. Beschikbaarheid en onderhoud",
        blocks: [
          "We doen ons best om CargoAI altijd bereikbaar te houden, maar kunnen niet beloven dat het nooit uitvalt. Gepland onderhoud doen we zo veel mogelijk buiten werktijden en melden we van tevoren.",
        ],
      },
      {
        heading: "8. Prijzen en betaling",
        blocks: [
          "De prijs hangt af van het gekozen pakket. Hij bestaat uit een vast bedrag per maand, een bedrag per werkende chauffeur per maand en eenmalige kosten voor het inrichten, zoals in de offerte staat. De klant betaalt voor minimaal 15 chauffeurs. Alle bedragen zijn exclusief btw.",
          "We factureren per maand vooraf. Het aantal werkende chauffeurs tellen we aan het begin van de maand. Betaalt de klant een jaar vooraf, dan krijgt hij 10% korting. Facturen betaalt de klant binnen 14 dagen.",
          "In elk pakket zit een aantal AI-credits per chauffeur. Extra credits rekenen we af per stuk, tot het maximum dat de klant zelf instelt. Is dat maximum bereikt, dan stopt de AI en werkt de rest van CargoAI door. Ongebruikte credits worden niet terugbetaald.",
          "Veranderen onze prijzen, dan melden we dat minstens 30 dagen van tevoren. De klant mag de overeenkomst dan opzeggen tegen de datum waarop de nieuwe prijs ingaat.",
        ],
      },
      {
        heading: "9. Duur en opzeggen",
        blocks: [
          "Voordat de klant een pakket kiest, kan hij 14 dagen met het pakket Complete werken, met 200 AI-credits. De overeenkomst begint als de klant daarna een pakket kiest.",
          "De overeenkomst loopt per maand, tenzij we iets anders afspreken. Beide partijen kunnen opzeggen met een opzegtermijn van een maand.",
          "Na het einde van de overeenkomst kan de klant zijn gegevens nog 30 dagen downloaden. Daarna verwijderen we ze, tenzij de wet ons verplicht ze langer te bewaren.",
        ],
      },
      {
        heading: "10. Aansprakelijkheid",
        blocks: [
          "Onze aansprakelijkheid is beperkt tot het bedrag dat de klant in de 12 maanden voor de schade aan ons betaalde. We zijn niet aansprakelijk voor indirecte schade, zoals gemiste omzet of boetes van derden. Deze beperkingen gelden niet bij opzet of grove nalatigheid.",
        ],
      },
      {
        heading: "11. Intellectueel eigendom",
        blocks: [
          "CargoAI, de software en alles wat wij maken, blijven van ons. De klant krijgt het recht om CargoAI te gebruiken zolang de overeenkomst loopt.",
        ],
      },
      {
        heading: "12. Geheimhouding",
        blocks: ["We houden vertrouwelijke informatie van elkaar geheim, ook na het einde van de overeenkomst."],
      },
      {
        heading: "13. Toepasselijk recht",
        blocks: [
          "Op deze voorwaarden en de overeenkomst is Nederlands recht van toepassing. Komen we er samen niet uit, dan beslist de bevoegde rechter in het arrondissement waar {company} is gevestigd.",
        ],
      },
    ],
  },
};
