// Klantcases (S4). Tekst = versie 4 uit bewijs/S4/cases.md, akkoord Jesper 23-12.
// Een case met akkoord: false staat niet in menu, homepage of sitemap en geeft 404.
export type Case = {
  slug: string;
  naam: string;
  sector: string;
  plaats: string;
  website: string;
  logo: string; // pad in public/
  logo3d: boolean; // 3D op de homepagekaart; anders het platte logo (scherper bij donkere of fijne logo's)
  contact: { naam: string; rol: string };
  kaart: string;
  kop: string;
  intro: string;
  stappen: { titel: string; tekst: string }[];
  resultaat: string;
  metaTitle: string;
  metaDescription: string;
  akkoord: boolean;
};

export const cases: Case[] = [
  {
    slug: "methaplanet",
    naam: "MethaPlanet",
    sector: "Groen gas en biomethaan",
    plaats: "",
    website: "https://www.methaplanet.com",
    logo: "/logos/methaplanet.png",
    logo3d: false,
    contact: { naam: "Xander Sandell", rol: "CEO MethaPlanet" },
    kaart: "Eén brein, tientallen agents in teams. Zo draait een team van vijf het werk rondom projecten in heel Europa.",
    kop: "Vijf mensen, één brein, tientallen agents.",
    intro:
      "MethaPlanet ontwikkelt groengasprojecten in heel Europa en werkt tegelijk met investeerders, afnemers en overheden. Het team is klein, het werk eromheen niet.",
    stappen: [
      { titel: "Eén brein", tekst: "Alles wat het bedrijf weet over projecten, partners, markt en beleid staat op één plek, en elke agent leest en schrijft erin." },
      { titel: "Agents in teams", tekst: "Daarop draaien tientallen agents in teams die samenwerken: mail, kennis, markt, financiën en projecten. Wat de ene agent leert, weet de rest ook." },
      { titel: "Een eigen PA", tekst: "Het team werkt met een persoonlijke assistent die de dag begint met wat er speelt, antwoorden klaarzet en uitvoert zodra iemand ja zegt." },
      { titel: "Bewaakt", tekst: "Elke ochtend zien wij of alles gedraaid heeft. Valt er iets uit, dan weten wij het eerst." },
    ],
    resultaat: "Met vijf mensen bedient MethaPlanet tientallen landen en partijen, en het werk daaromheen ligt bij de agents.",
    metaTitle: "MethaPlanet: vijf mensen, één brein, tientallen agents · Touch AI",
    metaDescription:
      "Hoe Touch AI voor MethaPlanet één brein bouwde met tientallen samenwerkende agents voor mail, kennis, markt, financiën en projecten.",
    akkoord: true,
  },
  {
    slug: "leasetoppers",
    naam: "LeaseToppers",
    sector: "Zakelijke autolease",
    plaats: "Bunnik",
    website: "https://leasetoppers.nl",
    logo: "/logos/leasetoppers.svg",
    logo3d: false,
    contact: { naam: "Harry Noorlander", rol: "directeur LeaseToppers" },
    kaart: "Aanvragen gecheckt, opgevolgd en gekwalificeerd op kredietwaardigheid. Harry beslist alleen nog.",
    kop: "Van aanvraag tot klaar dossier, zonder dat iemand erachteraan hoeft.",
    intro:
      "Bij LeaseToppers kwam elke leaseaanvraag binnen als losse mail, en Harry liep ze allemaal zelf na: wat mist er, wie moet nog iets sturen, waar staat het.",
    stappen: [
      { titel: "Gecheckt bij binnenkomst", tekst: "Elke aanvraag wordt opgevangen en meteen nagelopen op wat er nog mist." },
      { titel: "Zelf opgevolgd", tekst: "Ontbreken er stukken, dan vraagt het systeem ze op en volgt het op tot het dossier compleet is." },
      { titel: "Gekwalificeerd", tekst: "Daarna wordt de aanvraag beoordeeld op kredietwaardigheid, naast de criteria van LeaseToppers." },
      { titel: "Klaar voor het CRM", tekst: "Alles staat klaar om door te zetten. Harry opent een compleet dossier en beslist." },
    ],
    resultaat: "Harry opent alleen nog dossiers die compleet zijn, met de kredietinformatie erbij, en beslist.",
    metaTitle: "LeaseToppers: elke leaseaanvraag als klaar dossier · Touch AI",
    metaDescription:
      "Hoe LeaseToppers leaseaanvragen automatisch laat checken, opvolgen en kwalificeren op kredietwaardigheid, zodat Harry alleen nog beslist.",
    akkoord: true,
  },
  {
    slug: "jt-schoonmaak",
    naam: "JT Schoonmaak",
    sector: "Glazenwasserij en schoonmaak",
    plaats: "Veenendaal",
    website: "https://www.jtschoonmaak.nl",
    logo: "/logos/jt-schoonmaak.svg",
    logo3d: true,
    contact: { naam: "Elroy Trommelen", rol: "eigenaar JT Schoonmaak" },
    kaart: "Werkbonnen op de juiste factuur, elk bedrag gecontroleerd, herinneringen die vanzelf gaan. Elroy kijkt na en drukt op versturen.",
    kop: "De administratie loopt, Elroy kijkt na.",
    intro:
      "JT Schoonmaak factureert elke maand honderden abonnementen en werkbonnen. Dat betekende controleren, overtypen, prijzen opzoeken en daarna nog achter betalingen aan.",
    stappen: [
      { titel: "Werkbon op de factuur", tekst: "Is een werkbon klaar, dan staat hij met het juiste bedrag op de juiste factuur." },
      { titel: "Elk bedrag gecontroleerd", tekst: "Voordat er iets de deur uit gaat, is elk bedrag nagelopen. Afwijkingen ziet Elroy in één overzicht." },
      { titel: "Debiteurenbeheer", tekst: "Openstaande facturen krijgen vanzelf een vaste reeks herinneringen. Reageert een klant, dan ziet Elroy dat meteen." },
      { titel: "Elroy drukt op versturen", tekst: "Hij kijkt na en verstuurt. De rest is al gedaan." },
    ],
    resultaat: "Klanten reageren op de herinneringen en betalen sneller, en fouten worden gevangen voordat een factuur verstuurd is.",
    metaTitle: "JT Schoonmaak: de administratie loopt vanzelf · Touch AI",
    metaDescription:
      "Hoe JT Schoonmaak werkbonnen automatisch op de juiste factuur zet, elk bedrag laat controleren en debiteuren vanzelf herinnert.",
    akkoord: true,
  },
];

export const zichtbareCases = () => cases.filter((c) => c.akkoord);
export const getCase = (slug: string) => cases.find((c) => c.slug === slug && c.akkoord);
