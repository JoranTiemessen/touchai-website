import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import { posts, getPost, authors } from "../posts";
import { BASE, ORG_ID, SITE_NAME, breadcrumbs, JsonLd } from "@/lib/seo";

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";
const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const ogImage = post.image?.src ?? "/opengraph-image";
  return {
    title: `${post.title} · Touch AI Agency`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `/blog/${post.slug}`,
      siteName: SITE_NAME,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [authors[post.author].name],
      locale: "nl_NL",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [ogImage] },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const author = authors[post.author];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "nl-NL",
    url: `${BASE}/blog/${post.slug}`,
    mainEntityOfPage: `${BASE}/blog/${post.slug}`,
    image: `${BASE}${post.image?.src ?? "/opengraph-image"}`,
    author: { "@type": "Person", "@id": author.id, name: author.name, url: `${BASE}/about`, image: `${BASE}${author.photo}`, worksFor: { "@id": ORG_ID } },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Touch AI Agency", logo: { "@type": "ImageObject", url: `${BASE}/logo.png` } },
  };

  return (
    <main className="relative demo-rebrand">
      <NavbarDemo />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />

      <article className="relative pt-36 md:pt-44 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-brand-500 transition-colors duration-200 mb-8">
            <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
              <path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Terug naar blog
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-5">
            <span className="label-mono" style={{ color: "#3474A0" }}>{post.category}</span>
            <span className="text-xs text-gray-500">{post.readingMinutes} min lezen</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold tracking-[-0.035em] leading-[1.08] mb-6" style={KOP}>
            {post.title}
          </h1>
          <p className="text-lg text-gray-500 leading-[1.7] mb-8">{post.description}</p>

          {/* Auteur en datums */}
          <div className="flex items-center gap-4 pb-8 mb-10 border-b border-gray-200/70">
            <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
              <Image src={author.photo} alt={author.name} width={96} height={96} className="w-full h-full object-cover object-[center_18%]" />
            </div>
            <div className="text-sm leading-[1.5]">
              <Link href="/about" className="font-semibold hover:text-brand-500" style={{ color: "#0B1220" }}>{author.name}</Link>
              <div className="text-gray-500">{author.role}</div>
              <div className="text-gray-500 mt-0.5">
                Gepubliceerd <time dateTime={post.date}>{post.dateLabel}</time>
                {post.updated && post.updatedLabel && (
                  <> · bijgewerkt <time dateTime={post.updated}>{post.updatedLabel}</time></>
                )}
              </div>
            </div>
          </div>

          {/* Beeld: alleen een echte foto of schermafbeelding; zonder beeld geen leeg kader */}
          {post.image && (
            <figure className="mb-10 rounded-2xl overflow-hidden border border-gray-100">
              <Image src={post.image.src} alt={post.image.alt} width={1344} height={756} sizes="(max-width: 768px) 100vw, 768px" priority className="w-full h-auto" />
            </figure>
          )}

          {/* Body */}
          <div className="space-y-5">
            {post.body.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="text-2xl font-bold tracking-[-0.02em] pt-6" style={KOP}>
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-3 pl-1">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-gray-600 leading-[1.8]">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-3" style={{ background: "#6EADD4" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-gray-600 leading-[1.85] text-[17px]">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* CTA */}
          <div
            className="mt-14 rounded-3xl bg-white/85 border border-gray-100 p-8 md:p-10 text-center shadow-[0_20px_60px_-30px_rgba(11,18,32,0.25)]"
          >
            <h3 className="text-xl md:text-2xl font-bold tracking-[-0.02em] mb-3" style={KOP}>
              Benieuwd waar bij jou de uren weglekken?
            </h3>
            <p className="text-sm text-gray-500 leading-[1.7] max-w-md mx-auto mb-6">
              Plan het gesprek. Binnen vijf werkdagen krijg je gratis een implementatieplan, ook als je daarna niet met ons verder gaat.
            </p>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-white font-semibold text-[15px]"
              style={{ background: "linear-gradient(135deg, #6EADD4 0%, #4A8EBB 100%)", boxShadow: "0 6px 20px rgba(110,173,212,0.40)" }}
            >
              Plan het gesprek
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
