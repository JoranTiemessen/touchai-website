import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import WijsNaar from "@/components/demo/WijsNaar";
import { pageMeta, breadcrumbs, JsonLd, BASE, ORG_ID } from "@/lib/seo";
import { diensten, getDienst } from "@/lib/diensten";
import { getCase } from "@/lib/cases";

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";
const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

export function generateStaticParams() {
  return diensten.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = getDienst(params.slug);
  if (!d) return {};
  return pageMeta({ title: d.title, description: d.description, path: `/diensten/${d.slug}` });
}

export default function DienstPage({ params }: { params: { slug: string } }) {
  const d = getDienst(params.slug);
  if (!d) notFound();
  const url = `${BASE}/diensten/${d.slug}`;
  // Alleen cases die online staan (akkoord); anders valt het voorbeeld weg.
  const voorbeelden = d.voorbeelden.filter((v) => getCase(v.caseSlug));

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: d.h1,
    serviceType: d.kort,
    description: d.description,
    url,
    provider: { "@type": "Organization", "@id": ORG_ID, name: "Touch AI Agency", url: BASE },
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "BusinessAudience", name: "MKB-bedrijven van 10 tot 100 medewerkers" },
    inLanguage: "nl-NL",
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main className="relative demo-rebrand">
      <JsonLd data={breadcrumbs([{ name: "Diensten", path: "/diensten" }, { name: d.kort, path: `/diensten/${d.slug}` }])} />
      <JsonLd data={service} />
      <JsonLd data={faq} />
      <NavbarDemo />

      <article className="relative pt-36 md:pt-44 pb-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/diensten" className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-brand-500 mb-8">
            Alle diensten
          </Link>
          <div className="label-mono mb-5" style={{ color: "#3474A0" }}>{d.kort}</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.035em] leading-[1.07] mb-7" style={KOP}>{d.h1}</h1>
          <p className="text-lg md:text-xl text-gray-600 leading-[1.75]">{d.intro}</p>

          <h2 className="text-2xl font-bold tracking-[-0.02em] mt-14 mb-5" style={KOP}>Hoe het werkt</h2>
          <ol className="space-y-3">
            {d.stappen.map((s, i) => (
              <li key={i} className="flex gap-4 rounded-2xl bg-white/85 border border-gray-100 p-5">
                <span className="label-mono pt-0.5" style={{ color: "#4A8EBB" }}>0{i + 1}</span>
                <span className="text-gray-600 leading-[1.7]">{s}</span>
              </li>
            ))}
          </ol>

          <h2 className="text-2xl font-bold tracking-[-0.02em] mt-14 mb-4" style={KOP}>Op welke systemen</h2>
          <p className="text-gray-600 text-[17px] leading-[1.8]">{d.systemen}</p>

          {voorbeelden.length > 0 && (
            <>
              <h2 className="text-2xl font-bold tracking-[-0.02em] mt-14 mb-5" style={KOP}>Voorbeeld uit de praktijk</h2>
              <div className="space-y-4">
                {voorbeelden.map((v) => (
                  <div key={v.caseSlug} className="rounded-2xl bg-white border border-gray-100 p-6">
                    <p className="text-gray-600 leading-[1.75]">{v.tekst}</p>
                    <Link href={`/cases/${v.caseSlug}`} className="inline-block mt-3 text-sm font-semibold text-brand-500">
                      Lees de case van {v.naam}
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}

          <h2 className="text-2xl font-bold tracking-[-0.02em] mt-14 mb-5" style={KOP}>Veelgestelde vragen</h2>
          <div className="divide-y divide-gray-200/70 border-y border-gray-200/70">
            {d.faq.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-semibold text-[17px] mb-2" style={KOP}>{f.q}</h3>
                <p className="text-gray-600 leading-[1.75]">{f.a}</p>
              </div>
            ))}
          </div>

          {d.blogs.length > 0 && (
            <>
              <h2 className="text-xl font-bold tracking-[-0.02em] mt-14 mb-4" style={KOP}>Lees verder</h2>
              <ul className="space-y-2">
                {d.blogs.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/blog/${b.slug}`} className="text-brand-500 font-medium hover:underline">{b.titel}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </article>

      <section className="relative py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.035em]" style={KOP}>Plan het gesprek</h2>
          <p className="text-lg text-gray-500 leading-[1.7] mt-5 max-w-xl mx-auto">
            Binnen vijf werkdagen krijg je gratis een implementatieplan, ook als je daarna niet met ons verder gaat.
          </p>
          <div className="mt-8 flex items-center justify-center">
            <WijsNaar kant="links">
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-white font-semibold text-base"
                style={{ background: "linear-gradient(135deg, #6EADD4 0%, #4A8EBB 100%)", boxShadow: "0 6px 20px rgba(110,173,212,0.40)" }}
              >
                Plan het gesprek
              </a>
            </WijsNaar>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
