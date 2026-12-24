export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  dateLabel: string;
  updated?: string; // ISO, laatste inhoudelijke wijziging na publicatie
  updatedLabel?: string;
  author: AuthorKey;
  image?: { src: string; alt: string; herkomst: string }; // alleen echte foto of schermafbeelding uit public/, nooit AI of stock
  readingMinutes: number;
  category: string;
  body: Block[];
};

export type AuthorKey = "jesper" | "joran";

export const authors: Record<AuthorKey, { name: string; role: string; photo: string; id: string }> = {
  jesper: { name: "Jesper Tiemessen", role: "Mede-oprichter, forward deployed engineer", photo: "/jesper.jpeg", id: "https://www.touchaiagency.com/about#jesper" },
  joran: { name: "Joran Tiemessen", role: "Mede-oprichter, sales en AI-strategie", photo: "/joran.jpeg", id: "https://www.touchaiagency.com/about#joran" },
};

const BIJGEWERKT = { updated: "2026-12-24", updatedLabel: "24 december 2026" };

export const posts: Post[] = [
  {
    slug: "hoeveel-tijd-kost-repetitief-werk",
    ...BIJGEWERKT,
    image: { src: "/blog/hoeveel-tijd-kost-repetitief-werk.webp", alt: "De keten van aanvraag tot betaling op onze site: welke stappen een agent al overneemt en welke nog met de hand gaan", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "joran",
    title: "Hoeveel tijd kost terugkerend werk je team?",
    description:
      "Terugkerend werk zit in tientallen kleine taken. Zo zie je waar de uren heen gaan en reken je uit wat het kost.",
    date: "2026-07-14",
    dateLabel: "14 juli 2026",
    readingMinutes: 5,
    category: "Productiviteit",
    body: [
      { type: "p", text: "De meeste ondernemers weten precies wat hun grootste klant oplevert, maar niet hoeveel tijd hun team elke week kwijt is aan werk dat een computer zou kunnen doen. Juist daar lekt de meeste capaciteit weg, onzichtbaar en elke week opnieuw." },
      { type: "h2", text: "Waar de uren weglekken" },
      { type: "p", text: "Repetitief werk zit zelden in één grote taak. Het zijn tientallen kleine handelingen die samen een halve baan vullen:" },
      { type: "ul", items: [
        "Terugkerende mails en klantvragen lezen, sorteren en beantwoorden",
        "Offertes en documenten handmatig opstellen",
        "Facturen en bonnen overtypen in je boekhoudpakket",
        "Notulen uitwerken en actiepunten verdelen",
        "Afspraken plannen, bevestigen en reminders sturen",
      ]},
      { type: "h2", text: "Reken het eens uit" },
      { type: "p", text: "Neem een team van zes mensen dat elk zo'n zeven uur per week aan repetitief werk kwijt is. Dat is 42 uur per week: meer dan een volledige fulltime medewerker. Op deze arbeidsmarkt een kracht die je niet eens makkelijk vindt, en die je naast salaris ook werkgeverslasten, een werkplek en verzuim kost." },
      { type: "p", text: "Het punt: die medewerker heb je eigenlijk al nodig. Alleen zit die capaciteit nu verstopt in de agenda's van je bestaande team." },
      { type: "h2", text: "Van tijdverlies naar teruggewonnen tijd" },
      { type: "p", text: "Dit type werk kan een AI-agent overnemen. Een agent die je mail voorsorteert en beantwoordt, een agent die offertes opstelt, een agent die je administratie inleest: samen nemen ze het repetitieve werk over, zodat je team terug kan naar het werk waarvoor je ze hebt aangenomen." },
      { type: "h2", text: "Begin met meten" },
      { type: "p", text: "Je kunt pas terugwinnen wat je eerst hebt gemeten. Daarom begint het bij ons met een gesprek. Wij vragen door, jij levert de cijfers. Binnen vijf werkdagen krijg je gratis een implementatieplan: wat eruit kan, welke agents dat doen en in welke volgorde. Ook als je verder niets met ons doet." },
    ],
  },
  {
    slug: "ai-agency-vs-losse-tools",
    ...BIJGEWERKT,
    image: { src: "/blog/ai-agency-vs-losse-tools.webp", alt: "Wat we bouwen: van AI-sales-infrastructuur tot maatwerk, zoals op onze homepage", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "joran",
    title: "AI-agency of losse AI-tools: wat werkt voor het MKB?",
    description:
      "Veel MKB-bedrijven hebben AI-tools die ongebruikt blijven. We zetten losse tools en een agency naast elkaar, met wanneer je welke kiest.",
    date: "2026-07-09",
    dateLabel: "9 juli 2026",
    readingMinutes: 6,
    category: "Strategie",
    body: [
      { type: "p", text: "Er is geen tekort aan AI-tools. Voor elke taak bestaat er wel een abonnement. Toch zien we bij MKB-bedrijven vaak hetzelfde: veel tools aangeschaft, weinig dat blijft draaien. Dat ligt meestal aan vier dingen." },
      { type: "h2", text: "Losse tools: waarom ze vaak stranden" },
      { type: "ul", items: [
        "Ze staan los van je bestaande systemen, dus je blijft handmatig overtypen",
        "Niemand krijgt de tijd om ze goed in te richten en te leren gebruiken",
        "Na de eerste enthousiaste week zakt het gebruik in en bespaart de tool niks",
        "De 'besparing' wordt nooit gemeten, dus je weet niet of het iets oplevert",
      ]},
      { type: "p", text: "Een tool die niemand gebruikt, is een extra abonnement." },
      { type: "h2", text: "Wat een AI-agency anders doet" },
      { type: "p", text: "Een agency bouwt het werk in je bedrijf zelf. In de praktijk betekent dat:" },
      { type: "ul", items: [
        "Agents worden gekoppeld op de systemen die je al gebruikt, geen migratie",
        "Je krijgt maatwerk per proces, geen generieke tool die 'ook jouw geval' moet dekken",
        "Adoptie hoort erbij: je team wordt getraind tot het dagelijks draait",
        "Je weet vooraf wat er draait: je eerste agent op dag 10, de rest binnen 30 dagen",
      ]},
      { type: "h2", text: "De kosten eerlijk vergeleken" },
      { type: "p", text: "Losse tools lijken goedkoper: een klein abonnement per stuk. Maar tel het echte plaatje op: meerdere abonnementen, de uren om ze in te richten, en de besparing die uitblijft omdat er niks gekoppeld of geadopteerd wordt. Een agency vraagt een hogere investering vooraf, met een garantie: werkt het niet binnen 30 dagen, dan krijg je je investering terug en blijven de agents staan." },
      { type: "h2", text: "Wanneer kies je wat" },
      { type: "p", text: "Wil je één afgebakende taak versneld hebben en heb je zelf de technische tijd? Een losse tool kan prima werken. Wil je structureel capaciteit terugwinnen over je hele bedrijf, zonder dat het jouw team weken kost? Dan levert een agency-aanpak meer op, juist omdat koppeling, adoptie en meting zijn ingebakken." },
    ],
  },
  {
    slug: "fulltime-medewerker-besparen-met-ai",
    ...BIJGEWERKT,
    image: { src: "/blog/fulltime-medewerker-besparen-met-ai.webp", alt: "Eén brein met teams van agents voor mail, kennis, markt, financiën en projecten, uit de case van MethaPlanet", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "jesper",
    title: "Welke agents het meeste terugkerende werk overnemen",
    description:
      "Mail, planning, administratie en offertes: dit zijn de vier plekken waar een AI-agent het meeste terugkerende werk overneemt, en zo bouwen we ze.",
    date: "2026-07-02",
    dateLabel: "2 juli 2026",
    readingMinutes: 5,
    category: "Agents",
    body: [
      { type: "p", text: "Het meeste terugkerende werk in een MKB-bedrijf zit in vier hoeken: mail, planning en documenten, administratie en offertes. Per hoek bouwen we een agent." },
      { type: "h2", text: "De vier agents" },
      { type: "ul", items: [
        "Inbox-agent: leest, sorteert en beantwoordt je mail én terugkerende klantvragen via mail en WhatsApp",
        "Assistent-agent: dagstart, weekrecap, documenten, meetings, actiepunten en afspraken",
        "Administratie-agent: facturen en bonnen inlezen, verwerken en klaarzetten in je boekhoudpakket",
        "Offerte-agent: van aanvraag naar concept-offerte, plus opvolging",
      ]},
      { type: "h2", text: "Hoeveel tijd het scheelt" },
      { type: "p", text: "Hoeveel uur het bij jou scheelt, hangt af van je volume. Dat staat in je implementatieplan, dat je binnen vijf werkdagen na het eerste gesprek krijgt." },
      { type: "h2", text: "In 30 dagen draaiend" },
      { type: "p", text: "Eerst het gesprek en je implementatieplan. Daarna bouwen we op de systemen die je al gebruikt. Je eerste agent draait op dag 10 op je eigen werk, de rest binnen 30 dagen." },
      { type: "h2", text: "En als het niet werkt" },
      { type: "p", text: "Werkt het niet binnen 30 dagen, dan krijg je je investering terug en blijven de agents staan." },
    ],
  },
  {
    slug: "wat-kost-een-medewerker-echt",
    ...BIJGEWERKT,
    image: { src: "/blog/wat-kost-een-medewerker-echt.webp", alt: "De rekenhulp op onze homepage, met de CBS-uurkosten van €47,60", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "joran",
    title: "Wat een medewerker kost bovenop het brutosalaris",
    description:
      "Bovenop het brutosalaris komen werkgeverslasten, vakantiegeld, een werkplek en verzuim. Met de loonkosten per gewerkt uur van het CBS reken je uit wat terugkerend werk je kost.",
    date: "2026-07-21",
    dateLabel: "21 juli 2026",
    readingMinutes: 5,
    category: "Kosten",
    body: [
      { type: "p", text: "Vraag een ondernemer wat een medewerker kost en je hoort meestal het brutosalaris. Bovenop het brutosalaris komen werkgeverslasten, vakantiegeld, een werkplek en verzuim. Die bepalen of een extra kracht rendabel is." },
      { type: "h2", text: "Wat zit er allemaal in?" },
      { type: "p", text: "Bovenop het brutosalaris betaal je als werkgever een flinke stapel extra kosten:" },
      { type: "ul", items: [
        "Werkgeverslasten: sociale premies, pensioenbijdrage en verzekeringen",
        "Vakantiegeld en eventuele dertiende maand",
        "Werkplek: laptop, software, bureau, kantoorruimte",
        "Verzuim en vervanging bij ziekte",
        "Werving, onboarding en opleiding",
      ]},
      { type: "h2", text: "Reken met de uurkosten" },
      { type: "p", text: "Het CBS rekent het voor heel Nederland uit: een gewerkt uur kostte een werkgever in 2025 gemiddeld €47,60 aan loonkosten (CBS, De arbeidsmarkt in cijfers 2025). Daar zitten loon en werkgeverslasten in, verdeeld over de uren die echt gewerkt worden. Werkplek en werving komen er nog bij." },
      { type: "p", text: "Een rekenvoorbeeld: gaat er bij één medewerker zeven uur per week naar terugkerend werk, dan is dat 7 x €47,60 = €333,20 per week aan loonkosten. Datzelfde getal gebruiken we in de rekenhulp op onze homepage." },
      { type: "h2", text: "En dan moet je die persoon nog vinden" },
      { type: "p", text: "De kosten zijn één ding. Op de huidige arbeidsmarkt is het vaak nog lastiger om de juiste persoon te vinden en te behouden. Een verkeerde aanname kost je opnieuw werving en inwerktijd." },
      { type: "h2", text: "Waarom dit ertoe doet" },
      { type: "p", text: "Als je weet wat een uur kost, wordt de rekensom van automatisering helder. Zet die kosten naast de uren die je team nu kwijt is aan terugkerend werk. Hoeveel uur dat bij jou is, staat in je implementatieplan." },
      { type: "p", text: "Binnen vijf werkdagen na het eerste gesprek krijg je dat implementatieplan, gratis, ook als je verder niets met ons doet." },
    ],
  },
  {
    slug: "ai-agent-vs-freelancer-vs-vaste-kracht",
    ...BIJGEWERKT,
    image: { src: "/blog/ai-agent-vs-freelancer-vs-vaste-kracht.webp", alt: "Joran en Jesper Tiemessen, de oprichters van Touch AI", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "joran",
    title: "AI-agent, freelancer of vaste kracht: wat past bij welk werk",
    description:
      "Extra capaciteit nodig? We vergelijken een AI-agent, een freelancer en een vaste medewerker eerlijk op kosten, snelheid, schaalbaarheid en betrouwbaarheid.",
    date: "2026-07-28",
    dateLabel: "28 juli 2026",
    readingMinutes: 6,
    category: "Vergelijking",
    body: [
      { type: "p", text: "Je hebt meer capaciteit nodig. De klassieke keuze: iemand aannemen of een freelancer inhuren. Een derde optie is een AI-agent. Per optie: waar hij goed in is en waar niet." },
      { type: "h2", text: "Vaste kracht" },
      { type: "p", text: "Betrouwbaar en betrokken, maar duur (salaris plus werkgeverslasten, werkplek en verzuim), traag te werven, en niet schaalbaar per taak. Bij ziekte of vertrek valt de capaciteit weg." },
      { type: "h2", text: "Freelancer" },
      { type: "p", text: "Flexibeler en sneller inzetbaar, maar duur per uur, beperkt beschikbaar, en de kennis vertrekt weer zodra de opdracht klaar is. Voor terugkerend werk loopt de rekening snel op." },
      { type: "h2", text: "AI-agent" },
      { type: "p", text: "Neemt terugkerend werk 24/7 over tegen een fractie van de kosten, schaalt per taak, en de kennis blijft in je bedrijf. Minder geschikt voor werk dat menselijk oordeel of fysieke aanwezigheid vraagt, daar blijft je team juist voor vrij." },
      { type: "h2", text: "De eerlijke conclusie" },
      { type: "ul", items: [
        "Strategisch, creatief of relatiewerk: mens (vast of freelance)",
        "Terugkerend, regelgebaseerd werk (mail, offertes, administratie): AI-agent",
        "De beste mix: AI neemt het repetitieve over, je mensen doen het werk waar ze goed in zijn",
      ]},
      { type: "p", text: "Agents nemen het terugkerende werk uit de agenda van je bestaande team, zodat je pas hoeft aan te nemen als het echt om mensenwerk gaat." },
    ],
  },
  {
    slug: "7-processen-mkb-automatiseren",
    ...BIJGEWERKT,
    image: { src: "/blog/7-processen-mkb-automatiseren.webp", alt: "Van werkbon naar factuur naar betaald, uit de case van JT Schoonmaak", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "jesper",
    title: "7 processen in het MKB die je vandaag kunt automatiseren",
    description:
      "Van mail tot offertes tot administratie: dit zijn 7 concrete processen die AI-agents in het MKB direct kunnen overnemen.",
    date: "2026-08-04",
    dateLabel: "4 augustus 2026",
    readingMinutes: 6,
    category: "Automatisering",
    body: [
      { type: "p", text: "Automatisering klinkt abstract, tot je ziet welke concrete taken vandaag al uit handen kunnen. Dit zijn zeven processen die in vrijwel elk MKB-bedrijf tijd opslokken, en die een AI-agent kan overnemen." },
      { type: "h2", text: "1. Mail en klantvragen" },
      { type: "p", text: "Terugkerende mail en klantvragen via mail en WhatsApp lezen, sorteren en beantwoorden. Jij keurt alleen nog goed." },
      { type: "h2", text: "2. Offertes opstellen en opvolgen" },
      { type: "p", text: "Van aanvraag naar concept-offerte, plus opvolging tot de klant reageert. Elke offerte krijgt een opvolging." },
      { type: "h2", text: "3. Administratie verwerken" },
      { type: "p", text: "Facturen en bonnen inlezen, verwerken en klaarzetten in je boekhoudpakket. Je typt niets meer over." },
      { type: "h2", text: "4. Meetings en notulen" },
      { type: "p", text: "Elke meeting automatisch samengevat, met actiepunten verdeeld en op de juiste lijst gezet." },
      { type: "h2", text: "5. Afspraken plannen" },
      { type: "p", text: "De agent plant, bevestigt en stuurt de reminder." },
      { type: "h2", text: "6. Leads opvolgen en kwalificeren" },
      { type: "p", text: "Inkomende leads scoren, verdelen en automatisch opvolgen, zodat je alleen met warme leads praat." },
      { type: "h2", text: "7. Rapportage" },
      { type: "p", text: "Data uit je tools samengevoegd tot een maandrapport of live dashboard, zonder handwerk." },
      { type: "p", text: "Welke van deze zeven kost jou het meeste tijd? In je implementatieplan zie je per proces wat eruit kan, welke agents dat doen en in welke volgorde. Dat krijg je binnen vijf werkdagen na het eerste gesprek." },
    ],
  },
  {
    slug: "wat-is-een-ai-workforce",
    ...BIJGEWERKT,
    image: { src: "/blog/wat-is-een-ai-workforce.webp", alt: "De zes agents die we het vaakst bouwen, van aanvraag tot bewaking", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "jesper",
    title: "Waarom losse chatbots blijven steken, en wat agents anders doen",
    description:
      "Waarom losse chatbots in het MKB blijven steken, en wat agents op je eigen systemen anders doen.",
    date: "2026-08-11",
    dateLabel: "11 augustus 2026",
    readingMinutes: 5,
    category: "Agents",
    body: [
      { type: "p", text: "Een chatbot doet één ding, los van de rest van je bedrijf. Agents die op je eigen systemen draaien en op elkaar aansluiten, nemen een heel stuk werk over." },
      { type: "h2", text: "Van losse tool naar samenwerkend team" },
      { type: "p", text: "Agents zijn gespecialiseerd: elk neemt een deel van het werk over, en samen vullen ze een volledige rol in: mail, offertes, administratie, planning en meer, gekoppeld op de systemen die je al gebruikt." },
      { type: "h2", text: "Waarom losse chatbots falen" },
      { type: "ul", items: [
        "Ze staan los van je systemen, dus je blijft handmatig schakelen",
        "Ze dekken één taak, terwijl je werk uit tientallen kleine taken bestaat",
        "Niemand richt ze goed in of adopteert ze, dus het gebruik zakt in",
        "De besparing wordt nooit gemeten, dus niemand weet of het werkt",
      ]},
      { type: "h2", text: "Wat agents anders doen" },
      { type: "p", text: "Omdat de agents op je bestaande systemen draaien en samenwerken, nemen ze het werk end-to-end over in plaats van één stukje. En omdat adoptie en meting zijn ingebakken, blijft de besparing ook echt staan." },
      { type: "p", text: "Bij Touch AI draait je eerste agent op dag 10, de rest binnen 30 dagen, op de systemen die je al gebruikt." },
    ],
  },
  {
    slug: "offerte-agent-sneller-offreren",
    ...BIJGEWERKT,
    image: { src: "/blog/offerte-agent-sneller-offreren.webp", alt: "Agents in het brein nemen offertes, facturen en planning over", herkomst: "schermafbeelding van touchaiagency.com (eigen site), 24-12" },
    author: "jesper",
    title: "De offerte-agent: van aanvraag naar concept-offerte",
    description:
      "Een offerte-agent zet een concept-offerte klaar op basis van je eigen prijzen en templates, en volgt hem op tot de klant reageert.",
    date: "2026-08-18",
    dateLabel: "18 augustus 2026",
    readingMinutes: 5,
    category: "Sales",
    body: [
      { type: "p", text: "Een offerte die dagen blijft liggen, geeft een lead tijd om af te koelen. Toch blijven offertes in het MKB dagen liggen, simpelweg omdat er geen tijd voor is. Precies daar helpt een offerte-agent." },
      { type: "h2", text: "Het probleem met handmatig offreren" },
      { type: "p", text: "Een offerte opstellen kost tijd: gegevens verzamelen, prijzen opzoeken, tekst schrijven, opmaken. En dan moet je nog opvolgen. Bij drukte schuift dat door, en een lauwe lead koelt af." },
      { type: "h2", text: "Hoe de offerte-agent werkt" },
      { type: "p", text: "De agent haalt de aanvraaggegevens op, stelt op basis van je eigen prijzen en templates een concept-offerte op, en zet die klaar zodat jij alleen nog controleert en verstuurt." },
      { type: "h2", text: "Opvolgen zonder eraan te denken" },
      { type: "p", text: "Na verzending volgt de agent automatisch op met de juiste timing en toon, tot de klant reageert of tekent. Zo krijgt elke verstuurde offerte een opvolging." },
      { type: "h2", text: "Wat het oplevert" },
      { type: "ul", items: [
        "Consistente, professionele offertes zonder tikfouten",
        "Elke offerte wordt opgevolgd tot de klant reageert",
      ]},
      { type: "p", text: "In je implementatieplan zie je waar offertes nu met de hand gaan. Dat krijg je binnen vijf werkdagen na het eerste gesprek." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

// Alleen posts waarvan de publicatiedatum is bereikt (date-gated drip),
// nieuwste eerst. Wordt bij elke (wekelijkse) redeploy opnieuw geëvalueerd.
export function getPublishedPosts() {
  const today = new Date().toISOString().slice(0, 10);
  return posts
    .filter((p) => p.date <= today)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
