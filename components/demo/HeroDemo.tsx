"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// 3D laadt pas in de browser, na de tekst
const AgentScene3D = dynamic(() => import("./AgentScene3D"), { ssr: false, loading: () => <div className="h-full w-full" /> });

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";
const UURTARIEF = 55;

const stats = [
  { value: "Dag 10", label: "draait je eerste agent op je eigen werk" },
  { value: "30 dagen", label: "tot de rest van je agents draait" },
  { value: "1 call", label: "en je regelt de toegang, de rest doen wij" },
];

export default function HeroDemo() {
  const [keer, setKeer] = useState(20);
  const [min, setMin] = useState(20);
  const uurPerMaand = (keer * min * 52) / 12 / 60;
  const laag = Math.round((uurPerMaand * UURTARIEF * 0.75) / 100) * 100;
  const hoog = Math.round((uurPerMaand * UURTARIEF) / 100) * 100;
  const euro = (n: number) => "€" + n.toLocaleString("nl-NL");

  return (
    <section className="relative min-h-[92dvh] flex items-center pt-28 overflow-hidden">
      {/* dot-veld, bolvormig gemaskeerd */}
      <div className="dotfield" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 62% 42%, rgba(110,173,212,0.16) 0%, transparent 65%)",
        }}
      />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-6 relative z-10">
            {/* label met hoekmarkeringen */}
            <div className="brackets label-mono inline-block mb-8" style={{ color: "#3474A0" }}>
              Jouw AI-partner voor het MKB
            </div>

            <h1
              className="font-bold text-gray-900 leading-[1.02] tracking-[-0.035em]"
              style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: "clamp(2.35rem, 4.6vw, 4.4rem)" }}
            >
              <span className="block">
                {"Focus op het echte werk.".split(" ").map((w, i) => (
                  <span key={i} className="kop-woord" style={{ animationDelay: `${0.08 * i}s` }}>{w}&nbsp;</span>
                ))}
              </span>
              <span className="block">
                {"Het terugkerende doen wij.".split(" ").map((w, i) => (
                  <span key={i} className="kop-woord kop-glans" style={{ animationDelay: `${0.4 + 0.08 * i}s, ${1.6 + 0.12 * i}s` }}>{w}&nbsp;</span>
                ))}
              </span>
            </h1>

            <div className="mt-8 max-w-[560px] tekst-in">
            <p className="text-[17px] text-gray-500 leading-[1.65]">
                Aanvragen, offertes, facturen, opvolging. Wij bouwen de agents die dat overnemen, op
                de systemen die je nu al gebruikt.{" "}
                <strong className="font-semibold text-gray-800">
                  Werkt het niet binnen 30 dagen, dan krijg je je investering terug
                </strong>{" "}
                en blijven de agents staan.
              </p>

            <div className="mt-8 rounded-2xl card-elevated p-6">
                <div className="label-mono mb-4" style={{ color: "#3474A0" }}>
                  Wat kost je drukste proces nu?
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <label htmlFor="keer" className="text-[15px] text-gray-600">Hoe vaak per week?</label>
                      <span className="tabular text-[15px] font-bold text-gray-900">{keer}×</span>
                    </div>
                    <input id="keer" type="range" min={5} max={100} value={keer}
                      onChange={(e) => setKeer(Number(e.target.value))}
                      className="roi-slider w-full"
                      style={{ background: `linear-gradient(90deg,#4A8EBB ${((keer - 5) / 95) * 100}%,#E5E7EB ${((keer - 5) / 95) * 100}%)` }} />
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <label htmlFor="min" className="text-[15px] text-gray-600">Hoeveel minuten per keer?</label>
                      <span className="tabular text-[15px] font-bold text-gray-900">{min} min</span>
                    </div>
                    <input id="min" type="range" min={5} max={90} value={min}
                      onChange={(e) => setMin(Number(e.target.value))}
                      className="roi-slider w-full"
                      style={{ background: `linear-gradient(90deg,#4A8EBB ${((min - 5) / 85) * 100}%,#E5E7EB ${((min - 5) / 85) * 100}%)` }} />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="tabular text-3xl font-bold tracking-[-0.02em]" style={{ color: "#2A5E83", fontFamily: "'Inter Tight', sans-serif" }}>
                      {euro(laag)} – {euro(hoog)}
                    </div>
                    <div className="text-[13px] text-gray-400 mt-1">
                      per maand, bij €{UURTARIEF} per uur belast · {Math.round(uurPerMaand)} uur
                    </div>
                  </div>
                  <a href={CAL_URL} target="_blank" rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-400 text-white font-semibold text-[15px] hover:bg-brand-500 active:scale-[0.98] transition-[background-color,transform] duration-150"
                    style={{ boxShadow: "0 8px 24px -10px rgba(42,94,131,0.75)" }}>
                    Plan het gesprek
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>

              <a href="#ai-team" className="inline-block mt-4 text-[15px] font-medium text-gray-500 hover:text-brand-500 link-underline transition-colors duration-200">
                Of kijk eerst waar het werk zit →
              </a>
            </div>
          </div>

          {/* de 3D-scène: agents nemen het werk over */}
          <div className="lg:col-span-6 scene-in">
            <div className="relative h-[360px] sm:h-[460px] lg:h-[640px] -mx-6 lg:mr-0 lg:ml-0">
              <AgentScene3D className="h-full w-full" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-gray-500 lg:-mt-4">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: "#C2413F" }} />Met de hand</span>
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: "#4A8EBB" }} />Overgenomen door een agent</span>
            </div>
          </div>
        </div>

        {/* cijfers in mono, op een lijn onderaan */}
        <div className="mt-14 pt-8 border-t border-gray-200/70 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4">
              <div
                className="tabular text-2xl md:text-3xl font-semibold tracking-[-0.02em] whitespace-nowrap"
                style={{ color: "#2A5E83", fontFamily: "'Inter Tight', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="label-mono text-gray-400 leading-[1.5]" style={{ letterSpacing: "0.08em" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
