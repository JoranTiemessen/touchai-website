import type { Metadata } from "next";
import Link from "next/link";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import { pageMeta, breadcrumbs, JsonLd, BASE, ORG_ID } from "@/lib/seo";
import { diensten, DIENSTEN_OVERZICHT as O } from "@/lib/diensten";

const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

export const metadata: Metadata = pageMeta({ title: O.title, description: O.description, path: "/diensten" });

export default function DienstenPage() {
  const lijst = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: O.h1,
    itemListElement: diensten.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}/diensten/${d.slug}`, name: d.h1 })),
    publisher: { "@id": ORG_ID },
  };
  return (
    <main className="relative demo-rebrand">
      <JsonLd data={breadcrumbs([{ name: "Diensten", path: "/diensten" }])} />
      <JsonLd data={lijst} />
      <NavbarDemo />

      <section className="relative pt-36 pb-10 md:pt-44 md:pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-6" style={{ color: "#3474A0" }}>Diensten</div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.05] mb-7" style={KOP}>{O.h1}</h1>
          <p className="text-lg md:text-xl text-gray-500 leading-[1.7] max-w-3xl">{O.intro}</p>
        </div>
      </section>

      <section className="relative pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {diensten.map((d, i) => (
              <li key={d.slug}>
                <Link href={`/diensten/${d.slug}`} className="group block h-full rounded-2xl bg-white border border-gray-100 p-7 hover:-translate-y-0.5 transition-transform duration-200">
                  <div className="label-mono mb-4" style={{ color: "#4A8EBB" }}>0{i + 1}</div>
                  <h2 className="text-[20px] font-bold tracking-[-0.02em] mb-2 group-hover:text-brand-500" style={KOP}>{d.kort}</h2>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">{d.overzicht.charAt(0).toUpperCase() + d.overzicht.slice(1)}</p>
                  <span className="inline-block mt-4 text-sm font-semibold text-brand-500">Lees hoe het werkt</span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="text-gray-600 text-[17px] leading-[1.8] mt-12 max-w-3xl">{O.slot}</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
