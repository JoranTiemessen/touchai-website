// S7: tekst = bewijs/S7/diensten.md (akkoord Jesper 24-12). Voorbeelden alleen met cases met naam
// (besluit 24-12); een dienst zonder passende case heeft geen voorbeeld.

export type Dienst = {
  slug: string;
  kort: string; // naam in het overzicht
  overzicht: string; // regel op /diensten
  title: string;
  description: string;
  h1: string;
  intro: string;
  stappen: string[];
  systemen: string;
  voorbeelden: { caseSlug: string; naam: string; tekst: string }[];
  faq: { q: string; a: string }[];
  blogs: { slug: string; titel: string }[];
};

const BLOG_7 = { slug: "7-processen-mkb-automatiseren", titel: "7 processen in het MKB die je vandaag kunt automatiseren" };
const BLOG_OFFERTE = { slug: "offerte-agent-sneller-offreren", titel: "De offerte-agent: van aanvraag naar concept-offerte" };
const BLOG_CHATBOT = { slug: "wat-is-een-ai-workforce", titel: "Waarom losse chatbots blijven steken, en wat agents anders doen" };
const BLOG_TIJD = { slug: "hoeveel-tijd-kost-repetitief-werk", titel: "Hoeveel tijd kost terugkerend werk je team?" };

export const DIENSTEN_OVERZICHT = {
  title: "AI-agents voor het MKB: zes diensten | Touch AI",
  description:
    "Touch AI bouwt AI-agents voor Nederlandse MKB-bedrijven op je eigen systemen: aanvragen, offertes, opvolging, facturatie, controle en bewaking.",
  h1: "Zes AI-agents die terugkerend werk uit je bedrijf halen",
  intro:
    "Touch AI bouwt AI-agents voor Nederlandse MKB-bedrijven vanaf ongeveer tien man, op de systemen die je al gebruikt. De eerste agent draait op dag 10 en de rest binnen 30 dagen; werkt het niet, dan krijg je je investering terug en blijven de agents staan.",
  slot:
    "Staat jouw proces er niet bij en komt het elke week terug, dan kijken we of het te bouwen valt en bouwen we het op dezelfde manier, met dezelfde garantie.",
};

