"use client";

import dynamic from "next/dynamic";

const Logo3D = dynamic(() => import("./Logo3D"), { ssr: false, loading: () => <div className="h-full w-full" /> });

// Plaatshouders: de casetekst komt pas na akkoord van Jesper (S4); logo's als SVG in public/logos/<slug>.svg.
const cases = [
  { slug: "methaplanet", naam: "MethaPlanet", sector: "Groen gas en biomethaan" },
  { slug: "leasetoppers", naam: "LeaseToppers", sector: "Zakelijke autolease" },
  { slug: "jt-schoonmaak", naam: "JT Schoonmaak", sector: "Schoonmaak" }, // tijdelijk in plaats van Nextwork (Jesper 23-12)
];

export default function KlantCases() {
  return (
    <section id="cases" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Klantcases</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-5" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" }}>
            Jouw AI-partner. Vraag maar na bij deze drie.
          </h2>
          <p className="text-lg text-gray-500 leading-[1.7]">
            Per klant: wat er met de hand ging, welke agents we bouwden en wat het opleverde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <article key={c.slug} data-case className="case-kaart group rounded-2xl bg-white overflow-hidden">
              <div className="relative h-[200px] case-podium">
                <Logo3D slug={c.slug} naam={c.naam} />
              </div>
              <div className="p-6 border-t border-gray-100">
                <div className="label-mono mb-2" style={{ color: "#8A94A6" }}>{c.sector}</div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-gray-900 mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {c.naam}
                </h3>
                {/* plaatshouder voor de casetekst */}
                <div className="space-y-2.5 mb-6" aria-label="Casetekst volgt">
                  <div className="h-2.5 rounded-full bg-gray-100 w-full" />
                  <div className="h-2.5 rounded-full bg-gray-100 w-[88%]" />
                  <div className="h-2.5 rounded-full bg-gray-100 w-[64%]" />
                </div>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-500">
                  Lees de case
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* plaats voor de video van Sander */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
          <div className="video-plek relative aspect-video rounded-2xl overflow-hidden">
            <div className="absolute inset-0 grid place-items-center">
              <span className="video-knop grid place-items-center w-20 h-20 rounded-full">
                <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="#0B1220" /></svg>
              </span>
            </div>
            <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between gap-4">
              <div>
                <div className="text-white font-semibold text-[17px]">Sander, Nextwork</div>
                <div className="text-[13px]" style={{ color: "rgba(226,236,246,0.7)" }}>Video volgt</div>
              </div>
              <div className="label-mono" style={{ color: "rgba(159,202,227,0.8)" }}>Klantvideo</div>
            </div>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] text-gray-900 mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Hoor het van de klant zelf.
            </h3>
            <p className="text-[17px] text-gray-500 leading-[1.7]">
              Sander vertelt wat er bij Nextwork veranderde sinds de agents meedraaien. Geen script, gewoon zijn verhaal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
