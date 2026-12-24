import type { Metadata } from "next";
import "./globals.css";
import ConsentPixel from "@/components/ConsentPixel";
import { BASE, IS_PROD, ORG_ID, JESPER_ID, JORAN_ID } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.touchaiagency.com"),
  title: "AI-agents voor het MKB · Touch AI Agency",
  description:
    "Wij halen het terugkerende werk uit je bedrijf met AI-agents, op de systemen die je al gebruikt. Eerste agent draait op dag 10. Werkt het niet binnen 30 dagen, dan krijg je je investering terug en blijven de agents staan.",
  openGraph: {
    title: "AI-agents voor het MKB · Touch AI Agency",
    description:
      "AI-agents die het werk overnemen dat elke week terugkomt. Eerste agent draait op dag 10, de rest binnen 30 dagen. Werkt het niet, dan krijg je je investering terug en blijven de agents staan.",
    type: "website",
    locale: "nl_NL",
    siteName: "Touch AI Agency",
  },
  twitter: { card: "summary_large_image" },
  robots: IS_PROD ? { index: true, follow: true } : { index: false, follow: false },
  other: {
    "facebook-domain-verification": "ixs06eiggfpfsjsypa3isy2v4xhp20",
  },
};

// Organization: KvK 86127551 (Touchaiagency VOF, bron scripts/contract-maken.py). LinkedIn-bedrijfspagina en Wikidata in sameAs zodra die er zijn (S9).
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Touch AI Agency",
      url: BASE,
      logo: `${BASE}/logo.png`,
      email: "info@touchaiagency.com",
      description:
        "AI-agents die het terugkerende werk overnemen bij Nederlandse MKB-bedrijven, op de systemen die ze al gebruiken.",
      areaServed: "NL",
      legalName: "Touchaiagency VOF",
      identifier: { "@type": "PropertyValue", propertyID: "KvK", value: "86127551" },
      founder: [{ "@id": JORAN_ID }, { "@id": JESPER_ID }],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: "Touch AI Agency",
      inLanguage: "nl-NL",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Person",
      "@id": JORAN_ID,
      name: "Joran Tiemessen",
      jobTitle: "Mede-oprichter",
      image: `${BASE}/joran.jpeg`,
      url: `${BASE}/about`,
      worksFor: { "@id": ORG_ID },
      sameAs: ["https://www.linkedin.com/in/joran-tiemessen-729569162"],
    },
    {
      "@type": "Person",
      "@id": JESPER_ID,
      name: "Jesper Tiemessen",
      jobTitle: "Mede-oprichter",
      image: `${BASE}/jesper.jpeg`,
      url: `${BASE}/about`,
      worksFor: { "@id": ORG_ID },
      sameAs: ["https://www.linkedin.com/in/jesper-tiemessen-757a3728b"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
        <ConsentPixel />
      </body>
    </html>
  );
}