export const diensten: Dienst[] = [
  {
    slug: "aanvragen-verwerken",
    kort: "Aanvraag- en leadverwerking",
    overzicht: "elke aanvraag uit mail of webformulier staat gecontroleerd en verrijkt in je CRM.",
    title: "Aanvragen automatisch verwerken met AI | Touch AI",
    description:
      "Een AI-agent leest elke aanvraag uit mail of webformulier, haalt dubbelen eruit, controleert of hij compleet is en zet hem verrijkt in je CRM.",
    h1: "Aanvragen en leads automatisch verwerken",
    intro:
      "Touch AI bouwt een aanvraag-agent voor Nederlandse MKB-bedrijven die elke week aanvragen per mail of webformulier binnenkrijgen. De agent leest elke aanvraag, haalt dubbelen eruit, controleert of hij compleet is en zet hem verrijkt in je CRM. Jij ziet alleen de aanvragen die kloppen, en er valt er geen meer tussen wal en schip.",
    stappen: [
      "Een aanvraag komt binnen via mail, webformulier of als lead.",
      "De agent leest hem uit en herkent wat voor aanvraag het is.",
      "Hij verrijkt de gegevens, haalt dubbelen eruit en controleert of alle stukken er zijn.",
      "De aanvraag staat in je CRM of dashboard, met de status compleet of incompleet.",
      "Jij pakt alleen op wat klopt. Ontbreekt er iets, dan kan de opvolg-agent het navragen.",
    ],
    systemen:
      "Gmail of Outlook, je CRM en het webformulier op je site. Bij LeaseToppers: drie Microsoft 365-mailboxen en een eigen dashboard.",
    voorbeelden: [
      {
        caseSlug: "leasetoppers",
        naam: "LeaseToppers",
        tekst:
          "LeaseToppers (B2B autolease, Bunnik): de agent vangt aanvragen op uit drie mailboxen, doet de compleetheidscheck en zet elke aanvraag met status compleet of incompleet in één dashboard.",
      },
      {
        caseSlug: "methaplanet",
        naam: "MethaPlanet",
        tekst: "MethaPlanet: de mailbox van Xander wordt automatisch gesorteerd in mappen per project, met labels per bedrijf.",
      },
    ],
    faq: [
      { q: "Welke aanvragen kan de agent verwerken?", a: "Alles wat binnenkomt via mail, een webformulier of als lead, zolang het elke week terugkomt." },
      { q: "Moet ik overstappen op een ander CRM?", a: "Nee. De agent draait op het CRM en de mailbox die je nu gebruikt. Geen migratie, geen nieuwe software." },
      { q: "Wat gebeurt er met een aanvraag die niet compleet is?", a: "Die krijgt de status incompleet. Je ziet wat er ontbreekt, en de opvolg-agent kan het bij de aanvrager navragen." },
      { q: "Wat als de agent twijfelt over een aanvraag?", a: "Dan komt hij in een review-rij, zodat een mens alleen de twijfelgevallen ziet." },
      { q: "Hoe snel draait het?", a: "De eerste agent draait op dag 10, op je eigen echte werk. De rest binnen 30 dagen." },
    ],
    blogs: [BLOG_7, BLOG_TIJD],
  },
  {
    slug: "offertes-automatiseren",
    kort: "Offerte-agent",
    overzicht: "een concept-offerte met jouw prijzen en voorwaarden, binnen het uur klaar voor je akkoord.",
    title: "Offertes automatiseren met een AI-agent | Touch AI",
    description:
      "Een AI-agent stelt binnen het uur een concept-offerte op met jouw prijzen en voorwaarden. Jij keurt hem met één klik goed. Voor het Nederlandse MKB.",
    h1: "Offertes automatiseren met jouw eigen prijzen",
    intro:
      "Touch AI bouwt een offerte-agent voor MKB-bedrijven die offertes nu met de hand samenstellen uit oude offertes en prijslijsten. Zodra een aanvraag compleet is, stelt de agent binnen het uur een concept-offerte op met jouw prijzen en voorwaarden. Jij keurt hem met één klik goed en de offerte gaat de deur uit.",
    stappen: [
      "Een aanvraag is compleet, bijvoorbeeld via de aanvraag-agent.",
      "De agent pakt jouw prijzen, voorwaarden en offertesjabloon erbij.",
      "Hij stelt de concept-offerte op en zet hem voor je klaar.",
      "Jij keurt hem met één klik goed, daarna wordt hij verstuurd.",
      "Staat de offerte te lang open, dan neemt de opvolg-agent het over.",
    ],
    systemen: "Je CRM of planningssysteem en je offertesjabloon.",
    voorbeelden: [],
    faq: [
      { q: "Gebruikt de agent mijn eigen prijzen?", a: "Ja. Hij werkt met jouw prijzen, voorwaarden en offertesjabloon." },
      { q: "Gaat er een offerte de deur uit zonder mijn akkoord?", a: "Nee. De agent zet een concept klaar en jij keurt het met één klik goed." },
      { q: "Kan hij rekenen met prijzen die per klant of situatie verschillen?", a: "Ja, ook met prijslogica die per klant of situatie verschilt." },
      { q: "Hoe snel staat de offerte klaar?", a: "Binnen het uur nadat de aanvraag compleet is." },
    ],
    blogs: [BLOG_OFFERTE, BLOG_7],
  },
  {
    slug: "opvolging-automatiseren",
    kort: "Opvolg-agent",
    overzicht: "offertes en aanvragen die te lang openstaan krijgen een persoonlijk bericht per mail of WhatsApp.",
    title: "Opvolging automatiseren via mail en WhatsApp | Touch AI",
    description:
      "Een AI-agent volgt offertes en aanvragen op die te lang openstaan, met een persoonlijk bericht per mail of WhatsApp. Reacties staan in je weekrapport.",
    h1: "Offertes en aanvragen automatisch opvolgen",
    intro:
      "Touch AI bouwt een opvolg-agent voor MKB-bedrijven waar de opvolging bij drukte als eerste inschiet. De agent ziet wanneer een offerte of aanvraag te lang openstaat en stuurt een persoonlijk bericht per mail of WhatsApp dat naar de situatie verwijst. Elke reactie staat in je weekrapport, zodat er niets blijft liggen.",
    stappen: [
      "Een offerte of aanvraag staat langer open dan de termijn die jij kiest.",
      "De agent schrijft een bericht dat verwijst naar die offerte of aanvraag.",
      "Vóór elke verzending kijkt hij of de ontvanger nog benaderd mag worden.",
      "Het bericht gaat uit per mail of WhatsApp, vanuit je eigen account.",
      "De reactie komt binnen en staat maandagochtend in je weekrapport.",
    ],
    systemen: "Mail, WhatsApp en je CRM. Bij LeaseToppers: verzenden vanuit hun info@-mailbox in Microsoft 365.",
    voorbeelden: [
      {
        caseSlug: "leasetoppers",
        naam: "LeaseToppers",
        tekst:
          "LeaseToppers: bij een nieuwe aanvraag vraagt de agent de IB-aangiftes na bij de klant of adviseur, met één herinnering. Komt er maar een deel binnen, dan vraagt hij zelf nog een keer om de ontbrekende jaren.",
      },
      {
        caseSlug: "jt-schoonmaak",
        naam: "JT Schoonmaak",
        tekst: "JT Schoonmaak: openstaande facturen krijgen vanzelf een vaste reeks herinneringen. Reageert een klant, dan ziet Elroy dat meteen.",
      },
    ],
    faq: [
      { q: "Klinkt zo'n bericht als een standaardherinnering?", a: "Nee. Het bericht verwijst naar de situatie: welke offerte, sinds wanneer, wat er nog nodig is." },
      { q: "Kan ik een bericht eerst zien voordat het weggaat?", a: "Ja, dat spreken we per agent af. De agent kan het je eerst voorleggen of zelf versturen." },
      { q: "Wat als iemand niet meer benaderd wil worden?", a: "Vóór elke verzending controleert de agent opnieuw of iemand nog benaderd mag worden." },
      { q: "Via welke kanalen volgt hij op?", a: "Mail en WhatsApp, vanuit je eigen accounts." },
    ],
    blogs: [BLOG_OFFERTE, BLOG_7],
  },
  {
    slug: "facturatie-automatiseren",
    kort: "Facturatie-agent",
    overzicht: "de factuur wordt samengesteld uit je planning of CRM, jij keurt hem goed en hij wordt geboekt.",
    title: "Facturatie automatiseren met een AI-agent | Touch AI",
    description:
      "Een AI-agent stelt facturen samen uit je planning of CRM, jij keurt ze goed, en ze worden verstuurd en geboekt in je boekhoudpakket. Voor het MKB.",
    h1: "Facturatie automatiseren vanuit je eigen systeem",
    intro:
      "Touch AI bouwt een facturatie-agent voor MKB-bedrijven die elke maand een factuurronde met de hand doen. Bij oplevering of aan het eind van de maand stelt de agent de factuur samen uit je planning of CRM, jij keurt hem goed, en daarna wordt hij verstuurd en geboekt in je boekhoudpakket. Is de vervaldatum voorbij, dan gaat er vanzelf een persoonlijk bericht achter de betaling aan.",
    stappen: [
      "Een opdracht is opgeleverd, of de maand is om.",
      "De agent stelt de factuur samen uit je planning of CRM.",
      "Jij keurt de factuur goed.",
      "De factuur wordt verstuurd en geboekt in je administratie.",
      "Is de vervaldatum voorbij, dan stuurt de agent een persoonlijk bericht.",
    ],
    systemen: "Je planning of CRM en je boekhoudpakket.",
    voorbeelden: [
      {
        caseSlug: "jt-schoonmaak",
        naam: "JT Schoonmaak",
        tekst: "JT Schoonmaak: is een werkbon klaar, dan staat hij met het juiste bedrag op de juiste factuur. Elroy kijkt na en verstuurt.",
      },
    ],
    faq: [
      { q: "Gaat er een factuur weg zonder mijn akkoord?", a: "Nee. De agent stelt de factuur samen, jij keurt hem goed." },
      { q: "Moet ik overstappen op een ander boekhoudpakket?", a: "Nee. We koppelen op het pakket dat je nu gebruikt." },
      { q: "Doet de agent ook de betalingsherinneringen?", a: "Ja. Is de vervaldatum voorbij, dan gaat er een persoonlijk bericht uit." },
      { q: "Moet er nog iets overgetypt worden?", a: "Nee. De gegevens komen uit je CRM of planning en worden geboekt in je administratie." },
    ],
    blogs: [BLOG_7, BLOG_TIJD],
  },
  {
    slug: "controle-automatiseren",
    kort: "Controle-agent",
    overzicht: "wat binnenkomt wordt naast de bron gelegd en alleen de afwijkingen komen bij jou.",
    title: "Afrekeningen en bedragen automatisch controleren | Touch AI",
    description:
      "Een AI-agent legt bedragen, bonnen en afrekeningen naast de bron en meldt alleen de afwijkingen. Steekproeven met de hand zijn niet meer nodig.",
    h1: "Bedragen en afrekeningen automatisch controleren",
    intro:
      "Touch AI bouwt een controle-agent voor MKB-bedrijven die bedragen, bonnen of afrekeningen nu met steekproeven met de hand nalopen. De agent legt alles wat binnenkomt naast de bron en zoekt de verschillen. Alleen de afwijkingen komen bij jou, zodat een fout niet pas maanden later opvalt.",
    stappen: [
      "Bedragen, bonnen, transacties of afrekeningen komen binnen.",
      "De agent leest ze in en splitst ze uit, bijvoorbeeld per transactietype.",
      "Hij legt ze naast je administratie, op een vaste rekenbasis.",
      "Wat klopt, blijft liggen. Alleen de afwijkingen komen bij jou.",
    ],
    systemen: "Je boekhoudpakket en een export uit je systeem.",
    voorbeelden: [
      {
        caseSlug: "jt-schoonmaak",
        naam: "JT Schoonmaak",
        tekst: "JT Schoonmaak: voordat er iets de deur uit gaat, is elk bedrag nagelopen. Afwijkingen ziet Elroy in één overzicht.",
      },
    ],
    faq: [
      { q: "Wat kan de agent controleren?", a: "Bedragen, bonnen, transacties en afrekeningen: alles wat binnenkomt en ergens anders ook vastligt." },
      { q: "Krijg ik ook te zien wat klopt?", a: "Nee. Wat klopt, komt niet meer op je bureau. Je ziet alleen de afwijkingen." },
      { q: "Waartegen controleert hij?", a: "Tegen je eigen administratie, op een vaste rekenbasis die we samen vastleggen." },
      { q: "Werkt het met een export uit mijn systeem?", a: "Ja. Een export uit je systeem is genoeg om mee te beginnen." },
    ],
    blogs: [BLOG_7, BLOG_CHATBOT],
  },
  {
    slug: "bewaking",
    kort: "Signaal-agent",
    overzicht: "elk uur een controle op alles wat draait, met een melding in Slack als iets stilvalt.",
    title: "Bewaking van AI-agents en automatiseringen | Touch AI",
    description:
      "Een signaal-agent controleert elk uur of je AI-agents en automatiseringen nog draaien en meldt in Slack wat stilviel, bleef liggen of faalde.",
    h1: "Bewaking: wij zien het als een agent stilvalt",
    intro:
      "Touch AI zet bij al zijn klanten een signaal-agent neer die elk uur controleert of alle agents nog draaien. Valt iets stil, blijft er iets liggen of faalt een stap, dan komt er een melding in Slack met wat er aan de hand is. Je hoort het van ons voordat een klant erover belt.",
    stappen: [
      "Elk uur een controle op alles wat draait.",
      "De agent kijkt wat bleef liggen, wat stilviel en wat faalde.",
      "Er gaat een melding naar Slack, met wat er aan de hand is.",
      "Wij pakken het op.",
    ],
    systemen: "Alle agents, het register en Slack.",
    voorbeelden: [
      {
        caseSlug: "methaplanet",
        naam: "MethaPlanet",
        tekst: "MethaPlanet: elke ochtend zien wij of alles gedraaid heeft. Valt er iets uit, dan weten wij het eerst.",
      },
    ],
    faq: [
      { q: "Moet ik dit apart afnemen?", a: "Nee. De signaal-agent draait standaard bij al onze klanten." },
      {
        q: "Waarom is een foutmelding niet genoeg?",
        a: "Een workflow die stilvalt, geeft vaak geen foutmelding. Stilte lijkt dan op succes. De signaal-agent kijkt daarom ook of er nog werk doorheen komt.",
      },
      { q: "Waar komt de melding binnen?", a: "In Slack, met wat er bleef liggen, wat stilviel of wat faalde." },
      { q: "Hoe vaak wordt er gecontroleerd?", a: "Elk uur." },
    ],
    blogs: [BLOG_CHATBOT],
  },
];

export const getDienst = (slug: string) => diensten.find((d) => d.slug === slug);
