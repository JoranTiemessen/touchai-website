import type { Metadata } from "next";

export const BASE = "https://www.touchaiagency.com";
export const SITE_NAME = "Touch AI Agency";
// Alleen de productie-deploy mag geïndexeerd worden; previews en lokaal staan op noindex.
export const IS_PROD = process.env.VERCEL_ENV === "production";

export const ORG_ID = `${BASE}/#organization`;
export const JESPER_ID = `${BASE}/about#jesper`;
export const JORAN_ID = `${BASE}/about#joran`;

export function pageMeta(o: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title: o.title,
      description: o.description,
      url: o.path,
      type: o.type ?? "website",
      locale: "nl_NL",
      siteName: SITE_NAME,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: ["/opengraph-image"] },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${BASE}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
