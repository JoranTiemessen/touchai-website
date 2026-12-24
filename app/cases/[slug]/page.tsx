import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import FinalCtaDemo from "@/components/demo/FinalCtaDemo";
import CaseVisual from "@/components/cases/CaseVisual";
import { getCase, zichtbareCases } from "@/lib/cases";
import { pageMeta, breadcrumbs, JsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return zichtbareCases().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCase(params.slug);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/cases/${c.slug}` });
}

const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();
  const andere = zichtbareCases().filter((x) => x.slug !== c.slug);

  return (
    <main className="relative demo-rebrand">
      <JsonLd data={breadcrumbs([{ name: "Klantcases", path: "/#cases" }, { name: c.naam, path: `/cases/${c.slug}` }])} />
      <NavbarDemo />

      <section className="relative pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div>
            <Link href="/#cases" className="label-mono inline-block mb-6" style={{ color: "#3474A0" }}>← Klantcases</Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-20 px-6 rounded-2xl bg-white border border-gray-100 flex items-center">
                <Image src={c.logo} alt={`Logo ${c.naam}`} width={260} height={64} className="h-11 md:h-12 w-auto object-contain" />
              </div>
              <div>
                <div className="label-mono" style={{ color: "#8A94A6" }}>{c.sector}{c.plaats ? ` · ${c.plaats}` : ""}</div>
                <a href={c.website} target="_blank" rel="noopener" className="text-[14px] font-medium text-brand-500 hover:underline">
                  {c.website.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.05] mb-6" style={KOP}>{c.kop}</h1>
            <p className="text-lg md:text-xl text-gray-500 leading-[1.7] max-w-xl">{c.intro}</p>
            <p className="mt-6 text-[15px] text-gray-500">
              Samen gebouwd met <span className="font-semibold text-gray-900">{c.contact.naam}</span>, {c.contact.rol}.
            </p>
          </div>
          <div className="rounded-3xl bg-white/80 border border-gray-100 p-6 md:p-8 shadow-[0_20px_60px_-30px_rgba(11,18,32,0.25)]">
            <CaseVisual slug={c.slug} />
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Hoe wij het doen</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-12 max-w-2xl" style={KOP}>Wat de agents bij {c.naam} overnemen.</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {c.stappen.map((s, i) => (
              <li key={s.titel} className="rounded-2xl bg-white border border-gray-100 p-6">
                <div className="label-mono mb-4" style={{ color: "#4A8EBB" }}>0{i + 1}</div>
                <h3 className="text-[19px] font-bold tracking-[-0.02em] mb-2" style={KOP}>{s.titel}</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="label-mono mb-5" style={{ color: "#3474A0" }}>Resultaat</div>
          <p className="text-2xl md:text-4xl font-bold tracking-[-0.03em] leading-[1.25]" style={KOP}>{c.resultaat}</p>
        </div>
      </section>

      {andere.length > 0 && (
        <section className="relative py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="label-mono mb-6" style={{ color: "#3474A0" }}>Meer klantcases</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {andere.map((a) => (
                <Link key={a.slug} href={`/cases/${a.slug}`} className="group rounded-2xl bg-white border border-gray-100 p-6 flex items-center gap-5">
                  <Image src={a.logo} alt={`Logo ${a.naam}`} width={120} height={32} className="h-9 w-auto object-contain" />
                  <span className="text-[15px] text-gray-500 leading-[1.6] flex-1">{a.kaart}</span>
                  <span className="text-brand-500 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCtaDemo />
      <Footer />
    </main>
  );
}

