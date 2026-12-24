"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { zichtbareCases } from "@/lib/cases";

const Logo3D = dynamic(() => import("./Logo3D"), { ssr: false, loading: () => <div className="h-full w-full" /> });

const cases = zichtbareCases();

// 3D-logo (three.js) pas laden als de kaarten in de buurt van het scherm komen, niet bij het openen
function LaatLogo3D({ slug, naam }: { slug: string; naam: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [laden, setLaden] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || laden) return;
    if (!("IntersectionObserver" in window)) { setLaden(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setLaden(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [laden]);
  return <div ref={ref} className="absolute inset-0">{laden ? <Logo3D slug={slug} naam={naam} /> : <div className="h-full w-full" />}</div>;
}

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
            <Link key={c.slug} href={`/cases/${c.slug}`} data-case className="case-kaart group block rounded-2xl bg-white overflow-hidden">
              <div className="relative h-[220px] case-podium">
                {c.logo3d ? (
                  <LaatLogo3D slug={c.slug} naam={c.naam} />
                ) : (
                  <div className="absolute inset-0 grid place-items-center px-10">
                    <Image src={c.logo} alt={`Logo ${c.naam}`} width={320} height={90} className="case-logo-plat w-auto max-w-full h-14 object-contain" />
                  </div>
                )}
              </div>
              <div className="p-6 border-t border-gray-100">
                <div className="label-mono mb-2" style={{ color: "#8A94A6" }}>{c.sector}</div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-gray-900 mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {c.naam}
                </h3>
                <p className="text-[15px] text-gray-500 leading-[1.7] mb-4">{c.kaart}</p>
                <p className="text-[13px] text-gray-400 mb-6">Met {c.contact.naam} · {c.website.replace(/^https?:\/\/(www\.)?/, "")}</p>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-500">
                  Lees de case
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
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
