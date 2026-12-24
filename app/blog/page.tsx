import type { Metadata } from "next";
import { pageMeta, breadcrumbs, JsonLd } from "@/lib/seo";
import Link from "next/link";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import { getPublishedPosts, authors } from "./posts";

const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

// Vernieuw elk uur zodat date-gated posts automatisch op hun publicatiedag verschijnen.
export const revalidate = 3600;

export const metadata: Metadata = pageMeta({
  title: "Blog · Touch AI Agency",
  description:
    "Inzichten over AI-automatisering voor het MKB: waar de uren weglekken, hoe je werk dat elke week terugkomt uit je bedrijf haalt, en hoe je agents draaiend houdt.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <main className="relative demo-rebrand">
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }])} />
      <NavbarDemo />

      <section className="relative pt-40 pb-14 md:pt-48 md:pb-16 overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="label-mono mb-6" style={{ color: "#3474A0" }}>Inzichten</div>
          <h1 className="text-5xl sm:text-6xl font-bold leading-[1.06] tracking-[-0.035em] mb-6" style={KOP}>
            Blog
          </h1>
          <p className="text-lg md:text-xl text-gray-500 leading-[1.7] max-w-2xl mx-auto">
            Wat we leren bij het bouwen van AI-agents voor het MKB, geschreven door Joran en Jesper.
          </p>
        </div>
      </section>

      <section className="relative pb-28 md:pb-36">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {getPublishedPosts().map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.96)",
                  boxShadow: "0 4px 6px rgba(110,173,212,0.06), 0 12px 40px rgba(110,173,212,0.09), 0 1px 2px rgba(0,0,0,0.04)",
                  border: "1px solid rgba(110,173,212,0.14)",
                }}
              >
                {post.image && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image.src} alt={post.image.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="label-mono" style={{ color: "#3474A0" }}>{post.category}</span>
                  <span className="text-xs text-gray-500">{post.readingMinutes} min lezen</span>
                </div>
                <h2 className="text-xl font-bold tracking-[-0.02em] mb-3 leading-snug group-hover:text-brand-500 transition-colors duration-200" style={KOP}>
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 leading-[1.7] mb-6 flex-1">{post.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{authors[post.author].name} · {post.dateLabel}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500">
                    Lees meer
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
