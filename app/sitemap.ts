import type { MetadataRoute } from "next";
import { getPublishedPosts } from "./blog/posts";
import { BASE } from "@/lib/seo";
import { zichtbareCases } from "@/lib/cases";
import { diensten } from "@/lib/diensten";

// Vernieuw elk uur zodat nieuw gepubliceerde posts vanzelf in de sitemap komen.
export const revalidate = 3600;

// Datum van de laatste inhoudelijke wijziging per pagina; bijwerken als de tekst verandert.
const UPDATED: Record<string, string> = {
  "": "2026-12-23", // homepage in het nieuwe ontwerp
  "/about": "2026-12-24", // nieuwe stijl en tekst (S3)
  "/privacy": "2026-10-27", // cookie- en pixelalinea (72fdd74)
  "/terms": "2026-10-13",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const blogUpdated = posts.reduce((m, p) => ((p.updated ?? p.date) > m ? (p.updated ?? p.date) : m), "");

  const staticRoutes: MetadataRoute.Sitemap = ["", "/about", "/blog", "/privacy", "/terms"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(path === "/blog" ? blogUpdated : UPDATED[path]),
    priority: path === "" ? 1 : 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    priority: 0.6,
  }));

  const caseRoutes: MetadataRoute.Sitemap = zichtbareCases().map((c) => ({
    url: `${BASE}/cases/${c.slug}`,
    lastModified: new Date("2026-12-23"),
    priority: 0.8,
  }));

  // Dienstpagina's (S7), tekst goedgekeurd 24-12.
  const dienstRoutes: MetadataRoute.Sitemap = ["/diensten", ...diensten.map((d) => `/diensten/${d.slug}`)].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date("2026-12-24"),
    priority: 0.8,
  }));

  return [...staticRoutes, ...dienstRoutes, ...caseRoutes, ...postRoutes];
}
